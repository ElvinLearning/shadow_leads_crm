import DashboardLayout from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { StatusPill } from "@/components/StatusPill";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { trpc } from "@/lib/trpc";
import { ArrowUpRight, Clock, Phone, Target, Users } from "lucide-react";
import { useLocation } from "wouter";

const PIPELINE = ["New", "Contacted", "Follow-Up", "Closed"] as const;

export default function Home() {
  return (
    <DashboardLayout>
      <Overview />
    </DashboardLayout>
  );
}

function Overview() {
  const [, setLocation] = useLocation();
  const { data: stats, isLoading } = trpc.stats.overview.useQuery();
  const { data: recent } = trpc.contacts.list.useQuery({
    sortBy: "createdAt",
    sortDir: "desc",
  });

  const total = stats?.totalLeads ?? 0;
  const byStatus = stats?.byStatus ?? { New: 0, Contacted: 0, "Follow-Up": 0, Closed: 0 };
  const recentTop = recent?.slice(0, 5) ?? [];

  return (
    <div className="bg-grain min-h-[calc(100dvh)]">
      <PageHeader
        eyebrow="Workspace"
        title="Overview"
        description="A focused snapshot of your pipeline. Reach out, follow up, and close — all from one elegant workspace."
        actions={
          <Button onClick={() => setLocation("/contacts")} size="sm">
            View contacts
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        }
      />

      <div className="px-6 lg:px-10 py-8 space-y-8">
        {/* Stat cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard
            label="Total Leads"
            value={stats?.totalLeads}
            loading={isLoading}
            icon={<Users className="h-4 w-4" />}
            hint="All contacts in your workspace"
          />
          <StatCard
            label="Contacted Today"
            value={stats?.contactedToday}
            loading={isLoading}
            icon={<Phone className="h-4 w-4" />}
            hint="Unique contacts called or texted today"
          />
          <StatCard
            label="Pending Follow-Ups"
            value={stats?.pendingFollowUps}
            loading={isLoading}
            icon={<Clock className="h-4 w-4" />}
            hint="Contacts waiting on your next move"
          />
        </div>

        {/* Pipeline */}
        <Card className="border-border/70 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="font-display text-xl font-medium tracking-tight">
                  Pipeline
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Distribution across the four stages of your outreach.
                </p>
              </div>
              <Target className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {PIPELINE.map((stage) => {
                const count = byStatus[stage] ?? 0;
                const pct = total > 0 ? Math.round((count / total) * 100) : 0;
                return (
                  <div
                    key={stage}
                    className="rounded-lg border bg-card/60 p-4 transition-all hover:border-foreground/20"
                  >
                    <div className="flex items-center justify-between">
                      <StatusPill status={stage} />
                      <span className="text-xs text-muted-foreground">{pct}%</span>
                    </div>
                    <p className="mt-3 font-display text-2xl font-medium tracking-tight">
                      {isLoading ? <Skeleton className="h-7 w-12" /> : count}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* segmented bar */}
            <div className="h-2 w-full rounded-full overflow-hidden bg-muted flex">
              {PIPELINE.map((stage) => {
                const count = byStatus[stage] ?? 0;
                const pct = total > 0 ? (count / total) * 100 : 0;
                return (
                  <div
                    key={stage}
                    className={
                      stage === "New"
                        ? "bg-sky-500/70"
                        : stage === "Contacted"
                          ? "bg-emerald-500/70"
                          : stage === "Follow-Up"
                            ? "bg-amber-500/70"
                            : "bg-zinc-400/70"
                    }
                    style={{ width: `${pct}%` }}
                    title={`${stage}: ${count}`}
                  />
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recent contacts */}
        <Card className="border-border/70 shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="font-display text-xl font-medium tracking-tight">
                  Recently added
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  The five most recent additions to your roster.
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLocation("/contacts")}
              >
                Open all
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {recentTop.length === 0 ? (
              <div className="rounded-lg border border-dashed py-12 text-center">
                <p className="font-display text-lg">Your workspace is quiet.</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Add a contact or import a CSV to get started.
                </p>
                <div className="flex justify-center gap-2 mt-4">
                  <Button onClick={() => setLocation("/contacts")} size="sm">
                    Add contact
                  </Button>
                  <Button
                    onClick={() => setLocation("/import")}
                    size="sm"
                    variant="outline"
                  >
                    Import CSV
                  </Button>
                </div>
              </div>
            ) : (
              <ul className="divide-y">
                {recentTop.map((c) => (
                  <li
                    key={c.id}
                    className="py-3 flex items-center justify-between gap-4 group cursor-pointer"
                    onClick={() => setLocation(`/contacts/${c.id}`)}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-9 w-9 shrink-0 rounded-full bg-foreground/5 grid place-items-center font-display text-sm">
                        {c.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium truncate">{c.name}</p>
                        <p className="text-xs text-muted-foreground truncate">
                          {c.company ?? "—"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <StatusPill status={c.status} />
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  loading,
  icon,
  hint,
}: {
  label: string;
  value?: number;
  loading: boolean;
  icon: React.ReactNode;
  hint?: string;
}) {
  return (
    <Card className="border-border/70 shadow-sm relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/15 to-transparent" />
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground font-medium">
            {label}
          </p>
          <div className="h-8 w-8 rounded-md bg-foreground/5 grid place-items-center text-foreground/70">
            {icon}
          </div>
        </div>
        <p className="mt-4 font-display text-4xl font-medium tracking-tight">
          {loading ? <Skeleton className="h-9 w-20" /> : (value ?? 0)}
        </p>
        {hint ? (
          <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
        ) : null}
      </CardContent>
    </Card>
  );
}
