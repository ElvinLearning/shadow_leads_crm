"use client";

import type { CSSProperties } from "react";
import { useMemo, useState, useTransition } from "react";
import {
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clipboard,
  ExternalLink,
  Filter,
  Flame,
  Instagram,
  MessageCircle,
  PlayCircle,
  Sparkles,
  Target,
} from "lucide-react";
import { markMarketingTaskDone, markMarketingTaskTodo, saveMarketingTaskNote } from "@/actions/marketing";
import type { DrAliciaSchedulerPost } from "@/lib/dr-alicia-content-scheduler";

export type DrAliciaProgressSnapshot = {
  taskId: string;
  status: string | null;
  note: string | null;
  resolution: string | null;
  completedAt: string | null;
};

type Props = {
  posts: DrAliciaSchedulerPost[];
  rhythm: Array<{ day: string; time: string; theme: string }>;
  rules: string[];
  progress: DrAliciaProgressSnapshot[];
  driveUrl: string;
};

const pillars = ["All", "Trust", "Education", "Authority", "Offer", "Engagement"] as const;
const statusFilters = ["All", "To do", "Done"] as const;
const weeks = ["All", "1", "2", "3", "4"] as const;

function taskKey(id: string) {
  return `dr-alicia-content:${id}`;
}

function pillarGlow(pillar: string) {
  switch (pillar) {
    case "Trust":
      return "border-amber-300/30 bg-amber-400/10 text-amber-100";
    case "Education":
      return "border-sky-300/30 bg-sky-400/10 text-sky-100";
    case "Authority":
      return "border-violet-300/30 bg-violet-400/10 text-violet-100";
    case "Offer":
      return "border-emerald-300/30 bg-emerald-400/10 text-emerald-100";
    default:
      return "border-rose-300/30 bg-rose-400/10 text-rose-100";
  }
}

function platformIcon(platform: string) {
  if (platform.includes("TikTok")) return <PlayCircle className="h-4 w-4" />;
  if (platform.includes("Stories")) return <MessageCircle className="h-4 w-4" />;
  return <Instagram className="h-4 w-4" />;
}

export function DrAliciaContentDashboard({ posts, rhythm, rules, progress, driveUrl }: Props) {
  const [selectedWeek, setSelectedWeek] = useState<(typeof weeks)[number]>("All");
  const [selectedPillar, setSelectedPillar] = useState<(typeof pillars)[number]>("All");
  const [selectedStatus, setSelectedStatus] = useState<(typeof statusFilters)[number]>("All");
  const [activeId, setActiveId] = useState(posts[0]?.id ?? "");
  const [copied, setCopied] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const progressById = useMemo(() => new Map(progress.map((item) => [item.taskId, item])), [progress]);

  const enrichedPosts = useMemo(
    () =>
      posts.map((post) => {
        const saved = progressById.get(taskKey(post.id));
        return {
          ...post,
          done: saved?.status === "done",
          note: saved?.note ?? "",
          completedAt: saved?.completedAt ?? null,
        };
      }),
    [posts, progressById],
  );

  const completed = enrichedPosts.filter((post) => post.done).length;
  const pct = Math.round((completed / enrichedPosts.length) * 100);
  const activePost = enrichedPosts.find((post) => post.id === activeId) ?? enrichedPosts[0];
  const nextPost = enrichedPosts.find((post) => !post.done) ?? enrichedPosts[0];

  const filteredPosts = enrichedPosts.filter((post) => {
    const weekMatch = selectedWeek === "All" || String(post.week) === selectedWeek;
    const pillarMatch = selectedPillar === "All" || post.pillar === selectedPillar;
    const statusMatch = selectedStatus === "All" || (selectedStatus === "Done" ? post.done : !post.done);
    return weekMatch && pillarMatch && statusMatch;
  });

  const weekStats = [1, 2, 3, 4].map((week) => {
    const weekPosts = enrichedPosts.filter((post) => post.week === week);
    const weekDone = weekPosts.filter((post) => post.done).length;
    return { week, total: weekPosts.length, done: weekDone, pct: Math.round((weekDone / weekPosts.length) * 100) };
  });

  const byPillar = ["Trust", "Education", "Authority", "Offer", "Engagement"].map((pillar) => {
    const pillarPosts = enrichedPosts.filter((post) => post.pillar === pillar);
    const done = pillarPosts.filter((post) => post.done).length;
    return { pillar, total: pillarPosts.length, done };
  });

  async function copyText(id: string, text: string) {
    await navigator.clipboard.writeText(text);
    setCopied(id);
    window.setTimeout(() => setCopied(null), 1600);
  }

  function markDone(postId: string, done: boolean) {
    const formData = new FormData();
    formData.set("taskId", taskKey(postId));
    if (!done) formData.set("resolution", "Scheduled/published");
    startTransition(() => {
      if (done) void markMarketingTaskTodo(formData);
      else void markMarketingTaskDone(formData);
    });
  }

  return (
    <main className="min-h-screen bg-[#090706] text-stone-50">
      <section className="relative overflow-hidden border-b border-amber-200/15 bg-[radial-gradient(circle_at_20%_10%,rgba(245,158,11,0.28),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(168,85,247,0.22),transparent_34%),linear-gradient(135deg,#170f0b,#101025_60%,#080706)]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:42px_42px] opacity-40" />
        <div className="relative mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:py-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/20 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-amber-100">
                <Sparkles className="h-3.5 w-3.5" /> Dr. Alicia Social Studio
              </div>
              <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                Content Scheduler Dashboard
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-stone-300 sm:text-base">
                A 4-week TikTok + Instagram command center Dr. Alicia can follow day-by-day: pick the next post, copy the caption, track creative notes, and mark each piece as scheduled or published.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a href="/projects?folder=dr-alicia" className="btn border-white/15 bg-white/10 text-white hover:bg-white/15">
                Back to dashboard
              </a>
              <a href={driveUrl} target="_blank" rel="noreferrer" className="btn btn-primary gap-2">
                Open Drive <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="rounded-3xl border border-white/10 bg-black/30 p-5 shadow-2xl shadow-black/30 backdrop-blur">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-amber-200">Campaign completion</p>
                  <p className="mt-1 text-3xl font-black">{completed}/{enrichedPosts.length} posts</p>
                </div>
                <div className="grid h-24 w-24 place-items-center rounded-full border border-amber-200/20 bg-[conic-gradient(from_180deg,#f59e0b_var(--progress),rgba(255,255,255,0.12)_0)] text-xl font-black" style={{ "--progress": `${pct}%` } as CSSProperties}>
                  <div className="grid h-16 w-16 place-items-center rounded-full bg-[#120d0a]">{pct}%</div>
                </div>
              </div>
              <div className="mt-5 grid gap-2 sm:grid-cols-4">
                {weekStats.map((item) => (
                  <button
                    key={item.week}
                    onClick={() => setSelectedWeek(String(item.week) as (typeof weeks)[number])}
                    className={`rounded-2xl border p-3 text-left transition hover:-translate-y-0.5 hover:border-amber-200/40 ${selectedWeek === String(item.week) ? "border-amber-200/50 bg-amber-400/15" : "border-white/10 bg-white/[0.04]"}`}
                  >
                    <p className="text-xs text-stone-400">Week {item.week}</p>
                    <p className="mt-1 text-lg font-bold">{item.done}/{item.total}</p>
                    <div className="mt-2 h-1.5 rounded-full bg-white/10">
                      <div className="h-1.5 rounded-full bg-amber-400" style={{ width: `${item.pct}%` }} />
                    </div>
                  </button>
                ))}
              </div>
            </article>

            <article className="rounded-3xl border border-emerald-200/20 bg-emerald-400/10 p-5 shadow-2xl shadow-black/30 backdrop-blur">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-emerald-100">Next best action</p>
                  <h2 className="mt-2 text-2xl font-black">{nextPost?.title}</h2>
                  <p className="mt-2 text-sm text-emerald-50/80">{nextPost?.day} · {nextPost?.time} · {nextPost?.platform}</p>
                </div>
                <Target className="h-8 w-8 text-emerald-100" />
              </div>
              <p className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-3 text-sm text-stone-100">{nextPost?.hook}</p>
              {nextPost ? (
                <button onClick={() => setActiveId(nextPost.id)} className="btn mt-4 w-full justify-center border-emerald-200/25 bg-emerald-300/15 text-emerald-50 hover:bg-emerald-300/20">
                  Open next post <ChevronRight className="h-4 w-4" />
                </button>
              ) : null}
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-6 sm:px-6 lg:grid-cols-[310px_minmax(0,1fr)_390px]">
        <aside className="space-y-4 lg:sticky lg:top-4 lg:self-start">
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-stone-100"><Filter className="h-4 w-4" /> Filters</div>
            <label className="text-xs uppercase tracking-[0.16em] text-stone-500">Week</label>
            <div className="mt-2 grid grid-cols-5 gap-1">
              {weeks.map((week) => (
                <button key={week} onClick={() => setSelectedWeek(week)} className={`rounded-xl px-2 py-2 text-xs ${selectedWeek === week ? "bg-amber-400 text-black" : "bg-white/10 text-stone-300 hover:bg-white/15"}`}>{week}</button>
              ))}
            </div>
            <label className="mt-4 block text-xs uppercase tracking-[0.16em] text-stone-500">Status</label>
            <div className="mt-2 grid grid-cols-3 gap-1">
              {statusFilters.map((status) => (
                <button key={status} onClick={() => setSelectedStatus(status)} className={`rounded-xl px-2 py-2 text-xs ${selectedStatus === status ? "bg-amber-400 text-black" : "bg-white/10 text-stone-300 hover:bg-white/15"}`}>{status}</button>
              ))}
            </div>
            <label className="mt-4 block text-xs uppercase tracking-[0.16em] text-stone-500">Pillar</label>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {pillars.map((pillar) => (
                <button key={pillar} onClick={() => setSelectedPillar(pillar)} className={`rounded-full px-3 py-1.5 text-xs ${selectedPillar === pillar ? "bg-white text-black" : "bg-white/10 text-stone-300 hover:bg-white/15"}`}>{pillar}</button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold"><Flame className="h-4 w-4 text-amber-300" /> Pillar balance</div>
            <div className="space-y-3">
              {byPillar.map((item) => (
                <button key={item.pillar} onClick={() => setSelectedPillar(item.pillar as (typeof pillars)[number])} className="w-full text-left">
                  <div className="flex justify-between text-xs text-stone-300"><span>{item.pillar}</span><span>{item.done}/{item.total}</span></div>
                  <div className="mt-1 h-1.5 rounded-full bg-white/10"><div className="h-1.5 rounded-full bg-gradient-to-r from-amber-300 to-fuchsia-300" style={{ width: `${Math.round((item.done / item.total) * 100)}%` }} /></div>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold"><CalendarDays className="h-4 w-4 text-sky-300" /> Weekly rhythm</div>
            <div className="space-y-2">
              {rhythm.map((item) => (
                <div key={item.day} className="rounded-2xl border border-white/10 bg-black/20 p-3">
                  <div className="flex items-center justify-between gap-2"><p className="text-sm font-semibold">{item.day}</p><p className="text-xs text-amber-200">{item.time}</p></div>
                  <p className="mt-1 text-xs text-stone-400">{item.theme}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-3xl border border-white/10 bg-white/[0.04] p-4">
            <div>
              <h2 className="text-xl font-black">Schedule board</h2>
              <p className="text-sm text-stone-400">{filteredPosts.length} posts showing · click any card to load the working panel.</p>
            </div>
            <button onClick={() => { setSelectedWeek("All"); setSelectedPillar("All"); setSelectedStatus("All"); }} className="btn">Clear filters</button>
          </div>

          <div className="grid gap-3">
            {filteredPosts.map((post) => (
              <button
                key={post.id}
                onClick={() => setActiveId(post.id)}
                className={`group rounded-3xl border p-4 text-left transition hover:-translate-y-0.5 hover:border-amber-200/40 ${activePost?.id === post.id ? "border-amber-200/60 bg-amber-300/10" : post.done ? "border-emerald-300/25 bg-emerald-500/10" : "border-white/10 bg-white/[0.04]"}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl border ${pillarGlow(post.pillar)}`}>{post.done ? <CheckCircle2 className="h-5 w-5" /> : platformIcon(post.platform)}</div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-stone-400">
                        <span>Week {post.week}</span><span>•</span><span>{post.day} {post.time}</span><span>•</span><span>{post.platform}</span>
                      </div>
                      <h3 className={`mt-1 truncate text-base font-bold ${post.done ? "text-stone-400 line-through" : "text-white"}`}>{post.title}</h3>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className={`rounded-full border px-2.5 py-1 text-xs ${pillarGlow(post.pillar)}`}>{post.pillar}</span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-stone-300">{post.rhythm}</span>
                  </div>
                </div>
                <p className="mt-3 line-clamp-2 text-sm text-stone-300">{post.hook}</p>
                {post.note ? <p className="mt-3 rounded-2xl border border-white/10 bg-black/25 px-3 py-2 text-xs text-stone-400">Note: {post.note}</p> : null}
              </button>
            ))}
          </div>
        </section>

        <aside className="lg:sticky lg:top-4 lg:self-start">
          {activePost ? (
            <article className="overflow-hidden rounded-3xl border border-white/10 bg-[#120d0a]/95 shadow-2xl shadow-black/40 backdrop-blur">
              <div className="border-b border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.22),transparent_40%),rgba(255,255,255,0.04)] p-5">
                <div className="flex flex-wrap gap-1.5 text-xs">
                  <span className="rounded-full border border-white/10 bg-black/25 px-2.5 py-1">Week {activePost.week}</span>
                  <span className="rounded-full border border-white/10 bg-black/25 px-2.5 py-1">{activePost.day} · {activePost.time}</span>
                  <span className={`rounded-full border px-2.5 py-1 ${pillarGlow(activePost.pillar)}`}>{activePost.pillar}</span>
                </div>
                <h2 className="mt-3 text-2xl font-black leading-tight">{activePost.title}</h2>
                <p className="mt-2 text-sm text-amber-100">{activePost.hook}</p>
              </div>

              <div className="space-y-4 p-5">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-stone-500">Talking points</p>
                  <ul className="mt-3 space-y-2 text-sm text-stone-200">
                    {activePost.talkingPoints.map((point) => <li key={point} className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />{point}</li>)}
                  </ul>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <button onClick={() => copyText(`${activePost.id}-caption`, `${activePost.caption}\n\nCTA: ${activePost.cta}\n\n${activePost.hashtags}`)} className="btn justify-center gap-2 border-sky-200/20 bg-sky-400/10 text-sky-100 hover:bg-sky-400/15">
                    <Clipboard className="h-4 w-4" /> {copied === `${activePost.id}-caption` ? "Copied caption" : "Copy caption"}
                  </button>
                  <button onClick={() => copyText(`${activePost.id}-asset`, activePost.assetPrompt)} className="btn justify-center gap-2 border-violet-200/20 bg-violet-400/10 text-violet-100 hover:bg-violet-400/15">
                    <Sparkles className="h-4 w-4" /> {copied === `${activePost.id}-asset` ? "Copied prompt" : "Copy asset prompt"}
                  </button>
                </div>

                <details className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <summary className="cursor-pointer text-sm font-semibold text-stone-100">Caption preview</summary>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-stone-300">{activePost.caption}\n\nCTA: {activePost.cta}\n\n{activePost.hashtags}</p>
                </details>

                <form action={saveMarketingTaskNote} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <input type="hidden" name="taskId" value={taskKey(activePost.id)} />
                  <label className="text-xs uppercase tracking-[0.16em] text-stone-500">Progress note</label>
                  <textarea name="note" className="input mt-2 min-h-24 text-sm" placeholder="Asset link, scheduled date, published URL, performance result, or edit note" defaultValue={activePost.note} />
                  <button className="btn mt-3 w-full justify-center" type="submit">Save note</button>
                </form>

                <button
                  disabled={isPending}
                  onClick={() => markDone(activePost.id, activePost.done)}
                  className={`btn w-full justify-center ${activePost.done ? "border-white/15 bg-white/10 text-white" : "btn-primary"}`}
                >
                  {activePost.done ? "Move back to to-do" : "Mark scheduled / published"}
                </button>
              </div>
            </article>
          ) : null}
        </aside>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-10 sm:px-6">
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
          <h2 className="text-lg font-black">Campaign guardrails</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
            {rules.map((rule) => (
              <div key={rule} className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm leading-6 text-stone-300">{rule}</div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
