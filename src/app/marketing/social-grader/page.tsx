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
};

export default function SocialGraderPage() {
  const [imageUrl, setImageUrl] = useState("");
  const [previews, setPreviews] = useState<PreviewItem[]>([]);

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
    }));

    setPreviews(next);
    setImageUrl("");
  }

  function handleUrlChange(value: string) {
    setImageUrl(value);
    const trimmed = value.trim();
    if (!trimmed) {
      setPreviews([]);
      return;
    }
    setPreviews([{ name: "Image URL preview", url: trimmed }]);
  }

  return (
    <DashboardShell>
      <div className="space-y-6">
        <section className="glass p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Cozy Digital · Social Grader</p>
          <h1 className="mt-1 text-2xl font-semibold text-white">Grade one or multiple social posts before you publish them</h1>
          <p className="mt-2 max-w-3xl text-sm text-zinc-400">Upload multiple post images directly or paste an image URL, optionally add a caption and goal, then get a keep / revise / cut verdict with specific fixes.</p>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="glass p-5 lg:col-span-2">
            <h2 className="text-lg font-semibold text-white">Input</h2>
            <form className="mt-4 grid gap-3">
              <div className="rounded-xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-wide text-zinc-500">Upload images</p>
                <input className="mt-3 block w-full text-sm text-zinc-300 file:mr-4 file:rounded-lg file:border-0 file:bg-white/10 file:px-4 file:py-2 file:text-sm file:text-white" type="file" accept="image/*" multiple onChange={handleFileChange} />
                <p className="mt-3 text-xs text-zinc-400">{previewLabel}</p>
              </div>

              <input className="input" type="url" placeholder="Or paste single image URL" value={imageUrl} onChange={(e) => handleUrlChange(e.target.value)} />
              <textarea className="input" rows={5} placeholder="Paste the caption here (optional)" />
              <div className="grid gap-3 md:grid-cols-2">
                <select className="input">
                  <option>Barbershop</option>
                  <option>Salon</option>
                  <option>Braider</option>
                  <option>General local business</option>
                </select>
                <select className="input">
                  <option>Bookings</option>
                  <option>Trust</option>
                  <option>Offer</option>
                  <option>Engagement</option>
                  <option>Branding</option>
                </select>
              </div>
              <textarea className="input" rows={3} placeholder="Optional context: target audience, vibe, what you want the post to do" />
              <button className="btn btn-primary" type="button">Grade Posts</button>
            </form>
          </div>

          <div className="glass p-5">
            <h2 className="text-lg font-semibold text-white">Image Preview</h2>
            {previews.length ? (
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {previews.map((item) => (
                  <div key={item.url} className="overflow-hidden rounded-xl border border-white/10 bg-black/20">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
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
            <h2 className="text-lg font-semibold text-white">Example output</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-4">
                <p className="text-xs uppercase tracking-wide text-emerald-300">Overall</p>
                <p className="mt-2 text-3xl font-semibold text-white">8.8 / 10</p>
                <p className="mt-1 text-sm text-emerald-100">Verdict: Keep</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-wide text-zinc-500">Quick read</p>
                <p className="mt-2 text-sm text-zinc-300">Strong niche fit, premium look, CTA works, but spacing under the headline is slightly tight.</p>
              </div>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <ScoreCard title="Brand fit" score="9/10" />
              <ScoreCard title="CTA strength" score="8/10" />
              <ScoreCard title="Readability" score="8/10" />
              <ScoreCard title="Visual hierarchy" score="9/10" />
              <ScoreCard title="Offer clarity" score="8/10" />
              <ScoreCard title="Conversion potential" score="8/10" />
            </div>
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
              <li>Keep if score is 8.5+</li>
              <li>Revise if score is 7.0 to 8.4</li>
              <li>Cut if score is under 7.0</li>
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
