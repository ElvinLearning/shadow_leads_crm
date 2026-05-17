import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type ScoutLead = {
  biz_name?: string;
  niche?: string;
  platforms?: string;
  etsy_sales?: string;
  community_size?: string;
  pain_points?: string;
  contact?: string;
  location?: string;
  priority?: string;
  notes?: string;
};

function toInstagramHandle(value?: string) {
  if (!value) return "";
  const v = value.trim();
  if (v.startsWith("@")) return v.replace(/^@+/, "");
  const m = v.match(/instagram\.com\/([A-Za-z0-9._-]+)/i);
  return m?.[1] || "";
}

function toEmail(value?: string) {
  if (!value) return "";
  const m = value.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  return m?.[0] || "";
}

function toWebsite(value?: string) {
  if (!value) return "";
  const v = value.trim();
  if (/^https?:\/\//i.test(v)) return v;
  if (/^[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(v)) return `https://${v}`;
  return "";
}

function sourceFromPlatforms(platforms?: string) {
  const p = (platforms || "").toLowerCase();
  if (p.includes("instagram")) return "instagram";
  if (p.includes("google maps") || p.includes("yelp")) return "yelp";
  if (p.includes("facebook")) return "manual";
  if (p.includes("reddit")) return "manual";
  if (p.includes("tiktok")) return "manual";
  if (p.includes("etsy")) return "manual";
  return "manual";
}

function normalizePriority(priority?: string) {
  const p = (priority || "").toLowerCase();
  if (p === "high") return "high";
  if (p === "low") return "low";
  return "medium";
}

function stageFromPriority(priority?: string) {
  const p = normalizePriority(priority);
  if (p === "high") return "contacted";
  return "lead";
}

function scoreFromPriority(priority?: string) {
  const p = normalizePriority(priority);
  if (p === "high") return 85;
  if (p === "medium") return 65;
  if (p === "low") return 40;
  return null;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ScoutLead;

    const business = (body.biz_name || "").trim();
    if (!business) {
      return NextResponse.json({ error: "Missing biz_name" }, { status: 400 });
    }

    const email = toEmail(body.contact);
    const instagram = toInstagramHandle(body.contact);
    const website = toWebsite(body.contact);

    const name = instagram ? `@${instagram}` : email || business;

    const clean = (v?: string) => String(v || "").replace(/\s+/g, " ").trim();

    const notesParts = [
      clean(body.pain_points),
      clean(body.notes),
    ].filter(Boolean);

    const contextParts = [
      clean(body.niche),
      clean(body.location),
      clean(body.platforms),
    ].filter(Boolean);

    const notes = [
      ...notesParts,
      contextParts.length ? `[context] ${contextParts.join(" · ")}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");

    const created = await prisma.clientLead.create({
      data: {
        name,
        business,
        stage: stageFromPriority(body.priority),
        priority: normalizePriority(body.priority),
        notes,
        contactEmail: email || null,
        website: website || null,
        instagramHandle: instagram || null,
        source: sourceFromPlatforms(body.platforms),
        matchScore: scoreFromPriority(body.priority),
      },
    });

    return NextResponse.json({ ok: true, id: created.id });
  } catch (error) {
    return NextResponse.json({ error: `scout intake failed: ${String(error)}` }, { status: 500 });
  }
}
