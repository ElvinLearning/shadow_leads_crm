import Link from "next/link";

const nav = [
{ href: "/dashboard", label: "Dashboard" },
{ href: "/jobs", label: "Jobs" },
{ href: "/skills", label: "Skills" },
{ href: "/clients", label: "Clients" },
{ href: "/weekly", label: "Weekly" },
{ href: "/coach", label: "Coach" },
];

export default function DashboardShell({
children,
}: {
children: React.ReactNode;
}) {
return (
<div className="min-h-screen">
<header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
<div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
<h1 className="text-lg font-semibold">Life OS</h1>
<nav className="flex gap-2">
{nav.map((item) => (
<Link
key={item.href}
href={item.href}
className="rounded-xl border border-zinc-800 px-3 py-1.5 text-sm text-zinc-300 hover:bg-zinc-900"
>
{item.label}
</Link>
))}
</nav>
</div>
</header>
<main className="mx-auto max-w-7xl px-6 py-8">{children}</main>
</div>
);
}
