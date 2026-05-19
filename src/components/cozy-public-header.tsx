"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const calendlyUrl = "https://calendly.com/messagewasdeleted/30min";

const navLinks = [
  { label: "Our Process", href: "/#how-it-works" },
  { label: "Blog", href: "/blog" },
  { label: "Resources", href: "/#resources" },
  { label: "About", href: "/cozy" },
];

// Public website routes that show this header (NOT dashboard pages using DashboardShell).
const publicPrefixes = [
  "/",
  "/cozy",
  "/service",
  "/website-builder",
  "/pricing",
  "/portal",
  "/cozy-booking",
  "/barber-booking",
  "/blog",
  "/client-flow-system",
];

export default function CozyPublicHeader() {
  const pathname = usePathname();

  const show = publicPrefixes.some((p) =>
    p === "/" ? pathname === "/" : pathname === p || pathname?.startsWith(`${p}/`)
  );
  if (!show) return null;

  return (
    <header className="sticky top-0 z-50 h-[54px] border-b border-white/10 bg-black/95 backdrop-blur">
      <div className="mx-auto grid h-full max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-5 md:grid-cols-[1fr_auto_1fr] md:px-7">
        <Link href="/" className="flex min-w-0 items-center gap-3 text-lg font-black tracking-tight text-purple-300 md:text-xl">
          <Image
            src="/brand/cozy-digital-logo.jpg"
            alt="Cozy Digital logo"
            width={34}
            height={34}
            className="h-9 w-9 rounded-md border border-purple-400/25 object-cover"
          />
          <span className="truncate">Cozy Digital</span>
        </Link>

        <nav className="hidden items-center justify-center gap-14 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-zinc-100 transition-colors hover:text-purple-300"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end">
          <a
            href={calendlyUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-md bg-purple-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-purple-800/30 transition-all hover:bg-purple-500 md:px-6"
          >
            Schedule a Call
          </a>
        </div>
      </div>
    </header>
  );
}
