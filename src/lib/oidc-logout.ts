import type { Prisma } from "@prisma/client";
import { createRemoteJWKSet, errors, jwtVerify } from "jose";
import { hashToken } from "./crypto";
import { env } from "./env";
import type { ExternalProviderConfig } from "./external-provider-settings";
import { prisma } from "./prisma";

const logoutEvent = "http://schemas.openid.net/event/backchannel-logout";
const maxTokenAge = 300;
const bodyLimit = 16_384;
// Covers the combined lifetime of the external login and pending 2FA cookies.
const revocationLifetime = 20 * 60 * 1000;
const keySets = new Map<string, ReturnType<typeof createRemoteJWKSet>>();

export class OidcSessionEndedError extends Error {}

export function oidcLogoutEnabled(config: ExternalProviderConfig) {
  return config.provider === "oidc" && env.OIDC_BACKCHANNEL_LOGOUT_PROVIDER === config.key;
}

export function validOidcIdentifier(value: unknown): value is string {
  return typeof value === "string" && value.length > 0 && value.length <= 512 &&
    [...value].every((character) => character.charCodeAt(0) >= 32 && character.charCodeAt(0) !== 127);
}

export function oidcSessionKey(issuer: string, clientId: string, sid: string) {
  return hashToken(JSON.stringify([issuer, clientId, sid]));
}

export async function lockOidcSession(transaction: Prisma.TransactionClient, key: string) {
  await transaction.$executeRaw`SELECT pg_advisory_xact_lock(hashtextextended(${key}, 0))`;
}

function response(status: number) {
  return new Response(null, { status, headers: { "Cache-Control": "no-store" } });
}

async function readLogoutToken(request: Request): Promise<{ token: string } | { status: number }> {
  if (request.headers.get("Content-Type")?.split(";", 1)[0]?.trim().toLowerCase() !== "application/x-www-form-urlencoded") {
    return { status: 415 };
  }
  const reader = request.body?.getReader();
  if (!reader) return { status: 400 };
  const bytes = new Uint8Array(bodyLimit);
  let length = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (length + value.byteLength > bytes.byteLength) {
      await reader.cancel();
      return { status: 413 };
    }
    bytes.set(value, length);
    length += value.byteLength;
  }
  const values = new URLSearchParams(new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, length)))
    .getAll("logout_token");
  return values.length === 1 && values[0] ? { token: values[0] } : { status: 400 };
}

function keySet(issuer: string) {
  const cached = keySets.get(issuer);
  if (cached) return cached;
  // The configured issuer is a Keycloak realm. No URLs are taken from the token.
  const keys = createRemoteJWKSet(new URL(`${issuer.replace(/\/$/, "")}/protocol/openid-connect/certs`));
  keySets.set(issuer, keys);
  return keys;
}

export async function handleOidcBackchannelLogout(request: Request, config: ExternalProviderConfig | null) {
  if (!config?.issuer || !oidcLogoutEnabled(config)) return response(404);
  let input: Awaited<ReturnType<typeof readLogoutToken>>;
  try {
    input = await readLogoutToken(request);
  } catch {
    return response(400);
  }
  if ("status" in input) return response(input.status);

  try {
    const { payload, protectedHeader } = await jwtVerify(input.token, keySet(config.issuer), {
      algorithms: ["RS256"],
      issuer: config.issuer,
      audience: config.id,
      requiredClaims: ["iat", "exp", "jti"],
      maxTokenAge,
      clockTolerance: 30
    });
    const { aud, events, iat, exp, jti, sid, sub } = payload;
    const event = events && typeof events === "object" && !Array.isArray(events) ?
      (events as Record<string, unknown>)[logoutEvent] : null;
    if ((protectedHeader.typ !== undefined && !["JWT", "logout+jwt"].includes(protectedHeader.typ)) ||
        !(aud === config.id || (Array.isArray(aud) && aud.length === 1 && aud[0] === config.id)) ||
        !validOidcIdentifier(sid) || !validOidcIdentifier(jti) || (sub !== undefined && !validOidcIdentifier(sub)) ||
        "nonce" in payload || !event || typeof event !== "object" || Array.isArray(event) ||
        typeof iat !== "number" || typeof exp !== "number" || exp <= iat || exp > iat + maxTokenAge) {
      return response(400);
    }

    const sessionKey = oidcSessionKey(config.issuer, config.id, sid);
    const now = new Date();
    // Taking the same lock during login prevents an in-flight callback from
    // recreating a session after its signed logout notification arrived.
    await prisma.$transaction(async (transaction) => {
      await lockOidcSession(transaction, sessionKey);
      await transaction.oidcLogoutRevocation.upsert({
        where: { sessionKey },
        create: { sessionKey, expiresAt: new Date(now.getTime() + revocationLifetime) },
        update: {}
      });
      await transaction.session.deleteMany({ where: { oidcSessionKey: sessionKey } });
      await transaction.oidcLogoutRevocation.deleteMany({ where: { expiresAt: { lte: now } } });
    }, { isolationLevel: "ReadCommitted" });
    return response(200);
  } catch (error) {
    if (error instanceof errors.JWKSTimeout) return response(503);
    return response(error instanceof errors.JOSEError ? 400 : 503);
  }
}
