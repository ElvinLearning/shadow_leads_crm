import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type AuditRequest = {
  business?: string;
  website?: string;
  email?: string;
  phone?: string;
};

function clean(value?: string) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function normalizeWebsite(value?: string) {
  const v = clean(value);
  if (!v) return "";
  if (/^https?:\/\//i.test(v)) return v;
  if (/^[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(v)) return `https://${v}`;
  return v;
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as AuditRequest;
    const business = clean(body.business);
    const website = normalizeWebsite(body.website);
    const email = clean(body.email).toLowerCase();
    const phone = clean(body.phone);

    if (!business) return NextResponse.json({ error: "Business name is required" }, { status: 400 });
    if (!website) return NextResponse.json({ error: "Website or social URL is required" }, { status: 400 });
    if (!isEmail(email)) return NextResponse.json({ error: "Valid email is required" }, { status: 400 });
    if (!phone || phone.replace(/\D/g, "").length < 10) return NextResponse.json({ error: "Valid phone number is required" }, { status: 400 });

    const created = await prisma.clientLead.create({
      data: {
        name: email,
        business,
        stage: "lead",
        priority: "high",
        contactEmail: email,
        contactPhone: phone,
        website,
        source: "free-first-impression-audit",
        matchScore: 80,
        notes: [
          "Free First-Impression Audit request from public site.",
          `Submitted URL/social: ${website}`,
          "Requested output: 5 bullet-point first-impression audit.",
        ].join("\n"),
      },
    });

    return NextResponse.json({ ok: true, id: created.id });
  } catch (error) {
    return NextResponse.json({ error: `free audit capture failed: ${String(error)}` }, { status: 500 });
  }
}
