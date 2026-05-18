"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#how-it-works" },
  { label: "Pricing", href: "/pricing" },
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
  "/client-flow-system",
];

export default function CozyPublicHeader() {
  const pathname = usePathname();

  const show = publicPrefixes.some((p) =>
    p === "/" ? pathname === "/" : pathname === p || pathname?.startsWith(`${p}/`)
  );
  if (!show) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-zinc-950/90 backdrop-blur">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-3 px-4 py-3 md:grid-cols-[1fr_auto_1fr]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-zinc-100">
          <Image
            src="/brand/cozy-digital-logo.jpg"
            alt="Cozy Digital logo"
            width={30}
            height={30}
            className="rounded-lg border border-white/10"
          />
          <span>Cozy Digital</span>
        </Link>

        {/* Nav */}
        <nav className="hidden items-center justify-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1.5 text-sm text-zinc-400 transition-colors hover:bg-white/5 hover:text-zinc-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2">
          <Link
            href="/portal"
            className="hidden rounded-lg px-3 py-1.5 text-sm text-zinc-500 transition-colors hover:text-zinc-300 md:inline-block"
          >
            Client Login
          </Link>
          <Link
            href="/cozy-booking"
            className="rounded-full bg-amber-500 px-4 py-2 text-xs font-bold text-black shadow-md shadow-amber-500/25 transition-all hover:bg-amber-400"
          >
            Book Free Consultation
          </Link>
        </div>
      </div>
    </header>
  );
}
