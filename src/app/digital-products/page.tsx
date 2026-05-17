import DashboardShell from "@/components/dashboard/shell";
import { markMarketingTaskDone, markMarketingTaskTodo, toggleDigitalProductsSection } from "@/actions/marketing";
import { prisma } from "@/lib/prisma";
import { contentAngles, readyPosts } from "@/lib/digital-products";

const focusBoard = [
  {
    title: "Main focus",
    value: "Digital products (Barbers + Boomers)",
    sub: "Split lanes: barbers = now money, boomers = next build.",
  },
  {
    title: "Main offer",
    value: "Chair-Fill Kit Extended",
    sub: "Use Etsy for discovery and post today.",
  },
  {
    title: "Daily rule",
    value: "1 post, 1 story, 10 DMs",
    sub: "Keep this moving while you work your real job.",
  },
];

const launchPath = [
  {
    id: "dm-focus-1",
    title: "Post one product promo",
    details: "Show the pack, show previews, and tell people where to get it.",
  },
  {
    id: "dm-focus-2",
    title: "Post one value post",
    details: "Teach one simple barber branding or promo lesson.",
  },
  {
    id: "dm-focus-3",
    title: "Post one pain-point post",
    details: "Tie weak content to missed bookings and weak trust.",
  },
  {
    id: "dm-focus-4",
    title: "Send 10 barber DMs",
    details: "Use the Gumroad page as the link destination.",
  },
  {
    id: "dm-focus-5",
    title: "Track what gets replies or clicks",
    details: "Notice what angle gets attention so you can repeat it.",
  },
];

const systemLanes = [
  {
    title: "Sell now",
    bullets: ["Push Chair-Fill Kit Extended first", "Use Etsy as discovery, Gumroad as main destination", "Do not build new products before traffic starts moving"],
  },
  {
    title: "Post consistently",
    bullets: ["Make content from the product you already built", "Reuse the same angles in different formats", "Focus on Instagram, stories, and DMs first"],
  },
  {
    title: "Automate later",
    bullets: ["Use OpenRouter for caption drafts and promo ideas", "Add sales follow-up drafts next", "Script repetitive ops only after the flow is proven"],
  },
];

const seniorTechProducts = [
  {
    product: '"iPhone for Seniors" course',
    format: "Video course",
    platform: "Teachable or Udemy",
    move: "Best bigger offer. Start as a simple recorded starter course after the barber products are moving.",
  },
  {
    product: "Avoiding online scams guide",
    format: "Ebook/PDF",
    platform: "Gumroad or Etsy",
    move: "Fastest senior-tech product to make and sell. Strong next low-ticket candidate.",
  },
  {
    product: "Zoom / FaceTime setup guide",
    format: "Printable PDF",
    platform: "Etsy",
    move: "Very giftable and practical. Good simple Etsy-friendly product.",
  },
  {
    product: "Weekly tech tip newsletter",
    format: "Newsletter",
    platform: "Beehiiv or Substack",
    move: "Use beehiiv if you want more built-in product and growth tools. Use Substack if you want easier creator discovery and a simpler writing-first flow.",
  },
  {
    product: "1-on-1 tech coaching",
    format: "Service / calls",
    platform: "Intro or your own site",
    move: "High-ticket offer for people who want direct help. Good later upsell path.",
  },
  {
    product: "YouTube channel",
    format: "Free + monetized",
    platform: "YouTube",
    move: "Longer-term trust and traffic engine. Good for funneling into guides, calls, and the future course.",
  },
];

const seniorTechRoadmap = [
  "Fastest first product: Avoiding online scams guide",
  "Next easiest: Zoom / FaceTime setup guide",
  "Then: bundle both into a senior-tech starter bundle",
  "Then build the iPhone for Seniors course",
  "Then add coaching and newsletter around the audience",
  "Use YouTube as traffic, not your first monetization dependency",
];

const todayBarberPromoCaption = `Your chair could be full this week. 💈\n\nMost barbers skip posting because it takes too long.\nThese templates fix that — open Canva, swap the text, post.\n\n✅ Haircut specials\n✅ Client testimonials\n✅ Fresh cuts + kids promos\n✅ $14.99 on Etsy — copy & paste ready\n\n🔗 Link in bio\n\n#BarberLife #BarberMarketing #BarberBusiness #BarberOwner #CanvaTemplates #DigitalDownload`;

export default async function DigitalProductsPage() {
  const progress = await prisma.marketingTaskProgress.findMany();
  const map = new Map(progress.map((p) => [p.taskId, p.status]));

  const actionBoard = launchPath.map((task) => ({
    ...task,
    status: (map.get(task.id) as "todo" | "done" | undefined) ?? "todo",
  }));

  const postLibraryHidden = map.get("dp-section-ready-posts") === "done";
  const doneCount = actionBoard.filter((item) => item.status === "done").length;
  const nextTask = actionBoard.find((item) => item.status !== "done");

  return (
    <DashboardShell>
      <div className="space-y-6 text-zinc-100">
        <section className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-950 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">Cozy Digital focus board</p>
              <h1 className="mt-2 text-3xl font-semibold text-white">Digital marketing is the priority now</h1>
              <p className="mt-3 max-w-3xl text-sm text-zinc-300">A cleaner execution board for posting, selling, and tracking your next move without turning this page into a giant note dump.</p>
            </div>
            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100 backdrop-blur-sm">
              <strong>Next move:</strong> {nextTask ? nextTask.title : "Board complete. Keep selling and posting."}
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {focusBoard.map((card) => (
            <FocusCard key={card.title} {...card} />
          ))}
        </section>

        <section className="surface-band p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-orange-200/70">Digital Products Subcategories</p>
              <h2 className="mt-1 text-xl font-semibold text-white">Barbers (active) + Boomers (build queue)</h2>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-emerald-300/30 bg-emerald-500/10 px-3 py-1 text-emerald-100">Barbers · Active Revenue Lane</span>
              <span className="rounded-full border border-purple-300/30 bg-purple-500/10 px-3 py-1 text-purple-100">Boomers · Next Product Lane</span>
            </div>
          </div>
        </section>

        <section className="split-panel p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-white">Today Barber Post — Publish Flow</h2>
              <p className="mt-1 text-sm text-zinc-400">Use this exact flow and ship today’s promo without overthinking.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a className="btn" href="/digital-products/grader">Open Grader Tool</a>
              <span className="rounded-full border border-orange-300/30 bg-orange-500/10 px-3 py-1 text-xs text-orange-100">Platform: Etsy listing push</span>
            </div>
          </div>

          <div className="mt-4 grid gap-4 xl:grid-cols-[1.1fr,1.4fr]">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-wide text-zinc-500">Post checklist</p>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-zinc-200">
                <li>Choose Chair-Fill Kit Extended Etsy listing link</li>
                <li>Upload best preview carousel (clean before/after style)</li>
                <li>Paste caption from this board</li>
                <li>Add hashtags exactly as written</li>
                <li>Post to feed + share to story</li>
                <li>Send 10 DMs to barbers with story reply angle</li>
              </ol>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-wide text-zinc-500">Caption (copy/paste)</p>
              <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-white/10 bg-zinc-950/70 p-3 text-sm text-zinc-200">{todayBarberPromoCaption}</pre>
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.5fr,1fr]">
          <div className="rounded-3xl border border-white/10 bg-zinc-900/80 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-white">Action board</h2>
                <p className="mt-1 text-sm text-zinc-400">Follow this in order. Keep it simple and track what actually gets finished.</p>
              </div>
              <p className="text-sm text-zinc-400">{doneCount}/{actionBoard.length} done</p>
            </div>
            <div className="mt-5 space-y-3">
              {actionBoard.map((item, index) => (
                <TrackRow key={item.id} item={item} index={index + 1} />
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-zinc-900/80 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-sm">
              <h2 className="text-xl font-semibold text-white">What matters most</h2>
              <div className="mt-4 space-y-4">
                {systemLanes.map((lane) => (
                  <div key={lane.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <h3 className="text-sm font-semibold text-white">{lane.title}</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-300">
                      {lane.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-zinc-900/80 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-sm">
              <h2 className="text-xl font-semibold text-white">Content angles to rotate</h2>
              <div className="mt-4 grid gap-3">
                {contentAngles.map((angle) => (
                  <div key={angle} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-zinc-300">{angle}</div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-zinc-900/80 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-sm">
          <h2 className="text-xl font-semibold text-white">Other digital product lane to build next</h2>
          <p className="mt-1 text-sm text-zinc-400">Keep barber products as the current money push, but start shaping a second lane around senior-friendly tech help.</p>
          <div className="mt-5 grid gap-4 xl:grid-cols-[1.4fr,1fr]">
            <div className="space-y-3">
              {seniorTechProducts.map((item) => (
                <div key={item.product} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="text-base font-semibold text-white">{item.product}</h3>
                      <p className="mt-1 text-sm text-zinc-300">{item.move}</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-xs text-zinc-300">
                      <div><strong>Format:</strong> {item.format}</div>
                      <div className="mt-1"><strong>Platform:</strong> {item.platform}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <h3 className="text-base font-semibold text-white">Best order</h3>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-zinc-300">
                {seniorTechRoadmap.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-zinc-900/80 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-sm">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-white">Ready-to-use post library</h2>
              <p className="mt-1 text-sm text-zinc-400">Keep this visible when you need fast posting ideas. Hide it when you want a cleaner board.</p>
            </div>
            <form action={toggleDigitalProductsSection}>
              <input type="hidden" name="sectionId" value="dp-section-ready-posts" />
              <input type="hidden" name="hidden" value={postLibraryHidden ? "0" : "1"} />
              <button className="btn" type="submit">{postLibraryHidden ? "Show" : "Hide"}</button>
            </form>
          </div>

          {postLibraryHidden ? (
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-400">
              Post library hidden. Hit <strong>Show</strong> when you want quick plug-and-play ideas again.
            </div>
          ) : (
            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              {readyPosts.map((post) => (
                <div key={post.name} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <h3 className="text-base font-semibold text-white">{post.name}</h3>
                  <div className="mt-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Graphic text</p>
                    <div className="mt-2 rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-zinc-200">
                      {post.graphicText.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Caption</p>
                    <p className="mt-1 text-sm text-zinc-300">{post.caption}</p>
                  </div>
                  <div className="mt-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Style note</p>
                    <p className="mt-1 text-sm text-zinc-300">{post.style}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </DashboardShell>
  );
}

function TrackRow({ item, index }: { item: { id: string; title: string; status: "todo" | "done"; details?: string }; index: number }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-zinc-900">{index}</div>
          <div>
            <p className={`text-sm font-medium ${item.status === "done" ? "line-through text-zinc-500" : "text-white"}`}>{item.title}</p>
            {item.details ? <p className="mt-1 text-xs text-zinc-400">{item.details}</p> : null}
          </div>
        </div>
        <div>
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

function FocusCard({ title, value, sub }: { title: string; value: string; sub: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-zinc-900/80 p-5 shadow-[0_18px_40px_rgba(0,0,0,0.22)] backdrop-blur-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">{title}</p>
      <p className="mt-2 text-lg font-semibold text-white">{value}</p>
      <p className="mt-2 text-sm text-zinc-400">{sub}</p>
    </div>
  );
}
