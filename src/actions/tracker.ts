"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { promises as fs } from "fs";

function clean(v: FormDataEntryValue | null) {
  return String(v ?? "").trim();
}

function parseOptionalDate(value: string) {
  if (!value) return null;
  const date = new Date(`${value}T12:00:00Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

const WORKSPACE_ROOT = "/Users/cozykace/.openclaw/workspace";
const PROJECTS_ROOT = `${WORKSPACE_ROOT}/projects`;
const SKILLS_ROOT = `${WORKSPACE_ROOT}/skills`;
const FOLDERS_PATH = `${PROJECTS_ROOT}/folders.json`;

type FolderItem = { id: string; name: string; path: string };

function slugify(value: string) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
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
  const contactName = clean(formData.get("contactName")) || null;
  const contactRole = clean(formData.get("contactRole")) || null;
  const contactEmail = clean(formData.get("contactEmail")) || null;
  const contactPhone = clean(formData.get("contactPhone")) || null;
  const appliedAt = stage === "discovered" ? null : parseOptionalDate(clean(formData.get("appliedAt"))) || new Date();
  const followUpAt = parseOptionalDate(clean(formData.get("followUpAt")));
  const interviewPrep = clean(formData.get("interviewPrep")) || null;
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
    contactName,
    contactRole,
    contactEmail,
    contactPhone,
    appliedAt,
    followUpAt,
    interviewPrep,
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
      const { requirements: ignoredRequirements, ...fallback } = createPayload;
      void ignoredRequirements;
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

  const current = await prisma.jobApplication.findUnique({ where: { id }, select: { appliedAt: true } });
  await prisma.jobApplication.update({
    where: { id },
    data: {
      stage,
      ...(stage === "applied" && !current?.appliedAt ? { appliedAt: new Date() } : {}),
      ...(stage === "interview" && !current?.appliedAt ? { appliedAt: new Date() } : {}),
    },
  });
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
    appliedAt: parseOptionalDate(clean(formData.get("appliedAt"))),
    followUpAt: parseOptionalDate(clean(formData.get("followUpAt"))),
    contactName: clean(formData.get("contactName")) || null,
    contactRole: clean(formData.get("contactRole")) || null,
    contactEmail: clean(formData.get("contactEmail")) || null,
    contactPhone: clean(formData.get("contactPhone")) || null,
    interviewPrep: clean(formData.get("interviewPrep")) || null,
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
      const { requirements: ignoredRequirements, ...fallback } = updatePayload;
      void ignoredRequirements;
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
  await prisma.draftItem.deleteMany({ where: { kind: "job_cover_letter", sourceId: id } });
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
  const returnTo = clean(formData.get("returnTo")) || `/cozy-leads/${id}`;
  if (!id || !stage) return;

  const current = await prisma.clientLead.findUnique({ where: { id }, select: { igDmSentAt: true } });
  await prisma.clientLead.update({
    where: { id },
    data: {
      stage,
      ...(stage === "contacted" && !current?.igDmSentAt ? { igDmSentAt: new Date() } : {}),
    },
  });
  revalidatePath("/clients");
  revalidatePath(`/clients/${id}`);
  revalidatePath("/barber-leads");
  revalidatePath("/cozy-leads");
  revalidatePath(`/cozy-leads/${id}`);
  revalidatePath("/dashboard");
  revalidatePath("/inbox");
  redirect(`${returnTo}?stageSaved=1`);
}

export async function updateClientDetails(formData: FormData) {
  const id = clean(formData.get("id"));
  if (!id) return;

  const returnTo = clean(formData.get("returnTo")) || `/cozy-leads/${id}`;
  const value = Number(formData.get("value") || 0);

  const rawPriority = clean(formData.get("priority")).toLowerCase();
  const priority = rawPriority === "high" || rawPriority === "low" ? rawPriority : "medium";

  const data = {
    name: clean(formData.get("name")),
    business: clean(formData.get("business")),
    priority,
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
          priority = ${data.priority},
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
        const { instagramHandle: ignoredInstagramHandle, ...fallback } = data;
        void ignoredInstagramHandle;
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

export async function createLeadProjectFolder(formData: FormData) {
  const id = clean(formData.get("id"));
  if (!id) return;

  const lead = await prisma.clientLead.findUnique({ where: { id } });
  if (!lead) return;

  const folderId = slugify(lead.business) || slugify(lead.name);
  if (!folderId) return;

  const folderName = `${(lead.business || lead.name || folderId).trim()} Workspace`;
  const projectPath = `${PROJECTS_ROOT}/${folderId}`;
  const skillPath = `${SKILLS_ROOT}/${folderId}`;

  await fs.mkdir(projectPath, { recursive: true });
  await fs.mkdir(skillPath, { recursive: true });

  const tasksPath = `${projectPath}/TASKS.json`;
  const skillFile = `${skillPath}/SKILL.md`;

  try {
    await fs.access(tasksPath);
  } catch {
    const tasks = {
      project: folderId,
      status: "new-lead",
      lead: {
        name: lead.name,
        business: lead.business,
        source: "cozy-leads",
      },
      phases: [
        {
          id: "phase-1",
          name: "Lead Qualification",
          due: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
          tasks: [
            { id: "t1", owner: "you", status: "todo", task: "Confirm goals, urgency, and current offer" },
            { id: "t2", owner: "you", status: "todo", task: "Book discovery call" },
            { id: "t3", owner: "both", status: "todo", task: "Define top bottlenecks and success metric" },
          ],
        },
      ],
    };
    await fs.writeFile(tasksPath, `${JSON.stringify(tasks, null, 2)}\n`, "utf8");
  }

  try {
    await fs.access(skillFile);
  } catch {
    const skill = `# ${folderId}\n\n## Purpose\nOperate the ${lead.business || lead.name} workspace from lead qualification through close.\n\n## Working Rules\n1. Always check \`projects/${folderId}/TASKS.json\` first.\n2. Keep actions practical and tied to revenue outcomes.\n3. Assign owner and next step for each task.\n`;
    await fs.writeFile(skillFile, skill, "utf8");
  }

  let folders: FolderItem[] = [];
  try {
    folders = JSON.parse(await fs.readFile(FOLDERS_PATH, "utf8")) as FolderItem[];
  } catch {
    folders = [];
  }

  if (!folders.find((f) => f.id === folderId)) {
    folders.push({ id: folderId, name: folderName, path: projectPath });
    await fs.writeFile(FOLDERS_PATH, `${JSON.stringify(folders, null, 2)}\n`, "utf8");
  }

  revalidatePath("/projects");
  revalidatePath("/cozy-leads");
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
    await prisma.clientLead.updateMany({
      where: { id: { in: ids }, igDmSentAt: null },
      data: { stage, igDmSentAt: new Date() },
    });
    await prisma.clientLead.updateMany({
      where: { id: { in: ids }, NOT: { igDmSentAt: null } },
      data: { stage },
    });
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
    const name = nameRaw || "Business Owner";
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
        value: 0,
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
          name: "Business Owner",
          business,
          stage: "lead",
          value: 0,
          notes: notes ? `[instagram-import @${handle}] ${notes}` : `[instagram-import @${handle}] needs enrichment`,
          instagramHandle: handle,
          source: "instagram",
        },
      });
    } catch {
      await prisma.clientLead.create({
        data: {
          name: "Business Owner",
          business,
          stage: "lead",
          value: 0,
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
        name: "Business Owner",
        business,
        stage: "lead",
        value: 0,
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
  const name = clean(formData.get("name")) || "Business Owner";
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
      value: 0,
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
