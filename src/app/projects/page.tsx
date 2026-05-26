import Link from "next/link";
import { promises as fs } from "fs";
import { createProjectFolder, updateDrAliciaTaskStatus } from "@/actions/project-workspace";

const ROOT = "/Users/cozykace/.openclaw/workspace/projects";
const TASKS_PATH = `${ROOT}/dr-alicia/TASKS.json`;
const FOLDERS_PATH = `${ROOT}/folders.json`;

type Task = { id: string; owner: string; status: string; task: string };
type Phase = { id: string; name: string; due: string; tasks: Task[] };
type TaskFile = { project: string; phases: Phase[] };
type FolderItem = { id: string; name: string; path: string; websiteUrl?: string; localUrl?: string; driveUrl?: string };

async function getTaskFile(): Promise<TaskFile | null> {
  try {
    const raw = await fs.readFile(TASKS_PATH, "utf8");
    return JSON.parse(raw) as TaskFile;
  } catch {
    return null;
  }
}

async function getFolders(): Promise<FolderItem[]> {
  try {
    const raw = await fs.readFile(FOLDERS_PATH, "utf8");
    return JSON.parse(raw) as FolderItem[];
  } catch {
    return [];
  }
}

function phaseIcon(name: string) {
  if (name.toLowerCase().includes("foundation")) return "🏗️";
  if (name.toLowerCase().includes("marketing")) return "📱";
  if (name.toLowerCase().includes("scale")) return "📈";
  return "📂";
}

export default async function ProjectsPage({ searchParams }: { searchParams?: Promise<{ folder?: string }> }) {
  const params = (await searchParams) || {};
  const selected = params.folder || "";
  const folders = await getFolders();
  const selectedFolder = folders.find((folder) => folder.id === selected) || null;
  const isDrAlicia = selected === "dr-alicia";
  const data = isDrAlicia ? await getTaskFile() : null;

  const allTasks = data?.phases.flatMap((p) => p.tasks) ?? [];
  const total = allTasks.length;
  const done = allTasks.filter((t) => t.status === "done").length;
  const inProgress = allTasks.filter((t) => t.status === "in_progress").length;
  const todo = allTasks.filter((t) => t.status === "todo").length;

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.18),transparent_40%),radial-gradient(circle_at_top_left,rgba(255,107,53,0.14),transparent_38%),#09090b] text-zinc-100">
      <section className="border-b border-orange-300/20 bg-[linear-gradient(120deg,rgba(39,19,13,0.85),rgba(30,25,48,0.85))]">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <p className="text-xs uppercase tracking-[0.22em] text-orange-200/80">Cozy Digital Command Center</p>
          <h1 className="mt-2 text-3xl font-bold">Folders</h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-300">Beautiful, shared workspace control for you and your partner.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/cozy-boss" className="btn">Back to Command Center</Link>
            <a href="/projects" className="btn">Folders Home</a>
            {isDrAlicia && <a href="/projects" className="btn">Close Folder</a>}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-8 space-y-5">
        <section className="rounded-2xl border border-white/10 bg-black/25 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
          <h2 className="text-lg font-semibold">Workspace Folders</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {folders.map((folder) => (
              <article key={folder.id} className="rounded-xl border border-white/10 bg-zinc-900/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-300/40 hover:shadow-[0_10px_20px_rgba(0,0,0,0.35)]">
                <p className="text-xs uppercase tracking-[0.18em] text-orange-200/70">Client Workspace</p>
                <h3 className="mt-1 text-base font-bold">{folder.name}</h3>
                <p className="mt-1 text-xs text-zinc-400">{folder.path}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a className="btn" href={`/projects?folder=${folder.id}`}>Open Folder</a>
                  {folder.websiteUrl && (
                    <a className="btn btn-primary" href={folder.websiteUrl} target="_blank" rel="noreferrer">Open Website</a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <form action={createProjectFolder} className="mt-5 flex flex-wrap items-end gap-2">
            <div>
              <label className="text-xs text-zinc-400">Create another folder</label>
              <input name="name" className="input mt-1" placeholder="Client name (e.g. Jane Smith)" required />
            </div>
            <button className="btn btn-primary" type="submit">Create Folder</button>
          </form>
        </section>

        {selectedFolder && !isDrAlicia && (
          <section className="space-y-4">
            <article className="rounded-2xl border border-cyan-300/25 bg-gradient-to-br from-cyan-600/20 via-blue-600/10 to-fuchsia-500/10 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-cyan-200/80">Active Folder</p>
              <h2 className="mt-1 text-xl font-bold">{selectedFolder.name}</h2>
              <p className="mt-2 text-sm text-zinc-200">Workspace folder synced to <span className="text-white">{selectedFolder.path.replace(ROOT + "/", "projects/")}</span>.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {selectedFolder.websiteUrl && (
                  <a href={selectedFolder.websiteUrl} target="_blank" rel="noreferrer" className="btn btn-primary">Open Website</a>
                )}
                {selectedFolder.localUrl && (
                  <a href={selectedFolder.localUrl} target="_blank" rel="noreferrer" className="btn">Open Local Preview</a>
                )}
                {selectedFolder.driveUrl && (
                  <a href={selectedFolder.driveUrl} target="_blank" rel="noreferrer" className="btn">Open Drive Folder</a>
                )}
                <a href="/projects" className="btn">Close Folder</a>
              </div>
            </article>
          </section>
        )}

        {isDrAlicia && (
          <section className="space-y-4">
            <article className="rounded-2xl border border-indigo-300/25 bg-gradient-to-br from-indigo-600/20 to-orange-500/10 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-indigo-200/80">Active Folder</p>
              <h2 className="mt-1 text-xl font-bold">Dr. Alicia Workspace</h2>
              <p className="mt-2 text-sm text-zinc-200">Live task board synced to <span className="text-white">projects/dr-alicia/TASKS.json</span>.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href="/projects/dr-alicia/content-scheduler" className="btn btn-primary">Open Content Scheduler</Link>
                {selectedFolder?.websiteUrl && (
                  <a href={selectedFolder.websiteUrl} target="_blank" rel="noreferrer" className="btn">Open Website</a>
                )}
                {selectedFolder?.localUrl && (
                  <a href={selectedFolder.localUrl} target="_blank" rel="noreferrer" className="btn">Open Local Preview</a>
                )}
                {selectedFolder?.driveUrl && (
                  <a href={selectedFolder.driveUrl} target="_blank" rel="noreferrer" className="btn">Open Drive Folder</a>
                )}
              </div>
            </article>

            {data && (
              <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard label="Total" value={String(total)} tone="indigo" />
                <StatCard label="✅ Done" value={String(done)} tone="green" />
                <StatCard label="⚙️ In Progress" value={String(inProgress)} tone="orange" />
                <StatCard label="📋 To Do" value={String(todo)} tone="gray" />
              </section>
            )}

            {data && (
              <section className="rounded-2xl border border-white/10 bg-black/25 p-5">
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-300">Timeline</h3>
                <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
                  {data.phases.map((phase) => (
                    <div key={phase.id} className="min-w-[210px] rounded-lg border border-white/10 bg-zinc-900/70 px-3 py-2 text-sm">
                      <p className="font-semibold text-zinc-100">{phaseIcon(phase.name)} {phase.name}</p>
                      <p className="text-xs text-zinc-400">Due {phase.due}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {!data ? (
              <div className="rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-100">Could not load Dr. Alicia workspace task file.</div>
            ) : (
              data.phases.map((phase) => {
                const phaseDone = phase.tasks.filter((t) => t.status === "done").length;
                const pct = phase.tasks.length ? Math.round((phaseDone / phase.tasks.length) * 100) : 0;
                return (
                  <section key={phase.id} className="rounded-2xl border-l-4 border-l-orange-400 border border-white/10 bg-black/25 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-bold">{phaseIcon(phase.name)} {phase.name}</h3>
                      <span className="text-xs text-zinc-400">Due {phase.due}</span>
                    </div>
                    <div className="mt-3">
                      <div className="h-2 w-full rounded-full bg-zinc-800">
                        <div className="h-2 rounded-full bg-gradient-to-r from-orange-500 to-indigo-500" style={{ width: `${pct}%` }} />
                      </div>
                      <p className="mt-1 text-xs text-zinc-400">{pct}% complete</p>
                    </div>

                    <div className="mt-3 space-y-2">
                      {phase.tasks.map((task) => (
                        <div key={task.id} className="flex flex-col gap-2 rounded-lg border border-white/10 bg-zinc-900/70 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300/35 hover:shadow-[0_8px_18px_rgba(0,0,0,0.35)] md:flex-row md:items-center md:justify-between">
                          <div>
                            <p className={`text-sm font-semibold ${task.status === "done" ? "line-through text-zinc-500" : "text-zinc-100"}`}>{task.task}</p>
                            <p className="text-xs text-zinc-400">Owner: {task.owner} · ID: {task.id}</p>
                          </div>
                          <form action={updateDrAliciaTaskStatus} className="flex items-center gap-2">
                            <input type="hidden" name="taskId" value={task.id} />
                            <span className={`h-2.5 w-2.5 rounded-full ${task.status === "done" ? "bg-emerald-400" : task.status === "in_progress" ? "bg-orange-400" : "bg-zinc-500"}`} />
                            <select name="status" defaultValue={task.status} className="rounded-md border border-white/20 bg-zinc-950 px-2 py-1 text-xs text-zinc-100 transition-all duration-150 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-400/25">
                              <option value="todo">todo</option>
                              <option value="in_progress">in_progress</option>
                              <option value="done">done</option>
                            </select>
                            <button className="btn" type="submit">Save</button>
                          </form>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              })
            )}
          </section>
        )}
      </section>
    </main>
  );
}

function StatCard({ label, value, tone }: { label: string; value: string; tone: "indigo" | "green" | "orange" | "gray" }) {
  const toneClass = tone === "indigo"
    ? "border-indigo-300/30 bg-indigo-500/10"
    : tone === "green"
    ? "border-emerald-300/30 bg-emerald-500/10"
    : tone === "orange"
    ? "border-orange-300/30 bg-orange-500/10"
    : "border-zinc-400/25 bg-zinc-500/10";

  return (
    <article className={`rounded-xl border p-4 ${toneClass}`}>
      <p className="text-xs uppercase tracking-[0.15em] text-zinc-300">{label}</p>
      <p className="mt-1 text-2xl font-bold">{value}</p>
    </article>
  );
}
