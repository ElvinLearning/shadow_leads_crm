import DashboardShell from "@/components/dashboard/shell";

export default function DigitalProductsGraderPage() {
  return (
    <DashboardShell>
      <div className="space-y-4">
        <section className="surface-band p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-orange-200/70">Digital Products Tool</p>
          <h1 className="mt-1 text-2xl font-semibold text-white">Grader Studio</h1>
          <p className="mt-2 text-sm text-zinc-300">Use this to score Instagram posts, templates, and listings before you publish.</p>
        </section>

        <section className="split-panel overflow-hidden p-0">
          <iframe
            src="/grader-studio.html"
            title="Grader Studio"
            className="h-[78vh] w-full border-0"
          />
        </section>
      </div>
    </DashboardShell>
  );
}
