import type { Metadata } from "next";
import Link from "next/link";
import FreeAuditForm from "@/components/free-audit-form";

export const metadata: Metadata = {
  title: "Free First-Impression Audit | Cozy Digital",
  description: "Submit your website or social profile and get a practical first-impression audit checklist from Cozy Digital.",
};

export default function FreeAuditPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="relative overflow-hidden border-b border-white/8 px-6 py-16 md:py-24">
        <div className="absolute inset-0 bg-grid opacity-25" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 75% 45% at 50% -10%, rgba(34,211,238,0.20) 0%, transparent 60%), radial-gradient(ellipse 55% 35% at 82% 55%, rgba(217,70,239,0.18) 0%, transparent 55%)",
          }}
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="mb-4 w-fit rounded-full border border-amber-300/30 bg-amber-500/10 px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] text-amber-200">
              Free First-Impression Audit
            </p>
            <h1 className="text-5xl font-black leading-[0.98] tracking-tight text-white md:text-7xl">
              Find the leaks costing you first-time visitors.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">
              Send your website or social profile, email, and phone number. You’ll get an instant 5-point checklist now, plus a captured audit request so Cozy Digital can follow up with the highest-impact cleanup points.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {["Headline clarity", "Trust signals", "Booking path"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-sm font-bold text-zinc-200">
                  <span className="mr-2 text-amber-300">✦</span>
                  {item}
                </div>
              ))}
            </div>
            <Link href="/cozy-booking" className="mt-8 inline-flex text-sm font-bold text-cyan-200 transition-colors hover:text-cyan-100">
              Ready now? Schedule the full call →
            </Link>
          </div>
          <FreeAuditForm />
        </div>
      </section>
    </main>
  );
}
