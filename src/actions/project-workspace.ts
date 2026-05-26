"use server";

import { revalidatePath } from "next/cache";
import { promises as fs } from "fs";

const ROOT = "/Users/cozykace/.openclaw/workspace/projects";
const TASKS_PATH = `${ROOT}/dr-alicia/TASKS.json`;
const FOLDERS_PATH = `${ROOT}/folders.json`;

type Task = { id: string; owner: string; status: string; task: string };
type Phase = { id: string; name: string; due: string; tasks: Task[] };
type TaskFile = { project: string; phases: Phase[] };

type FolderItem = { id: string; name: string; path: string; websiteUrl?: string; localUrl?: string; driveUrl?: string };

async function readTasks(): Promise<TaskFile> {
  const raw = await fs.readFile(TASKS_PATH, "utf8");
  return JSON.parse(raw) as TaskFile;
}

export async function updateDrAliciaTaskStatus(formData: FormData) {
  const taskId = String(formData.get("taskId") || "").trim();
  const status = String(formData.get("status") || "todo").trim();
  if (!taskId) return;

  const data = await readTasks();
  const next = {
    ...data,
    phases: data.phases.map((phase) => ({
      ...phase,
      tasks: phase.tasks.map((task) =>
        task.id === taskId ? { ...task, status } : task,
      ),
    })),
  };

  await fs.writeFile(TASKS_PATH, `${JSON.stringify(next, null, 2)}\n`, "utf8");
  revalidatePath("/projects");
}

export async function createProjectFolder(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  if (!name) return;

  const id = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
  if (!id) return;

  await fs.mkdir(`${ROOT}/${id}`, { recursive: true });

  let folders: FolderItem[] = [];
  try {
    folders = JSON.parse(await fs.readFile(FOLDERS_PATH, "utf8")) as FolderItem[];
  } catch {
    folders = [];
  }

  if (!folders.find((f) => f.id === id)) {
    folders.push({ id, name, path: `${ROOT}/${id}` });
    await fs.writeFile(FOLDERS_PATH, `${JSON.stringify(folders, null, 2)}\n`, "utf8");
  }

  revalidatePath("/projects");
}
