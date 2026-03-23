import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const stage = String(url.searchParams.get("stage") || "all");
  const q = String(url.searchParams.get("q") || "").trim().toLowerCase();

  const allLeads = await prisma.clientLead.findMany({ orderBy: { updatedAt: "desc" } });

  const barberLeads = allLeads.filter((l) => {
    const b = (l.business || "").toLowerCase();
    const n = (l.notes || "").toLowerCase();
    return b.includes("barber") || n.includes("[barber]") || n.includes("barbershop");
  });

  const rows = barberLeads.filter((l) => {
    if (stage !== "all" && l.stage !== stage) return false;
    if (!q) return true;
    const hay = `${l.business} ${l.name} ${l.contactEmail || ""} ${l.contactPhone || ""} ${l.website || ""} ${l.notes || ""}`.toLowerCase();
    return hay.includes(q);
  });

  const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const header = ["business", "name", "stage", "contactEmail", "contactPhone", "website", "value", "source", "updatedAt", "notes"].join(",");
  const body = rows
    .map((r) =>
      [
        esc(r.business),
        esc(r.name),
        esc(r.stage),
        esc(r.contactEmail),
        esc(r.contactPhone),
        esc(r.website),
        esc(r.value),
        esc(r.source),
        esc(r.updatedAt.toISOString()),
        esc(r.notes),
      ].join(",")
    )
    .join("\n");

  return new Response(`${header}\n${body}`, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="barber-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
