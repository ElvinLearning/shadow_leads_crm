import Image from "next/image";
import Link from "next/link";

const nav = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/network", label: "Network" },
  { href: "/inbox", label: "Inbox" },
  { href: "/calendar", label: "Calendar" },
  { href: "/class", label: "Class" },
  { href: "/jobs", label: "Jobs" },
  { href: "/skills", label: "Skills" },
  { href: "/clients", label: "Clients" },

  { href: "/marketing", label: "Marketing" },
  { href: "/marketing/social-grader", label: "Social Grader" },
  { href: "/digital-products", label: "Digital Products" },
  { href: "/cozy-leads", label: "Cozy Leads" },
  { href: "/agents", label: "Agents" },
  { href: "/boss", label: "Boss" },
  { href: "/cozy-boss", label: "Cozy Boss" },
  { href: "/collab", label: "Collab" },
];

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-grid">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[1800px] flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <Image src="/brand/kayson-command-center-logo.png" alt="Kayson Command Center logo" width={40} height={40} className="rounded-xl border border-white/10 bg-white/5" />
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Life OS</p>
              <h1 className="text-lg font-semibold text-white">Kayson Command Center</h1>
            </div>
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
      <main className="mx-auto w-full max-w-[1800px] px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
