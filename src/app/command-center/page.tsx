import DashboardShell from "@/components/dashboard/shell";
import Link from "next/link";

type LinkItem = { href: string; label: string; note?: string };

const akLinks: LinkItem[] = [
  { href: "/marketing", label: "Marketing Hub", note: "Social grader + campaign planning" },
  { href: "/digital-products", label: "Digital Products", note: "Offer stack + assets" },
  { href: "/dashboard", label: "Operations Dashboard", note: "Daily action queue" },
];

const cozyLinks: LinkItem[] = [
  { href: "/cozy-leads", label: "Cozy Leads", note: "Lead pipeline + statuses" },
  { href: "/cozy-boss", label: "Cozy Boss", note: "Execution board + control room" },
  { href: "/barber-tools", label: "Barber Tools", note: "Template package + assets" },
];

const quickActions: LinkItem[] = [
  { href: "/dashboard", label: "Today" },
  { href: "/calendar", label: "Calendar" },
  { href: "/cozy", label: "Public Site" },
  { href: "/service", label: "Service Offer" },
  { href: "/client-flow-system", label: "Unique Mechanism" },
  { href: "/class", label: "Class / Grades" },
];

const parkingLot: LinkItem[] = [
  { href: "/jobs", label: "Jobs" },
  { href: "/clients", label: "Clients" },
  { href: "/collab", label: "Collab" },
  { href: "/credits", label: "Credits" },
  { href: "/network", label: "Network" },
];

const brandModels = [
  { brand: "AK Marlowe", model: "Trust Education Model", flow: "Hook → simple lesson → tiny action → soft CTA" },
  { brand: "Cozy Digital", model: "Growth Stack Model", flow: "Pain point → proof → tool/analysis offer → direct CTA" },
];

export default function CommandCenterPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <section className="rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-cyan-900/30 via-zinc-900 to-indigo-900/20 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-200/80">Kayson Command Center</p>
          <h1 className="mt-2 text-3xl font-semibold">One dashboard. Two brands. Clear next moves.</h1>
          <p className="mt-2 max-w-3xl text-sm text-zinc-200">Use this page as the operating layer for Cozy Digital and AK Marlowe. Keep only high-focus actions here and route everything else to parking.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {quickActions.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-full border border-cyan-300/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-100 hover:border-cyan-200/50">
                {item.label}
              </Link>
            ))}
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          <BrandCard
            title="AK Marlowe"
            status="Active · Publishing + product growth"
            goals={[
              "Publish daily social push",
              "Drive review velocity",
              "Ship next ebook + bundle",
            ]}
            links={akLinks}
          />

          <BrandCard
            title="Cozy Digital"
            status="Active · Growth stack rollout"
            goals={[
              "Lead with templates + analysis positioning",
              "Speed up follow-up and booking conversion",
              "Keep template package and offer pages consistent",
            ]}
            links={cozyLinks}
          />
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          <LaneCard title="Do Now" tone="emerald" items={quickActions} />
          <LaneCard title="Parking Lot" tone="amber" items={parkingLot} />
        </section>

        <section className="glass p-5">
          <h3 className="text-base font-semibold">Brand Messaging Models</h3>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {brandModels.map((m) => (
              <div key={m.brand} className="rounded-xl border border-white/10 bg-black/20 p-3">
                <p className="text-sm font-semibold text-zinc-100">{m.brand}</p>
                <p className="mt-1 text-xs text-cyan-200">{m.model}</p>
                <p className="mt-2 text-sm text-zinc-300">{m.flow}</p>
              </div>
            ))}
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
        <span className="rounded-full border border-cyan-400/30 bg-cyan-500/15 px-2 py-0.5 text-xs text-cyan-100">{status}</span>
      </div>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-300">
        {goals.map((g) => (
          <li key={g}>{g}</li>
        ))}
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

function LaneCard({ title, items, tone }: { title: string; items: LinkItem[]; tone: "emerald" | "amber" }) {
  const toneClass = tone === "emerald" ? "border-emerald-300/20" : "border-amber-300/20";
  return (
    <div className={`rounded-2xl border ${toneClass} bg-black/20 p-5`}>
      <h3 className="text-base font-semibold">{title}</h3>
      <div className="mt-3 space-y-2">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className="block rounded-lg border border-white/10 px-3 py-2 text-sm text-zinc-200 hover:border-white/20">
            <div>{item.label}</div>
            {item.note ? <div className="text-xs text-zinc-400">{item.note}</div> : null}
          </Link>
        ))}
      </div>
    </div>
  );
}
