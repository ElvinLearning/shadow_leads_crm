"use client";

import { useMemo, useState } from "react";
import DashboardShell from "@/components/dashboard/shell";

const rubric = [
  "Brand fit",
  "Readability",
  "CTA strength",
  "Visual hierarchy",
  "Offer clarity",
  "Conversion potential",
];

type PreviewItem = {
  name: string;
  url: string;
  file?: File;
};

type GradeResult = {
  name: string;
  overall: number;
  verdict: "Keep" | "Revise" | "Cut";
  quickRead: string;
  scores: {
    brandFit: number;
    readability: number;
    ctaStrength: number;
    hierarchy: number;
    offerClarity: number;
    conversion: number;
  };
  topFixes: string[];
};

type GradeResponse = {
  results: GradeResult[];
  engine?: string;
};

export default function SocialGraderPage() {
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [brandProfile, setBrandProfile] = useState("Cozy Digital");
  const [niche, setNiche] = useState("Barbershop");
  const [goal, setGoal] = useState("Bookings");
  const [context, setContext] = useState("");
  const [previews, setPreviews] = useState<PreviewItem[]>([]);
  const [results, setResults] = useState<GradeResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [engine, setEngine] = useState<string>("seeded");
  const [useClaude, setUseClaude] = useState(true);

  const previewLabel = useMemo(() => {
    if (previews.length > 1) return `${previews.length} images loaded`;
    if (previews.length === 1) return `Loaded: ${previews[0].name}`;
    return "No images loaded yet";
  }, [previews]);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    const next = files.map((file) => ({
      name: file.name,
      url: URL.createObjectURL(file),
      file,
    }));

    setPreviews(next);
    setImageUrl("");
    setResults([]);
    setError("");
  }

  function handleUrlChange(value: string) {
    setImageUrl(value);
    const trimmed = value.trim();
    if (!trimmed) {
      setPreviews([]);
      return;
    }
    setPreviews([{ name: "Image URL preview", url: trimmed }]);
    setResults([]);
    setError("");
  }

  async function gradePosts() {
    if (!previews.length && !imageUrl.trim()) {
      setError("Upload at least one image or paste an image URL.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.set("caption", caption);
      formData.set("brandProfile", brandProfile);
      formData.set("niche", niche);
      formData.set("goal", goal);
      formData.set("context", context);
      if (imageUrl.trim()) formData.set("imageUrl", imageUrl.trim());
      previews.forEach((item) => {
        if (item.file) formData.append("images", item.file);
      });

      formData.set("useClaude", useClaude ? "1" : "0");

      const res = await fetch("/api/social-grade", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as GradeResponse & { error?: string };
      if (!res.ok) throw new Error(data?.error || "Failed to grade posts");
      setResults(data.results || []);
      setEngine(data.engine || "seeded");
    } catch (err) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <DashboardShell>
      <div className="space-y-6">
        <section className="glass p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">CD + AK · Brand Reviewer</p>
          <h1 className="mt-1 text-2xl font-semibold text-white">Grade one or multiple social posts before you publish them</h1>
          <p className="mt-2 max-w-3xl text-sm text-zinc-400">Upload multiple post images directly or paste an image URL, optionally add a caption and goal, then get a keep / revise / cut verdict with specific fixes.</p>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="glass p-5 lg:col-span-2">
            <h2 className="text-lg font-semibold text-white">Input</h2>
            <div className="mt-4 grid gap-3">
              <div className="rounded-xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-wide text-zinc-500">Upload images</p>
                <input className="mt-3 block w-full text-sm text-zinc-300 file:mr-4 file:rounded-lg file:border-0 file:bg-white/10 file:px-4 file:py-2 file:text-sm file:text-white" type="file" accept="image/*" multiple onChange={handleFileChange} />
                <p className="mt-3 text-xs text-zinc-400">{previewLabel}</p>
              </div>

              <input className="input" type="url" placeholder="Or paste single image URL" value={imageUrl} onChange={(e) => handleUrlChange(e.target.value)} />
              <textarea className="input" rows={5} placeholder="Paste the caption here (optional)" value={caption} onChange={(e) => setCaption(e.target.value)} />
              <div className="grid gap-3 md:grid-cols-3">
                <select className="input" value={brandProfile} onChange={(e) => setBrandProfile(e.target.value)}>
                  <option>Cozy Digital</option>
                  <option>AK Marlowe</option>
                  <option>General</option>
                </select>
                <select className="input" value={niche} onChange={(e) => setNiche(e.target.value)}>
                  <option>Barbershop</option>
                  <option>Salon</option>
                  <option>Braider</option>
                  <option>General local business</option>
                </select>
                <select className="input" value={goal} onChange={(e) => setGoal(e.target.value)}>
                  <option>Bookings</option>
                  <option>Trust</option>
                  <option>Offer</option>
                  <option>Engagement</option>
                  <option>Branding</option>
                  <option>Followers</option>
                  <option>Reviews</option>
                </select>
              </div>
              <textarea className="input" rows={3} placeholder="Optional context: target audience, vibe, offer, posting channel" value={context} onChange={(e) => setContext(e.target.value)} />
              <label className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm text-zinc-300">
                <input type="checkbox" checked={useClaude} onChange={(e) => setUseClaude(e.target.checked)} />
                Grade with Claude (if Anthropic key available)
              </label>
              {error ? <p className="text-sm text-red-300">{error}</p> : null}
              <button className="btn btn-primary" type="button" onClick={gradePosts} disabled={loading}>{loading ? "Grading..." : "Grade Posts"}</button>
            </div>
          </div>

          <div className="glass p-5">
            <h2 className="text-lg font-semibold text-white">Image Preview</h2>
            {previews.length ? (
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {previews.map((item) => (
                  <div key={item.url} className="overflow-hidden rounded-xl border border-white/10 bg-black/20">
                    {/* eslint-disable-next-line @next/next/no-img-element -- previews can be local blob/data URLs from uploads */}
                    <img src={item.url} alt={item.name} className="h-auto w-full object-cover" />
                    <div className="border-t border-white/10 px-3 py-2 text-xs text-zinc-400">{item.name}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-4 flex min-h-[320px] items-center justify-center rounded-xl border border-white/10 bg-black/20 p-6 text-center text-sm text-zinc-500">Upload one or multiple images, or paste an image URL, to preview the posts here.</div>
            )}
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-4">
          <div className="glass p-5 lg:col-span-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-semibold text-white">Results</h2>
              <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-zinc-300">Engine: {engine}</span>
            </div>
            {results.length ? (
              <div className="mt-4 space-y-4">
                {results.map((result) => (
                  <div key={result.name} className="rounded-xl border border-white/10 bg-black/20 p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-lg font-semibold text-white">{result.name}</p>
                        <p className="mt-1 text-sm text-zinc-300">{result.quickRead}</p>
                      </div>
                      <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-right">
                        <p className="text-xs uppercase tracking-wide text-emerald-300">Overall</p>
                        <p className="mt-1 text-2xl font-semibold text-white">{result.overall} / 100</p>
                        <p className="mt-1 text-sm text-emerald-100">Verdict: {result.verdict}</p>
                      </div>
                    </div>
                    <div className="mt-4 grid gap-3 md:grid-cols-3">
                      <ScoreCard title="Brand fit" score={`${result.scores.brandFit}/100`} />
                      <ScoreCard title="Readability" score={`${result.scores.readability}/100`} />
                      <ScoreCard title="CTA strength" score={`${result.scores.ctaStrength}/100`} />
                      <ScoreCard title="Visual hierarchy" score={`${result.scores.hierarchy}/100`} />
                      <ScoreCard title="Offer clarity" score={`${result.scores.offerClarity}/100`} />
                      <ScoreCard title="Conversion potential" score={`${result.scores.conversion}/100`} />
                    </div>
                    <div className="mt-4 rounded-xl border border-white/10 bg-zinc-950/40 p-4">
                      <p className="text-xs uppercase tracking-wide text-zinc-500">Top fixes</p>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-300">
                        {result.topFixes.map((fix) => (
                          <li key={fix}>{fix}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-400">Upload one or more posts, then hit <strong>Grade Posts</strong> to get live results for each image.</div>
            )}
          </div>

          <div className="glass p-5">
            <h2 className="text-lg font-semibold text-white">Rubric</h2>
            <div className="mt-4 space-y-2">
              {rubric.map((item) => (
                <div key={item} className="rounded-xl border border-white/10 bg-black/20 p-3 text-sm text-zinc-300">{item}</div>
              ))}
            </div>

            <h2 className="mt-6 text-lg font-semibold text-white">What to do next</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-zinc-300">
              <li>Keep if score is 85+</li>
              <li>Revise if score is 70 to 84</li>
              <li>Cut if score is under 70</li>
              <li>Use the top 1 to 2 fixes only</li>
            </ul>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}

function ScoreCard({ title, score }: { title: string; score: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/20 p-4">
      <p className="text-xs uppercase tracking-wide text-zinc-500">{title}</p>
      <p className="mt-2 text-xl font-semibold text-white">{score}</p>
    </div>
  );
}
