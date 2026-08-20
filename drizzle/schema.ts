import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, tinyint } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Lead / contact records owned by a user.
 * Status pipeline labels are exactly: New, Contacted, Follow-Up, Closed.
 */
export const contacts = mysqlTable("contacts", {
  id: int("id").autoincrement().primaryKey(),
  ownerId: int("ownerId").notNull(),
  name: varchar("name", { length: 200 }).notNull(),
  phone: varchar("phone", { length: 40 }),
  email: varchar("email", { length: 320 }),
  // Instagram handle (stored without the leading @). Primary outreach channel
  // now that the team leads with DMs and email rather than cold calls.
  instagram: varchar("instagram", { length: 100 }),
  company: varchar("company", { length: 200 }),
  notes: text("notes"),
  status: mysqlEnum("status", ["New", "Contacted", "Follow-Up", "Closed"]).default("New").notNull(),
  industry: varchar("industry", { length: 100 }),
  assignedInternId: int("assignedInternId"),
  lastContactedAt: timestamp("lastContactedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Contact = typeof contacts.$inferSelect;
export type InsertContact = typeof contacts.$inferInsert;

/**
 * Activity log entries for a given contact: call, text, note, status_change.
 */
export const activityLogs = mysqlTable("activity_logs", {
  id: int("id").autoincrement().primaryKey(),
  contactId: int("contactId").notNull(),
  actorId: int("actorId").notNull(),
  type: mysqlEnum("type", ["call", "text", "dm", "email", "note", "status_change", "created"]).notNull(),
  detail: text("detail"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ActivityLog = typeof activityLogs.$inferSelect;
export type InsertActivityLog = typeof activityLogs.$inferInsert;

/**
 * Intern accounts — email+password login, scoped to assigned industries.
 * mustChangePassword=1 forces a password reset on first login.
 * assignedIndustries and languages are stored as JSON arrays.
 */
export const interns = mysqlTable("interns", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  passwordHash: varchar("passwordHash", { length: 300 }).notNull(),
  mustChangePassword: tinyint("mustChangePassword").default(1).notNull(),
  assignedIndustries: text("assignedIndustries"),
  languages: text("languages"),
  isActive: tinyint("isActive").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Intern = typeof interns.$inferSelect;
export type InsertIntern = typeof interns.$inferInsert;

/** Durable, per-account confidential unlock throttle shared by all instances. */
export const confidentialUnlockThrottles = mysqlTable("confidential_unlock_throttles", {
  accountKey: varchar("accountKey", { length: 191 }).primaryKey(),
  failureCount: int("failureCount").default(0).notNull(),
  windowStartedAt: timestamp("windowStartedAt", { fsp: 3 }).notNull(),
  lockedUntil: timestamp("lockedUntil", { fsp: 3 }),
  updatedAt: timestamp("updatedAt", { fsp: 3 }).defaultNow().onUpdateNow().notNull(),
});
