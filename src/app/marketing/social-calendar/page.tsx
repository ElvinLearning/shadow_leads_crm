import DashboardShell from "@/components/dashboard/shell";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  markMarketingTaskDone,
  markMarketingTaskTodo,
  saveMarketingTaskNote,
  queueSocialAssetGeneration,
  markSocialAssetReady,
  resetSocialAsset,
} from "@/actions/marketing";

const ARTIFACT_URL = "https://claude.ai/public/artifacts/72b7ad3f-b004-4990-ada0-f8ab26bbc80a";

type Post = {
  id: string;
  day: number;
  time: string;
  image: string;
  title: string;
  angle: string;
  platform: string;
  prompt: string;
  caption: string;
  hashtags: string;
};

const defaultHashtags = "#Seniors #ScamAwareness #ElderCare #CaregiverTips #FraudPrevention #AgingParents #SeniorSafety #AKMarlowe";

const mkPost = (id: string, day: number, time: string, image: string, title: string, angle: string): Post => ({
  id,
  day,
  time,
  image,
  title,
  angle,
  platform: "IG + FB",
  prompt: `Create a premium social graphic for AK Marlowe. Topic: ${title}. Angle: ${angle}. Style: deep navy background, cream text, gold accents, elegant serif + clean sans-serif. Keep headline bold and highly readable on mobile. Leave subtle CTA space at the bottom. No typos.`,
  caption: `Scammers are counting on confusion and urgency. ${title} is a reminder to slow down, verify, and protect your family with clear scripts and simple steps.\n\nIf this helped, share it with someone caring for an aging parent. 💛\n\nGet the Senior Scam Protection Card Pack (link in bio/comments).`,
  hashtags: defaultHashtags,
});

const posts: Post[] = [
  mkPost("d1-now", 1, "Now", "Image 9", "Phone Scam — Unknown Caller", "Hook — phone scam emotional opener"),
  mkPost("d2-8am", 2, "8AM", "Image 7", "Quote Card — I'm Hanging Up Now", "Quote card with script language"),
  mkPost("d2-7pm", 2, "7PM", "Image 6", "AI Voice Scams — Sunflower Code Word", "AI voice cloning awareness + family code word"),
  mkPost("d3-9am", 3, "9AM", "Image 2", "Vertical Product Layout — Help Protect Aging Parents", "Product reveal with feature breakdown"),
  mkPost("d3-7pm", 3, "7PM", "Image 8", "What's Inside the 6-Card Set", "Educational breakdown — high save potential"),
  mkPost("d4-8am", 4, "8AM", "Image 4", "For Caregivers — Desk Scene with Phone", "Adult-child caregiver gift angle"),
  mkPost("d4-7pm", 4, "7PM", "Image 12", "Give Them Confidence — Grandmother & Granddaughter", "Emotional family trust hook"),
  mkPost("d5-8am", 5, "8AM", "Image 5", "3 Questions Before You Answer Any Unknown Number", "Practical checklist post"),
  mkPost("d5-7pm", 5, "7PM", "Image 10", "Caregiver Script: What to Say After a Scam Call", "Short script + reassurance"),
  mkPost("d6-8am", 6, "8AM", "Image 3", "Red Flags: Urgent Payment Requests", "Fast red-flag education"),
  mkPost("d6-7pm", 6, "7PM", "Image 11", "Mini Testimonial + Reminder Card", "Social proof + gentle CTA"),
  mkPost("d7-now", 7, "Now", "Image 1", "Week Recap + Shop CTA", "Week roundup + direct purchase CTA"),
];

export default async function SocialCalendarPage() {
  const keys = posts.map((p) => `ak-social:${p.id}`);
  const progress = await prisma.marketingTaskProgress.findMany({ where: { taskId: { in: keys } } });
  const progressById = new Map(progress.map((p) => [p.taskId, p]));

  const postedCount = posts.filter((p) => progressById.get(`ak-social:${p.id}`)?.status === "done").length;
  const pct = Math.round((postedCount / posts.length) * 100);
  const days = Array.from(new Set(posts.map((p) => p.day))).sort((a, b) => a - b);

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="glass p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Link href="/marketing" className="text-xs text-zinc-400 hover:text-zinc-200">← AK Marlowe</Link>
            </div>
            <h1 className="text-2xl font-semibold">Social Calendar · Sprint 1</h1>
            <p className="mt-1 text-sm text-zinc-400">Integrated in Command Center · 7 days · 12 posts</p>
          </div>
          <a href={ARTIFACT_URL} target="_blank" rel="noopener noreferrer" className="btn">Open old artifact</a>
        </div>

        <div className="glass p-5">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">Sprint Progress</h2>
            <span className="text-sm text-zinc-300">{postedCount} / {posts.length} posted · {pct}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
            <div className="h-full rounded-full bg-emerald-500 transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
        </div>

        {days.map((day) => {
          const dayPosts = posts.filter((p) => p.day === day);
          const dayDone = dayPosts.filter((p) => progressById.get(`ak-social:${p.id}`)?.status === "done").length;
          return (
            <div key={day} className="glass p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold">Day {day}</h2>
                <span className={`text-xs px-2 py-0.5 rounded-full border ${dayDone === dayPosts.length ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200" : "border-white/10 bg-black/20 text-zinc-400"}`}>
                  {dayDone}/{dayPosts.length} posted
                </span>
              </div>
              <div className="space-y-3">
                {dayPosts.map((post) => {
                  const key = `ak-social:${post.id}`;
                  const saved = progressById.get(key);
                  const done = saved?.status === "done";

                  const claudeKey = `ak-social-asset:${post.id}:claude-design`;
                  const geminiKey = `ak-social-asset:${post.id}:gemini`;
                  const claudeAsset = progressById.get(claudeKey);
                  const geminiAsset = progressById.get(geminiKey);
                  const claudeReady = claudeAsset?.status === "done";
                  const geminiReady = geminiAsset?.status === "done";
                  const claudeRes = claudeAsset?.resolution || "";
                  const geminiRes = geminiAsset?.resolution || "";
                  const claudePending = !claudeReady && claudeRes.startsWith("queued:");
                  const geminiPending = !geminiReady && geminiRes.startsWith("queued:");
                  const claudeError = !claudeReady && claudeRes.startsWith("error:");
                  const geminiError = !geminiReady && geminiRes.startsWith("error:");
                  return (
                    <div key={post.id} className={`rounded-xl border p-4 ${done ? "border-emerald-400/20 bg-emerald-500/5" : "border-white/10 bg-black/20"}`}>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-xs font-mono text-zinc-500">{post.time}</span>
                        <span className="text-xs border border-white/10 rounded px-1.5 py-0.5 text-zinc-400">{post.image}</span>
                        <span className="text-xs border border-blue-400/20 bg-blue-500/10 rounded px-1.5 py-0.5 text-blue-300">{post.platform}</span>
                      </div>

                      <p className={`text-sm font-semibold ${done ? "line-through text-zinc-500" : "text-zinc-100"}`}>{post.title}</p>
                      <p className="text-xs text-zinc-400 mt-0.5">{post.angle}</p>

                      <details className="mt-3 rounded-lg border border-white/10 bg-black/20 p-3">
                        <summary className="cursor-pointer text-sm text-cyan-200">Open post details (prompt + caption + hashtags)</summary>
                        <div className="mt-3 space-y-3 text-xs">
                          <div>
                            <p className="mb-1 uppercase tracking-wide text-zinc-500">Image Prompt</p>
                            <textarea className="input min-h-20 w-full text-xs" readOnly value={post.prompt} />
                          </div>
                          <div>
                            <p className="mb-1 uppercase tracking-wide text-zinc-500">Caption</p>
                            <textarea className="input min-h-24 w-full text-xs" readOnly value={post.caption} />
                          </div>
                          <div>
                            <p className="mb-1 uppercase tracking-wide text-zinc-500">Hashtags</p>
                            <textarea className="input min-h-14 w-full text-xs" readOnly value={post.hashtags} />
                          </div>
                        </div>
                      </details>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {done ? (
                          <form action={markMarketingTaskTodo}>
                            <input type="hidden" name="taskId" value={key} />
                            <button className="btn" type="submit">Mark not posted</button>
                          </form>
                        ) : (
                          <form action={markMarketingTaskDone}>
                            <input type="hidden" name="taskId" value={key} />
                            <input type="hidden" name="resolution" value="Posted" />
                            <button className="btn btn-primary" type="submit">Mark posted</button>
                          </form>
                        )}
                      </div>

                      <div className="mt-3 rounded-xl border border-white/10 bg-black/20 p-3 space-y-3">
                        <div className="flex items-center justify-between">
                          <p className="text-xs uppercase tracking-wide text-zinc-500">Generate Creative (Claude vs Gemini)</p>
                          <p className="text-xs text-zinc-400">Tap Generate, then download PNG when ready</p>
                        </div>

                        <div className="space-y-2">
                          <div className="rounded-lg border border-white/10 p-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm text-zinc-200">Claude Design</span>
                              <div className="flex items-center gap-2">
                                <span className={`text-[10px] px-2 py-0.5 rounded-full border ${claudeReady ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200" : claudeError ? "border-red-400/30 bg-red-500/10 text-red-200" : claudePending ? "border-amber-400/30 bg-amber-500/10 text-amber-200" : "border-white/15 bg-white/5 text-zinc-300"}`}>
                                  {claudeReady ? "ready" : claudeError ? "error" : claudePending ? "pending" : "idle"}
                                </span>
                                <form action={queueSocialAssetGeneration}>
                                  <input type="hidden" name="taskId" value={claudeKey} />
                                  <input type="hidden" name="provider" value="claude-design" />
                                  <input type="hidden" name="postId" value={post.id} />
                                  <input type="hidden" name="postPrompt" value={post.prompt} />
                                  <button className="btn" type="submit">Generate</button>
                                </form>
                              </div>
                            </div>
                            {claudeAsset?.note ? (
                              <a className="mt-2 inline-block text-xs text-cyan-300 underline" href={claudeAsset.note} download target="_blank" rel="noreferrer">Download PNG</a>
                            ) : null}
                          </div>

                          <div className="rounded-lg border border-white/10 p-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm text-zinc-200">Gemini</span>
                              <div className="flex items-center gap-2">
                                <span className={`text-[10px] px-2 py-0.5 rounded-full border ${geminiReady ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200" : geminiError ? "border-red-400/30 bg-red-500/10 text-red-200" : geminiPending ? "border-amber-400/30 bg-amber-500/10 text-amber-200" : "border-white/15 bg-white/5 text-zinc-300"}`}>
                                  {geminiReady ? "ready" : geminiError ? "error" : geminiPending ? "pending" : "idle"}
                                </span>
                                <form action={queueSocialAssetGeneration}>
                                  <input type="hidden" name="taskId" value={geminiKey} />
                                  <input type="hidden" name="provider" value="gemini" />
                                  <input type="hidden" name="postId" value={post.id} />
                                  <input type="hidden" name="postPrompt" value={post.prompt} />
                                  <button className="btn" type="submit">Generate</button>
                                </form>
                              </div>
                            </div>
                            {geminiAsset?.note ? (
                              <a className="mt-2 inline-block text-xs text-cyan-300 underline" href={geminiAsset.note} download target="_blank" rel="noreferrer">Download PNG</a>
                            ) : null}
                          </div>
                        </div>

                        <div className="grid gap-2 md:grid-cols-2">
                          <form action={markSocialAssetReady} className="flex flex-col gap-2">
                            <input type="hidden" name="taskId" value={claudeKey} />
                            <input name="assetUrl" className="input h-9 px-2 py-1 text-sm" placeholder="Paste Claude URL or local generated file path" />
                            <button className="btn" type="submit">Mark Claude ready</button>
                          </form>
                          <form action={markSocialAssetReady} className="flex flex-col gap-2">
                            <input type="hidden" name="taskId" value={geminiKey} />
                            <input name="assetUrl" className="input h-9 px-2 py-1 text-sm" placeholder="Paste Gemini URL or local generated file path" />
                            <button className="btn" type="submit">Mark Gemini ready</button>
                          </form>
                        </div>

                        <div className="flex gap-2">
                          <form action={resetSocialAsset}>
                            <input type="hidden" name="taskId" value={claudeKey} />
                            <button className="btn" type="submit">Reset Claude</button>
                          </form>
                          <form action={resetSocialAsset}>
                            <input type="hidden" name="taskId" value={geminiKey} />
                            <button className="btn" type="submit">Reset Gemini</button>
                          </form>
                        </div>
                      </div>

                      <form action={saveMarketingTaskNote} className="mt-3 flex flex-wrap items-center gap-2">
                        <input type="hidden" name="taskId" value={key} />
                        <input name="note" className="input h-9 min-w-[240px] flex-1 px-2 py-1 text-sm" placeholder="Optional: post url, performance note, what changed" defaultValue={saved?.note ?? ""} />
                        <button className="btn" type="submit">Save note</button>
                      </form>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </DashboardShell>
  );
}
