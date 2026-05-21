"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Plan = { id: string; name: string; price: string; note: string; href: string };

const plans: Plan[] = [
  { id: "scheduler", name: "Dr. Alicia Content Scheduler", price: "$49/mo", note: "4-week IG + TikTok calendar, posting rhythm, and progress workflow", href: "/projects/dr-alicia/content-scheduler" },
  { id: "stats", name: "Stats Checker", price: "$59/mo", note: "Performance tracking + insights", href: "/marketing/stats-checker" },
  { id: "clips", name: "Clip Factory", price: "$79/mo", note: "Short-form clip ideation workflow", href: "/marketing/clip-factory" },
  { id: "ads", name: "Ad Grader", price: "$69/mo", note: "Creative analysis + scoring", href: "/marketing/ad-grader" },
];

export default function PortalPage() {
  const router = useRouter();
  const [email] = useState(() => {
    if (typeof window === "undefined") return "Client";
    return localStorage.getItem("cozy_client_email") || "Client";
  });
  const [active, setActive] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    const raw = localStorage.getItem("cozy_subscriptions");
    return raw ? JSON.parse(raw) : [];
  });

  useEffect(() => {
    const auth = localStorage.getItem("cozy_client_auth");
    if (!auth) router.push("/login");
  }, [router]);

  function toggle(id: string) {
    const next = active.includes(id) ? active.filter((x) => x !== id) : [...active, id];
    setActive(next);
    localStorage.setItem("cozy_subscriptions", JSON.stringify(next));
  }

  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-2xl border border-white/10 bg-black/25 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Client Portal</p>
          <h1 className="mt-2 text-3xl font-semibold">Welcome, {email}</h1>
          <p className="mt-2 text-zinc-300">Manage subscriptions and access your Cozy Growth Stack mechanisms.</p>
        </div>

        <section className="mt-6 grid gap-4 md:grid-cols-2">
          {plans.map((plan) => {
            const on = active.includes(plan.id);
            return (
              <div key={plan.id} className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                  <span className="text-sm text-amber-200">{plan.price}</span>
                </div>
                <p className="mt-2 text-sm text-zinc-300">{plan.note}</p>
                <div className="mt-4 flex gap-2">
                  <button className={`btn ${on ? "btn-primary" : ""}`} onClick={() => toggle(plan.id)}>
                    {on ? "Subscribed" : "Add Subscription"}
                  </button>
                  <Link href={plan.href} className="btn">Open Tool</Link>
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </main>
  );
}
