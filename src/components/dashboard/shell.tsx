"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export interface NavSection {
  label: string;
  items: { href: string; label: string; icon: string }[];
}

export const navSections: NavSection[] = [
  {
    label: "Main",
    items: [
      { href: "/command-center", label: "Command Center", icon: "⌘" },
      { href: "/dashboard", label: "Today", icon: "◎" },
      { href: "/calendar", label: "Calendar", icon: "◉" },
    ],
  },
  {
    label: "Brands",
    items: [
      { href: "/marketing", label: "AK Marlowe", icon: "✦" },
      { href: "/cozy-boss", label: "Cozy Digital", icon: "◆" },
    ],
  },
  {
    label: "CRM",
    items: [
      { href: "/clients", label: "Clients", icon: "◈" },
      { href: "/cozy-leads", label: "Leads", icon: "◆" },
      { href: "/cozy-booking", label: "Booking", icon: "◎" },
      { href: "/inbox", label: "Inbox", icon: "◉" },
    ],
  },
  {
    label: "Ops",
    items: [
      { href: "/shadow-operator", label: "Shadow Op", icon: "◈" },
      { href: "/agents", label: "Agents & Credits", icon: "◉" },
    ],
  },
  {
    label: "Growth",
    items: [
      { href: "/command-center/jobs", label: "Jobs", icon: "◈" },
      { href: "/missions", label: "Missions", icon: "◉" },
      { href: "/collab", label: "Collab", icon: "◆" },
    ],
  },
];

export function NavSidebar() {
  const pathname = usePathname();

  return (
    <div className="relative flex h-full flex-col gap-5 overflow-y-auto px-2 py-5">
      {navSections.map((group) => (
        <div key={group.label}>
          <p className="mb-1.5 px-3 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-zinc-500">
            {group.label}
          </p>
          <div className="flex flex-col gap-0.5">
            {group.items.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition-colors ${
                    active
                      ? "bg-amber-500/15 font-medium text-amber-100"
                      : "text-zinc-400 hover:bg-white/5 hover:text-zinc-200"
                  }`}
                >
                  <span className="w-4 text-center text-xs opacity-60">{item.icon}</span>
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

interface ShellProps {
  children: React.ReactNode;
}

export default function DashboardShell({ children }: ShellProps) {
  return (
    <div className="min-h-screen bg-grid">
      <header className="sticky left-0 right-0 top-0 z-50 border-b border-white/8 bg-zinc-950/90 backdrop-blur-xl">
        <div className="flex h-16 items-center gap-3 px-4">
          <Link href="/command-center" className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-purple-600 text-sm font-bold text-white">
              OS
            </div>
            <span className="text-sm font-semibold text-zinc-100">Life OS</span>
          </Link>

          <div className="ml-auto flex items-center gap-2">
            <Link
              href="/dashboard"
              className="rounded-full px-4 py-1.5 text-xs font-semibold text-black shadow-md shadow-amber-500/20 transition-all hover:bg-amber-400"
              style={{ background: "linear-gradient(95deg, #ea580c 0%, #c2410c 42%, #7e22ce 100%)" }}
            >
              Today
            </Link>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-56 shrink-0 lg:block">
          <NavSidebar />
        </aside>

        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
