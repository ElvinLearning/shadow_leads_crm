"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavPill({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      className={`nav-pill ${active ? "nav-pill-active" : ""}`}
    >
      {label}
    </Link>
  );
}
