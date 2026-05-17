import DashboardShell from "@/components/dashboard/shell";
import Link from "next/link";

const setupItems = [
  {
    tier: "🥇 This Week",
    color: "border-yellow-400/20 bg-yellow-500/5",
    badge: "border-yellow-400/30 bg-yellow-500/10 text-yellow-200",
    tools: [
      {
        name: "ManyChat",
        tag: "IG + FB DM Automation",
        priority: "Highest ROI",
        cost: "Free tier",
        desc: "Someone comments 'cards' → ManyChat auto-DMs them with your Shopify link. Set triggers for: cards, book, link, where, buy, how much, price, get it, order.",
        action: "https://manychat.com",
      },
      {
        name: "Buffer or Later",
        tag: "Content Scheduling",
        priority: "Weekly batch",
        cost: "Later free · Buffer $6/mo",
        desc: "Every Sunday: upload 7 images, paste 7 captions + hashtags, set posting times (8am, 7pm). Posts go live automatically.",
        action: "https://later.com",
      },
      {
        name: "Google Alerts",
        tag: "Scam News Monitoring",
        priority: "Free",
        cost: "Free",
        desc: "Alerts for: 'senior scam 2026', 'elder fraud', 'AI voice cloning scam', 'grandparent scam'. Breaking news → topical post same day → 3-5x reach.",
        action: "https://google.com/alerts",
      },
    ],
  },
  {
    tier: "🥈 Within 2 Weeks",
    color: "border-zinc-400/20 bg-zinc-500/5",
    badge: "border-zinc-400/30 bg-zinc-500/10 text-zinc-200",
    tools: [
      {
        name: "Make.com — Review Requests",
        tag: "Etsy/Shopify Automation",
        priority: "Solves review problem",
        cost: "Free tier",
        desc: "New order → wait 8 days → auto-email: 'Hi [name], hope the cards arrived safely! If they've been helpful, an honest review means the world 💛'. Runs 24/7.",
        action: "https://make.com",
      },
      {
        name: "Make.com — Sales Dashboard",
        tag: "Unified Revenue Tracking",
        priority: "One view all platforms",
        cost: "Free tier",
        desc: "Every Etsy + Shopify + Gumroad sale → row added to one Google Sheet. See all revenue in real time without logging into 3 dashboards.",
        action: "https://make.com",
      },
      {
        name: "Claude API via Make.com",
        tag: "Content Repurposing",
        priority: "1 caption → 3 versions",
        cost: "API usage",
        desc: "Post on Instagram → Make.com grabs caption → sends to Claude: 'Rewrite for Facebook group. Remove hashtags. Different opening line.' → drops in Google Doc.",
        action: "https://make.com",
      },
    ],
  },
  {
    tier: "🥉 Next Month",
    color: "border-orange-400/20 bg-orange-500/5",
    badge: "border-orange-400/30 bg-orange-500/10 text-orange-200",
    tools: [
      {
        name: "Beehiiv",
        tag: "Email Newsletter",
        priority: "At 200 IG followers",
        cost: "Free to start",
        desc: "Launch 'The Weekly Shield'. Auto-sequence: Day 0 welcome + free checklist → Day 3 top scams → Day 7 card pack offer → Day 14 book offer. One setup, runs forever.",
        action: "https://beehiiv.com",
      },
      {
        name: "Klaviyo",
        tag: "Shopify Email Flows",
        priority: "Passive revenue",
        cost: "Free up to 250 contacts",
        desc: "Abandoned cart → email 1hr later. Post-purchase → review request. 30 days → 'share with a friend' referral email.",
        action: "https://klaviyo.com",
      },
    ],
  },
];

const buildOrder = [
  { week: "Week 1",   items: "ManyChat → Buffer/Later → Google Alerts" },
  { week: "Week 2",   items: "Make.com review requests" },
  { week: "Week 3",   items: "Make.com sales dashboard" },
  { week: "Month 2",  items: "Claude API content repurposing + Beehiiv newsletter" },
  { week: "Month 3",  items: "Klaviyo email flows" },
];

const tabs = [
  { href: "/marketing/social-calendar", label: "📅 Social Calendar", desc: "Sprint 1 · 7 days · 12 posts · Senior Scam Protection Card Pack" },
  { href: "/ak-marlowe-stats.html",    label: "📈 Stats Tracker",    desc: "Full dashboard for snapshots, post performance, sales, ads, reviews, and AI export." },
  { href: "/marketing/social-grader",   label: "🔍 Brand Reviewer",  desc: "Grade AK Marlowe visuals for readability, trust, CTA, and conversion." },
];

export default function AKMarlowePage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="glass p-6">
          <h1 className="text-2xl font-semibold">AK Marlowe</h1>
          <p className="mt-1 text-sm text-zinc-400">Senior scam protection content brand. Built for ranking, refining, repeating.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              ["Niche", "Senior scam protection"],
              ["Offer", "6-card physical card pack"],
              ["Model", "Shock stat → lesson → tiny action → soft CTA"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-white/10 bg-black/20 p-3">
                <p className="text-[10px] uppercase tracking-wide text-zinc-500">{label}</p>
                <p className="mt-1 text-sm text-zinc-200">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sub-tabs */}
        <div className="grid gap-4 sm:grid-cols-3">
          {tabs.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              className="glass p-5 rounded-2xl border border-white/10 hover:border-cyan-300/30 hover:bg-cyan-500/5 transition-all group"
            >
              <p className="text-lg font-semibold group-hover:text-cyan-100 transition-colors">{tab.label}</p>
              <p className="mt-1 text-sm text-zinc-400">{tab.desc}</p>
              <p className="mt-3 text-xs text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">Open →</p>
            </Link>
          ))}
        </div>

        {/* Automation Setup */}
        <div className="glass p-5 space-y-6">
          <div>
            <h2 className="text-lg font-semibold">Automation Setup Roadmap</h2>
            <p className="mt-1 text-sm text-zinc-400">Tools that run your content + sales engine 24/7 without you.</p>
          </div>

          {setupItems.map((tier) => (
            <div key={tier.tier} className={`rounded-2xl border p-4 space-y-3 ${tier.color}`}>
              <h3 className="text-sm font-bold">{tier.tier}</h3>
              <div className="grid gap-3 md:grid-cols-3">
                {tier.tools.map((tool) => (
                  <a
                    key={tool.name}
                    href={tool.action}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-white/10 bg-black/20 p-3 hover:border-cyan-300/30 hover:bg-cyan-500/5 transition-all group block"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <p className="text-sm font-semibold text-zinc-100 group-hover:text-cyan-100 transition-colors">{tool.name}</p>
                      <span className={`text-[10px] border rounded px-1.5 py-0.5 whitespace-nowrap ${tier.badge}`}>{tool.cost}</span>
                    </div>
                    <p className="text-[10px] uppercase tracking-wide text-zinc-500 mb-1">{tool.tag} · {tool.priority}</p>
                    <p className="text-xs text-zinc-400">{tool.desc}</p>
                  </a>
                ))}
              </div>
            </div>
          ))}

          {/* Build order */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-400 mb-3">Your Build Order</h3>
            <div className="space-y-2">
              {buildOrder.map((row) => (
                <div key={row.week} className="flex items-start gap-3 rounded-lg border border-white/10 bg-black/20 px-4 py-2">
                  <span className="text-xs font-mono text-zinc-500 w-16 flex-shrink-0 mt-0.5">{row.week}</span>
                  <span className="text-sm text-zinc-300">{row.items}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick stats placeholder */}
        <div className="glass p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400 mb-3">Sprint 1 At a Glance</h2>
          <div className="grid gap-3 sm:grid-cols-4">
            {[
              ["Posts Planned", "12"],
              ["Days", "7"],
              ["Platforms", "IG + FB"],
              ["Goal", "Sales + Saves"],
            ].map(([label, val]) => (
              <div key={label} className="rounded-xl border border-white/10 bg-black/20 p-3 text-center">
                <p className="text-2xl font-bold text-zinc-100">{val}</p>
                <p className="text-[10px] uppercase tracking-wide text-zinc-500 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
