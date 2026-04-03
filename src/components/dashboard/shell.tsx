import Link from "next/link";

const nav = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/inbox", label: "Inbox" },
  { href: "/calendar", label: "Calendar" },
  { href: "/class", label: "Class" },
  { href: "/jobs", label: "Jobs" },
  { href: "/skills", label: "Skills" },
  { href: "/clients", label: "Clients" },
  { href: "/weekly", label: "Weekly" },
  { href: "/coach", label: "Coach" },
  { href: "/approvals", label: "Approvals" },
  { href: "/missions", label: "Missions" },
  { href: "/site", label: "Site Notes" },
  { href: "/jobos", label: "JobOS" },
  { href: "/marketing", label: "Marketing" },
  { href: "/barber-leads", label: "Barber Leads" },
  { href: "/agents", label: "Agents" },
  { href: "/boss", label: "Boss" },
  { href: "/cozy-boss", label: "Cozy Boss" },
  { href: "/collab", label: "Collab" },
];

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-grid">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Life OS</p>
            <h1 className="text-lg font-semibold text-white">Kayson Command Center</h1>
          </div>
          <nav className="flex flex-wrap gap-2">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="nav-pill">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
