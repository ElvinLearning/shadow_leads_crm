import { COOKIE_NAME } from "@shared/const";
import { createHash, hkdfSync, timingSafeEqual } from "node:crypto";
import { parse as parseCookieHeader } from "cookie";
import type { Request, Response } from "express";
import { SignJWT, jwtVerify } from "jose";
import { getSessionCookieOptions } from "./cookies";
import { ENV } from "./env";

export const CONFIDENTIAL_COOKIE_NAME = "confidential_access";
export const CONFIDENTIAL_GRANT_TTL_MS = 5 * 60 * 1000;
export const MIN_CONFIDENTIAL_PASSWORD_LENGTH = 16;
export const CONFIDENTIAL_PASSWORD_MAX_LENGTH = 256;
export const CONFIDENTIAL_MAX_FAILURES = 5;
export const CONFIDENTIAL_FAILURE_WINDOW_MS = 15 * 60 * 1000;
export const CONFIDENTIAL_LOCKOUT_MS = 15 * 60 * 1000;

const CONFIDENTIAL_JWT_TYPE = "confidential-access+jwt";
const CONFIDENTIAL_JWT_AUDIENCE = "confidential-contact-fields";
const CONFIDENTIAL_JWT_ISSUER = "shadow-leads-crm";
const CONFIDENTIAL_KEY_INFO = "shadow-leads-crm/confidential-access/v1";

function cookies(req: Request): Record<string, string | undefined> {
  return parseCookieHeader(req.headers.cookie ?? "");
}

function sessionDigest(req: Request): string | null {
  const token = cookies(req)[COOKIE_NAME];
  if (!token) return null;
  return createHash("sha256").update(token, "utf8").digest("base64url");
}

function confidentialSigningKey(): Uint8Array | null {
  if (!ENV.cookieSecret) return null;
  const salt = createHash("sha256")
    .update(`shadow-leads-crm:${ENV.appId || "default"}`, "utf8")
    .digest();
  return new Uint8Array(
    hkdfSync(
      "sha256",
      Buffer.from(ENV.cookieSecret, "utf8"),
      salt,
      Buffer.from(CONFIDENTIAL_KEY_INFO, "utf8"),
      32,
    ),
  );
}

function confidentialCookieOptions(req: Request) {
  return {
    ...getSessionCookieOptions(req),
    sameSite: "strict" as const,
  };
}

export function confidentialAccountKey(userId: number, internId?: number | null): string {
  return internId == null ? `user:${userId}` : `intern:${internId}`;
}

export function confidentialPasswordMatches(
  candidate: string,
  configuredSecret: string,
): boolean {
  if (configuredSecret.length < MIN_CONFIDENTIAL_PASSWORD_LENGTH) return false;
  if (candidate.length > CONFIDENTIAL_PASSWORD_MAX_LENGTH) return false;
  const candidateDigest = createHash("sha256").update(candidate, "utf8").digest();
  const secretDigest = createHash("sha256")
    .update(configuredSecret, "utf8")
    .digest();
  return timingSafeEqual(candidateDigest, secretDigest);
}

export async function issueConfidentialGrant(
  req: Request,
  res: Response,
  accountKey: string,
  now = Date.now(),
): Promise<number | null> {
  const sid = sessionDigest(req);
  const key = confidentialSigningKey();
  if (!sid || !key) return null;
  const expiresAt = now + CONFIDENTIAL_GRANT_TTL_MS;
  const token = await new SignJWT({ sid })
    .setProtectedHeader({ alg: "HS256", typ: CONFIDENTIAL_JWT_TYPE })
    .setSubject(accountKey)
    .setAudience(CONFIDENTIAL_JWT_AUDIENCE)
    .setIssuer(CONFIDENTIAL_JWT_ISSUER)
    .setIssuedAt(Math.floor(now / 1000))
    .setExpirationTime(Math.floor(expiresAt / 1000))
    .sign(key);
  res.cookie(CONFIDENTIAL_COOKIE_NAME, token, {
    ...confidentialCookieOptions(req),
    maxAge: CONFIDENTIAL_GRANT_TTL_MS,
  });
  return expiresAt;
}

export async function hasConfidentialGrant(
  req: Request,
  accountKey: string,
  now = Date.now(),
): Promise<boolean> {
  const token = cookies(req)[CONFIDENTIAL_COOKIE_NAME];
  const sid = sessionDigest(req);
  const key = confidentialSigningKey();
  if (!token || !sid || !key) return false;
  try {
    const { payload, protectedHeader } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
      audience: CONFIDENTIAL_JWT_AUDIENCE,
      issuer: CONFIDENTIAL_JWT_ISSUER,
      currentDate: new Date(now),
    });
    return (
      protectedHeader.typ === CONFIDENTIAL_JWT_TYPE &&
      payload.sub === accountKey &&
      payload.sid === sid
    );
  } catch {
    return false;
  }
}

export function clearConfidentialAccessCookie(req: Request, res: Response): void {
  res.clearCookie(CONFIDENTIAL_COOKIE_NAME, {
    ...confidentialCookieOptions(req),
    maxAge: -1,
  });
}

export function redactConfidentialFields<T extends { phone?: unknown; email?: unknown }>(
  value: T,
): T {
  return { ...value, phone: null, email: null };
}
