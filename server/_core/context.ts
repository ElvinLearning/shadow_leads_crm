import type { CreateExpressContextOptions } from "@trpc/server/adapters/express";
import type { Intern, User } from "../../drizzle/schema";
import { getInternById } from "../db";
import { sdk } from "./sdk";

export type TrpcContext = {
  req: CreateExpressContextOptions["req"];
  res: CreateExpressContextOptions["res"];
  user: User | null;
  intern: Intern | null;
};

export async function createContext(
  opts: CreateExpressContextOptions
): Promise<TrpcContext> {
  let user: User | null = null;
  let intern: Intern | null = null;

  try {
    const authed = await sdk.authenticateRequest(opts.req);
    user = authed;
    if (authed.internId !== undefined) {
      intern = await getInternById(authed.internId) ?? null;
    }
  } catch {
    user = null;
    intern = null;
  }

  return { req: opts.req, res: opts.res, user, intern };
}
