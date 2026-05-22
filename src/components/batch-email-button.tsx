"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";

type BatchResult = {
  id: string;
  business: string;
  email: string;
  status: string;
};

type BatchResponse = {
  sent: number;
  total: number;
  message: string;
  results: BatchResult[];
};

export default function BatchEmailButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState("");
  const [lastResult, setLastResult] = useState<BatchResponse | null>(null);
  const [error, setError] = useState("");

  const handleSend = useCallback(async () => {
    setLoading(true);
    setError("");
    setLastResult(null);
    setProgress("Starting...");

    try {
      const res = await fetch("/api/cozy-leads/send-batch", { method: "POST" });
      const data: BatchResponse = await res.json();

      setLastResult(data);
      setProgress("");

      if (!res.ok) {
        setError(data.message || "Request failed");
        return;
      }

      // Refresh the page to show updated stages
      router.refresh();
    } catch (err) {
      setError(String(err));
      setProgress("");
    } finally {
      setLoading(false);
    }
  }, [router]);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <button
          onClick={handleSend}
          disabled={loading}
          className={`btn btn-primary whitespace-nowrap ${loading ? "opacity-60 cursor-not-allowed" : ""}`}
        >
          {loading
            ? "⏳ Sending 10 emails..."
            : "📨 Send 10 Batch Emails"}
        </button>
        {loading && (
          <span className="text-xs text-amber-300 animate-pulse">
            Locked — processing...
          </span>
        )}
        {!loading && lastResult && lastResult.total > 0 && !error && (
          <span className="text-xs text-emerald-300">
            Last batch: {lastResult.sent}/{lastResult.total} sent
          </span>
        )}
      </div>

      {error && (
        <p className="rounded-lg border border-rose-300/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
          {error}
        </p>
      )}

      {loading && progress && (
        <p className="text-xs text-zinc-400">{progress}</p>
      )}
    </div>
  );
}
