import Link from "next/link";
import { cozyBlogPosts } from "@/lib/cozy-blog-posts";

const featured = cozyBlogPosts[0];
const remaining = cozyBlogPosts.slice(1);

export const metadata = {
  title: "Cozy Digital Blog | Barbershop Marketing, Sales, and Growth",
  description: "Ready-to-publish marketing and growth articles for barbershops from Cozy Digital.",
};

export default function CozyBlogPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-zinc-950 text-zinc-100">
      <section className="relative border-b border-white/8 px-6 py-20 md:py-28">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 75% 45% at 50% -10%, rgba(34,211,238,0.20) 0%, transparent 60%), radial-gradient(ellipse 55% 35% at 78% 55%, rgba(217,70,239,0.18) 0%, transparent 55%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl">
          <p className="mb-4 w-fit rounded-full border border-cyan-300/35 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-fuchsia-500/10 px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] text-cyan-200">
            Cozy Digital Blog Pack
          </p>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <h1 className="max-w-4xl text-5xl font-black leading-[0.98] tracking-tight text-white md:text-7xl">
                Marketing, sales, and barbershop growth that actually fills chairs.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">
                Ten practical Cozy Digital articles built for barbershop owners who want more visibility, stronger content, better reviews, and a cleaner path from attention to booked clients.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/25">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">Featured article</p>
              <h2 className="mt-3 text-3xl font-black leading-tight text-white">{featured.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">{featured.description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-widest text-zinc-500">
                <span>{featured.category}</span>
                <span className="h-1 w-1 rounded-full bg-zinc-700" />
                <span>{featured.readTime}</span>
              </div>
              <Link
                href={`/blog/${featured.slug}`}
                className="mt-7 inline-flex rounded-full bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 px-6 py-3 text-sm font-black text-white shadow-lg shadow-cyan-900/25 transition-all hover:from-cyan-400 hover:via-blue-500 hover:to-fuchsia-500"
              >
                Read featured post
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-amber-400">All posts</p>
            <h2 className="text-4xl font-black md:text-5xl">10 ready-to-publish posts</h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-zinc-400">
            Built around the real problems barbershop owners deal with: empty chairs, weak local visibility, unclear booking paths, inconsistent content, and pricing confidence.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {remaining.map((post, index) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex min-h-[285px] flex-col rounded-3xl border border-white/10 bg-white/[0.035] p-6 transition-all hover:-translate-y-1 hover:border-cyan-300/45 hover:bg-white/[0.055] hover:shadow-2xl hover:shadow-cyan-950/25"
            >
              <div className="mb-5 flex items-center justify-between gap-4">
                <span className="rounded-full border border-amber-300/20 bg-amber-500/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-amber-200">
                  {post.category}
                </span>
                <span className="text-xs font-semibold text-zinc-500">{String(index + 2).padStart(2, "0")}</span>
              </div>
              <h3 className="text-2xl font-black leading-tight text-white group-hover:text-cyan-100">{post.title}</h3>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-zinc-400">{post.description}</p>
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-bold text-cyan-200">
                <span>{post.readTime}</span>
                <span className="transition-transform group-hover:translate-x-1">Read →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-white/8 px-6 py-20">
        <div className="mx-auto max-w-4xl rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-cyan-500/[0.10] via-blue-500/[0.07] to-fuchsia-500/[0.10] p-8 text-center md:p-12">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-200">Need this turned into content?</p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-white md:text-5xl">
            Cozy Digital can turn strategy into posts, captions, pages, and booking flow.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-zinc-300">
            If your barbershop has the skill but not the system, schedule a call and we’ll map the next cleanup move.
          </p>
          <Link
            href="/cozy-booking"
            className="mt-8 inline-flex rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 px-8 py-4 text-sm font-black text-white shadow-xl shadow-cyan-900/30 transition-all hover:from-cyan-400 hover:via-blue-500 hover:to-fuchsia-500"
          >
            Schedule a Call
          </Link>
        </div>
      </section>
    </main>
  );
}
