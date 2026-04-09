import DashboardShell from "@/components/dashboard/shell";

const slideIdTools = [
  {
    title: "Slide ID Sprint Template",
    what: "Memorize artworks quickly with a fixed 6-point visual ID pattern.",
    how: [
      "Artist/culture + date/period",
      "Material/medium",
      "Region/context",
      "3 distinctive visual traits",
      "1 compare/contrast pair",
      "1 common confusion to avoid",
    ],
    prompt: `Create a Slide ID memory card from this artwork info.
Return:
- One-line ID
- 3 must-remember visual traits
- One likely confusion and how to avoid it.`,
  },
  {
    title: "Slide ID Quiz Drill",
    what: "Generate rapid-fire practice with answer checks.",
    how: [
      "Paste 10 artworks from current module",
      "Ask for random prompt order",
      "Answer from memory, then reveal keys",
    ],
    prompt: `Make a 10-question Slide ID drill from this list.
Format:
- Question only first
- Then answer key section with concise explanations.`,
  },
];

const assignmentTypeTools = [
  {
    title: "Analysis Assignment Builder",
    what: "Structure analysis papers so rubric boxes are clearly hit.",
    how: [
      "Prompt + chosen artwork",
      "Ask for thesis + 3 body sections",
      "Include evidence and conclusion tie-back",
    ],
    prompt: `Build an outline for this analysis assignment using my chosen artwork.
Include: thesis, 3 body sections, evidence points, and conclusion.`
  },
  {
    title: "Reading Response Composer",
    what: "Turn reading notes into 3 original points quickly.",
    how: [
      "Paste reading notes",
      "Generate 3 non-redundant insights",
      "Avoid repeating PowerPoint wording",
    ],
    prompt: `From these notes, produce 3 original ideas for the reading response.
Keep each point specific, concise, and non-repetitive.`
  },
  {
    title: "Video Assignment Fast Draft",
    what: "Create 3 concrete observations per required video.",
    how: [
      "Paste video title + notes",
      "Generate 3 evidence-based observations",
      "Add one interpretation sentence each",
    ],
    prompt: `Create 3 strong observations from this video note set.
For each: observation + why it matters.`
  },
];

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

        <section id="slide-id" className="glass p-5">
          <h2 className="text-lg font-semibold">Slide ID Quiz Tools</h2>
          <div className="mt-3 grid gap-4 lg:grid-cols-2">
            {slideIdTools.map((tool) => (
              <div key={tool.title} className="rounded-xl border border-cyan-300/20 bg-black/20 p-4">
                <h3 className="text-base font-semibold">{tool.title}</h3>
                <p className="mt-1 text-sm text-zinc-300">{tool.what}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-200">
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
          </div>
        </section>

        <section id="assignment-types" className="glass p-5">
          <h2 className="text-lg font-semibold">Assignment-Type Tools</h2>
          <div className="mt-3 grid gap-4 lg:grid-cols-3">
            {assignmentTypeTools.map((tool) => (
              <div key={tool.title} className="rounded-xl border border-amber-300/20 bg-black/20 p-4">
                <h3 className="text-base font-semibold">{tool.title}</h3>
                <p className="mt-1 text-sm text-zinc-300">{tool.what}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-200">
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
          </div>
        </section>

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
