import DashboardShell from "@/components/dashboard/shell";

const tools = [
  {
    title: "Paraphrase Coach (Integrity Mode)",
    what: "Rephrase for clarity and flow while preserving your meaning and voice.",
    how: [
      "Paste your original paragraph + assignment prompt",
      "Ask for 2-3 rewritten versions in your tone",
      "Require a short note explaining what changed and why",
    ],
    prompt: `Rewrite this paragraph for clarity and natural tone in my writing style. Keep meaning the same.\n\nReturn:\n1) Revised paragraph\n2) What changed (3 bullets)\n3) Citation reminder if source-backed claims appear.`,
  },
  {
    title: "Citation Helper",
    what: "Turn raw source info into proper citation formats and in-text citation examples.",
    how: [
      "Add source type (book/article/website/video)",
      "Provide author, title, year, URL/publisher",
      "Generate MLA/APA/Chicago + in-text examples",
    ],
    prompt: `Format this source in MLA, APA, and Chicago, plus one correct in-text citation example for each style.`,
  },
  {
    title: "Rubric Checker",
    what: "Compare your draft to assignment criteria and identify missing requirements.",
    how: [
      "Paste rubric text + your draft",
      "Request pass/fail for each criterion",
      "Ask for exact edits to reach full points",
    ],
    prompt: `Compare my draft against this rubric.\nReturn:\n- Checklist by criterion (met/not met)\n- Missing pieces\n- Exact revision actions in priority order.`,
  },
  {
    title: "Originality + Voice Review",
    what: "Improve authenticity and reduce generic writing patterns.",
    how: [
      "Ask for vague/robotic sentence flags",
      "Replace with concrete examples + your voice",
      "Keep one revision pass for grammar and one for tone",
    ],
    prompt: `Review this draft for generic or repetitive wording.\nRewrite only the weak parts to sound more human and specific, while preserving my intent.`,
  },
];

const detectorNotes = [
  "AI detectors are often inconsistent and can be wrong on human writing.",
  "Use detectors only as one weak signal, never as truth.",
  "Best defense: strong citations, clear reasoning, and writing in your own voice.",
];

export default function ClassToolsPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="glass p-5">
          <h1 className="text-xl font-semibold">Class Tools</h1>
          <p className="mt-1 text-sm text-zinc-300">
            High-quality writing support for your assignments while staying academically clean.
          </p>
        </div>

        <section className="grid gap-4 lg:grid-cols-2">
          {tools.map((tool) => (
            <div key={tool.title} className="glass p-5">
              <h2 className="text-lg font-semibold">{tool.title}</h2>
              <p className="mt-1 text-sm text-zinc-300">{tool.what}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-200">
                {tool.how.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
              <div className="mt-3 rounded-xl border border-white/10 bg-zinc-950/70 p-3">
                <p className="mb-1 text-xs uppercase tracking-wide text-zinc-500">Prompt Template</p>
                <pre className="whitespace-pre-wrap text-xs text-zinc-300">{tool.prompt}</pre>
              </div>
            </div>
          ))}
        </section>

        <section className="glass p-5">
          <h2 className="text-lg font-semibold">AI Detector Reality Check</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-200">
            {detectorNotes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </section>
      </div>
    </DashboardShell>
  );
}
