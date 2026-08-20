import { QueryClient, QueryObserver } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";
import {
  CONFIDENTIAL_RESET_EVENT,
  purgeConfidentialContactQueries,
} from "./confidentialCache";

const listKey = [["contacts", "list"], { input: {}, type: "query" }] as const;
const detailKey = [["contacts", "byId"], { input: { id: 1 }, type: "query" }] as const;

describe("confidential React Query cache purge", () => {
  it("drops inactive list/detail PII on logout without refetching", async () => {
    const client = new QueryClient();
    client.setQueryData(listKey, [{ phone: "555-secret", email: "pii@example.com" }]);
    client.setQueryData(detailKey, { contact: { phone: "555-secret" } });
    client.setQueryData([["stats", "overview"]], { total: 1 });

    await purgeConfidentialContactQueries(client, false);

    expect(client.getQueryData(listKey)).toBeUndefined();
    expect(client.getQueryData(detailKey)).toBeUndefined();
    expect(client.getQueryData([["stats", "overview"]])).toEqual({ total: 1 });
  });

  it("purges raw data before refetching active queries after lock or expiry", async () => {
    const client = new QueryClient();
    const fetchLocked = vi.fn(async () => [{ phone: null, email: null }]);
    const observer = new QueryObserver(client, {
      queryKey: listKey,
      queryFn: fetchLocked,
      initialData: [{ phone: "555-secret", email: "pii@example.com" }],
    });
    const unsubscribe = observer.subscribe(() => {});

    try {
      await purgeConfidentialContactQueries(client, true);
      expect(fetchLocked).toHaveBeenCalled();
      expect(client.getQueryData(listKey)).toEqual([{ phone: null, email: null }]);
      expect(JSON.stringify(client.getQueryData(listKey))).not.toContain("555-secret");
    } finally {
      unsubscribe();
    }
  });

  it("uses one reset event for logout and edit-state clearing", () => {
    expect(CONFIDENTIAL_RESET_EVENT).toBe("confidential-access-reset");
  });
});
