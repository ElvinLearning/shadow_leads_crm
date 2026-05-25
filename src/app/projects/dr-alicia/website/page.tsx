import Link from "next/link";
import type { Metadata } from "next";

const DR_ALICIA_SITE_URL = "https://healingwithdralicia.com/";

export const metadata: Metadata = {
  title: "Dr. Alicia Website | Cozy Digital",
  description: "Dr. Alicia live website hub for Coaching With Dr. Alicia.",
};

export default function DrAliciaWebsitePage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.22),transparent_36%),radial-gradient(circle_at_top_left,rgba(168,85,247,0.18),transparent_34%),#09090b] text-zinc-100">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-10">
        <div className="rounded-3xl border border-amber-200/20 bg-black/35 p-6 shadow-2xl shadow-black/40 backdrop-blur md:p-8">
          <p className="text-xs uppercase tracking-[0.22em] text-amber-200/80">Dr. Alicia Website</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">Open the live Coaching With Dr. Alicia site</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-300 md:text-base">
            The correct public website is <span className="font-semibold text-white">healingwithdralicia.com</span>. Shopify blocks embedding inside Life OS, so this dashboard opens it as a full website in a new tab instead of showing a broken iframe.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href={DR_ALICIA_SITE_URL} target="_blank" rel="noreferrer" className="btn btn-primary">
              Open healingwithdralicia.com ↗
            </a>
            <Link href="/projects?folder=dr-alicia" className="btn">
              Back to Dr. Alicia workspace
            </Link>
            <Link href="/projects/dr-alicia/content-scheduler" className="btn">
              Open Content Scheduler
            </Link>
          </div>

          <div className="mt-8 grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-sm font-bold text-white">Live site</p>
              <p className="mt-1 text-xs text-zinc-400">Correct public destination for Dr. Alicia.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-sm font-bold text-white">Embedding status</p>
              <p className="mt-1 text-xs text-zinc-400">Shopify sends X-Frame-Options/CSP headers that prevent iframe previews.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-sm font-bold text-white">Dashboard flow</p>
              <p className="mt-1 text-xs text-zinc-400">Use Life OS for planning and tracking; open the website externally for review.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
