import DashboardShell from "@/components/dashboard/shell";

const stack = [
  "Next.js + Tailwind + shadcn/ui for speed and clean UI",
  "Vercel (frontend) + Supabase/Postgres (data)",
  "Resend or Postmark for transactional email",
  "Plausible or PostHog for analytics",
  "Cloudflare for DNS/CDN/security",
];

const aiWorkflow = [
  "Discovery prompt: niche, target user, conversion goal, offer, competitors",
  "Generate sitemap + wireframe copy with AI before writing code",
  "Use component-level prompts (hero, pricing, FAQ, CTA) not giant prompts",
  "Keep brand tokens fixed (colors, spacing, tone) so outputs stay coherent",
  "Use AI for variants (headlines/CTAs), then A/B test real traffic",
];

const delivery = [
  "Day 1: Offer + content intake + brand direction",
  "Day 2: AI-assisted first draft + review call",
  "Day 3: polish mobile, SEO basics, analytics, forms",
  "Day 4: launch + handoff + maintenance option",
];

const seo = [
  "One primary keyword per page + clear intent",
  "Programmatic metadata + OpenGraph + schema",
  "Fast pages (<2s), optimized images, minimal JS",
  "Internal links between money pages",
  "Create 3-5 niche blog posts for topical authority",
];

const pricing = [
  "Starter: $300-$500 one-page conversion site",
  "Growth: $700-$1200 multi-section site + lead capture",
  "Pro: $1500+ custom flows + booking + automations",
  "Maintenance: $79-$199/mo (edits, uptime, small SEO)",
];

const automation = [
  "Lead scrape/import -> enrich -> score",
  "Generate personalized outreach draft per lead",
  "Generate tailored landing page skeleton per niche",
  "Track reply rate, close rate, and monthly recurring revenue",
];

export default function SiteNotesPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="glass p-5">
          <h1 className="text-xl font-semibold">AI Website Playbook (for your Site)</h1>
          <p className="mt-1 text-sm text-zinc-300">
            Practical strategy to build and sell websites faster with AI while keeping quality high.
          </p>
        </div>

        <Section title="Recommended Stack" items={stack} />
        <Section title="Best AI Workflow (Prompt-to-Production)" items={aiWorkflow} />
        <Section title="4-Day Delivery System" items={delivery} />
        <Section title="SEO that Actually Matters" items={seo} />
        <Section title="Pricing Ladder" items={pricing} />
        <Section title="Automation Opportunities" items={automation} />

        <div className="glass p-5 text-sm text-zinc-300">
          <p className="font-medium text-zinc-100">Execution rule:</p>
          <p className="mt-1">
            AI does the first 70%. Your competitive advantage is final 30%: better taste, cleaner UX, clearer offer, and faster iteration.
          </p>
        </div>
      </div>
    </DashboardShell>
  );
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="glass p-5">
      <h2 className="text-lg font-semibold">{title}</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-200">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
