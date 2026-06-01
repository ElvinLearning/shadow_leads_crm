import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { normalizeInstagramHandle } from "@/lib/instagram";

const ALLOWED_STAGES = new Set(["lead", "contacted", "proposal", "won", "lost"]);

type LeadRow = {
  business?: string;
  name?: string;
  contactEmail?: string;
  contactPhone?: string;
  website?: string;
  instagramHandle?: string;
  source?: string;
  stage?: string;
  value?: string;
  notes?: string;
};

function clean(value: unknown) {
  return String(value ?? "").trim();
}

function normalize(value: string) {
  return clean(value).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function normalizeEmail(email: string) {
  return clean(email).toLowerCase();
}

function normalizePhone(phone: string) {
  return clean(phone).replace(/\D/g, "");
}

function parseIntSafe(value: string) {
  const n = Number(String(value || "").replace(/[^0-9.-]/g, ""));
  return Number.isFinite(n) ? Math.round(n) : null;
}

function parseCsv(input: string, delimiter: string) {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i];
    const next = input[i + 1];

    if (ch === '"') {
      if (inQuotes && next === '"') {
        field += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (!inQuotes && ch === delimiter) {
      row.push(field);
      field = "";
      continue;
    }

    if (!inQuotes && (ch === "\n" || ch === "\r")) {
      row.push(field);
      field = "";
      if (row.some((cell) => clean(cell) !== "")) rows.push(row);
      row = [];
      if (ch === "\r" && next === "\n") i += 1;
      continue;
    }

    field += ch;
  }

  row.push(field);
  if (row.some((cell) => clean(cell) !== "")) rows.push(row);
  return rows.map((cols) => cols.map((cell, index) => (index === 0 ? cell.replace(/^\ufeff/, "") : cell)));
}

function detectDelimiter(text: string) {
  const sample = text
    .split(/\r?\n/)
    .find((line) => clean(line) !== "")
    ?.slice(0, 400) || text.slice(0, 400);

  const candidates = [",", "\t", ";", "|"];
  let best = ",";
  let bestScore = -1;

  for (const candidate of candidates) {
    const score = sample.split(candidate).length - 1;
    if (score > bestScore) {
      best = candidate;
      bestScore = score;
    }
  }

  return best;
}

function detectField(header: string): keyof LeadRow | null {
  const h = normalize(header);
  if (!h) return null;

  const matches = [
    ["business", ["business", "company", "organization", "org", "store", "shop", "brand", "venue", "salon", "barber"]],
    ["name", ["contact name", "owner", "manager", "person", "contact", "name"]],
    ["contactEmail", ["contact email", "email address", "email"]],
    ["contactPhone", ["contact phone", "phone", "tel", "mobile"]],
    ["website", ["website", "site", "url", "link"]],
    ["instagramHandle", ["instagram", "ig", "handle"]],
    ["source", ["source", "found at", "found in", "lead source"]],
    ["stage", ["stage", "status"]],
    ["value", ["value", "deal value", "potential value", "estimated value"]],
    ["notes", ["notes", "note", "comment", "comments", "remarks"]],
  ] as const;

  for (const [field, patterns] of matches) {
    for (const pattern of patterns) {
      if (h === pattern || h.includes(pattern)) return field;
    }
  }

  return null;
}

function isHeaderRow(row: string[]) {
  return new Set(row.map((cell) => detectField(cell)).filter(Boolean)).size >= 2;
}

function rowToLead(row: Record<keyof LeadRow, string | undefined>): LeadRow | null {
  const hasAny = Object.values(row).some((value) => clean(value) !== "");
  if (!hasAny) return null;

  const rawBusiness = clean(row.business || "");
  const rawName = clean(row.name || "");
  const business = rawBusiness || rawName;
  const name = rawName || rawBusiness || "Business Owner";
  const email = normalizeEmail(row.contactEmail || "");
  const phone = clean(row.contactPhone || "");
  const website = clean(row.website || "");
  const instagramHandle = normalizeInstagramHandle(row.instagramHandle || "");
  const source = clean(row.source || "") || "csv-import";
  const stage = clean(row.stage || "").toLowerCase();
  const value = parseIntSafe(row.value || "");
  const notes = clean(row.notes || "");

  return {
    business: business || name,
    name,
    contactEmail: email || undefined,
    contactPhone: phone || undefined,
    website: website || undefined,
    instagramHandle: instagramHandle || undefined,
    source,
    stage: ALLOWED_STAGES.has(stage) ? stage : "lead",
    value: value != null && value > 0 ? String(value) : undefined,
    notes: notes || undefined,
  };
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ message: "Upload a CSV file first." }, { status: 400 });
    }

    const text = await file.text();
    if (!clean(text)) {
      return NextResponse.json({ message: "The CSV file is empty." }, { status: 400 });
    }

    const delimiter = detectDelimiter(text);
    const rows = parseCsv(text, delimiter);

    if (rows.length === 0) {
      return NextResponse.json({ message: "No rows found in the CSV." }, { status: 400 });
    }

    const hasHeader = isHeaderRow(rows[0]);
    const headers = hasHeader ? rows[0] : [];
    const dataRows = hasHeader ? rows.slice(1) : rows;
    const fieldNames: (keyof LeadRow)[] = ["business", "name", "contactEmail", "contactPhone", "website", "instagramHandle", "source", "stage", "value", "notes"];

    const existingLeads = await prisma.clientLead.findMany({
      select: {
        business: true,
        name: true,
        contactEmail: true,
        contactPhone: true,
        instagramHandle: true,
      },
    });

    const seen = new Set<string>();
    for (const lead of existingLeads) {
      if (lead.contactEmail) seen.add(`email:${normalizeEmail(lead.contactEmail)}`);
      if (lead.contactPhone) seen.add(`phone:${normalizePhone(lead.contactPhone)}`);
      if (lead.instagramHandle) seen.add(`ig:${normalizeInstagramHandle(lead.instagramHandle).toLowerCase()}`);
      if (lead.business || lead.name) seen.add(`bn:${normalize(lead.business || "")}|${normalize(lead.name || "")}`);
    }

    let imported = 0;
    let skipped = 0;
    const errors: string[] = [];

    for (let i = 0; i < dataRows.length; i += 1) {
      const row = dataRows[i];
      if (!row.some((cell) => clean(cell) !== "")) continue;
      if (i >= 1000) {
        errors.push("Stopped at 1000 rows to keep the import safe.");
        break;
      }

      const rowRecord: Record<keyof LeadRow, string | undefined> = {
        business: undefined,
        name: undefined,
        contactEmail: undefined,
        contactPhone: undefined,
        website: undefined,
        instagramHandle: undefined,
        source: undefined,
        stage: undefined,
        value: undefined,
        notes: undefined,
      };

      if (hasHeader) {
        headers.forEach((header, index) => {
          const field = detectField(header);
          if (field) rowRecord[field] = row[index];
        });
      } else {
        fieldNames.forEach((field, index) => {
          rowRecord[field] = row[index];
        });
      }

      const lead = rowToLead(rowRecord);
      if (!lead) {
        skipped += 1;
        continue;
      }

      const emailKey = lead.contactEmail ? `email:${lead.contactEmail}` : "";
      const phoneKey = lead.contactPhone ? `phone:${normalizePhone(lead.contactPhone)}` : "";
      const igKey = lead.instagramHandle ? `ig:${lead.instagramHandle.toLowerCase()}` : "";
      const bnKey = `bn:${normalize(lead.business || "")}|${normalize(lead.name || "")}`;

      if ((emailKey && seen.has(emailKey)) || (phoneKey && seen.has(phoneKey)) || (igKey && seen.has(igKey)) || seen.has(bnKey)) {
        skipped += 1;
        continue;
      }

      try {
        await prisma.clientLead.create({
          data: {
            name: lead.name || "Business Owner",
            business: lead.business || lead.name || "Imported Lead",
            stage: lead.stage || "lead",
            value: lead.value ? Number(lead.value) : null,
            notes: lead.notes || null,
            contactEmail: lead.contactEmail || null,
            contactPhone: lead.contactPhone || null,
            website: lead.website || null,
            instagramHandle: lead.instagramHandle || null,
            source: lead.source || "csv-import",
          },
        });

        imported += 1;
        if (emailKey) seen.add(emailKey);
        if (phoneKey) seen.add(phoneKey);
        if (igKey) seen.add(igKey);
        seen.add(bnKey);
      } catch (error) {
        skipped += 1;
        errors.push(`Row ${i + 1}: ${String(error).slice(0, 180)}`);
      }
    }

    revalidatePath("/cozy-leads");
    revalidatePath("/clients");
    revalidatePath("/dashboard");
    revalidatePath("/inbox");
    revalidatePath("/barber-leads");

    return NextResponse.json({
      message: imported > 0 ? `Imported ${imported} lead${imported === 1 ? "" : "s"}.` : "No new leads were imported.",
      imported,
      skipped,
      total: dataRows.length,
      errors: errors.slice(0, 10),
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: "CSV import failed.",
        error: String(error),
      },
      { status: 500 },
    );
  }
}
