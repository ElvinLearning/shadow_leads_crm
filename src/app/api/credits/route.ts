import { NextResponse } from "next/server";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { subDays } from "date-fns";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

const execFileAsync = promisify(execFile);

type ProviderHealth = {
  provider: string;
  status: "ok" | "expiring" | "expired" | "missing" | "static" | "unknown";
  remainingMs?: number;
};

type OAuthProviderNode = {
  provider?: string;
  status?: ProviderHealth["status"] | string;
  remainingMs?: number;
};

type ModelsStatusShape = {
  defaultModel?: string;
  fallbacks?: string[];
  auth?: {
    oauth?: {
      providers?: OAuthProviderNode[];
    };
  };
};

function toProviderHealth(raw: ModelsStatusShape | null): ProviderHealth[] {
  const providers = raw?.auth?.oauth?.providers;
  if (!Array.isArray(providers)) return [];

  return providers.map((p) => ({
    provider: String(p.provider ?? "unknown"),
    status: (p.status ?? "unknown") as ProviderHealth["status"],
    remainingMs: typeof p.remainingMs === "number" ? p.remainingMs : undefined,
  }));
}

export async function GET() {
  try {
    const [last24h, last7d, modelsStatus] = await Promise.all([
      prisma.missionRun.findMany({
        where: { createdAt: { gte: subDays(new Date(), 1) } },
        select: { agentId: true, status: true, createdAt: true },
      }),
      prisma.missionRun.findMany({
        where: { createdAt: { gte: subDays(new Date(), 7) } },
        select: { agentId: true, status: true, createdAt: true },
      }),
      execFileAsync("openclaw", ["models", "status", "--json"], { timeout: 12000 }).then((r) => r.stdout).catch(() => ""),
    ]);

    const runs24 = last24h.length;
    const runs7d = last7d.length;
    const success24 = last24h.filter((r) => r.status === "success").length;
    const errors24 = last24h.filter((r) => r.status === "error").length;

    const byAgent24 = last24h.reduce<Record<string, number>>((acc, run) => {
      acc[run.agentId] = (acc[run.agentId] || 0) + 1;
      return acc;
    }, {});

    const modelJson: ModelsStatusShape | null = modelsStatus ? (JSON.parse(modelsStatus) as ModelsStatusShape) : null;
    const defaultModel = modelJson?.defaultModel ?? null;
    const fallbacks: string[] = Array.isArray(modelJson?.fallbacks) ? modelJson.fallbacks : [];
    const providerHealth = toProviderHealth(modelJson);

    const highRisk = providerHealth.some((p) => p.status === "expired" || p.status === "missing");
    const mediumRisk = providerHealth.some((p) => p.status === "expiring");

    return NextResponse.json({
      ok: true,
      generatedAt: new Date().toISOString(),
      kpis: {
        runs24,
        runs7d,
        success24,
        errors24,
        successRate24: runs24 > 0 ? Math.round((success24 / runs24) * 100) : 0,
      },
      models: {
        defaultModel,
        fallbacks,
      },
      providers: providerHealth,
      usageProxy: {
        byAgent24,
      },
      risk: {
        level: highRisk ? "high" : mediumRisk ? "medium" : "low",
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
