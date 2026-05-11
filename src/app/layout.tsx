import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import FormDraftGuard from "@/components/form-draft-guard";
import StorageMigrationGuard from "@/components/storage-migration-guard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
title: "Life OS",
description: "Personal command center",
};

export default function RootLayout({
children,
}: {
children: React.ReactNode;
}) {
return (
<html lang="en">
<body className="min-h-screen">
  <StorageMigrationGuard />
  <FormDraftGuard />
  <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/85 backdrop-blur">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
      <Link href="/" className="text-sm font-semibold tracking-wide text-zinc-100">Cozy Digital</Link>
      <nav className="flex items-center gap-2">
        <Link href="/" className="btn">Home</Link>
        <Link href="/pricing" className="btn">Pricing</Link>
        <Link href="/login" className="btn btn-primary">Client Login</Link>
      </nav>
    </div>
  </header>
  {children}
</body>
</html>
);
}
