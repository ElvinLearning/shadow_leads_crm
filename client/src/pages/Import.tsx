import DashboardLayout from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { ALL_STATUSES, ContactStatus, StatusPill } from "@/components/StatusPill";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { CheckCircle2, FileSpreadsheet, Upload } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

type Row = {
  name: string;
  phone?: string;
  email?: string;
  instagram?: string;
  company?: string;
  notes?: string;
  status?: ContactStatus;
};

export default function ImportPage() {
  return (
    <DashboardLayout>
      <ImportInner />
    </DashboardLayout>
  );
}

function ImportInner() {
  const [, setLocation] = useLocation();
  const [raw, setRaw] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const utils = trpc.useUtils();

  const importMutation = trpc.contacts.importCsv.useMutation({
    onSuccess: ({ inserted, skipped }) => {
      toast.success(
        `Imported ${inserted} contact${inserted === 1 ? "" : "s"}${
          skipped > 0 ? ` · ${skipped} skipped` : ""
        }`,
      );
      utils.contacts.list.invalidate();
      utils.stats.overview.invalidate();
      setRaw("");
      setTimeout(() => setLocation("/contacts"), 600);
    },
  });

  const parsed = useMemo(() => parseCsv(raw), [raw]);

  const handleFile = async (file: File) => {
    const text = await file.text();
    setRaw(text);
  };

  return (
    <div className="bg-grain min-h-[calc(100dvh)]">
      <PageHeader
        eyebrow="Bulk upload"
        title="Import contacts"
        description="Bring in your existing list from a spreadsheet. We accept standard CSV with a header row."
        actions={
          <Button
            size="sm"
            variant="outline"
            onClick={() => setLocation("/contacts")}
          >
            Back to contacts
          </Button>
        }
      />

      <div className="px-6 lg:px-10 py-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-border/70 shadow-sm">
          <CardHeader>
            <CardTitle className="font-display text-xl font-medium tracking-tight">
              1. Provide your CSV
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Drop a file or paste CSV text. Required column:{" "}
              <code className="text-xs">name</code>. Optional:{" "}
              <code className="text-xs">instagram</code>,{" "}
              <code className="text-xs">email</code>,{" "}
              <code className="text-xs">phone</code>,{" "}
              <code className="text-xs">company</code>,{" "}
              <code className="text-xs">notes</code>,{" "}
              <code className="text-xs">status</code>.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div
              className="rounded-lg border border-dashed p-6 text-center cursor-pointer hover:border-foreground/30 transition-colors"
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const file = e.dataTransfer.files?.[0];
                if (file) handleFile(file);
              }}
            >
              <Upload className="h-5 w-5 mx-auto text-muted-foreground" />
              <p className="text-sm mt-2">
                Click to upload or drag and drop a{" "}
                <span className="font-medium">.csv</span> file
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,text/csv"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFile(file);
                }}
              />
            </div>

            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground font-medium">
                Or paste CSV
              </p>
              <Textarea
                rows={10}
                value={raw}
                onChange={(e) => setRaw(e.target.value)}
                placeholder={`name,instagram,email,company,status\nJane Doe,@janedoe,jane@acme.com,Acme,New`}
                className="font-mono text-xs"
              />
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setRaw(
                  `name,instagram,email,company,notes,status\nJane Doe,@janedoe,jane@acme.com,Acme,Handmade candles on Etsy,New\nJohn Smith,@johnskincare,john@globex.com,Globex,Skincare via IG DMs,Follow-Up`,
                )
              }
            >
              <FileSpreadsheet className="h-4 w-4" />
              Use sample data
            </Button>
          </CardContent>
        </Card>

        <Card className="border-border/70 shadow-sm">
          <CardHeader>
            <CardTitle className="font-display text-xl font-medium tracking-tight">
              2. Preview & confirm
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {parsed.rows.length > 0
                ? `${parsed.rows.length} valid row${parsed.rows.length === 1 ? "" : "s"} detected${parsed.invalid > 0 ? ` · ${parsed.invalid} skipped` : ""}.`
                : "Awaiting input."}
            </p>
          </CardHeader>
          <CardContent>
            {parsed.rows.length === 0 ? (
              <div className="rounded-lg border border-dashed py-12 text-center text-sm text-muted-foreground">
                Your preview will appear here.
              </div>
            ) : (
              <>
                <div className="rounded-lg border overflow-hidden max-h-[360px] overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/60 sticky top-0">
                      <tr>
                        <th className="text-left px-3 py-2 text-xs uppercase tracking-wider font-medium text-muted-foreground">
                          Name
                        </th>
                        <th className="text-left px-3 py-2 text-xs uppercase tracking-wider font-medium text-muted-foreground">
                          Instagram
                        </th>
                        <th className="text-left px-3 py-2 text-xs uppercase tracking-wider font-medium text-muted-foreground">
                          Email
                        </th>
                        <th className="text-left px-3 py-2 text-xs uppercase tracking-wider font-medium text-muted-foreground">
                          Company
                        </th>
                        <th className="text-left px-3 py-2 text-xs uppercase tracking-wider font-medium text-muted-foreground">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {parsed.rows.slice(0, 50).map((r, i) => (
                        <tr key={i} className="border-t">
                          <td className="px-3 py-2 font-medium">{r.name}</td>
                          <td className="px-3 py-2">{r.instagram ?? "—"}</td>
                          <td className="px-3 py-2">{r.email ?? "—"}</td>
                          <td className="px-3 py-2">{r.company ?? "—"}</td>
                          <td className="px-3 py-2">
                            <StatusPill status={(r.status ?? "New") as ContactStatus} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {parsed.rows.length > 50 ? (
                  <p className="text-xs text-muted-foreground mt-2">
                    Showing first 50 of {parsed.rows.length} rows.
                  </p>
                ) : null}
                <div className="flex justify-end mt-4">
                  <Button
                    onClick={() => importMutation.mutate({ rows: parsed.rows })}
                    disabled={importMutation.isPending}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {importMutation.isPending
                      ? "Importing…"
                      : `Import ${parsed.rows.length} contact${parsed.rows.length === 1 ? "" : "s"}`}
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function parseCsv(text: string): { rows: Row[]; invalid: number } {
  const trimmed = text.trim();
  if (!trimmed) return { rows: [], invalid: 0 };

  const lines = trimmed.split(/\r?\n/);
  if (lines.length === 0) return { rows: [], invalid: 0 };

  const header = splitCsvLine(lines[0]).map((h) =>
    h.trim().toLowerCase().replace(/[^a-z0-9]/g, ""),
  );

  // Map common variants -> canonical field
  const fieldMap: Record<string, keyof Row> = {
    name: "name",
    fullname: "name",
    contactname: "name",
    phone: "phone",
    phonenumber: "phone",
    mobile: "phone",
    cell: "phone",
    tel: "phone",
    email: "email",
    emailaddress: "email",
    instagram: "instagram",
    ig: "instagram",
    handle: "instagram",
    ighandle: "instagram",
    instagramhandle: "instagram",
    company: "company",
    organization: "company",
    org: "company",
    notes: "notes",
    note: "notes",
    description: "notes",
    status: "status",
    stage: "status",
  };

  const headerCanonical = header.map((h) => fieldMap[h] ?? null);
  const validStatus = new Set<ContactStatus>(ALL_STATUSES);

  const out: Row[] = [];
  let invalid = 0;

  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    const cells = splitCsvLine(lines[i]);
    const row: Row = { name: "" };
    headerCanonical.forEach((field, idx) => {
      if (!field) return;
      const v = cells[idx]?.trim();
      if (!v) return;
      if (field === "status") {
        if (validStatus.has(v as ContactStatus)) row.status = v as ContactStatus;
        return;
      }
      (row[field] as unknown as string) = v;
    });
    if (row.name && row.name.trim().length > 0) {
      out.push(row);
    } else {
      invalid += 1;
    }
  }

  return { rows: out, invalid };
}

function splitCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        current += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        current += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        result.push(current);
        current = "";
      } else {
        current += ch;
      }
    }
  }
  result.push(current);
  return result;
}
