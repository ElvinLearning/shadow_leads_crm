import DashboardShell from "@/components/dashboard/shell";
import { markMarketingTaskDone, markMarketingTaskTodo, toggleDigitalProductsSection } from "@/actions/marketing";
import { prisma } from "@/lib/prisma";
import { contentAngles, launchTimeline, makeIdeasFor, platformPlan, playbookSteps, productStack, productTiers, readyPosts, tonightChecklist } from "@/lib/digital-products";

export default async function DigitalProductsPage() {
  const progress = await prisma.marketingTaskProgress.findMany();
  const map = new Map(progress.map((p) => [p.taskId, p.status]));

  const timeline = launchTimeline.map((task) => ({
    ...task,
    status: (map.get(task.id) as "todo" | "done" | undefined) ?? "todo",
  }));

  const tonight = tonightChecklist.map((title, index) => ({
    id: `dp-tonight-${index + 1}`,
    title,
    status: (map.get(`dp-tonight-${index + 1}`) as "todo" | "done" | undefined) ?? (index < 2 ? "done" : "todo"),
  }));

  const postLibraryHidden = map.get("dp-section-ready-posts") === "done";

  const grouped = timeline.reduce<Record<number, typeof timeline>>((acc, task) => {
    if (!acc[task.week]) acc[task.week] = [];
    acc[task.week].push(task);
    return acc;
  }, {});

  const completedTonight = tonight.filter((item) => item.status === "done").length;
  const completedTimeline = timeline.filter((item) => item.status === "done").length;
  const nextTask = tonight.find((item) => item.status !== "done") || timeline.find((item) => item.status !== "done");

  return (
    <DashboardShell>
      <div className="grid gap-6 lg:grid-cols-4">
        <section className="space-y-6 lg:col-span-3">
          <div className="glass p-5">
            <h1 className="text-2xl font-semibold">Digital Product Playbook</h1>
            <p className="mt-2 text-sm text-zinc-300">ADHD-friendly version: one product, one platform, one traffic method, one clear next move.</p>
            <p className="mt-2 text-xs text-zinc-400">Store brand: Cozy Digital. First flagship product: The Chair-Fill Kit.</p>
          </div>

          <div className="glass p-5">
            <h2 className="text-lg font-semibold">Start Here</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <MiniCard title="Product" value="Chair-Fill Kit Basic" sub="Do not build Pro or Full first" />
              <MiniCard title="Platform" value="Gumroad" sub="Launch here first for speed" />
              <MiniCard title="Traffic" value="IG DMs + 1 Reel" sub="Do not split attention yet" />
            </div>
            <div className="mt-4 rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-4 text-sm text-emerald-100">
              <strong>Next move:</strong> {nextTask ? nextTask.title : "Everything on this board is complete. Time to sell."}
            </div>
          </div>

          <div className="glass p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">Tonight Checklist</h2>
              <p className="text-xs text-zinc-400">{completedTonight}/{tonight.length} done</p>
            </div>
            <div className="mt-4 space-y-2">
              {tonight.map((item) => (
                <TrackRow key={item.id} item={item} />
              ))}
            </div>
          </div>

          <div className="glass p-5">
            <h2 className="text-lg font-semibold">What to Make Ideas For</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {makeIdeasFor.map((idea) => (
                <div key={idea} className="rounded-xl border border-white/10 bg-black/20 p-3 text-sm text-zinc-200">{idea}</div>
              ))}
            </div>
          </div>

          <div className="glass p-5">
            <h2 className="text-lg font-semibold">Offer Stack</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {productStack.map((item) => (
                <div key={item.name} className="rounded-xl border border-white/10 bg-black/20 p-4">
                  <h3 className="text-base font-semibold text-zinc-100">{item.name}</h3>
                  <p className="mt-1 text-xs text-amber-200">{item.price}</p>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-300">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-5">
            <h2 className="text-lg font-semibold">Chair-Fill Kit Pricing</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {productTiers.map((tier) => (
                <div key={tier.name} className="rounded-xl border border-white/10 bg-black/20 p-4">
                  <p className="text-xs uppercase tracking-wide text-zinc-500">{tier.name}</p>
                  <p className="mt-2 text-2xl font-semibold text-zinc-100">{tier.price}</p>
                  <p className="mt-2 text-sm text-zinc-300">{tier.subtitle}</p>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-300">
                    {tier.includes.map((entry) => (
                      <li key={entry}>{entry}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">4-Week Timeline</h2>
              <p className="text-xs text-zinc-400">{completedTimeline}/{timeline.length} done</p>
            </div>
            <div className="mt-4 space-y-4">
              {Object.keys(grouped)
                .map(Number)
                .sort((a, b) => a - b)
                .map((week) => (
                  <div key={week} className="rounded-xl border border-white/10 bg-black/20 p-4">
                    <p className="text-sm font-semibold text-zinc-100">Week {week}</p>
                    <div className="mt-3 space-y-2">
                      {grouped[week].map((task) => (
                        <TrackRow key={task.id} item={task} />
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>

          <div className="glass p-5">
            <h2 className="text-lg font-semibold">Platform Launch Order</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {platformPlan.map((item) => (
                <div key={item.platform} className="rounded-xl border border-white/10 bg-black/20 p-4">
                  <p className="text-base font-semibold text-zinc-100">{item.platform}</p>
                  <p className="mt-2 text-sm text-zinc-300">{item.why}</p>
                  <p className="mt-2 text-xs text-amber-200">Move: {item.move}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">Ready-to-Use Post Library</h2>
              <form action={toggleDigitalProductsSection}>
                <input type="hidden" name="sectionId" value="dp-section-ready-posts" />
                <input type="hidden" name="hidden" value={postLibraryHidden ? "0" : "1"} />
                <button className="btn" type="submit">{postLibraryHidden ? "Show" : "Hide"}</button>
              </form>
            </div>
            {postLibraryHidden ? (
              <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-300">
                Post library hidden. Tap <strong>Show</strong> if you want it back.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                {readyPosts.map((post) => (
                  <div key={post.name} className="rounded-xl border border-white/10 bg-black/20 p-4">
                    <h3 className="text-base font-semibold text-zinc-100">{post.name}</h3>
                    <p className="mt-2 text-xs uppercase tracking-wide text-zinc-500">Graphic text</p>
                    <div className="mt-2 rounded-lg border border-white/10 bg-zinc-950/50 p-3 text-sm text-zinc-200">
                      {post.graphicText.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                    </div>
                    <p className="mt-3 text-xs uppercase tracking-wide text-zinc-500">Caption</p>
                    <p className="mt-1 text-sm text-zinc-300">{post.caption}</p>
                    <p className="mt-3 text-xs uppercase tracking-wide text-zinc-500">Style note</p>
                    <p className="mt-1 text-sm text-zinc-300">{post.style}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="glass p-5">
            <h2 className="text-lg font-semibold">Content to Post</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {contentAngles.map((angle) => (
                <div key={angle} className="rounded-xl border border-white/10 bg-black/20 p-3 text-sm text-zinc-200">{angle}</div>
              ))}
            </div>
          </div>

          <div className="glass p-5">
            <h2 className="text-lg font-semibold">Simple Playbook</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-zinc-300">
              {playbookSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </section>

        <aside className="space-y-4">
          <div className="glass p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">Best AI tool stack</h2>
            <div className="mt-3 space-y-3 text-sm text-zinc-300">
              <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                <p className="font-semibold text-zinc-100">1. ChatGPT + me</p>
                <p className="mt-1 text-xs text-zinc-400">Best overall for generating ad concepts, captions, CTA lines, product angles, and offer ideas fast.</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                <p className="font-semibold text-zinc-100">2. Canva Magic Write / Canva AI</p>
                <p className="mt-1 text-xs text-zinc-400">Best inside your actual design workflow for headline ideas, layout inspiration, and fast text variations.</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                <p className="font-semibold text-zinc-100">3. Pinterest + IG swipe file</p>
                <p className="mt-1 text-xs text-zinc-400">Not AI, but great for visual reference when your brain stalls. Save what looks premium, then remix.</p>
              </div>
            </div>
          </div>

          <div className="glass p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">How we should use AI</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-300">
              <li>You tell me the asset type, promo theme, and vibe.</li>
              <li>I generate 10 to 20 ideas at a time.</li>
              <li>You pick 1 to 3 and build only those.</li>
              <li>We repeat in small batches so you do not get overwhelmed.</li>
            </ul>
          </div>
        </aside>
      </div>
    </DashboardShell>
  );
}

function TrackRow({ item }: { item: { id: string; title: string; status: "todo" | "done"; details?: string; priority?: "high" | "medium" | "low" } }) {
  return (
    <div className="rounded-lg border border-white/10 bg-zinc-950/40 p-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className={`text-sm ${item.status === "done" ? "line-through text-zinc-500" : "text-zinc-100"}`}>{item.title}</p>
          {item.details ? <p className="mt-1 text-xs text-zinc-400">{item.details}</p> : null}
        </div>
        <div className="flex items-center gap-2">
          {item.priority ? <PriorityBadge priority={item.priority} /> : null}
          {item.status === "done" ? (
            <form action={markMarketingTaskTodo}>
              <input type="hidden" name="taskId" value={item.id} />
              <button className="btn" type="submit">Undo</button>
            </form>
          ) : (
            <form action={markMarketingTaskDone}>
              <input type="hidden" name="taskId" value={item.id} />
              <button className="btn btn-primary" type="submit">Done</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function MiniCard({ title, value, sub }: { title: string; value: string; sub: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/20 p-4">
      <p className="text-xs uppercase tracking-wide text-zinc-500">{title}</p>
      <p className="mt-2 text-base font-semibold text-zinc-100">{value}</p>
      <p className="mt-1 text-xs text-zinc-400">{sub}</p>
    </div>
  );
}

function PriorityBadge({ priority }: { priority: "high" | "medium" | "low" }) {
  if (priority === "high") return <span className="rounded-full border border-red-400/30 bg-red-500/20 px-2 py-0.5 text-[10px] uppercase text-red-200">high</span>;
  if (priority === "medium") return <span className="rounded-full border border-yellow-400/30 bg-yellow-500/20 px-2 py-0.5 text-[10px] uppercase text-yellow-200">medium</span>;
  return <span className="rounded-full border border-zinc-500/30 bg-zinc-700/20 px-2 py-0.5 text-[10px] uppercase text-zinc-200">low</span>;
}
