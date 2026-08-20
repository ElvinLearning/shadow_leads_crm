import { COOKIE_NAME, INDUSTRIES } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { hashPassword, verifyPassword } from "./_core/password";
import { sdk } from "./_core/sdk";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, internProcedure, protectedProcedure, publicProcedure, router } from "./_core/trpc";
import {
  bulkInsertContacts,
  createContact,
  createIntern,
  deleteContact,
  getActivityForContact,
  getContactById,
  getOverviewStats,
  getInternByEmail,
  getInternById,
  listInterns,
  updateIntern,
  getUserByOpenId,
  listContacts,
  logActivity,
  recordConfidentialUnlockAttempt,
  updateContact,
  type ContactSortField,
  type ContactStatus,
} from "./db";
import { ENV } from "./_core/env";
import {
  CONFIDENTIAL_PASSWORD_MAX_LENGTH,
  clearConfidentialAccessCookie,
  confidentialAccountKey,
  confidentialPasswordMatches,
  hasConfidentialGrant,
  issueConfidentialGrant,
  redactConfidentialFields,
} from "./_core/confidentialAccess";

const STATUS = ["New", "Contacted", "Follow-Up", "Closed"] as const;
const STATUS_FILTER = ["All", ...STATUS] as const;
const SORT_FIELDS = ["name", "status", "lastContactedAt", "createdAt"] as const;
const ACTIVITY_TYPES = ["call", "text", "dm", "email", "note", "status_change", "created"] as const;
// Reaching out via any of these channels marks a contact as "Contacted".
const OUTREACH_TYPES = new Set(["call", "text", "dm", "email"]);

const INDUSTRY_VALUES = INDUSTRIES as unknown as [string, ...string[]];

const contactInput = z.object({
  name: z.string().min(1).max(200),
  phone: z.string().max(40).optional().nullable(),
  email: z.string().max(320).optional().nullable(),
  instagram: z.string().max(100).optional().nullable(),
  company: z.string().max(200).optional().nullable(),
  notes: z.string().optional().nullable(),
  status: z.enum(STATUS).default("New"),
  industry: z.enum(INDUSTRY_VALUES).optional().nullable(),
  assignedInternId: z.number().int().positive().optional().nullable(),
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => {
      if (!opts.ctx.user) return null;
      const intern = opts.ctx.intern;
      if (intern) {
        return {
          ...opts.ctx.user,
          isIntern: true as const,
          mustChangePassword: intern.mustChangePassword === 1,
          assignedIndustries: intern.assignedIndustries
            ? (JSON.parse(intern.assignedIndustries) as string[])
            : ([] as string[]),
          languages: intern.languages
            ? (JSON.parse(intern.languages) as string[])
            : ([] as string[]),
        };
      }
      return { ...opts.ctx.user, isIntern: false as const };
    }),
    logout: publicProcedure.mutation(({ ctx }) => {
      clearConfidentialAccessCookie(ctx.req, ctx.res);
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
    /**
     * Verifies the confidential reveal password.
     * Returns success=true when the password matches exactly; the frontend
     * uses this to unlock confidential phone/email fields for the session.
     */
    lockConfidential: protectedProcedure.mutation(({ ctx }) => {
      clearConfidentialAccessCookie(ctx.req, ctx.res);
      return { success: true } as const;
    }),
    unlockConfidential: protectedProcedure
      .input(z.object({ password: z.string().max(CONFIDENTIAL_PASSWORD_MAX_LENGTH) }))
      .mutation(async ({ ctx, input }) => {
        const passwordValid = confidentialPasswordMatches(
          input.password,
          ENV.confidentialRevealPassword,
        );
        let throttle;
        try {
          throttle = await recordConfidentialUnlockAttempt(
            confidentialAccountKey(ctx.user.id, ctx.intern?.id),
            passwordValid,
            Date.now(),
          );
        } catch {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Confidential access is temporarily unavailable.",
          });
        }
        if (!throttle.allowed) {
          throw new TRPCError({
            code: "TOO_MANY_REQUESTS",
            message: `Too many attempts. Try again in ${Math.ceil(throttle.retryAfterMs / 1000)} seconds.`,
          });
        }
        if (!passwordValid) return { success: false, expiresAt: null } as const;
        const expiresAt = await issueConfidentialGrant(
          ctx.req,
          ctx.res,
          confidentialAccountKey(ctx.user.id, ctx.intern?.id),
        );
        if (!expiresAt) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Confidential access is temporarily unavailable.",
          });
        }
        return expiresAt
          ? ({ success: true, expiresAt } as const)
          : ({ success: false, expiresAt: null } as const);
      }),
  }),

  stats: router({
    overview: protectedProcedure.query(() => getOverviewStats()),
  }),

  contacts: router({
    list: protectedProcedure
      .input(
        z
          .object({
            search: z.string().optional(),
            status: z.enum(STATUS_FILTER).optional(),
            sortBy: z.enum(SORT_FIELDS).optional(),
            sortDir: z.enum(["asc", "desc"]).optional(),
            industry: z.string().optional(),
          })
          .optional(),
      )
      .query(async ({ ctx, input }) => {
        const hasGrant = await hasConfidentialGrant(
          ctx.req,
          confidentialAccountKey(ctx.user.id, ctx.intern?.id),
        );
        const contacts = await listContacts({
          search: input?.search,
          status: input?.status,
          sortBy: input?.sortBy as ContactSortField | undefined,
          sortDir: input?.sortDir,
          industry: input?.industry,
          // Interns only see their own assigned leads
          assignedInternId: ctx.intern ? ctx.intern.id : undefined,
          includeConfidentialSearch: hasGrant,
        });
        return hasGrant ? contacts : contacts.map(redactConfidentialFields);
      }),

    byId: protectedProcedure
      .input(z.object({ id: z.number().int().positive() }))
      .query(async ({ ctx, input }) => {
        const contact = await getContactById(input.id);
        if (!contact) throw new TRPCError({ code: "NOT_FOUND" });
        // Interns can only view their own assigned contacts
        if (ctx.intern && contact.assignedInternId !== ctx.intern.id) {
          throw new TRPCError({ code: "FORBIDDEN" });
        }
        const activity = await getActivityForContact(contact.id);
        return {
          contact: (await hasConfidentialGrant(
            ctx.req,
            confidentialAccountKey(ctx.user.id, ctx.intern?.id),
          ))
            ? contact
            : redactConfidentialFields(contact),
          activity,
        };
      }),

    create: protectedProcedure
      .input(contactInput)
      .mutation(async ({ ctx, input }) => {
        const id = await createContact({
          ownerId: ctx.user.id,
          name: input.name,
          phone: input.phone ?? null,
          email: input.email ?? null,
          instagram: input.instagram ?? null,
          company: input.company ?? null,
          notes: input.notes ?? null,
          status: input.status as ContactStatus,
          industry: input.industry ?? null,
          assignedInternId: input.assignedInternId ?? null,
        });
        await logActivity({
          contactId: id,
          actorId: ctx.user.id,
          type: "created",
          detail: `Contact created with status ${input.status}.`,
        });
        return { id };
      }),

    update: protectedProcedure
      .input(
        contactInput.partial().extend({ id: z.number().int().positive() }),
      )
      .mutation(async ({ ctx, input }) => {
        const { id, ...values } = input;
        const existing = await getContactById(id);
        if (!existing) throw new TRPCError({ code: "NOT_FOUND" });
        if (ctx.intern && existing.assignedInternId !== ctx.intern.id) {
          throw new TRPCError({ code: "FORBIDDEN" });
        }

        const patch: Record<string, unknown> = {};
        const mayUpdateConfidential = await hasConfidentialGrant(
          ctx.req,
          confidentialAccountKey(ctx.user.id, ctx.intern?.id),
        );
        for (const [k, v] of Object.entries(values)) {
          if ((k === "phone" || k === "email") && !mayUpdateConfidential) {
            continue;
          }
          if (v !== undefined) patch[k] = v;
        }
        await updateContact(id, patch);

        if (values.status && values.status !== existing.status) {
          await logActivity({
            contactId: id,
            actorId: ctx.user.id,
            type: "status_change",
            detail: `Status changed from ${existing.status} to ${values.status}.`,
          });
        }

        return { success: true };
      }),

    delete: protectedProcedure
      .input(z.object({ id: z.number().int().positive() }))
      .mutation(async ({ ctx, input }) => {
        const existing = await getContactById(input.id);
        if (!existing) throw new TRPCError({ code: "NOT_FOUND" });
        // Ownership scoping: a non-admin may only delete their own leads.
        // Admins manage the shared roster and may delete any.
        const isAdmin = ctx.user.role === "admin";
        if (!isAdmin && existing.ownerId !== ctx.user.id) {
          throw new TRPCError({ code: "FORBIDDEN" });
        }
        const ok = await deleteContact(input.id);
        if (!ok) throw new TRPCError({ code: "NOT_FOUND" });
        return { success: true };
      }),

    logActivity: protectedProcedure
      .input(
        z.object({
          contactId: z.number().int().positive(),
          type: z.enum(ACTIVITY_TYPES),
          detail: z.string().max(2000).optional(),
        }),
      )
      .mutation(async ({ ctx, input }) => {
        const contact = await getContactById(input.contactId);
        if (!contact) throw new TRPCError({ code: "NOT_FOUND" });

        await logActivity({
          contactId: input.contactId,
          actorId: ctx.user.id,
          type: input.type,
          detail: input.detail ?? null,
        });

        // Any outreach (call / text / DM / email) marks the contact as
        // Contacted (unless already Closed) and bumps lastContactedAt.
        if (OUTREACH_TYPES.has(input.type)) {
          const nextStatus =
            contact.status === "Closed" ? contact.status : "Contacted";
          await updateContact(input.contactId, {
            lastContactedAt: new Date(),
            status: nextStatus as ContactStatus,
          });
          if (nextStatus !== contact.status) {
            await logActivity({
              contactId: input.contactId,
              actorId: ctx.user.id,
              type: "status_change",
              detail: `Status changed from ${contact.status} to ${nextStatus}.`,
            });
          }
        }

        return { success: true };
      }),

    importCsv: protectedProcedure
      .input(
        z.object({
          rows: z
            .array(
              z.object({
                name: z.string().min(1).max(200),
                phone: z.string().max(40).optional(),
                email: z.string().max(320).optional(),
                instagram: z.string().max(100).optional(),
                company: z.string().max(200).optional(),
                notes: z.string().optional(),
                status: z.enum(STATUS).optional(),
              }),
            )
            .max(5000),
        }),
      )
      .mutation(async ({ ctx, input }) => {
        const valid = input.rows.filter((r) => r.name.trim().length > 0);
        if (valid.length === 0) return { inserted: 0, skipped: input.rows.length };
        const inserted = await bulkInsertContacts(
          valid.map((r) => ({
            ownerId: ctx.user.id,
            name: r.name.trim(),
            phone: r.phone?.trim() || null,
            email: r.email?.trim() || null,
            instagram: r.instagram?.trim() || null,
            company: r.company?.trim() || null,
            notes: r.notes?.trim() || null,
            status: (r.status ?? "New") as ContactStatus,
          })),
        );
        return { inserted, skipped: input.rows.length - valid.length };
      }),
  }),

  interns: router({
    /** Public: email + password login for interns. Sets session cookie on success. */
    login: publicProcedure
      .input(z.object({ email: z.string().email(), password: z.string().min(1) }))
      .mutation(async ({ ctx, input }) => {
        const intern = await getInternByEmail(input.email.toLowerCase().trim());
        if (!intern || !intern.isActive) {
          throw new TRPCError({ code: "UNAUTHORIZED", message: "Invalid credentials" });
        }
        const ok = await verifyPassword(input.password, intern.passwordHash);
        if (!ok) {
          throw new TRPCError({ code: "UNAUTHORIZED", message: "Invalid credentials" });
        }
        const token = await sdk.signInternSession(intern.id, intern.name);
        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(COOKIE_NAME, token, cookieOptions);
        return {
          success: true,
          mustChangePassword: intern.mustChangePassword === 1,
        } as const;
      }),

    /** Change the intern's own password (required on first login). */
    changePassword: internProcedure
      .input(z.object({ newPassword: z.string().min(8).max(100) }))
      .mutation(async ({ ctx, input }) => {
        const hash = await hashPassword(input.newPassword);
        await updateIntern(ctx.intern.id, {
          passwordHash: hash,
          mustChangePassword: 0,
        });
        return { success: true } as const;
      }),

    /** Admin: create a new intern account. Returns the intern id. */
    create: adminProcedure
      .input(
        z.object({
          name: z.string().min(1).max(200),
          email: z.string().email().max(320),
          tempPassword: z.string().min(6).max(100),
          assignedIndustries: z.array(z.enum(INDUSTRY_VALUES)).optional(),
          languages: z.array(z.string().max(50)).optional(),
        }),
      )
      .mutation(async ({ input }) => {
        const existing = await getInternByEmail(input.email.toLowerCase().trim());
        if (existing) {
          throw new TRPCError({ code: "CONFLICT", message: "An intern with that email already exists" });
        }
        const passwordHash = await hashPassword(input.tempPassword);
        const id = await createIntern({
          name: input.name.trim(),
          email: input.email.toLowerCase().trim(),
          passwordHash,
          mustChangePassword: 1,
          assignedIndustries: input.assignedIndustries?.length
            ? JSON.stringify(input.assignedIndustries)
            : null,
          languages: input.languages?.length
            ? JSON.stringify(input.languages)
            : null,
          isActive: 1,
        });
        return { id } as const;
      }),

    /** Admin: list all interns. */
    list: adminProcedure.query(async () => {
      const rows = await listInterns();
      return rows.map((i) => ({
        ...i,
        mustChangePassword: i.mustChangePassword === 1,
        isActive: i.isActive === 1,
        assignedIndustries: i.assignedIndustries ? (JSON.parse(i.assignedIndustries) as string[]) : [],
        languages: i.languages ? (JSON.parse(i.languages) as string[]) : [],
      }));
    }),

    /** Admin: update intern details (industries, languages, active status). */
    update: adminProcedure
      .input(
        z.object({
          id: z.number().int().positive(),
          name: z.string().min(1).max(200).optional(),
          assignedIndustries: z.array(z.enum(INDUSTRY_VALUES)).optional(),
          languages: z.array(z.string().max(50)).optional(),
          isActive: z.boolean().optional(),
        }),
      )
      .mutation(async ({ input }) => {
        const { id, ...values } = input;
        const patch: Record<string, unknown> = {};
        if (values.name !== undefined) patch.name = values.name.trim();
        if (values.assignedIndustries !== undefined)
          patch.assignedIndustries = JSON.stringify(values.assignedIndustries);
        if (values.languages !== undefined)
          patch.languages = JSON.stringify(values.languages);
        if (values.isActive !== undefined)
          patch.isActive = values.isActive ? 1 : 0;
        await updateIntern(id, patch as Parameters<typeof updateIntern>[1]);
        return { success: true } as const;
      }),

    /** Admin: reset an intern's password to a new temp password. */
    resetPassword: adminProcedure
      .input(z.object({ id: z.number().int().positive(), tempPassword: z.string().min(6).max(100) }))
      .mutation(async ({ input }) => {
        const hash = await hashPassword(input.tempPassword);
        await updateIntern(input.id, { passwordHash: hash, mustChangePassword: 1 });
        return { success: true } as const;
      }),
  }),

  leads: router({
    /**
     * Public endpoint called by the cozydigital.org website lead capture form.
     * Saves the lead under the app owner's account so it appears in the CRM.
     */
    capture: publicProcedure
      .input(
        z.object({
          name: z.string().min(1).max(200),
          email: z.string().email().max(320),
          phone: z.string().max(40).optional(),
          company: z.string().max(200).optional(),
          howGettingClients: z.string().max(200).optional(),
          onlinePresenceSatisfaction: z.string().max(200).optional(),
          leadsPerMonth: z.string().max(200).optional(),
        }),
      )
      .mutation(async ({ input }) => {
        const owner = await getUserByOpenId(ENV.ownerOpenId);
        if (!owner) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        const qualLines = [
          input.howGettingClients && `How getting clients: ${input.howGettingClients}`,
          input.onlinePresenceSatisfaction && `Online presence satisfaction: ${input.onlinePresenceSatisfaction}`,
          input.leadsPerMonth && `Leads/month: ${input.leadsPerMonth}`,
        ].filter(Boolean);

        const notes = `[Website lead]\n${qualLines.join("\n")}`;

        const id = await createContact({
          ownerId: owner.id,
          name: input.name.trim(),
          email: input.email.trim(),
          phone: input.phone?.trim() || null,
          company: input.company?.trim() || null,
          notes,
          status: "New",
        });

        await logActivity({
          contactId: id,
          actorId: owner.id,
          type: "created",
          detail: "Lead captured via cozydigital.org website form.",
        });

        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
