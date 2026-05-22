"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

const JOB_QUERY = "data analyst cyber security junior software python sql";
const BARBER_CITY = process.env.BARBER_CITY || "Chicago, IL";
const BARBER_CITIES =
  process.env.BARBER_CITIES ||
  [BARBER_CITY, "Evanston, IL", "Oak Park, IL", "Skokie, IL", "Cicero, IL"].join(";");
const OVERPASS_ENDPOINTS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
  "https://overpass.openstreetmap.ru/api/interpreter",
];

type RemotiveJob = {
  id: string | number;
  title?: string | null;
  company_name?: string | null;
  candidate_required_location?: string | null;
  url?: string | null;
  salary?: string | null;
  category?: string | null;
  publication_date?: string | null;
};

type DraftJob = {
  id: string;
  role: string;
  company: string;
};

type DraftLead = {
  id?: string | null;
  name?: string | null;
  business?: string | null;
  notes?: string | null;
};

type OverpassElement = {
  id: string | number;
  type: string;
  tags?: Record<string, string | undefined>;
};

function scoreJob(job: RemotiveJob) {
  const text = `${job.title} ${job.company_name} ${job.candidate_required_location || ""}`.toLowerCase();
  let score = 50;
  if (text.includes("analyst")) score += 16;
  if (text.includes("data")) score += 12;
  if (text.includes("cyber") || text.includes("security")) score += 15;
  if (text.includes("python") || text.includes("sql")) score += 10;
  if (text.includes("junior") || text.includes("entry")) score += 8;
  if (text.includes("intern")) score -= 10;
  return Math.max(1, Math.min(99, score));
}

function scoreLead({ website, phone }: { website?: string; phone?: string }) {
  let score = 55;
  if (website) score += 15;
  if (phone) score += 10;
  return Math.max(1, Math.min(99, score));
}

function isValidPhone(phone?: string | null) {
  if (!phone) return false;
  const digits = String(phone).replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function resumeDraft(job: DraftJob) {
  return `Target Role: ${job.role} at ${job.company}\n\nResume Summary (sample):\nOperations-focused Economics graduate (UIUC) with hands-on shift leadership, reporting, and KPI execution experience. Strong in SQL, Python, Excel, and dashboarding with proven ability to improve process visibility and decision speed.\n\nTailored Bullet Suggestions:\n- Led daily operations in high-volume environments and coordinated workflow across teams.\n- Built performance reporting workflows (Excel/Power BI) to improve labor allocation and reduce manual reporting.\n- Supported data validation and SQL reporting for production/operations investigations.\n\nMini Cover Note:\nI'm excited about this ${job.role} opportunity because it aligns with my operations analytics background and process improvement focus.`;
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

function extractFirstEmail(text: string) {
  const m = String(text || "").match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  return m?.[0]?.toLowerCase() || "";
}

async function findEmailFromWebsite(website?: string | null) {
  try {
    if (!website || !/^https?:\/\//i.test(website)) return "";
    const res = await fetch(website, { headers: { "user-agent": "life-os-boss/1.0" } });
    if (!res.ok) return "";
    const html = await res.text();
    const mailto = html.match(/mailto:([^"'\s>]+)/i);
    if (mailto?.[1]) return String(mailto[1]).trim().toLowerCase();
    return extractFirstEmail(html);
  } catch {
    return "";
  }
}

function outreachDraft(lead: DraftLead) {
  const name = String(lead?.name || "there").replace(/^@/, "").trim() || "there";
  const biz = String(lead?.business || "your business").trim() || "your business";
  const notes = String(lead?.notes || "").toLowerCase();
  const niche = notes.includes("barber")
    ? "barber"
    : notes.includes("lash")
    ? "lash tech"
    : notes.includes("clean")
    ? "cleaning"
    : "trade";

  const templates = [
    `Hey ${name}! I was looking through ${niche} businesses and came across your page — love what you're doing with ${biz}.

I actually put together some free caption templates / content ideas / social media tips specifically for ${niche} owners and thought you might find them useful.

Would it be okay if I sent them over? No pitch, just something I think could actually help you. 🙌\n\n{name}\nwww.cozydigital.com`,

    `Hey ${name}! Quick question — are you handling all your own social media on top of running ${biz}?

I ask because I work with a lot of ${niche} owners and the number one thing they tell me is they never have time to post consistently, even when they know they should be.

I put together something that might save you a few hours a week — would you want me to send it over?\n\n{name}\nwww.cozydigital.com`,

    `Hey ${name}! I help ${niche} businesses get more consistent on social media without it taking over their life — usually through done-for-you content or templates they can just fill in and post.

I came across your page and honestly think you have a great thing going — just wanted to see if getting more eyes on it is something you're thinking about right now?

Either way, happy to send over something useful for free if you'd like.\n\n{name}\nwww.cozydigital.com`,
  ];

  const seed = String(lead?.id || lead?.business || "");
  const idx = Math.abs(seed.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0)) % templates.length;
  return templates[idx];
}


async function refreshJobs() {
  const url = `https://remotive.com/api/remote-jobs?search=${encodeURIComponent(JOB_QUERY)}`;
  const res = await fetch(url, { headers: { "user-agent": "life-os-boss/1.0" } });
  if (!res.ok) return { fetched: 0, inserted: 0, error: `fetch ${res.status}` };

  const json = await res.json();
  const jobs = Array.isArray(json?.jobs) ? json.jobs.slice(0, 80) : [];

  let inserted = 0;
  for (const job of jobs) {
    const postingUrl = String(job.url || "").trim();
    if (!postingUrl.startsWith("http")) continue;

    const externalId = String(job.id);
    const exists = await prisma.jobApplication.findFirst({ where: { source: "remotive", externalId }, select: { id: true } });
    if (exists) continue;

    await prisma.jobApplication.create({
      data: {
        company: job.company_name || "Unknown",
        role: job.title || "Untitled role",
        stage: "discovered",
        location: job.candidate_required_location || "Remote",
        salary: job.salary || null,
        link: postingUrl,
        notes: job.category ? `Category: ${job.category}` : null,
        source: "remotive",
        externalId,
        discoveredAt: job.publication_date ? new Date(job.publication_date) : new Date(),
        matchScore: scoreJob(job),
      },
    });
    inserted += 1;
  }

  return { fetched: jobs.length, inserted, error: null as string | null };
}

function buildOverpassQuery(lat: number, lon: number, radiusMeters: number, limit: number) {
  return `
[out:json][timeout:70];
(
  node["shop"="hairdresser"](around:${radiusMeters},${lat},${lon});
  node["shop"="barber"](around:${radiusMeters},${lat},${lon});
  node["amenity"="barber"](around:${radiusMeters},${lat},${lon});
  way["shop"="hairdresser"](around:${radiusMeters},${lat},${lon});
  way["shop"="barber"](around:${radiusMeters},${lat},${lon});
  way["amenity"="barber"](around:${radiusMeters},${lat},${lon});
);
out tags center ${limit};
`;
}

async function tryOverpass(endpoint: string, query: string) {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded; charset=UTF-8", "user-agent": "life-os-boss/1.0" },
    body: `data=${encodeURIComponent(query)}`,
  });
  if (!res.ok) throw new Error(`${endpoint} -> ${res.status}`);
  const json = await res.json() as { elements?: OverpassElement[] };
  return Array.isArray(json.elements) ? json.elements : [];
}

async function fetchBarbersNear(lat: number, lon: number, radiusMeters: number, limit: number) {
  const radiusCandidates = [radiusMeters, Math.round(radiusMeters * 0.6), Math.round(radiusMeters * 0.4)];

  let lastErr: unknown = null;
  for (const r of radiusCandidates) {
    const query = buildOverpassQuery(lat, lon, r, limit);

    for (const endpoint of OVERPASS_ENDPOINTS) {
      try {
        const elements = await tryOverpass(endpoint, query);
        return { elements, endpoint, radius: r };
      } catch (e) {
        lastErr = e;
      }
    }
  }

  throw new Error(`Overpass failed after retries: ${String(lastErr)}`);
}

async function geocodeCity(city: string) {
  const geocode = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(city)}&limit=1`,
    { headers: { "user-agent": "life-os-boss/1.0" } }
  );
  if (!geocode.ok) throw new Error(`geocode ${geocode.status}`);
  const gjson = await geocode.json();
  const lat = Number(gjson?.[0]?.lat);
  const lon = Number(gjson?.[0]?.lon);
  if (!lat || !lon) throw new Error(`no geocode result for ${city}`);
  return { lat, lon };
}

async function refreshBarberLeads() {
  try {
    const searchCities = Array.from(
      new Set(
        String(BARBER_CITIES)
          .split(";")
          .map((c) => c.trim())
          .filter(Boolean)
      )
    ).slice(0, 6);

    let inserted = 0;
    let phoneOnlyInserted = 0;
    let validEmail = 0;
    let duplicates = 0;
    let fetched = 0;

    for (const city of searchCities) {
      let elements: OverpassElement[] = [];
      try {
        const { lat, lon } = await geocodeCity(city);
        const result = await fetchBarbersNear(lat, lon, 25000, 120);
        elements = result.elements;
      } catch {
        continue;
      }

      fetched += elements.length;

      for (const el of elements) {
        const t = el.tags || {};
        const business = String(t.name || t.brand || "").trim();
        const phone = String(t.phone || t["contact:phone"] || "").trim();
        const website = String(t.website || t["contact:website"] || "").trim();
        let email = String(t.email || t["contact:email"] || "").trim().toLowerCase();
        if (!business) continue;
        if (!email) {
          email = await findEmailFromWebsite(website);
        }
        const externalId = `${el.type}-${el.id}`;
        const hasValidEmail = isValidEmail(email);
        const hasValidPhone = isValidPhone(phone);

        if (!hasValidEmail && !hasValidPhone) continue;

        if (hasValidEmail) validEmail += 1;

        const exists = await prisma.clientLead.findFirst({
          where: {
            OR: [
              { source: "osm-overpass", externalId },
              ...(hasValidEmail ? [{ business, contactEmail: email }] : []),
              ...(hasValidPhone ? [{ business, contactPhone: phone }] : []),
            ],
          },
          select: { id: true },
        });
        if (exists) {
          duplicates += 1;
          continue;
        }

        const phoneOnly = !hasValidEmail && hasValidPhone;

        await prisma.clientLead.create({
          data: {
            name: "Business Owner",
            business,
            stage: "lead",
            value: 0,
            notes: phoneOnly
              ? `[barber] source: osm-overpass | city: ${city} | [phone-only] [needs-email-enrichment]`
              : `[barber] source: osm-overpass | city: ${city}`,
            contactEmail: hasValidEmail ? email : null,
            contactPhone: hasValidPhone ? phone : null,
            website: website || null,
            source: "osm-overpass",
            externalId,
            matchScore: scoreLead({ website, phone }),
          },
        });
        if (phoneOnly) phoneOnlyInserted += 1;
        else inserted += 1;
      }
    }

    return { fetched, validEmail, duplicates, inserted, phoneOnlyInserted, error: null as string | null };
  } catch (e) {
    return { fetched: 0, validEmail: 0, duplicates: 0, inserted: 0, phoneOnlyInserted: 0, error: String(e) };
  }
}

async function generateDrafts() {
  const jobs = await prisma.jobApplication.findMany({
    where: { stage: "discovered", link: { startsWith: "http" }, source: { notIn: ["seed", "mock", "test"] } },
    orderBy: { discoveredAt: "desc" },
    take: 20,
  });

  const leads = await prisma.clientLead.findMany({
    where: { stage: "lead", source: { notIn: ["local-prospecting", "seed", "mock", "test"] } },
    orderBy: { discoveredAt: "desc" },
    take: 20,
  });

  let created = 0;

  for (const job of jobs) {
    await prisma.draftItem.upsert({
      where: { kind_sourceId: { kind: "job_resume", sourceId: job.id } },
      create: { kind: "job_resume", sourceId: job.id, title: `${job.role} · ${job.company}`, content: resumeDraft(job), status: "pending" },
      update: { title: `${job.role} · ${job.company}`, content: resumeDraft(job), status: "pending" },
    });
    created += 1;
  }

  for (const lead of leads) {
    await prisma.draftItem.upsert({
      where: { kind_sourceId: { kind: "client_outreach", sourceId: lead.id } },
      create: { kind: "client_outreach", sourceId: lead.id, title: `${lead.business} outreach`, content: outreachDraft(lead), status: "pending" },
      update: { title: `${lead.business} outreach`, content: outreachDraft(lead), status: "pending" },
    });
    created += 1;
  }

  return { created, jobCount: jobs.length, leadCount: leads.length };
}

export async function runBossCycle() {
  const startedAt = new Date();

  const refresh = await refreshJobs();
  const barber = await refreshBarberLeads();
  const drafts = await generateDrafts();

  const pendingApprovals = await prisma.draftItem.count({ where: { status: "pending" } });
  const discoveredJobs = await prisma.jobApplication.count({ where: { stage: "discovered" } });

  const summary = `GO cycle complete · +${refresh.inserted} jobs · +${barber.inserted} barber leads · ${drafts.created} drafts · ${pendingApprovals} approvals pending`;

  await prisma.missionRun.create({
    data: {
      agentId: "boss-mode",
      mission: "go-cycle",
      status: "success",
      summary,
      details: JSON.stringify({ refresh, barber, drafts, pendingApprovals, discoveredJobs }, null, 2),
      startedAt,
      finishedAt: new Date(),
    },
  });

  revalidatePath("/boss");
  revalidatePath("/dashboard");
  revalidatePath("/missions");
  revalidatePath("/jobs");
  revalidatePath("/approvals");
  revalidatePath("/barber-leads");
}

export async function runLeadRefreshOnly(formData: FormData) {
  const confirm = String(formData.get("confirm") || "").trim();
  if (confirm !== "RUN LEADS") {
    return;
  }

  const startedAt = new Date();
  const barber = await refreshBarberLeads();

  const summary = barber.error
    ? `Lead refresh failed · ${barber.error}`
    : `Lead refresh · fetched ${barber.fetched} · valid-email ${barber.validEmail} · dupes ${barber.duplicates} · +${barber.inserted} email-ready · +${barber.phoneOnlyInserted} phone-only`;

  await prisma.missionRun.create({
    data: {
      agentId: "boss-mode",
      mission: "lead-refresh",
      status: barber.error ? "failed" : "success",
      summary,
      details: JSON.stringify({ barber }, null, 2),
      startedAt,
      finishedAt: new Date(),
    },
  });

  revalidatePath("/boss");
  revalidatePath("/dashboard");
  revalidatePath("/missions");
  revalidatePath("/barber-leads");
}
