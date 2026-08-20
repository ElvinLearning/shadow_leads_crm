import { and, asc, desc, eq, like, or, sql, gte, lt } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  contacts,
  activityLogs,
  interns,
  InsertContact,
  InsertActivityLog,
  InsertIntern,
  Intern,
  confidentialUnlockThrottles,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

let _schemaEnsured: Promise<void> | null = null;

/**
 * Idempotently brings the live database up to the columns/enums the current
 * code needs, so a deploy that hasn't run `pnpm db:push` still works instead of
 * 500-ing on a missing column. Safe to call on every boot: it inspects
 * information_schema and only issues DDL when something is actually missing.
 *
 * Covers migration 0003 (contacts.instagram + the dm/email activity types).
 */
export async function ensureSchema(): Promise<void> {
  if (_schemaEnsured) return _schemaEnsured;
  _schemaEnsured = (async () => {
    const db = await getDb();
    if (!db) return;
    try {
      // contacts.instagram — MySQL has no reliable ADD COLUMN IF NOT EXISTS,
      // so guard on information_schema.
      const igCol = (await db.execute(
        sql`SELECT COLUMN_NAME FROM information_schema.COLUMNS
            WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'contacts'
              AND COLUMN_NAME = 'instagram' LIMIT 1`,
      )) as unknown as [Array<Record<string, unknown>>];
      const igRows = Array.isArray(igCol) ? igCol[0] : [];
      if (!igRows || igRows.length === 0) {
        await db.execute(
          sql`ALTER TABLE contacts ADD COLUMN instagram varchar(100)`,
        );
        console.log("[schema] added contacts.instagram");
      }

      // activity_logs.type — widen the enum to include dm/email if needed.
      const typeCol = (await db.execute(
        sql`SELECT COLUMN_TYPE FROM information_schema.COLUMNS
            WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'activity_logs'
              AND COLUMN_NAME = 'type' LIMIT 1`,
      )) as unknown as [Array<Record<string, unknown>>];
      const colType = String(
        (Array.isArray(typeCol) ? typeCol[0]?.[0]?.COLUMN_TYPE : "") ?? "",
      );
      if (colType && (!colType.includes("'dm'") || !colType.includes("'email'"))) {
        await db.execute(
          sql`ALTER TABLE activity_logs MODIFY COLUMN type
              enum('call','text','dm','email','note','status_change','created') NOT NULL`,
        );
        console.log("[schema] widened activity_logs.type enum (dm/email)");
      }
    } catch (err) {
      // Never let a schema check take down boot — log and continue.
      console.warn("[schema] ensureSchema skipped:", err);
    }
  })();
  return _schemaEnsured;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = { openId: user.openId };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({ set: updateSet });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ==========================================================================
// Interns
// ==========================================================================

export async function createIntern(values: InsertIntern): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("DB unavailable");
  const result = await db.insert(interns).values(values);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const insertId = (result as any)[0]?.insertId ?? (result as any).insertId;
  return Number(insertId);
}

export async function getInternByEmail(email: string): Promise<Intern | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const rows = await db.select().from(interns).where(eq(interns.email, email)).limit(1);
  return rows[0];
}

export async function getInternById(id: number): Promise<Intern | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const rows = await db.select().from(interns).where(eq(interns.id, id)).limit(1);
  return rows[0];
}

export async function listInterns(): Promise<Intern[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(interns).orderBy(asc(interns.name));
}

export async function updateIntern(id: number, values: Partial<InsertIntern>): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("DB unavailable");
  await db.update(interns).set(values).where(eq(interns.id, id));
}

export type ConfidentialUnlockAttemptResult = {
  allowed: boolean;
  retryAfterMs: number;
};

/** Atomically adjudicates an unlock attempt against shared per-account state. */
export async function recordConfidentialUnlockAttempt(
  accountKey: string,
  passwordValid: boolean,
  now = Date.now(),
): Promise<ConfidentialUnlockAttemptResult> {
  const db = await getDb();
  if (!db) throw new Error("DB unavailable for confidential unlock throttle");
  const nowDate = new Date(now);

  return db.transaction(async (tx) => {
    await tx
      .insert(confidentialUnlockThrottles)
      .values({
        accountKey,
        failureCount: 0,
        windowStartedAt: nowDate,
        lockedUntil: null,
      })
      .onDuplicateKeyUpdate({
        set: { accountKey: sql`${confidentialUnlockThrottles.accountKey}` },
      });

    const [state] = await tx
      .select()
      .from(confidentialUnlockThrottles)
      .where(eq(confidentialUnlockThrottles.accountKey, accountKey))
      .limit(1)
      .for("update");
    if (!state) throw new Error("Confidential unlock throttle row unavailable");

    const lockedUntilMs = state.lockedUntil?.getTime() ?? 0;
    if (lockedUntilMs > now) {
      return { allowed: false, retryAfterMs: lockedUntilMs - now };
    }

    if (passwordValid) {
      await tx
        .delete(confidentialUnlockThrottles)
        .where(eq(confidentialUnlockThrottles.accountKey, accountKey));
      return { allowed: true, retryAfterMs: 0 };
    }

    const windowExpired =
      now - state.windowStartedAt.getTime() >= 15 * 60 * 1000;
    const failureCount = windowExpired ? 1 : state.failureCount + 1;
    const lockedUntil =
      failureCount >= 5 ? new Date(now + 15 * 60 * 1000) : null;
    await tx
      .update(confidentialUnlockThrottles)
      .set({
        failureCount,
        windowStartedAt: windowExpired ? nowDate : state.windowStartedAt,
        lockedUntil,
      })
      .where(eq(confidentialUnlockThrottles.accountKey, accountKey));
    // The threshold-triggering attempt receives the same generic invalid result;
    // subsequent serialized attempts receive TOO_MANY_REQUESTS.
    return { allowed: true, retryAfterMs: 0 };
  });
}

// ==========================================================================
// Contacts
// ==========================================================================

export type ContactStatus = "New" | "Contacted" | "Follow-Up" | "Closed";
export type ContactSortField = "name" | "status" | "lastContactedAt" | "createdAt";

export async function listContacts(params: {
  search?: string;
  status?: ContactStatus | "All";
  sortBy?: ContactSortField;
  sortDir?: "asc" | "desc";
  industry?: string;
  assignedInternId?: number | null;
  includeConfidentialSearch?: boolean;
}) {
  const db = await getDb();
  if (!db) return [];

  const conds: ReturnType<typeof eq>[] = [];
  if (params.search && params.search.trim()) {
    const q = `%${params.search.trim()}%`;
    conds.push(
      or(
        like(contacts.name, q),
        like(contacts.instagram, q),
        like(contacts.company, q),
        ...(params.includeConfidentialSearch
          ? [like(contacts.email, q), like(contacts.phone, q)]
          : []),
      )!,
    );
  }
  if (params.status && params.status !== "All") {
    conds.push(eq(contacts.status, params.status));
  }
  if (params.industry) {
    conds.push(eq(contacts.industry, params.industry));
  }
  if (params.assignedInternId !== undefined && params.assignedInternId !== null) {
    conds.push(eq(contacts.assignedInternId, params.assignedInternId));
  }

  const sortBy = params.sortBy ?? "createdAt";
  const dir = params.sortDir ?? "desc";
  const sortCol =
    sortBy === "name"
      ? contacts.name
      : sortBy === "status"
        ? contacts.status
        : sortBy === "lastContactedAt"
          ? contacts.lastContactedAt
          : contacts.createdAt;

  const query = db.select().from(contacts);
  const ordered = query.orderBy(dir === "asc" ? asc(sortCol) : desc(sortCol));
  return conds.length > 0 ? ordered.where(and(...conds)) : ordered;
}

export async function getContactById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const rows = await db
    .select()
    .from(contacts)
    .where(eq(contacts.id, id))
    .limit(1);
  return rows[0];
}

export async function createContact(values: InsertContact) {
  const db = await getDb();
  if (!db) throw new Error("DB unavailable");
  const result = await db.insert(contacts).values(values);
  // mysql2 returns insertId on the first element
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const insertId = (result as any)[0]?.insertId ?? (result as any).insertId;
  return Number(insertId);
}

export async function updateContact(
  id: number,
  values: Partial<InsertContact>,
) {
  const db = await getDb();
  if (!db) throw new Error("DB unavailable");
  await db
    .update(contacts)
    .set(values)
    .where(eq(contacts.id, id));
}

export async function deleteContact(id: number) {
  const db = await getDb();
  if (!db) throw new Error("DB unavailable");
  const exists = await db
    .select({ id: contacts.id })
    .from(contacts)
    .where(eq(contacts.id, id))
    .limit(1);
  if (exists.length === 0) return false;
  await db.delete(activityLogs).where(eq(activityLogs.contactId, id));
  await db.delete(contacts).where(eq(contacts.id, id));
  return true;
}

export async function bulkInsertContacts(rows: InsertContact[]) {
  if (rows.length === 0) return 0;
  const db = await getDb();
  if (!db) throw new Error("DB unavailable");
  await db.insert(contacts).values(rows);
  return rows.length;
}

// ==========================================================================
// Activity log
// ==========================================================================

export async function logActivity(values: InsertActivityLog) {
  const db = await getDb();
  if (!db) throw new Error("DB unavailable");
  await db.insert(activityLogs).values(values);
}

export async function getActivityForContact(contactId: number) {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(activityLogs)
    .where(eq(activityLogs.contactId, contactId))
    .orderBy(desc(activityLogs.createdAt));
}

// ==========================================================================
// Stats
// ==========================================================================

export async function getOverviewStats() {
  const db = await getDb();
  if (!db) {
    return { totalLeads: 0, contactedToday: 0, pendingFollowUps: 0, byStatus: {} };
  }

  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  const startOfTomorrow = new Date(startOfDay);
  startOfTomorrow.setDate(startOfTomorrow.getDate() + 1);

  const [totalRow] = await db
    .select({ count: sql<number>`count(*)` })
    .from(contacts);

  const [contactedTodayRow] = await db
    .select({ count: sql<number>`count(distinct ${activityLogs.contactId})` })
    .from(activityLogs)
    .innerJoin(contacts, eq(contacts.id, activityLogs.contactId))
    .where(
      and(
        or(eq(activityLogs.type, "call"), eq(activityLogs.type, "text"))!,
        gte(activityLogs.createdAt, startOfDay),
        lt(activityLogs.createdAt, startOfTomorrow),
      ),
    );

  const [pendingFollowUpsRow] = await db
    .select({ count: sql<number>`count(*)` })
    .from(contacts)
    .where(eq(contacts.status, "Follow-Up"));

  const byStatusRows = await db
    .select({ status: contacts.status, count: sql<number>`count(*)` })
    .from(contacts)
    .groupBy(contacts.status);

  const byStatus: Record<string, number> = {
    New: 0,
    Contacted: 0,
    "Follow-Up": 0,
    Closed: 0,
  };
  for (const r of byStatusRows) {
    byStatus[r.status] = Number(r.count);
  }

  return {
    totalLeads: Number(totalRow?.count ?? 0),
    contactedToday: Number(contactedTodayRow?.count ?? 0),
    pendingFollowUps: Number(pendingFollowUpsRow?.count ?? 0),
    byStatus,
  };
}
