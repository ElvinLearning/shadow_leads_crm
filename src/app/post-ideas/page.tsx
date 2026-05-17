import DashboardShell from "@/components/dashboard/shell";

const postTypes = [
  "Educational",
  "Before / After",
  "Offer",
  "Testimonial",
  "Behind the Scenes",
  "Tip / Myth-buster",
];

const goals = ["Bookings", "Trust", "Proof", "Offer", "Engagement"] as const;

const ideas = [
  { title: "Booking page teardown", type: "Educational", goal: "Bookings", visual: "Carousel with website screenshots and callouts", caption: "A cleaner booking page can turn more visitors into appointments. Here’s what to fix first.", status: "Saved" },
  { title: "No-show prevention checklist", type: "Tip / Myth-buster", goal: "Trust", visual: "Single graphic with 3-5 steps", caption: "No-shows usually aren’t random. The fix is a better reminder flow and clearer confirmation.", status: "Draft" },
  { title: "Before/after homepage", type: "Before / After", goal: "Proof", visual: "Split image showing old vs new homepage", caption: "Small changes in layout and CTA flow can improve bookings fast.", status: "Saved" },
];

export default function PostIdeasPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <section className="glass p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Cozy Digital · Post Ideas</p>
          <h2 className="mt-1 text-2xl font-semibold text-white">Create content with a visual direction and a clear angle</h2>
          <p className="mt-2 max-w-3xl text-sm text-zinc-400">Turn website work, booking systems, and client wins into posts you can actually publish.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="btn btn-primary">Generate Idea</button>
            <button className="btn">Save Draft</button>
            <button className="btn">Queue for Posting</button>
          </div>
        </section>

        <section className="grid gap-4 xl:grid-cols-3">
          <div className="glass p-5 xl:col-span-2">
            <h3 className="text-lg font-semibold text-white">Idea builder</h3>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <input className="input md:col-span-2" placeholder="Topic, service, or client win" />
              <select className="input">{postTypes.map((t) => <option key={t}>{t}</option>)}</select>
              <select className="input">{goals.map((g) => <option key={g}>{g}</option>)}</select>
              <textarea className="input md:col-span-2" rows={3} placeholder="What happened / what do you want to say?" />
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-wide text-zinc-500">Visual direction</p>
                <p className="mt-1 text-sm text-zinc-200">Single post, carousel, story, reel cover, or before/after comparison.</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-wide text-zinc-500">Caption structure</p>
                <p className="mt-1 text-sm text-zinc-200">Hook, problem, fix, proof, CTA.</p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-wide text-zinc-500">Draft output</p>
              <div className="mt-2 space-y-2 text-sm text-zinc-200">
                <p><span className="text-zinc-500">Hook:</span> Your booking page might be losing you appointments.</p>
                <p><span className="text-zinc-500">Visual:</span> Carousel showing a better homepage + booking CTA flow.</p>
                <p><span className="text-zinc-500">CTA:</span> DM for a quick booking audit.</p>
              </div>
            </div>
          </div>

          <div className="glass p-5">
            <h3 className="text-lg font-semibold text-white">Saved ideas</h3>
            <div className="mt-4 space-y-3">
              {ideas.map((idea) => (
                <div key={idea.title} className="rounded-xl border border-white/10 bg-black/20 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium text-white">{idea.title}</p>
                    <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] uppercase text-zinc-400">{idea.status}</span>
                  </div>
                  <p className="mt-2 text-xs text-zinc-400">{idea.type} · {idea.goal}</p>
                  <p className="mt-1 text-sm text-zinc-300">{idea.visual}</p>
                  <p className="mt-2 text-xs text-zinc-400">{idea.caption}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
