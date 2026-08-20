import { beforeEach, describe, expect, it } from "vitest";
import type { Request, Response } from "express";
import { COOKIE_NAME } from "../shared/const";
import {
  CONFIDENTIAL_COOKIE_NAME,
  CONFIDENTIAL_GRANT_TTL_MS,
  clearConfidentialAccessCookie,
  hasConfidentialGrant,
  issueConfidentialGrant,
} from "./_core/confidentialAccess";
import { ENV } from "./_core/env";

function req(cookie: string): Request {
  return { protocol: "https", headers: { cookie } } as Request;
}

function responseRecorder() {
  const set: Array<{ name: string; value: string; options: Record<string, unknown> }> = [];
  const cleared: Array<{ name: string; options: Record<string, unknown> }> = [];
  const res = {
    cookie: (name: string, value: string, options: Record<string, unknown>) => {
      set.push({ name, value, options });
    },
    clearCookie: (name: string, options: Record<string, unknown>) => {
      cleared.push({ name, options });
    },
  } as unknown as Response;
  return { res, set, cleared };
}

describe("confidential access cookie", () => {
  beforeEach(() => {
    ENV.cookieSecret = "test-only-jwt-secret-with-enough-entropy";
    ENV.appId = "confidential-tests";
  });

  it("is verifiable by another instance and bound to account and session", async () => {
    const now = Date.parse("2026-08-20T12:00:00Z");
    const session = "independent-instance-session";
    const firstInstance = responseRecorder();
    const expiresAt = await issueConfidentialGrant(
      req(`${COOKIE_NAME}=${session}`),
      firstInstance.res,
      "user:17",
      now,
    );

    expect(expiresAt).toBe(now + CONFIDENTIAL_GRANT_TTL_MS);
    expect(firstInstance.set).toHaveLength(1);
    expect(firstInstance.set[0]).toMatchObject({
      name: CONFIDENTIAL_COOKIE_NAME,
      options: {
        httpOnly: true,
        sameSite: "strict",
        secure: true,
        path: "/",
        maxAge: CONFIDENTIAL_GRANT_TTL_MS,
      },
    });
    const grant = firstInstance.set[0]!.value;
    const anotherInstanceRequest = req(
      `${COOKIE_NAME}=${session}; ${CONFIDENTIAL_COOKIE_NAME}=${grant}`,
    );
    await expect(
      hasConfidentialGrant(anotherInstanceRequest, "user:17", now + 1),
    ).resolves.toBe(true);
    await expect(
      hasConfidentialGrant(anotherInstanceRequest, "user:18", now + 1),
    ).resolves.toBe(false);
    await expect(
      hasConfidentialGrant(
        req(`${COOKIE_NAME}=new-session; ${CONFIDENTIAL_COOKIE_NAME}=${grant}`),
        "user:17",
        now + 1,
      ),
    ).resolves.toBe(false);
    expect(grant).not.toContain(session);
    expect(grant).not.toContain(ENV.cookieSecret);
  });

  it("expires exactly at the five minute boundary", async () => {
    const now = Date.parse("2026-08-20T12:00:00Z");
    const recorder = responseRecorder();
    await issueConfidentialGrant(
      req(`${COOKIE_NAME}=expiry-session`),
      recorder.res,
      "intern:9",
      now,
    );
    const request = req(
      `${COOKIE_NAME}=expiry-session; ${CONFIDENTIAL_COOKIE_NAME}=${recorder.set[0]!.value}`,
    );
    await expect(
      hasConfidentialGrant(request, "intern:9", now + CONFIDENTIAL_GRANT_TTL_MS - 1),
    ).resolves.toBe(true);
    await expect(
      hasConfidentialGrant(request, "intern:9", now + CONFIDENTIAL_GRANT_TTL_MS),
    ).resolves.toBe(false);
  });

  it("clears the dedicated cookie with matching attributes", () => {
    const recorder = responseRecorder();
    clearConfidentialAccessCookie(req(`${COOKIE_NAME}=session`), recorder.res);
    expect(recorder.cleared).toEqual([
      {
        name: CONFIDENTIAL_COOKIE_NAME,
        options: expect.objectContaining({
          httpOnly: true,
          sameSite: "strict",
          secure: true,
          path: "/",
          maxAge: -1,
        }),
      },
    ]);
  });
});
