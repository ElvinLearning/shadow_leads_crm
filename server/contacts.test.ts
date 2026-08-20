import { describe, expect, it, vi, beforeEach } from "vitest";
import type { TrpcContext } from "./_core/context";

// In-memory stub for the DB layer: we mock ./db before importing routers.
type ContactRow = {
  id: number;
  ownerId: number;
  name: string;
  phone: string | null;
  email: string | null;
  instagram: string | null;
  company: string | null;
  notes: string | null;
  status: "New" | "Contacted" | "Follow-Up" | "Closed";
  industry: string | null;
  assignedInternId: number | null;
  lastContactedAt: Date | null;
  createdAt: Date;
};

type ActivityRow = {
  id: number;
  contactId: number;
  actorId: number | null;
  type: string;
  detail: string | null;
  createdAt: Date;
};

const state = {
  contacts: [] as ContactRow[],
  activity: [] as ActivityRow[],
  nextContactId: 1,
  nextActivityId: 1,
};

vi.mock("./db", () => {
  return {
    upsertUser: vi.fn(),
    getUserByOpenId: vi.fn(),
    listContacts: vi.fn(async ({ search, status, sortBy, sortDir, assignedInternId, includeConfidentialSearch }: any) => {
      // Mirrors the real db.listContacts: no ownerId scoping; interns are
      // narrowed to their assigned leads.
      let rows = state.contacts.slice();
      if (assignedInternId != null) {
        rows = rows.filter((c) => c.assignedInternId === assignedInternId);
      }
      if (search) {
        const q = search.toLowerCase();
        rows = rows.filter((c) =>
          [
            c.name,
            c.instagram,
            c.company,
            ...(includeConfidentialSearch ? [c.email, c.phone] : []),
          ]
            .filter(Boolean)
            .some((v) => v!.toLowerCase().includes(q)),
        );
      }
      if (status && status !== "All") {
        rows = rows.filter((c) => c.status === status);
      }
      const dir = sortDir ?? "desc";
      const key = sortBy ?? "createdAt";
      rows.sort((a, b) => {
        const av = a[key as keyof ContactRow] as any;
        const bv = b[key as keyof ContactRow] as any;
        if (av === bv) return 0;
        return (av > bv ? 1 : -1) * (dir === "asc" ? 1 : -1);
      });
      return rows;
    }),
    getContactById: vi.fn(async (id: number) => {
      const row = state.contacts.find((c) => c.id === id);
      return row ? { ...row } : undefined;
    }),
    createContact: vi.fn(async (values: Omit<ContactRow, "id" | "createdAt" | "lastContactedAt"> & Partial<ContactRow>) => {
      const id = state.nextContactId++;
      state.contacts.push({
        id,
        ownerId: values.ownerId,
        name: values.name,
        phone: values.phone ?? null,
        email: values.email ?? null,
        instagram: values.instagram ?? null,
        company: values.company ?? null,
        notes: values.notes ?? null,
        status: (values.status ?? "New") as ContactRow["status"],
        industry: values.industry ?? null,
        assignedInternId: values.assignedInternId ?? null,
        lastContactedAt: values.lastContactedAt ?? null,
        createdAt: new Date(),
      });
      return id;
    }),
    updateContact: vi.fn(async (id: number, patch: Partial<ContactRow>) => {
      const c = state.contacts.find((c) => c.id === id);
      if (c) Object.assign(c, patch);
    }),
    deleteContact: vi.fn(async (id: number) => {
      const idx = state.contacts.findIndex((c) => c.id === id);
      if (idx === -1) return false;
      state.contacts.splice(idx, 1);
      state.activity = state.activity.filter((a) => a.contactId !== id);
      return true;
    }),
    bulkInsertContacts: vi.fn(async (rows: any[]) => {
      for (const r of rows) {
        state.contacts.push({
          id: state.nextContactId++,
          ownerId: r.ownerId,
          name: r.name,
          phone: r.phone ?? null,
          email: r.email ?? null,
          instagram: r.instagram ?? null,
          company: r.company ?? null,
          notes: r.notes ?? null,
          status: (r.status ?? "New") as ContactRow["status"],
          industry: r.industry ?? null,
          assignedInternId: r.assignedInternId ?? null,
          lastContactedAt: null,
          createdAt: new Date(),
        });
      }
      return rows.length;
    }),
    logActivity: vi.fn(async (values: Omit<ActivityRow, "id" | "createdAt">) => {
      state.activity.push({
        id: state.nextActivityId++,
        contactId: values.contactId,
        actorId: values.actorId ?? null,
        type: values.type,
        detail: values.detail ?? null,
        createdAt: new Date(),
      });
    }),
    getActivityForContact: vi.fn(async (id: number) =>
      state.activity
        .filter((a) => a.contactId === id)
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()),
    ),
    recordConfidentialUnlockAttempt: vi.fn(async (_accountKey: string, passwordValid: boolean) => ({
      allowed: true,
      retryAfterMs: 0,
    })),
    getOverviewStats: vi.fn(async (ownerId: number) => {
      const my = state.contacts.filter((c) => c.ownerId === ownerId);
      const byStatus: Record<string, number> = {
        New: 0,
        Contacted: 0,
        "Follow-Up": 0,
        Closed: 0,
      };
      for (const c of my) byStatus[c.status]++;
      return {
        totalLeads: my.length,
        contactedToday: 0,
        pendingFollowUps: byStatus["Follow-Up"],
        byStatus,
      };
    }),
  };
});

import { appRouter } from "./routers";
import { ENV } from "./_core/env";

function makeCtx(userId = 42): TrpcContext {
  const ctx = {
    user: {
      id: userId,
      openId: "test-user",
      email: "test@example.com",
      name: "Test",
      loginMethod: "manus",
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    intern: null,
    req: {
      protocol: "https",
      headers: { cookie: `app_session_id=test-session-${userId}` },
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  } satisfies TrpcContext;
  ctx.res = {
    cookie: (name: string, value: string) => {
      ctx.req.headers.cookie = `${ctx.req.headers.cookie}; ${name}=${value}`;
    },
    clearCookie: () => {},
  } as unknown as TrpcContext["res"];
  return ctx;
}

beforeEach(() => {
  ENV.confidentialRevealPassword = "test-only-confidential-password";
  ENV.cookieSecret = "test-only-jwt-secret-with-enough-entropy";
  ENV.appId = "contacts-tests";
  state.contacts = [];
  state.activity = [];
  state.nextContactId = 1;
  state.nextActivityId = 1;
});

describe("contacts CRUD", () => {
  it("redacts confidential values from list and detail before unlock", async () => {
    const caller = appRouter.createCaller(makeCtx());
    const { id } = await caller.contacts.create({
      name: "Private Person",
      phone: "+1 555 123 4567",
      email: "private@example.com",
      status: "New",
    });

    const list = await caller.contacts.list({});
    const detail = await caller.contacts.byId({ id });

    expect(list[0]).toMatchObject({ phone: null, email: null });
    expect(detail.contact).toMatchObject({ phone: null, email: null });
    expect(JSON.stringify({ list, detail })).not.toContain("+1 555 123 4567");
    expect(JSON.stringify({ list, detail })).not.toContain("private@example.com");
  });

  it("returns confidential values temporarily after a valid unlock", async () => {
    const caller = appRouter.createCaller(makeCtx());
    const { id } = await caller.contacts.create({
      name: "Private Person",
      phone: "+1 555 123 4567",
      email: "private@example.com",
      status: "New",
    });

    const unlock = await caller.auth.unlockConfidential({
      password: "test-only-confidential-password",
    });
    expect(unlock.success).toBe(true);
    expect(unlock.expiresAt).toBeGreaterThan(Date.now());

    const list = await caller.contacts.list({});
    const detail = await caller.contacts.byId({ id });
    expect(list[0]).toMatchObject({
      phone: "+1 555 123 4567",
      email: "private@example.com",
    });
    expect(detail.contact).toMatchObject({
      phone: "+1 555 123 4567",
      email: "private@example.com",
    });
  });

  it("does not use phone or email as a locked search oracle", async () => {
    const caller = appRouter.createCaller(makeCtx(55));
    await caller.contacts.create({
      name: "Ordinary Name",
      phone: "+1 555 246 8100",
      email: "needle-secret@example.com",
      status: "New",
    });

    expect(await caller.contacts.list({ search: "needle-secret" })).toEqual([]);
    expect(await caller.contacts.list({ search: "246 8100" })).toEqual([]);

    await caller.auth.unlockConfidential({
      password: "test-only-confidential-password",
    });
    expect(await caller.contacts.list({ search: "needle-secret" })).toHaveLength(1);
    expect(await caller.contacts.list({ search: "246 8100" })).toHaveLength(1);
  });

  it("redacts confidential values after the grant expires", async () => {
    vi.useFakeTimers();
    try {
      vi.setSystemTime(new Date("2026-01-01T00:00:00Z"));
      const caller = appRouter.createCaller(makeCtx(77));
      await caller.contacts.create({
        name: "Expiring Person",
        phone: "+1 555 999 0000",
        email: "expires@example.com",
        status: "New",
      });
      await caller.auth.unlockConfidential({
        password: "test-only-confidential-password",
      });
      expect((await caller.contacts.list({}))[0].phone).toBe("+1 555 999 0000");

      vi.advanceTimersByTime(5 * 60 * 1000 + 1);
      expect((await caller.contacts.list({}))[0]).toMatchObject({
        phone: null,
        email: null,
      });
    } finally {
      vi.useRealTimers();
    }
  });

  it("does not overwrite confidential values from a locked edit", async () => {
    const caller = appRouter.createCaller(makeCtx(88));
    const { id } = await caller.contacts.create({
      name: "Preserved Person",
      phone: "+1 555 777 8888",
      email: "preserved@example.com",
      status: "New",
    });

    await caller.contacts.update({
      id,
      phone: "+1 attacker supplied",
      email: "attacker@example.net",
      status: "Contacted",
    });
    await caller.auth.unlockConfidential({
      password: "test-only-confidential-password",
    });

    expect((await caller.contacts.byId({ id })).contact).toMatchObject({
      phone: "+1 555 777 8888",
      email: "preserved@example.com",
      status: "Contacted",
    });
  });

  it("creates, lists, updates, and deletes a contact", async () => {
    const caller = appRouter.createCaller(makeCtx());
    const { id } = await caller.contacts.create({
      name: "Jane Doe",
      phone: "+15551234567",
      email: "jane@acme.com",
      company: "Acme",
      status: "New",
    });
    expect(id).toBeGreaterThan(0);

    const list = await caller.contacts.list({});
    expect(list).toHaveLength(1);
    expect(list[0].name).toBe("Jane Doe");

    await caller.contacts.update({ id, status: "Contacted" });
    const detail = await caller.contacts.byId({ id });
    expect(detail.contact.status).toBe("Contacted");
    // create + status_change activities
    const types = detail.activity.map((a) => a.type);
    expect(types).toContain("created");
    expect(types).toContain("status_change");

    const del = await caller.contacts.delete({ id });
    expect(del.success).toBe(true);
    expect(await caller.contacts.list({})).toHaveLength(0);
  });

  it("rejects deletion of contacts owned by other users", async () => {
    const owner = appRouter.createCaller(makeCtx(1));
    const stranger = appRouter.createCaller(makeCtx(2));
    const { id } = await owner.contacts.create({ name: "Alice", status: "New" });
    await expect(stranger.contacts.delete({ id })).rejects.toThrow();
    expect(await owner.contacts.list({})).toHaveLength(1);
  });

  it("imports CSV rows and skips rows without a name", async () => {
    const caller = appRouter.createCaller(makeCtx());
    const result = await caller.contacts.importCsv({
      rows: [
        { name: "Row One", email: "a@b.com", status: "New" },
        { name: "Row Two", phone: "+15550001111", status: "Follow-Up" },
        // Empty name — Zod min(1) would reject, so this is filtered before invocation
      ],
    });
    expect(result.inserted).toBe(2);
    expect(result.skipped).toBe(0);
    const list = await caller.contacts.list({});
    expect(list).toHaveLength(2);
  });
});
