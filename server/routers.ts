import { COOKIE_NAME } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import {
  bulkInsertContacts,
  createContact,
  deleteContact,
  getActivityForContact,
  getContactById,
  getOverviewStats,
  getUserByOpenId,
  listContacts,
  logActivity,
  updateContact,
  type ContactSortField,
  type ContactStatus,
} from "./db";
import { ENV } from "./_core/env";

const STATUS = ["New", "Contacted", "Follow-Up", "Closed"] as const;
const STATUS_FILTER = ["All", ...STATUS] as const;
const SORT_FIELDS = ["name", "status", "lastContactedAt", "createdAt"] as const;
const ACTIVITY_TYPES = ["call", "text", "note", "status_change", "created"] as const;

// Confidential reveal password — kept exactly as the user requested.
const CONFIDENTIAL_PASSWORD = "imsasucks";

const contactInput = z.object({
  name: z.string().min(1).max(200),
  phone: z.string().max(40).optional().nullable(),
  email: z.string().max(320).optional().nullable(),
  company: z.string().max(200).optional().nullable(),
  notes: z.string().optional().nullable(),
  status: z.enum(STATUS).default("New"),
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
    /**
     * Verifies the confidential reveal password.
     * Returns success=true when the password matches exactly; the frontend
     * uses this to unlock confidential phone/email fields for the session.
     */
    unlockConfidential: publicProcedure
      .input(z.object({ password: z.string() }))
      .mutation(({ input }) => {
        const ok = input.password === CONFIDENTIAL_PASSWORD;
        return { success: ok } as const;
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
          })
          .optional(),
      )
      .query(({ input }) =>
        listContacts({
          search: input?.search,
          status: input?.status,
          sortBy: input?.sortBy as ContactSortField | undefined,
          sortDir: input?.sortDir,
        }),
      ),

    byId: protectedProcedure
      .input(z.object({ id: z.number().int().positive() }))
      .query(async ({ input }) => {
        const contact = await getContactById(input.id);
        if (!contact) throw new TRPCError({ code: "NOT_FOUND" });
        const activity = await getActivityForContact(contact.id);
        return { contact, activity };
      }),

    create: protectedProcedure
      .input(contactInput)
      .mutation(async ({ ctx, input }) => {
        const id = await createContact({
          ownerId: ctx.user.id,
          name: input.name,
          phone: input.phone ?? null,
          email: input.email ?? null,
          company: input.company ?? null,
          notes: input.notes ?? null,
          status: input.status as ContactStatus,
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

        const patch: Record<string, unknown> = {};
        for (const [k, v] of Object.entries(values)) {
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
      .mutation(async ({ input }) => {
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

        // For call/text we mark the contact as Contacted (unless already Closed)
        // and bump lastContactedAt.
        if (input.type === "call" || input.type === "text") {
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
            company: r.company?.trim() || null,
            notes: r.notes?.trim() || null,
            status: (r.status ?? "New") as ContactStatus,
          })),
        );
        return { inserted, skipped: input.rows.length - valid.length };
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
