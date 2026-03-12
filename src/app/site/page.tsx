import DashboardShell from "@/components/dashboard/shell";

const playbook = [
  {
    title: "1) Build Stack (simple + reliable)",
    points: [
      "Next.js + Tailwind for fast, clean frontend",
      "Vercel for hosting + Supabase/Postgres when you outgrow SQLite",
      "Cloudflare for DNS/security, PostHog/Plausible for analytics",
    ],
  },
  {
    title: "2) AI Workflow that actually works",
    points: [
      "Start with offer + target customer + desired conversion",
      "Use AI to draft sitemap/copy/components in small prompts, then refine",
      "Ship quickly, then improve with real user behavior and A/B testing",
    ],
  },
  {
    title: "3) Delivery system (4-day sprint)",
    points: [
      "Day 1: intake + offer + assets",
      "Day 2: AI-assisted first build + review",
      "Day 3: mobile polish + SEO + form/analytics",
      "Day 4: launch + handoff + maintenance setup",
    ],
  },
  {
    title: "4) Pricing + operations",
    points: [
      "Starter $300-$500 · Growth $700-$1200 · Pro $1500+",
      "Maintenance $79-$199/month for edits + uptime + minor SEO",
      "Track lead -> proposal -> close rate weekly inside your Site",
    ],
  },
];

export default function SiteNotesPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="glass p-5">
          <h1 className="text-xl font-semibold">Site Playbook</h1>
          <p className="mt-1 text-sm text-zinc-300">
            Clean reference for building and selling AI-assisted websites without fluff.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {playbook.map((section) => (
            <section key={section.title} className="glass p-5">
              <h2 className="text-lg font-semibold">{section.title}</h2>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-200">
                {section.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="glass p-5 text-sm text-zinc-300">
          <p className="font-medium text-zinc-100">Rule of thumb</p>
          <p className="mt-1">AI gives speed. You win with taste, clarity, and follow-through.</p>
        </div>
      </div>
    </DashboardShell>
  );
}
