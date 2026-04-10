"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function clean(v: FormDataEntryValue | null) {
  return String(v ?? "").trim();
}

function appendContactedNote(existing?: string | null) {
  const stamp = `Contacted: ${new Date().toISOString()}`;
  const base = String(existing || "").trim();
  return base ? `${base}\n${stamp}` : stamp;
}

function isValidEmail(email?: string | null) {
  if (!email) return false;
  const e = String(email).trim().toLowerCase();
  if (e.length < 6 || e.length > 254) return false;
  if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(e)) return false;
  if (e.includes("..")) return false;

  const [local, domain] = e.split("@");
  if (!local || !domain) return false;
  if (local.startsWith(".") || local.endsWith(".")) return false;
  if (domain.startsWith("-") || domain.endsWith("-")) return false;

  const blockedDomains = new Set(["example.com", "test.com", "email.com", "domain.com"]);
  if (blockedDomains.has(domain)) return false;

  const labels = domain.split(".");
  if (labels.some((l) => !l || l.startsWith("-") || l.endsWith("-"))) return false;

  return true;
}

export async function createJob(formData: FormData) {
  const company = clean(formData.get("company"));
  const role = clean(formData.get("role"));
  const stage = clean(formData.get("stage")) || "applied";
  const location = clean(formData.get("location")) || null;
  const salary = clean(formData.get("salary")) || null;
  const link = clean(formData.get("link")) || null;
  const notes = clean(formData.get("notes")) || null;
  const description = clean(formData.get("description")) || null;
  const responsibilities = clean(formData.get("responsibilities")) || null;
  const requirements = clean(formData.get("requirements")) || null;

  if (!company || !role) return;

  const createPayload = {
    company,
    role,
    stage,
    location,
    salary,
    link,
    notes,
    description,
    responsibilities,
    requirements,
    source: "manual",
  };

  try {
    await prisma.jobApplication.create({ data: createPayload });
  } catch (error) {
    const msg = String(error);
    if (msg.includes("Unknown argument requirements")) {
      const { requirements: _ignored, ...fallback } = createPayload;
      await prisma.jobApplication.create({ data: fallback });
    } else {
      throw error;
    }
  }

  revalidatePath("/jobs");
  revalidatePath("/dashboard");
  revalidatePath("/inbox");
}

export async function updateJobStage(formData: FormData) {
  const id = clean(formData.get("id"));
  const stage = clean(formData.get("stage"));
  if (!id || !stage) return;

  await prisma.jobApplication.update({ where: { id }, data: { stage } });
  revalidatePath("/jobs");
  revalidatePath(`/jobs/${id}`);
  revalidatePath("/dashboard");
  revalidatePath("/inbox");
}

export async function updateJobDetails(formData: FormData) {
  const id = clean(formData.get("id"));
  if (!id) return;

  const updatePayload = {
    role: clean(formData.get("role")),
    company: clean(formData.get("company")),
    location: clean(formData.get("location")) || null,
    salary: clean(formData.get("salary")) || null,
    link: clean(formData.get("link")) || null,
    description: clean(formData.get("description")) || null,
    responsibilities: clean(formData.get("responsibilities")) || null,
    requirements: clean(formData.get("requirements")) || null,
    notes: clean(formData.get("notes")) || null,
  };

  try {
    await prisma.jobApplication.update({ where: { id }, data: updatePayload });
  } catch (error) {
    const msg = String(error);
    if (msg.includes("Unknown argument requirements")) {
      const { requirements: _ignored, ...fallback } = updatePayload;
      await prisma.jobApplication.update({ where: { id }, data: fallback });
    } else {
      throw error;
    }
  }

  revalidatePath("/jobs");
  revalidatePath(`/jobs/${id}`);
  revalidatePath("/dashboard");
}

export async function deleteJob(formData: FormData) {
  const id = clean(formData.get("id"));
  const confirmText = clean(formData.get("confirmText"));
  if (!id) return;
  if (confirmText !== "DELETE") return;

  await prisma.draftItem.deleteMany({ where: { kind: "job_resume", sourceId: id } });
  await prisma.jobApplication.delete({ where: { id } });

  revalidatePath("/jobs");
  revalidatePath("/dashboard");
  revalidatePath("/approvals");
  revalidatePath("/inbox");
}

export async function createStudySession(formData: FormData) {
  const topic = clean(formData.get("topic"));
  const track = clean(formData.get("track"));
  const minutes = Number(formData.get("minutes") || 0);

  if (!topic || !track || !minutes) return;

  await prisma.studySession.create({ data: { topic, track, minutes } });
  revalidatePath("/skills");
  revalidatePath("/dashboard");
}

export async function createClientLead(formData: FormData) {
  const name = clean(formData.get("name"));
  const business = clean(formData.get("business"));
  const stage = clean(formData.get("stage")) || "lead";
  const value = Number(formData.get("value") || 0);
  const notes = clean(formData.get("notes")) || null;
  const contactEmail = clean(formData.get("contactEmail")) || null;
  const contactPhone = clean(formData.get("contactPhone")) || null;
  const website = clean(formData.get("website")) || null;
  const instagramHandle = clean(formData.get("instagramHandle")).replace(/^@+/, "") || null;
  const source = clean(formData.get("source")) || "manual";

  if (!name || !business) return;

  await prisma.clientLead.create({
    data: {
      name,
      business,
      stage,
      value: value > 0 ? value : null,
      notes,
      contactEmail,
      contactPhone,
      website,
      instagramHandle,
      source,
    },
  });

  revalidatePath("/clients");
  revalidatePath("/cozy-leads");
  revalidatePath("/dashboard");
  revalidatePath("/inbox");
}

export async function updateClientStage(formData: FormData) {
  const id = clean(formData.get("id"));
  const stage = clean(formData.get("stage"));
  if (!id || !stage) return;

  const current = await prisma.clientLead.findUnique({ where: { id }, select: { notes: true } });
  await prisma.clientLead.update({
    where: { id },
    data: {
      stage,
      ...(stage === "contacted" ? { notes: appendContactedNote(current?.notes) } : {}),
    },
  });
  revalidatePath("/clients");
  revalidatePath(`/clients/${id}`);
  revalidatePath("/barber-leads");
  revalidatePath("/cozy-leads");
  revalidatePath("/dashboard");
  revalidatePath("/inbox");
}

export async function updateClientDetails(formData: FormData) {
  const id = clean(formData.get("id"));
  if (!id) return;

  const returnTo = clean(formData.get("returnTo")) || `/cozy-leads/${id}`;
  const value = Number(formData.get("value") || 0);

  const data = {
    name: clean(formData.get("name")),
    business: clean(formData.get("business")),
    value: value > 0 ? value : null,
    contactEmail: clean(formData.get("contactEmail")) || null,
    contactPhone: clean(formData.get("contactPhone")) || null,
    website: clean(formData.get("website")) || null,
    instagramHandle: clean(formData.get("instagramHandle")).replace(/^@+/, "") || null,
    notes: clean(formData.get("notes")) || null,
  };

  let saved = false;

  try {
    await prisma.clientLead.update({ where: { id }, data });
    saved = true;
  } catch {
    try {
      await prisma.$executeRaw`
        UPDATE ClientLead
        SET
          name = ${data.name},
          business = ${data.business},
          value = ${data.value},
          contactEmail = ${data.contactEmail},
          contactPhone = ${data.contactPhone},
          website = ${data.website},
          instagramHandle = ${data.instagramHandle},
          notes = ${data.notes},
          updatedAt = ${new Date()}
        WHERE id = ${id}
      `;
      saved = true;
    } catch {
      try {
        const { instagramHandle: _ignored, ...fallback } = data;
        await prisma.clientLead.update({ where: { id }, data: fallback });
        saved = true;
      } catch {
        saved = false;
      }
    }
  }

  if (!saved) redirect(`${returnTo}?saved=0`);

  revalidatePath("/clients");
  revalidatePath(`/clients/${id}`);
  revalidatePath("/cozy-leads");
  revalidatePath(`/cozy-leads/${id}`);
  revalidatePath("/dashboard");
  redirect(`${returnTo}?saved=1`);
}

export async function deleteClientLead(formData: FormData) {
  const id = clean(formData.get("id"));
  if (!id) return;

  await prisma.draftItem.deleteMany({ where: { kind: "client_outreach", sourceId: id } });
  await prisma.clientLead.delete({ where: { id } });

  revalidatePath("/clients");
  revalidatePath("/barber-leads");
  revalidatePath("/cozy-leads");
  revalidatePath("/dashboard");
  revalidatePath("/approvals");
  revalidatePath("/inbox");
}

export async function bulkUpdateClientStage(formData: FormData) {
  const ids = formData
    .getAll("ids")
    .map((v) => clean(v))
    .filter(Boolean);
  const stage = clean(formData.get("bulkStage"));
  if (!ids.length || !stage) return;

  if (stage === "contacted") {
    const rows = await prisma.clientLead.findMany({ where: { id: { in: ids } }, select: { id: true, notes: true } });
    for (const row of rows) {
      await prisma.clientLead.update({
        where: { id: row.id },
        data: { stage, notes: appendContactedNote(row.notes) },
      });
    }
  } else {
    await prisma.clientLead.updateMany({ where: { id: { in: ids } }, data: { stage } });
  }

  revalidatePath("/clients");
  revalidatePath("/barber-leads");
  revalidatePath("/cozy-leads");
  revalidatePath("/dashboard");
  revalidatePath("/inbox");
}

export async function bulkDeleteClientLeads(formData: FormData) {
  const ids = formData
    .getAll("ids")
    .map((v) => clean(v))
    .filter(Boolean);
  if (!ids.length) return;

  await prisma.draftItem.deleteMany({ where: { kind: "client_outreach", sourceId: { in: ids } } });
  await prisma.clientLead.deleteMany({ where: { id: { in: ids } } });

  revalidatePath("/clients");
  revalidatePath("/barber-leads");
  revalidatePath("/cozy-leads");
  revalidatePath("/dashboard");
  revalidatePath("/approvals");
  revalidatePath("/inbox");
}

export async function quickCaptureBarberLeads(formData: FormData) {
  const raw = clean(formData.get("raw"));
  if (!raw) return;

  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 200);

  for (const line of lines) {
    const parts = line.includes("|")
      ? line.split("|")
      : line.includes("\t")
      ? line.split("\t")
      : line.split(",");

    const [businessRaw, nameRaw, emailRaw, websiteRaw, phoneRaw] = parts.map((p) => String(p || "").trim());
    const business = businessRaw;
    const name = nameRaw || "Owner/Manager";
    const email = (emailRaw || "").toLowerCase();
    const website = websiteRaw || null;
    const phone = phoneRaw || null;

    if (!business || !isValidEmail(email)) continue;

    const exists = await prisma.clientLead.findFirst({
      where: {
        OR: [{ business, contactEmail: email }, { contactEmail: email }],
      },
      select: { id: true },
    });
    if (exists) continue;

    await prisma.clientLead.create({
      data: {
        name,
        business,
        stage: "lead",
        value: 500,
        notes: "[barber] source: quick-capture",
        contactEmail: email,
        contactPhone: phone,
        website,
        source: "quick-capture",
      },
    });
  }

  revalidatePath("/barber-leads");
  revalidatePath("/cozy-leads");
  revalidatePath("/clients");
  revalidatePath("/dashboard");
  revalidatePath("/inbox");
}

function normalizeInstagramHandle(input: string) {
  const s = String(input || "").trim();
  if (!s) return "";

  let handle = s
    .replace(/^https?:\/\/((www|m)\.)?instagram\.com\//i, "")
    .replace(/^@+/, "")
    .split(/[/?#]/)[0]
    .trim();

  handle = handle.replace(/[^a-zA-Z0-9._]/g, "");
  if (!handle) return "";
  if (handle.length < 2 || handle.length > 30) return "";

  const h = handle.toLowerCase();
  const blocked = new Set(["p", "reel", "reels", "stories", "explore", "about", "accounts", "developer", "www"]);
  if (blocked.has(h)) return "";
  if (h.endsWith(".php") || h.endsWith(".js") || h.endsWith(".json") || h.endsWith(".css")) return "";

  return h;
}

function handleToBusinessName(handle: string) {
  return handle
    .replace(/[._]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (m) => m.toUpperCase());
}

function firstMatch(input: string, regex: RegExp) {
  const m = input.match(regex);
  return m?.[1] || "";
}

function extractPhone(input: string) {
  const matches = input.match(/\+?\d[\d\s().-]{7,}\d/g) || [];
  for (const m of matches) {
    const digits = m.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) continue;
    if (!(/[().\s-]/.test(m) || m.trim().startsWith("+"))) continue;
    return m.trim();
  }
  return "";
}

function extractEmail(input: string) {
  const m = input.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  return (m?.[0] || "").toLowerCase();
}

function extractWebsite(input: string) {
  const urls = input.match(/https?:\/\/[^\s"'<>]+/g) || [];
  for (const u of urls) {
    const low = u.toLowerCase();
    if (low.includes("instagram.com") || low.includes("facebook.com") || low.includes("tiktok.com")) continue;
    if (!/https?:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(u)) continue;
    return u;
  }
  return "";
}

export async function quickImportInstagramLeads(formData: FormData) {
  const raw = clean(formData.get("rawIg"));
  if (!raw) return;

  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 200);

  for (const line of lines) {
    const parts = line.includes("|") ? line.split("|") : [line];
    const handle = normalizeInstagramHandle(parts[0] || "");
    if (!handle) continue;

    const business = clean(parts[1] || "") || handleToBusinessName(handle);
    const notes = clean(parts[2] || "");

    let exists: { id: string } | null = null;
    try {
      exists = await prisma.clientLead.findFirst({
        where: { instagramHandle: handle },
        select: { id: true },
      });
    } catch {
      exists = await prisma.clientLead.findFirst({
        where: {
          OR: [{ business }, { notes: { contains: handle } }],
        },
        select: { id: true },
      });
    }

    if (exists) continue;

    try {
      await prisma.clientLead.create({
        data: {
          name: "Owner/Manager",
          business,
          stage: "lead",
          value: 500,
          notes: notes ? `[instagram-import @${handle}] ${notes}` : `[instagram-import @${handle}] needs enrichment`,
          instagramHandle: handle,
          source: "instagram",
        },
      });
    } catch {
      await prisma.clientLead.create({
        data: {
          name: "Owner/Manager",
          business,
          stage: "lead",
          value: 500,
          notes: notes ? `[instagram-import @${handle}] ${notes}` : `[instagram-import @${handle}] needs enrichment`,
          source: "instagram",
        },
      });
    }
  }

  revalidatePath("/cozy-leads");
  revalidatePath("/clients");
  revalidatePath("/dashboard");
}

export async function quickImportFromPageDump(formData: FormData) {
  const raw = clean(formData.get("rawPage"));
  if (!raw) return;

  const sourceOverride = clean(formData.get("sourceOverride")) || "page-dump";
  const blocks = raw.split(/\n-{3,}\n/).map((b) => b.trim()).filter(Boolean).slice(0, 30);

  for (const block of blocks) {
    const igHandle = normalizeInstagramHandle(firstMatch(block, /instagram\.com\/([a-zA-Z0-9._]+)/i));
    const email = extractEmail(block);
    const phone = extractPhone(block);
    const website = extractWebsite(block);

    const title = firstMatch(block, /<title[^>]*>([^<]+)<\/title>/i)
      || firstMatch(block, /"name"\s*:\s*"([^"]{2,80})"/i)
      || firstMatch(block, /"title"\s*:\s*"([^"]{2,80})"/i);

    const cleanedTitle = clean(title)
      .replace(/\s*-\s*instagram photos and videos\s*$/i, "")
      .replace(/&[a-z0-9#]+;/gi, "")
      .replace(/\([^)]*@[a-z0-9._]+[^)]*\)/gi, "")
      .trim();

    const business = cleanedTitle || (igHandle ? handleToBusinessName(igHandle) : "Unknown Business");
    if (!business || business === "Unknown Business") continue;

    const exists = await prisma.clientLead.findFirst({
      where: {
        OR: [
          ...(igHandle ? [{ instagramHandle: igHandle }] : []),
          ...(email ? [{ contactEmail: email }] : []),
          { business },
        ],
      },
      select: { id: true },
    });
    if (exists) continue;

    await prisma.clientLead.create({
      data: {
        name: "Owner/Manager",
        business,
        stage: "lead",
        value: 500,
        notes: `[page-dump] auto-parsed${igHandle ? ` @${igHandle}` : ""}`,
        contactEmail: email || null,
        contactPhone: phone || null,
        website: website || null,
        instagramHandle: igHandle || null,
        source: sourceOverride,
      },
    });
  }

  revalidatePath("/cozy-leads");
  revalidatePath("/clients");
  revalidatePath("/dashboard");
}

export async function createWeeklyReview(formData: FormData) {
  const wins = clean(formData.get("wins"));
  const blockers = clean(formData.get("blockers"));
  const nextFocus = clean(formData.get("nextFocus"));
  const weekOf = clean(formData.get("weekOf"));

  if (!wins && !blockers && !nextFocus) return;

  await prisma.weeklyReview.create({
    data: {
      wins,
      blockers,
      nextFocus,
      weekOf: weekOf ? new Date(weekOf) : new Date(),
    },
  });

  revalidatePath("/weekly");
  revalidatePath("/coach");
  revalidatePath("/dashboard");
}

export async function createPublicLeadInquiry(formData: FormData) {
  const name = clean(formData.get("name")) || "Owner/Manager";
  const business = clean(formData.get("business"));
  const contactEmail = clean(formData.get("contactEmail")) || null;
  const contactPhone = clean(formData.get("contactPhone")) || null;
  const website = clean(formData.get("website")) || null;
  const message = clean(formData.get("message")) || null;

  if (!business) return;
  if (!contactEmail && !contactPhone) return;
  if (contactEmail && !isValidEmail(contactEmail)) return;

  await prisma.clientLead.create({
    data: {
      name,
      business,
      stage: "lead",
      notes: message ? `[public-site] ${message}` : "[public-site] inquiry",
      contactEmail,
      contactPhone,
      website,
      source: "public-site",
      value: 500,
    },
  });

  revalidatePath("/barber-leads");
  revalidatePath("/cozy-leads");
  revalidatePath("/clients");
  revalidatePath("/dashboard");
}

export async function markInstagramDmSent(formData: FormData) {
  const id = clean(formData.get("id"));
  const sent = clean(formData.get("sent"));
  if (!id) return;

  await prisma.clientLead.update({
    where: { id },
    data: { igDmSentAt: sent === "1" ? new Date() : null },
  });

  revalidatePath("/cozy-leads");
  revalidatePath("/clients");
  revalidatePath("/dashboard");
}
