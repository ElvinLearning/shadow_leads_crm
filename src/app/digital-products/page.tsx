import DashboardShell from "@/components/dashboard/shell";
import { contentAngles, launchTimeline, platformPlan, playbookSteps, productStack, productTiers } from "@/lib/digital-products";

export default function DigitalProductsPage() {
  const grouped = launchTimeline.reduce<Record<number, typeof launchTimeline>>((acc, task) => {
    if (!acc[task.week]) acc[task.week] = [];
    acc[task.week].push(task);
    return acc;
  }, {});

  return (
    <DashboardShell>
      <div className="grid gap-6 lg:grid-cols-4">
        <section className="space-y-6 lg:col-span-3">
          <div className="glass p-5">
            <h1 className="text-2xl font-semibold">Digital Product Playbook</h1>
            <p className="mt-2 text-sm text-zinc-300">Fastest low-customer-service move: sell barbershop Canva templates, follow-up scripts, and booking kits instead of custom service first.</p>
            <p className="mt-2 text-xs text-zinc-400">Store brand: Cozy Digital. First flagship product: The Chair-Fill Kit.</p>
          </div>

          <div className="glass p-5">
            <h2 className="text-lg font-semibold">Offer Stack</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {productStack.map((item) => (
                <div key={item.name} className="rounded-xl border border-white/10 bg-black/20 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold text-zinc-100">{item.name}</h3>
                      <p className="mt-1 text-xs text-amber-200">{item.price}</p>
                    </div>
                  </div>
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
                    {tier.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-5">
            <h2 className="text-lg font-semibold">4-Week Timeline</h2>
            <div className="mt-4 space-y-4">
              {Object.keys(grouped)
                .map(Number)
                .sort((a, b) => a - b)
                .map((week) => (
                  <div key={week} className="rounded-xl border border-white/10 bg-black/20 p-4">
                    <p className="text-sm font-semibold text-zinc-100">Week {week}</p>
                    <div className="mt-3 space-y-2">
                      {grouped[week].map((task) => (
                        <div key={task.id} className="rounded-lg border border-white/10 bg-zinc-950/40 p-3">
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-sm text-zinc-100">{task.title}</p>
                            <PriorityBadge priority={task.priority} />
                          </div>
                          <p className="mt-1 text-xs text-zinc-400">{task.details}</p>
                        </div>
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
            <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">Best move now</h2>
            <div className="mt-3 rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-4 text-sm text-emerald-100">
              Launch the <strong>Basic</strong> and <strong>Pro</strong> Chair-Fill Kit tiers first, on <strong>Gumroad</strong>, before spreading to four platforms.
            </div>
          </div>

          <div className="glass p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">Traffic stack</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-300">
              <li>TikTok demos</li>
              <li>IG Reels + stories</li>
              <li>Pinterest pins</li>
              <li>Cold DMs to local barbers</li>
            </ul>
          </div>
        </aside>
      </div>
    </DashboardShell>
  );
}

function PriorityBadge({ priority }: { priority: "high" | "medium" | "low" }) {
  if (priority === "high") return <span className="rounded-full border border-red-400/30 bg-red-500/20 px-2 py-0.5 text-[10px] uppercase text-red-200">high</span>;
  if (priority === "medium") return <span className="rounded-full border border-yellow-400/30 bg-yellow-500/20 px-2 py-0.5 text-[10px] uppercase text-yellow-200">medium</span>;
  return <span className="rounded-full border border-zinc-500/30 bg-zinc-700/20 px-2 py-0.5 text-[10px] uppercase text-zinc-200">low</span>;
}
