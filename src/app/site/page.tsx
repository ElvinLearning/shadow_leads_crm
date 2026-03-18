import DashboardShell from "@/components/dashboard/shell";

const toolIdeas = [
  {
    name: "Barbershop No-Show Reducer",
    what: "Automated reminder + confirmation flow before appointments.",
    buyer: "Barbershops with online bookings",
    stack: "Typeform/Tally + Zapier/Make + SMS/Email",
    price: "$99 setup + $49/mo",
  },
  {
    name: "Local Business Lead Tracker AI",
    what: "Simple dashboard that scores leads and drafts outreach.",
    buyer: "Solo agencies / local service businesses",
    stack: "Next.js + Airtable/Supabase + OpenAI",
    price: "$149 setup + $79/mo",
  },
  {
    name: "Google Review Booster",
    what: "Post-service text prompt + follow-up to collect more 5-star reviews.",
    buyer: "Barbers, medspas, dental",
    stack: "Form + automation + SMS",
    price: "$199 setup + $59/mo",
  },
  {
    name: "Canva Content Kit Generator",
    what: "Weekly branded post templates + captions for local businesses.",
    buyer: "Owners who need social presence",
    stack: "Canva templates + GPT caption assistant",
    price: "$79 one-time or $39/mo",
  },
  {
    name: "Quote-to-Close Follow-up Bot",
    what: "Automated follow-up messages after quote requests.",
    buyer: "Auto, home services, contractors",
    stack: "CRM + email/SMS sequences",
    price: "$149 setup + $99/mo",
  },
];

const evalFramework = [
  "Pain level: does this solve an expensive problem?",
  "Speed to value: can client see result in 7 days?",
  "Delivery simplicity: can you set it up in <2 hours?",
  "Recurring potential: can it justify monthly billing?",
  "Proof potential: can you screenshot wins quickly?",
];

const afterWorkPlan = [
  "Pick ONE tool idea to test this week (no splitting focus).",
  "Create a one-page offer for it in your marketing tab/site.",
  "Draft 10 outreach messages offering a free mini audit/demo.",
  "Close 1 pilot user at low risk pricing, then collect proof.",
  "Turn pilot results into a repeatable package + monthly offer.",
];

export default function SiteNotesPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="glass p-5">
          <h1 className="text-xl font-semibold">AI Business Tools Brainstorm</h1>
          <p className="mt-1 text-sm text-zinc-300">
            Notes for building productized AI tools you can sell (instead of random client hunting).
          </p>
        </div>

        <section className="glass p-5">
          <h2 className="text-lg font-semibold">Top Tool Ideas to Sell</h2>
          <div className="mt-3 grid gap-3 lg:grid-cols-2">
            {toolIdeas.map((idea) => (
              <div key={idea.name} className="rounded-xl border border-white/10 bg-black/20 p-4">
                <h3 className="font-semibold text-zinc-100">{idea.name}</h3>
                <p className="mt-1 text-sm text-zinc-300">{idea.what}</p>
                <p className="mt-2 text-xs text-zinc-400">Buyer: {idea.buyer}</p>
                <p className="text-xs text-zinc-400">Stack: {idea.stack}</p>
                <p className="mt-1 text-xs text-emerald-300">Price idea: {idea.price}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass p-5">
          <h2 className="text-lg font-semibold">How to Choose the Winner</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-200">
            {evalFramework.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="glass p-5">
          <h2 className="text-lg font-semibold">After-Work Execution Plan</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-200">
            {afterWorkPlan.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </DashboardShell>
  );
}
