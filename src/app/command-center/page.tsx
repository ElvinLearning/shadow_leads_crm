import DashboardShell from "@/components/dashboard/shell";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

type LinkItem = { href: string; label: string; note?: string };

const akLinks: LinkItem[] = [
  { href: "/marketing", label: "Marketing Hub", note: "Social grader + campaign planning" },
  { href: "/digital-products", label: "Digital Products", note: "Offer stack + assets" },
];

const cozyLinks: LinkItem[] = [
  { href: "/cozy-boss", label: "Cozy Digital", note: "Primary control room" },
  { href: "/command-center/jobs", label: "Jobs", note: "Pipeline + resume tailoring" },

  { href: "/cozy-leads", label: "Leads", note: "CRM + lead scouting" },
  { href: "/", label: "Public Site", note: "Live public website" },
];

const quickActions: LinkItem[] = [
  { href: "/dashboard", label: "✓ Today" },
  { href: "/calendar", label: "◯ Calendar" },
  { href: "/inbox", label: "◎ Inbox" },
  { href: "/cozy-booking", label: "✎ Booking" },
  { href: "/missions", label: "◆ Missions" },
  { href: "/clients", label: "◈ Clients" },
];

export default async function CommandCenterPage() {
  const [clientCount, jobCount, goalCount] = await Promise.all([
    prisma.clientLead.count(),
    prisma.jobApplication.count(),
    prisma.goal.count({ where: { status: "active" } }),
  ]);

  const stats = [
    { label: "Clients Tracked", value: clientCount, accent: "amber" },
    { label: "Jobs in Pipeline", value: jobCount, accent: "purple" },
    { label: "Active Goals", value: goalCount, accent: "emerald" },
  ];

  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* Hero */}
        <section className="glass p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-300/80">Kayson Command Center</p>
          <h1 className="mt-2 text-3xl font-semibold">One dashboard. Two brands. Clear next moves.</h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">
            Use this page as the operating layer for Cozy Digital and AK Marlowe. Keep only high-focus actions here and route everything else to parking.
          </p>

          {/* Quick Stats */}
          <div className="mt-5 grid grid-cols-3 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-white/10 bg-black/20 p-3 text-center">
                <p className={`text-2xl font-bold text-${s.accent === "amber" ? "amber" : s.accent === "purple" ? "purple" : "emerald"}-300`}>
                  {s.value}
                </p>
                <p className="text-[0.65rem] uppercase tracking-wide text-zinc-500">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="mt-5 flex flex-wrap gap-2">
            {quickActions.map((item) => (
              <Link key={item.href} href={item.href} className="nav-pill">
                {item.label}
              </Link>
            ))}
          </div>
        </section>

        {/* Brand Cards */}
        <section className="grid gap-4 lg:grid-cols-2">
          <BrandCard
            title="AK Marlowe"
            status="Active"
            goals={[
              "Publish daily social push",
              "Drive review velocity",
              "Ship next ebook + bundle",
            ]}
            links={akLinks}
          />

          <BrandCard
            title="Cozy Digital"
            status="Active"
            goals={[
              "Lead with templates + analysis positioning",
              "Speed up follow-up and booking conversion",
              "Keep template package and offer pages consistent",
            ]}
            links={cozyLinks}
          />
        </section>

        {/* Brand Messaging Models */}
        <section className="glass p-5">
          <h3 className="text-base font-semibold">Brand Messaging Models</h3>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-black/20 p-3">
              <p className="text-sm font-semibold text-amber-200">AK Marlowe</p>
              <p className="mt-1 text-xs text-zinc-400">Trust Education Model</p>
              <p className="mt-2 text-sm text-zinc-300">Hook → simple lesson → tiny action → soft CTA</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/20 p-3">
              <p className="text-sm font-semibold text-purple-200">Cozy Digital</p>
              <p className="mt-1 text-xs text-zinc-400">Growth Stack Model</p>
              <p className="mt-2 text-sm text-zinc-300">Pain point → proof → tool/analysis offer → direct CTA</p>
            </div>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}

function BrandCard({
  title,
  status,
  goals,
  links,
}: {
  title: string;
  status: string;
  goals: string[];
  links: LinkItem[];
}) {
  return (
    <div className="glass p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">{title}</h2>
        <span className="rounded-full border border-amber-400/30 bg-amber-500/15 px-2 py-0.5 text-xs text-amber-100">{status}</span>
      </div>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-300">
        {goals.map((g) => <li key={g}>{g}</li>)}
      </ul>
      <div className="mt-4 grid gap-2">
        {links.map((item) => (
          <Link key={item.href} href={item.href} className="rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm hover:border-white/20">
            <div className="font-medium text-zinc-100">{item.label}</div>
            {item.note ? <div className="text-xs text-zinc-400">{item.note}</div> : null}
          </Link>
        ))}
      </div>
    </div>
  );
}
