import { beforeEach, describe, expect, it, vi } from "vitest";
import type { TrpcContext } from "./_core/context";
import { ENV } from "./_core/env";
import * as db from "./db";
import { appRouter } from "./routers";

const PASSWORD = "test-only-confidential-password";

function user() {
  return {
    id: 1,
    openId: "confidential-test-user",
    email: "user@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user" as const,
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };
}

function createContext(session = "unlock-test-session"): TrpcContext {
  return {
    user: user(),
    intern: null,
    req: {
      protocol: "https",
      headers: { cookie: `app_session_id=${session}` },
    } as TrpcContext["req"],
    res: { cookie: () => {}, clearCookie: () => {} } as unknown as TrpcContext["res"],
  };
}

function createPublicContext(): TrpcContext {
  return {
    user: null,
    intern: null,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => {} } as unknown as TrpcContext["res"],
  };
}

describe("auth.unlockConfidential", () => {
  beforeEach(() => {
    ENV.confidentialRevealPassword = PASSWORD;
    ENV.cookieSecret = "test-only-jwt-secret-with-enough-entropy";
    ENV.appId = "confidential-tests";
    vi.restoreAllMocks();
    vi.spyOn(db, "recordConfidentialUnlockAttempt").mockImplementation(
      async (_accountKey, passwordValid) => ({
        allowed: true,
        retryAfterMs: 0,
      }),
    );
  });

  it("rejects unauthenticated verification", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    await expect(
      caller.auth.unlockConfidential({ password: PASSWORD }),
    ).rejects.toMatchObject({ code: "UNAUTHORIZED" });
  });

  it("uses the configured secret and rejects incorrect input", async () => {
    const caller = appRouter.createCaller(createContext("valid-secret-session"));
    await expect(
      caller.auth.unlockConfidential({ password: PASSWORD }),
    ).resolves.toMatchObject({ success: true, expiresAt: expect.any(Number) });

    const wrongCaller = appRouter.createCaller(createContext("wrong-secret-session"));
    await expect(
      wrongCaller.auth.unlockConfidential({ password: "wrong" }),
    ).resolves.toEqual({ success: false, expiresAt: null });
  });

  it.each(["", "short-secret"])(
    "fails closed when configuration is missing or weak: %j",
    async (configuredSecret) => {
      ENV.confidentialRevealPassword = configuredSecret;
      const caller = appRouter.createCaller(
        createContext(`weak-config-${configuredSecret.length}`),
      );
      await expect(
        caller.auth.unlockConfidential({ password: configuredSecret }),
      ).resolves.toEqual({ success: false, expiresAt: null });
    },
  );

  it("cannot bypass the durable per-account limit with a fresh session", async () => {
    let failures = 0;
    vi.spyOn(db, "recordConfidentialUnlockAttempt").mockImplementation(
      async (_accountKey, passwordValid) => {
        if (failures >= 5) return { allowed: false, retryAfterMs: 60_000 };
        if (!passwordValid) failures += 1;
        return { allowed: true, retryAfterMs: 0 };
      },
    );

    for (let attempt = 0; attempt < 5; attempt += 1) {
      const caller = appRouter.createCaller(createContext(`fresh-session-${attempt}`));
      await expect(
        caller.auth.unlockConfidential({ password: `wrong-${attempt}` }),
      ).resolves.toEqual({ success: false, expiresAt: null });
    }

    const caller = appRouter.createCaller(createContext("brand-new-session"));
    await expect(
      caller.auth.unlockConfidential({ password: PASSWORD }),
    ).rejects.toMatchObject({ code: "TOO_MANY_REQUESTS" });
    expect(db.recordConfidentialUnlockAttempt).toHaveBeenCalledWith(
      "user:1",
      true,
      expect.any(Number),
    );
  });

  it("fails closed when durable throttle persistence is unavailable", async () => {
    vi.spyOn(db, "recordConfidentialUnlockAttempt").mockRejectedValue(
      new Error("database unavailable"),
    );
    const caller = appRouter.createCaller(createContext("db-down"));
    await expect(
      caller.auth.unlockConfidential({ password: PASSWORD }),
    ).rejects.toMatchObject({ code: "INTERNAL_SERVER_ERROR" });
  });

  it("bounds password input before processing", async () => {
    const caller = appRouter.createCaller(createContext("oversized-password"));
    await expect(
      caller.auth.unlockConfidential({ password: "x".repeat(257) }),
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(db.recordConfidentialUnlockAttempt).not.toHaveBeenCalled();
  });
});
