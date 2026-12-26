import { cookies, headers } from "next/headers";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { UserRole } from "@prisma/client";
import { prisma } from "./prisma";
import { hashToken, randomToken } from "./crypto";
import { env, isProduction } from "./env";
import { requestIpHash } from "./request";
import { sessionLocationFromHeaders } from "./session-location";
import { adminLoginPath } from "./admin-login-path";
import { safeRedirectPath } from "./redirect-path";
import { lockOidcSession, OidcSessionEndedError } from "./oidc-logout";

export const SESSION_COOKIE = "surls_session";

export async function createSession(userId: string, request: NextRequest, oidcSessionKey?: string) {
  const token = randomToken(36);
  const now = new Date();
  const expiresAt = new Date(now.getTime() + env.SESSION_DAYS * 24 * 60 * 60 * 1000);

  const session = {
    userId,
    tokenHash: hashToken(token),
    ipHash: requestIpHash(request),
    userAgent: request.headers.get("user-agent"),
    ...sessionLocationFromHeaders(request.headers, env.TRUST_PROXY),
    expiresAt
  };
  if (oidcSessionKey) {
    await prisma.$transaction(async (transaction) => {
      await lockOidcSession(transaction, oidcSessionKey);
      const revocation = await transaction.oidcLogoutRevocation.findUnique({ where: { sessionKey: oidcSessionKey } });
      if (revocation && revocation.expiresAt > new Date()) throw new OidcSessionEndedError("The Auth session has ended.");
      await transaction.session.create({ data: { ...session, oidcSessionKey } });
    }, { isolationLevel: "ReadCommitted" });
  } else {
    await prisma.session.create({ data: session });
  }

  await prisma.user.update({
    where: { id: userId },
    data: { lastLoginAt: now }
  });

  return { token, expiresAt };
}

export function setSessionCookie(response: NextResponse, token: string, expiresAt: Date) {
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: isProduction(),
    sameSite: "lax",
    path: "/",
    expires: expiresAt
  });
}

export async function destroySession(token?: string) {
  if (!token) return;
  await prisma.session.deleteMany({ where: { tokenHash: hashToken(token) } });
}

export function clearSessionCookie(response: NextResponse) {
  response.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: isProduction(),
    sameSite: "lax",
    path: "/",
    expires: new Date(0)
  });
}

export async function getCurrentSession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const session = await prisma.session.findUnique({
    where: { tokenHash: hashToken(token) },
    include: { user: { include: { totpCredential: true } } }
  });

  if (!session || session.expiresAt <= new Date()) {
    if (session) {
      await prisma.session.delete({ where: { id: session.id } }).catch(() => null);
    }
    return null;
  }

  const touched = await prisma.session.updateMany({
    where: { id: session.id },
    data: { lastSeenAt: new Date(), ...sessionLocationFromHeaders(await headers(), env.TRUST_PROXY) }
  });

  return touched.count === 1 ? session : null;
}

export async function requireAdmin() {
  const session = await getCurrentSession();
  if (!session) return null;
  return session.user;
}

export function isAdminUser(user: { role: UserRole | string } | null | undefined) {
  return user?.role === UserRole.ADMIN;
}

export async function requireSiteAdmin() {
  const session = await getCurrentSession();
  if (!session || !isAdminUser(session.user)) return null;
  return session.user;
}

export function redirectToLogin(requestUrl?: string) {
  const url = new URL(adminLoginPath(requestUrl), env.BASE_URL);
  return NextResponse.redirect(url);
}

export { safeRedirectPath };
