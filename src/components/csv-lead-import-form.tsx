"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";

type CsvImportResponse = {
  message: string;
  imported: number;
  skipped: number;
  total: number;
  errors?: string[];
};

export default function CsvLeadImportForm() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CsvImportResponse | null>(null);
  const [error, setError] = useState("");

  const handleSubmit = useCallback(async () => {
    setError("");
    setResult(null);

    if (!file) {
      setError("Choose a CSV file first.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/cozy-leads/import-csv", {
        method: "POST",
        body: formData,
      });

      const data: CsvImportResponse = await res.json();
      setResult(data);

      if (!res.ok) {
        setError(data.message || "CSV import failed.");
        return;
      }

      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }, [file, router]);

  return (
    <div className="space-y-3">
      <input
        className="input"
        type="file"
        accept=".csv,text/csv,.tsv,text/tab-separated-values"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          className={`btn btn-primary ${loading ? "cursor-not-allowed opacity-60" : ""}`}
        >
          {loading ? "⏳ Importing CSV..." : "Import CSV"}
        </button>
        {file ? <span className="text-xs text-zinc-400">{file.name}</span> : <span className="text-xs text-zinc-500">No file selected</span>}
      </div>

      {error ? (
        <p className="rounded-lg border border-rose-300/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
          {error}
        </p>
      ) : null}

      {result ? (
        <div className="rounded-lg border border-emerald-300/20 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-100">
          <p className="font-medium">{result.message}</p>
          <p className="mt-1">
            Imported {result.imported} / {result.total} rows. Skipped {result.skipped}.
          </p>
          {result.errors?.length ? (
            <p className="mt-1 text-emerald-100/80">
              Notes: {result.errors.slice(0, 3).join(" · ")}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
