import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { drAliciaCampaignRules, drAliciaSchedulerPosts, drAliciaWeeklyRhythm } from "@/lib/dr-alicia-content-scheduler";
import { markMarketingTaskDone, markMarketingTaskTodo, saveMarketingTaskNote } from "@/actions/marketing";

const LOCAL_ARTIFACT = "/Users/cozykace/.openclaw/workspace/projects/dr-alicia/content-scheduler/DrAlicia_Content_Scheduler_4Week.md";
const DRIVE_FOLDER_URL = "https://drive.google.com/drive/folders/1vIYOGFpCoY3r8oCikDxViVqw9ihB4bmW";

function taskKey(id: string) {
  return `dr-alicia-content:${id}`;
}

function statusClass(done: boolean) {
  return done
    ? "border-emerald-400/25 bg-emerald-500/10"
    : "border-white/10 bg-black/25";
}

export default async function DrAliciaContentSchedulerPage() {
  const keys = drAliciaSchedulerPosts.map((post) => taskKey(post.id));
  const progress = await prisma.marketingTaskProgress
    .findMany({ where: { taskId: { in: keys } } })
    .catch(() => []);
  const progressById = new Map(progress.map((item) => [item.taskId, item]));
  const completed = drAliciaSchedulerPosts.filter((post) => progressById.get(taskKey(post.id))?.status === "done").length;
  const pct = Math.round((completed / drAliciaSchedulerPosts.length) * 100);
  const weeks = Array.from(new Set(drAliciaSchedulerPosts.map((post) => post.week))).sort((a, b) => a - b);

  const byPillar = ["Trust", "Education", "Authority", "Offer", "Engagement"].map((pillar) => ({
    pillar,
    count: drAliciaSchedulerPosts.filter((post) => post.pillar === pillar).length,
  }));

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.18),transparent_40%),radial-gradient(circle_at_top_left,rgba(255,107,53,0.16),transparent_38%),#09090b] text-zinc-100">
      <section className="border-b border-orange-300/20 bg-[linear-gradient(120deg,rgba(39,19,13,0.9),rgba(30,25,48,0.86))]">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-orange-200/80">Dr. Alicia · TikTok + Instagram</p>
              <h1 className="mt-2 text-3xl font-bold">Content Scheduler</h1>
              <p className="mt-2 max-w-3xl text-sm text-zinc-300">
                Four-week content calendar built around Dr. Alicia’s requested relationship, healing, Black women’s wellness, couples, money/trust, personal reflection, and micro-therapy topics.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/projects?folder=dr-alicia" className="btn">Back to Dr. Alicia Folder</Link>
              <a href={DRIVE_FOLDER_URL} target="_blank" rel="noreferrer" className="btn">Open Drive Folder</a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-5 px-6 py-8">
        <section className="grid gap-3 md:grid-cols-4">
          <article className="rounded-xl border border-indigo-300/25 bg-indigo-500/10 p-4">
            <p className="text-xs uppercase tracking-[0.15em] text-indigo-200">Progress</p>
            <p className="mt-1 text-2xl font-bold">{completed}/{drAliciaSchedulerPosts.length}</p>
            <p className="text-xs text-zinc-400">posts completed</p>
          </article>
          <article className="rounded-xl border border-orange-300/25 bg-orange-500/10 p-4">
            <p className="text-xs uppercase tracking-[0.15em] text-orange-200">Cadence</p>
            <p className="mt-1 text-2xl font-bold">7x</p>
            <p className="text-xs text-zinc-400">weekly touchpoints</p>
          </article>
          <article className="rounded-xl border border-emerald-300/25 bg-emerald-500/10 p-4">
            <p className="text-xs uppercase tracking-[0.15em] text-emerald-200">Platforms</p>
            <p className="mt-1 text-2xl font-bold">IG + TikTok</p>
            <p className="text-xs text-zinc-400">reach, saves, stories</p>
          </article>
          <article className="rounded-xl border border-white/10 bg-black/25 p-4">
            <p className="text-xs uppercase tracking-[0.15em] text-zinc-400">Local Copy</p>
            <p className="mt-1 break-all text-xs text-zinc-300">{LOCAL_ARTIFACT}</p>
          </article>
        </section>

        <section className="rounded-2xl border border-white/10 bg-black/25 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold">Campaign Progress</h2>
              <p className="text-sm text-zinc-400">Mark posts as drafted/scheduled/published with notes for asset URLs or performance.</p>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-300">{pct}% complete</span>
          </div>
          <div className="mt-3 h-2 w-full rounded-full bg-zinc-800">
            <div className="h-2 rounded-full bg-gradient-to-r from-orange-500 to-indigo-500 transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-5">
            {byPillar.map((item) => (
              <div key={item.pillar} className="rounded-lg border border-white/10 bg-zinc-900/70 p-3 text-sm">
                <p className="font-semibold text-zinc-100">{item.pillar}</p>
                <p className="text-xs text-zinc-400">{item.count} posts</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-black/25 p-5">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-300">Weekly rhythm from Dr. Alicia</h2>
          <div className="mt-3 grid gap-2 md:grid-cols-7">
            {drAliciaWeeklyRhythm.map((item) => (
              <div key={item.theme} className="rounded-lg border border-white/10 bg-zinc-900/70 p-3 text-sm">
                <p className="font-semibold text-zinc-100">{item.day}</p>
                <p className="text-xs text-orange-200">{item.theme}</p>
                <p className="mt-1 text-xs text-zinc-500">{item.time}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-black/25 p-5">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-300">Rules of the campaign</h2>
          <ul className="mt-3 grid gap-2 md:grid-cols-2">
            {drAliciaCampaignRules.map((rule) => (
              <li key={rule} className="rounded-lg border border-white/10 bg-zinc-900/70 p-3 text-sm text-zinc-300">{rule}</li>
            ))}
          </ul>
        </section>

        {weeks.map((week) => {
          const posts = drAliciaSchedulerPosts.filter((post) => post.week === week);
          const weekDone = posts.filter((post) => progressById.get(taskKey(post.id))?.status === "done").length;
          return (
            <section key={week} className="rounded-2xl border border-white/10 bg-black/25 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-orange-200/80">Week {week}</p>
                  <h2 className="text-xl font-bold">{week === 1 ? "Trust + clarity" : week === 2 ? "Patterns + repair" : week === 3 ? "Worth + family systems" : "Support + conversion"}</h2>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">{weekDone}/{posts.length} complete</span>
              </div>

              <div className="mt-4 space-y-3">
                {posts.map((post) => {
                  const key = taskKey(post.id);
                  const saved = progressById.get(key);
                  const done = saved?.status === "done";
                  return (
                    <article key={post.id} className={`rounded-xl border p-4 ${statusClass(done)}`}>
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-zinc-300">{post.day} · {post.time}</span>
                        <span className="rounded border border-blue-400/20 bg-blue-500/10 px-2 py-0.5 text-blue-200">{post.platform}</span>
                        <span className="rounded border border-orange-400/20 bg-orange-500/10 px-2 py-0.5 text-orange-200">{post.pillar}</span>
                        <span className="rounded border border-purple-400/20 bg-purple-500/10 px-2 py-0.5 text-purple-200">{post.rhythm}</span>
                        <span className="rounded border border-white/10 bg-white/5 px-2 py-0.5 text-zinc-300">Owner: {post.owner}</span>
                      </div>

                      <div className="mt-3 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
                        <div>
                          <h3 className={`text-base font-semibold ${done ? "text-zinc-400 line-through" : "text-white"}`}>{post.title}</h3>
                          <p className="mt-1 text-xs text-purple-200">Source topic: {post.sourceTopic}</p>
                          <p className="mt-1 text-sm text-orange-100">Hook: {post.hook}</p>
                          <p className="mt-2 text-sm text-zinc-400">Format: {post.format}</p>
                          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-300">
                            {post.talkingPoints.map((point) => <li key={point}>{point}</li>)}
                          </ul>
                        </div>

                        <div className="space-y-3">
                          <details className="rounded-lg border border-white/10 bg-black/20 p-3">
                            <summary className="cursor-pointer text-sm text-cyan-200">Caption + creative prompt</summary>
                            <div className="mt-3 space-y-3 text-xs">
                              <div>
                                <p className="mb-1 uppercase tracking-wide text-zinc-500">Caption</p>
                                <textarea className="input min-h-24 text-xs" readOnly value={`${post.caption}\n\nCTA: ${post.cta}\n\n${post.hashtags}`} />
                              </div>
                              <div>
                                <p className="mb-1 uppercase tracking-wide text-zinc-500">Asset prompt</p>
                                <textarea className="input min-h-24 text-xs" readOnly value={post.assetPrompt} />
                              </div>
                            </div>
                          </details>

                          <div className="flex flex-wrap gap-2">
                            {done ? (
                              <form action={markMarketingTaskTodo}>
                                <input type="hidden" name="taskId" value={key} />
                                <button className="btn" type="submit">Mark not done</button>
                              </form>
                            ) : (
                              <form action={markMarketingTaskDone}>
                                <input type="hidden" name="taskId" value={key} />
                                <input type="hidden" name="resolution" value="Scheduled/published" />
                                <button className="btn btn-primary" type="submit">Mark done</button>
                              </form>
                            )}
                          </div>

                          <form action={saveMarketingTaskNote} className="flex flex-col gap-2">
                            <input type="hidden" name="taskId" value={key} />
                            <input name="note" className="input h-9 px-2 py-1 text-sm" placeholder="Asset link, scheduled date, result, edit note" defaultValue={saved?.note ?? ""} />
                            <button className="btn" type="submit">Save note</button>
                            {saved?.note ? <p className="break-words text-xs text-zinc-400">Saved: {saved.note}</p> : null}
                          </form>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </section>
    </main>
  );
}
