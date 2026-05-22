import { PrismaClient } from "@prisma/client";
import { resolveMx } from "node:dns/promises";

const prisma = new PrismaClient();

const CITY = process.env.BARBER_CITY || "Chicago, IL";
const RADIUS_METERS = Number(process.env.BARBER_RADIUS_METERS || 25000);
const LIMIT = Number(process.env.BARBER_LIMIT || 120);

const OVERPASS_ENDPOINTS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
  "https://overpass.openstreetmap.ru/api/interpreter",
];

function compact(s) {
  return String(s || "").trim();
}

function scoreLead({ website, phone, ratingHint }) {
  let score = 55;
  if (website) score += 15;
  if (phone) score += 10;
  if (ratingHint) score += 8;
  return Math.min(99, Math.max(1, score));
}

function isValidEmail(email) {
  if (!email) return false;
  const e = String(email).trim().toLowerCase();
  if (e.length < 6 || e.length > 254) return false;
  if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(e)) return false;
  if (e.includes("..")) return false;

  const [local, domain] = e.split("@");
  if (!local || !domain) return false;
  if (local.startsWith(".") || local.endsWith(".")) return false;
  if (domain.startsWith("-") || domain.endsWith("-")) return false;

  const blockedDomains = new Set([
    "example.com",
    "test.com",
    "email.com",
    "domain.com",
    "mysite.com",
    "sentry-next.wixpress.com",
    "booksy.com",
    "barbershopexperts.com",
  ]);
  if (blockedDomains.has(domain)) return false;

  const blockedExact = new Set([
    "you@gmail.com",
    "info.us@booksy.com",
    "hello@barbershopexperts.com",
  ]);
  if (blockedExact.has(e)) return false;
  if (e.includes("wixpress") || e.endsWith("@2x.jpg")) return false;

  const labels = domain.split(".");
  if (labels.some((l) => !l || l.startsWith("-") || l.endsWith("-"))) return false;

  return true;
}

function extractFirstEmail(text) {
  const m = String(text || "").match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  return m?.[0]?.toLowerCase() || "";
}

async function hasMxRecord(email) {
  try {
    const domain = String(email || "").split("@")[1];
    if (!domain) return false;
    const records = await resolveMx(domain);
    return Array.isArray(records) && records.length > 0;
  } catch {
    return false;
  }
}

async function findEmailFromWebsite(website) {
  try {
    if (!website || !/^https?:\/\//i.test(website)) return "";

    const res = await fetch(website, {
      headers: { "user-agent": "life-os-barber-sync/1.0 (lead research)" },
    });
    if (!res.ok) return "";

    const html = await res.text();

    const mailto = html.match(/mailto:([^"'\s>]+)/i);
    if (mailto?.[1]) return compact(mailto[1]).toLowerCase();

    return extractFirstEmail(html);
  } catch {
    return "";
  }
}

async function geocodeCity(city) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(city)}&limit=1`;
  const res = await fetch(url, {
    headers: { "user-agent": "life-os-barber-sync/1.0 (lead research)" },
  });
  if (!res.ok) throw new Error(`Nominatim failed: ${res.status}`);
  const data = await res.json();
  if (!Array.isArray(data) || data.length === 0) throw new Error(`No geocode result for ${city}`);
  return { lat: Number(data[0].lat), lon: Number(data[0].lon) };
}

function buildOverpassQuery(lat, lon, radiusMeters, limit) {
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

async function tryOverpass(endpoint, query) {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
      "user-agent": "life-os-barber-sync/1.0 (lead research)",
    },
    body: `data=${encodeURIComponent(query)}`,
  });
  if (!res.ok) throw new Error(`${endpoint} -> ${res.status}`);
  const json = await res.json();
  return Array.isArray(json?.elements) ? json.elements : [];
}

async function fetchBarbersNear(lat, lon, radiusMeters, limit) {
  const radiusCandidates = [radiusMeters, Math.round(radiusMeters * 0.6), Math.round(radiusMeters * 0.4)];

  let lastErr = null;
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

function normalizeLead(el) {
  const t = el.tags || {};
  const business = compact(t.name || t.brand || "");
  const phone = compact(t.phone || t["contact:phone"] || "");
  const website = compact(t.website || t["contact:website"] || "");
  const email = compact(t.email || t["contact:email"] || "").toLowerCase();
  const instagram = compact(t["contact:instagram"] || t.instagram || "");

  const addr = [t["addr:housenumber"], t["addr:street"], t["addr:city"]].filter(Boolean).join(" ");

  const ratingHint = compact(t.stars || t.rating || "");

  return {
    business,
    name: "Owner/Manager",
    phone,
    website,
    email,
    instagram,
    address: addr,
    ratingHint,
    sourceId: `${el.type}-${el.id}`,
  };
}

async function upsertLead(lead) {
  const dedupe = await prisma.clientLead.findFirst({
    where: {
      OR: [
        { source: "osm-overpass", externalId: lead.sourceId },
        ...(lead.email ? [{ business: lead.business, contactEmail: lead.email }] : []),
      ],
    },
    select: { id: true },
  });

  if (dedupe) return false;

  const notes = [
    "[barber]",
    `source: osm-overpass`,
    lead.address ? `address: ${lead.address}` : "",
    lead.instagram ? `instagram: ${lead.instagram}` : "",
    lead.ratingHint ? `rating_hint: ${lead.ratingHint}` : "",
  ]
    .filter(Boolean)
    .join(" | ");

  await prisma.clientLead.create({
    data: {
      name: lead.name,
      business: lead.business,
      stage: "lead",
      value: 500,
      notes,
      contactEmail: lead.email,
      contactPhone: lead.phone || null,
      website: lead.website || null,
      source: "osm-overpass",
      externalId: lead.sourceId,
      matchScore: scoreLead({ website: lead.website, phone: lead.phone, ratingHint: lead.ratingHint }),
    },
  });

  return true;
}

async function main() {
  const startedAt = new Date();
  const { lat, lon } = await geocodeCity(CITY);
  const fetched = await fetchBarbersNear(lat, lon, RADIUS_METERS, LIMIT);
  const raw = fetched.elements;

  const normalized = raw.map(normalizeLead).filter((l) => l.business && (l.website || l.email));

  let inserted = 0;
  let withEmail = 0;

  for (const lead of normalized) {
    let email = lead.email;
    if (!email) email = await findEmailFromWebsite(lead.website);
    if (!isValidEmail(email)) continue;
    if (!(await hasMxRecord(email))) continue;

    const ok = await upsertLead({ ...lead, email });
    if (ok) inserted += 1;
    withEmail += 1;
  }

  console.log("✅ Barber lead sync complete");
  console.table({
    city: CITY,
    endpoint: fetched.endpoint,
    radius_used: fetched.radius,
    fetched: raw.length,
    normalized: normalized.length,
    with_email: withEmail,
    inserted,
    started_at: startedAt.toISOString(),
    finished_at: new Date().toISOString(),
  });
}

main()
  .catch((e) => {
    console.error("❌ barber lead sync failed", e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
