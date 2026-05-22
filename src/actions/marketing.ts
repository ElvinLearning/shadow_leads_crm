"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { promises as fs } from "node:fs";
import path from "node:path";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "";
const CLAUDE_API_KEY = process.env.ANTHROPIC_API_KEY || "";

function clean(v: FormDataEntryValue | null) {
  return String(v ?? "").trim();
}

export async function markMarketingTaskDone(formData: FormData) {
  const taskId = clean(formData.get("taskId"));
  const resolution = clean(formData.get("resolution")) || null;
  if (!taskId) return;

  try {
    await prisma.marketingTaskProgress.upsert({
      where: { taskId },
      create: { taskId, status: "done", completedAt: new Date(), resolution },
      update: { status: "done", completedAt: new Date(), resolution },
    });
  } catch (error) {
    const msg = String(error);
    if (msg.includes("Unknown argument resolution")) {
      await prisma.marketingTaskProgress.upsert({
        where: { taskId },
        create: { taskId, status: "done", completedAt: new Date() },
        update: { status: "done", completedAt: new Date() },
      });
    } else {
      throw error;
    }
  }

  revalidatePath("/marketing");
  revalidatePath("/marketing/social-calendar");
  revalidatePath("/projects/dr-alicia/content-scheduler");
  revalidatePath("/digital-products");
  revalidatePath("/dashboard");
}

export async function markMarketingTaskTodo(formData: FormData) {
  const taskId = clean(formData.get("taskId"));
  if (!taskId) return;

  await prisma.marketingTaskProgress.upsert({
    where: { taskId },
    create: { taskId, status: "todo", completedAt: null },
    update: { status: "todo", completedAt: null },
  });

  revalidatePath("/marketing");
  revalidatePath("/marketing/social-calendar");
  revalidatePath("/projects/dr-alicia/content-scheduler");
  revalidatePath("/digital-products");
  revalidatePath("/dashboard");
}

export async function saveMarketingTaskNote(formData: FormData) {
  const taskId = clean(formData.get("taskId"));
  const note = clean(formData.get("note")) || null;
  const resolution = clean(formData.get("resolution")) || null;
  if (!taskId) return;

  try {
    await prisma.marketingTaskProgress.upsert({
      where: { taskId },
      create: { taskId, status: "todo", note, resolution },
      update: { note, resolution },
    });
  } catch (error) {
    const msg = String(error);
    if (msg.includes("Unknown argument note") || msg.includes("Unknown argument resolution")) {
      await prisma.marketingTaskProgress.upsert({
        where: { taskId },
        create: { taskId, status: "todo" },
        update: {},
      });
    } else {
      throw error;
    }
  }

  revalidatePath("/marketing");
  revalidatePath("/marketing/social-calendar");
  revalidatePath("/projects/dr-alicia/content-scheduler");
  revalidatePath("/digital-products");
}

export async function toggleDigitalProductsSection(formData: FormData) {
  const sectionId = clean(formData.get("sectionId"));
  const hidden = clean(formData.get("hidden")) === "1";
  if (!sectionId) return;

  try {
    await prisma.marketingTaskProgress.upsert({
      where: { taskId: sectionId },
      create: { taskId: sectionId, status: hidden ? "done" : "todo", note: hidden ? "hidden" : null },
      update: { status: hidden ? "done" : "todo", note: hidden ? "hidden" : null },
    });
  } catch (error) {
    const msg = String(error);
    if (msg.includes("Unknown argument note")) {
      await prisma.marketingTaskProgress.upsert({
        where: { taskId: sectionId },
        create: { taskId: sectionId, status: hidden ? "done" : "todo" },
        update: { status: hidden ? "done" : "todo" },
      });
    } else {
      throw error;
    }
  }

  revalidatePath("/digital-products");
}

async function refinePromptWithClaude(basePrompt: string) {
  if (!CLAUDE_API_KEY) return basePrompt;
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": CLAUDE_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 300,
        temperature: 0.4,
        messages: [
          {
            role: "user",
            content: `Rewrite this into a tighter image-generation prompt for a premium social graphic. Return only the improved prompt.\n\n${basePrompt}`,
          },
        ],
      }),
    });
    if (!res.ok) return basePrompt;
    const json = (await res.json()) as { content?: Array<{ type?: string; text?: string }> };
    const text = json.content?.find((c) => c.type === "text")?.text?.trim();
    return text || basePrompt;
  } catch {
    return basePrompt;
  }
}

async function generateGeminiImageFile(prompt: string, filePrefix: string) {
  if (!GEMINI_API_KEY) throw new Error("Gemini API key missing");

  const model = "gemini-3.1-flash-image-preview";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseModalities: ["TEXT", "IMAGE"] },
    }),
  });

  if (!res.ok) {
    const t = await res.text();
    throw new Error(`Gemini generate failed: ${t}`);
  }

  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ inlineData?: { data?: string; mimeType?: string } }> } }>;
  };
  const parts = data.candidates?.[0]?.content?.parts || [];
  const img = parts.find((p) => p.inlineData?.data)?.inlineData;
  if (!img?.data) throw new Error("Gemini returned no image data");

  const ext = (img.mimeType || "image/png").includes("jpeg") ? "jpg" : "png";
  const relDir = path.join("generated", "social");
  const outDir = path.join("/Users/cozykace/Desktop/life-os/public", relDir);
  await fs.mkdir(outDir, { recursive: true });
  const fileName = `${new Date().toISOString().replace(/[:.]/g, "-")}-${filePrefix}.${ext}`;
  const outPath = path.join(outDir, fileName);
  await fs.writeFile(outPath, Buffer.from(img.data, "base64"));

  const baseUrl = process.env.LIFEOS_PUBLIC_BASE_URL || "http://100.125.201.43:3000";
  return `${baseUrl.replace(/\/$/, "")}/${relDir}/${fileName}`;
}

export async function queueSocialAssetGeneration(formData: FormData) {
  const taskId = clean(formData.get("taskId"));
  const provider = clean(formData.get("provider"));
  const postPrompt = clean(formData.get("postPrompt"));
  const postId = clean(formData.get("postId"));
  if (!taskId) return;

  const queued = `queued:${provider || "unknown"}:${new Date().toISOString()}`;
  await prisma.marketingTaskProgress.upsert({
    where: { taskId },
    create: { taskId, status: "todo", resolution: queued },
    update: { status: "todo", resolution: queued },
  });
  revalidatePath("/marketing/social-calendar");

  try {
    const base = postPrompt || "Create a premium social graphic for AK Marlowe.";
    const finalPrompt = provider === "claude-design" ? await refinePromptWithClaude(base) : base;
    const hostedUrl = await generateGeminiImageFile(finalPrompt, `${postId || "post"}-${provider || "gen"}`);

    await prisma.marketingTaskProgress.upsert({
      where: { taskId },
      create: { taskId, status: "done", note: hostedUrl, completedAt: new Date(), resolution: `done:${provider}` },
      update: { status: "done", note: hostedUrl, completedAt: new Date(), resolution: `done:${provider}` },
    });
  } catch (error) {
    await prisma.marketingTaskProgress.upsert({
      where: { taskId },
      create: { taskId, status: "todo", resolution: `error:${provider}:${String(error).slice(0, 180)}` },
      update: { status: "todo", resolution: `error:${provider}:${String(error).slice(0, 180)}` },
    });
  }

  revalidatePath("/marketing/social-calendar");
}

async function toHostedAssetUrl(input: string) {
  const v = String(input || "").trim();
  if (!v) return "";
  if (/^https?:\/\//i.test(v)) return v;

  const localPath = v;
  try {
    await fs.access(localPath);
  } catch {
    return v;
  }

  const baseName = path.basename(localPath).replace(/[^a-zA-Z0-9._-]/g, "-");
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const fileName = `${stamp}-${baseName}`;
  const relDir = path.join("generated", "social");
  const publicRoot = "/Users/cozykace/Desktop/life-os/public";
  const outDir = path.join(publicRoot, relDir);
  const outPath = path.join(outDir, fileName);

  await fs.mkdir(outDir, { recursive: true });
  await fs.copyFile(localPath, outPath);

  const baseUrl = process.env.LIFEOS_PUBLIC_BASE_URL || "http://100.125.201.43:3000";
  return `${baseUrl.replace(/\/$/, "")}/${relDir}/${fileName}`;
}

export async function markSocialAssetReady(formData: FormData) {
  const taskId = clean(formData.get("taskId"));
  const rawAssetUrl = clean(formData.get("assetUrl"));
  if (!taskId) return;

  const assetUrl = await toHostedAssetUrl(rawAssetUrl);

  try {
    await prisma.marketingTaskProgress.upsert({
      where: { taskId },
      create: { taskId, status: "done", note: assetUrl || null, completedAt: new Date() },
      update: { status: "done", note: assetUrl || null, completedAt: new Date() },
    });
  } catch {
    await prisma.marketingTaskProgress.upsert({
      where: { taskId },
      create: { taskId, status: "done", completedAt: new Date() },
      update: { status: "done", completedAt: new Date() },
    });
  }

  revalidatePath("/marketing/social-calendar");
}

export async function resetSocialAsset(formData: FormData) {
  const taskId = clean(formData.get("taskId"));
  if (!taskId) return;

  await prisma.marketingTaskProgress.upsert({
    where: { taskId },
    create: { taskId, status: "todo", note: null, resolution: null },
    update: { status: "todo", note: null, resolution: null, completedAt: null },
  });

  revalidatePath("/marketing/social-calendar");
}
