import { exportJWK, generateKeyPair, SignJWT } from "jose";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { handleOidcBackchannelLogout, oidcSessionKey } from "@/lib/oidc-logout";

const database = vi.hoisted(() => {
  const transaction = {
    $executeRaw: vi.fn(),
    oidcLogoutRevocation: { upsert: vi.fn(), deleteMany: vi.fn() },
    session: { deleteMany: vi.fn() }
  };
  return { transaction, run: vi.fn(async (call) => call(transaction)) };
});
vi.mock("@/lib/prisma", () => ({ prisma: { $transaction: database.run } }));
vi.mock("@/lib/env", () => ({
  env: { OIDC_BACKCHANNEL_LOGOUT_PROVIDER: "oidc-asetho-link", AUTH_SECRET: "unit-test-only" }
}));

const config = {
  key: "oidc-asetho-link", provider: "oidc", id: "asetho-link", issuer: "https://keycloak.invalid/realms/asetho",
  secret: "fixture-only", label: "Test", logoDataUrl: null, tenantId: null, source: "settings"
} as const;
const event = "http://schemas.openid.net/event/backchannel-logout";
const keys = await generateKeyPair("RS256", { extractable: true });
const wrongKeys = await generateKeyPair("RS256");
const jwk = { ...await exportJWK(keys.publicKey), kid: "test-signing-key", alg: "RS256", use: "sig" };

function signedToken(claims: Record<string, unknown> = {}, signer = keys.privateKey) {
  const now = Math.floor(Date.now() / 1000);
  return new SignJWT({
    iss: config.issuer, aud: config.id, iat: now, exp: now + 120, jti: "logout-event",
    sid: "linked-session", sub: "same-user", events: { [event]: {} }, ...claims
  }).setProtectedHeader({ alg: "RS256", kid: jwk.kid, typ: "logout+jwt" }).sign(signer);
}

function post(body: string | URLSearchParams, contentType = "application/x-www-form-urlencoded") {
  return new Request("https://surls.invalid/backchannel-logout", {
    method: "POST", headers: { "Content-Type": contentType }, body
  });
}

function request(token: string) { return post(new URLSearchParams({ logout_token: token })); }

describe("Keycloak backchannel logout", () => {
  beforeAll(() => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ keys: [jwk] })));
  });
  beforeEach(() => vi.clearAllMocks());
  afterAll(() => vi.unstubAllGlobals());

  it("revokes only the named session and accepts duplicate delivery", async () => {
    const token = await signedToken();
    for (let delivery = 0; delivery < 2; delivery++) {
      expect((await handleOidcBackchannelLogout(request(token), config)).status).toBe(200);
    }
    const key = oidcSessionKey(config.issuer, config.id, "linked-session");
    expect(database.transaction.session.deleteMany.mock.calls).toEqual([
      [{ where: { oidcSessionKey: key } }], [{ where: { oidcSessionKey: key } }]
    ]);
    expect(database.transaction.oidcLogoutRevocation.upsert).toHaveBeenCalledWith(expect.objectContaining({
      where: { sessionKey: key }
    }));
  });

  it.each([
    { sid: undefined }, { jti: undefined }, { aud: "another-client" }, { aud: ["asetho-link", "other"] },
    { iss: "https://wrong.invalid/realms/asetho" }, { events: {} }, { events: { [event]: [] } },
    { nonce: "sign-in-nonce" }, { iat: 1, exp: 2 }
  ])("rejects invalid logout claims without touching sessions (%j)", async (claims) => {
    const response = await handleOidcBackchannelLogout(request(await signedToken(claims)), config);
    expect(response.status).toBe(400);
    expect(database.run).not.toHaveBeenCalled();
  });

  it("rejects an invalid signature", async () => {
    expect((await handleOidcBackchannelLogout(request(await signedToken({}, wrongKeys.privateKey)), config)).status).toBe(400);
    expect(database.run).not.toHaveBeenCalled();
  });

  it("rejects duplicate tokens, unexpected content types, oversized bodies, and inactive profiles", async () => {
    expect((await handleOidcBackchannelLogout(post("logout_token=a&logout_token=b"), config)).status).toBe(400);
    expect((await handleOidcBackchannelLogout(post("{}", "application/json"), config)).status).toBe(415);
    expect((await handleOidcBackchannelLogout(post("logout_token=" + "x".repeat(17_000)), config)).status).toBe(413);
    expect((await handleOidcBackchannelLogout(post("logout_token=a"), { ...config, key: "oidc-other" })).status).toBe(404);
    expect(database.run).not.toHaveBeenCalled();
  });
});
