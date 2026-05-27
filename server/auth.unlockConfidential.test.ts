import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createPublicContext(): TrpcContext {
  return {
    user: undefined,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as unknown as TrpcContext["res"],
  };
}

describe("auth.unlockConfidential", () => {
  it("returns success=true when the password matches the configured code", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const result = await caller.auth.unlockConfidential({ password: "imsasucks" });
    expect(result).toEqual({ success: true });
  });

  it("returns success=false for incorrect passwords", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    expect(
      await caller.auth.unlockConfidential({ password: "wrong" }),
    ).toEqual({ success: false });
    expect(
      await caller.auth.unlockConfidential({ password: "" }),
    ).toEqual({ success: false });
    expect(
      await caller.auth.unlockConfidential({ password: "IMSASUCKS" }),
    ).toEqual({ success: false });
  });
});
