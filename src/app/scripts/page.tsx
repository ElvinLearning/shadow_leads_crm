const categories = [
  {
    id: "cold-calls",
    title: "Cold Call Scripts",
    description: "Use for brand-new outreach or warm leads who never booked a call.",
    scripts: [
      {
        title: "Opener",
        body: `Hey, is this [name]?

Hey [name], this is [your name] from Cozy Digital. Quick reason I’m calling, I took a look at [shop name] and noticed a couple easy ways you could tighten the booking flow and turn more profile traffic into actual appointments. Do you have a quick minute?`,
      },
      {
        title: "Transition",
        body: `Perfect. The reason I’m reaching out is not to pitch you some vague marketing package. We help barbershops get more booked appointments with a cleaner website, booking flow, and follow-up system.

Before I say too much, what would you say is the biggest problem you’re dealing with right now when it comes to getting or keeping appointments?`,
      },
      {
        title: "Diagnosis + Offer",
        body: `Got it. So from what you’re telling me, the main issue is [repeat their problem].

What we usually do is clean up the whole client flow from profile visit to booking to follow-up so more attention turns into paid appointments.

Best next step: free barbershop audit. We’ll show exactly where people drop off and give clear fixes whether you hire us or not.`,
      },
      {
        title: "Close",
        body: `Does that sound helpful?

If so, what time this week works best for a quick audit call?`,
      },
    ],
  },
  {
    id: "dm-outreach",
    title: "Instagram / DM Scripts",
    description: "For quick first-touch outreach when you found the lead on IG.",
    scripts: [
      {
        title: "First DM",
        body: `Yo [name], quick one — checked out [shop name]. You’ve got attention, but a few easy fixes could help convert more profile views into real bookings.

Want me to send a 60-second teardown?`,
      },
      {
        title: "If they reply yes",
        body: `Perfect. First thing I noticed: [specific issue].

If you want, I can walk you through 2–3 quick wins on a short audit call this week.`,
      },
      {
        title: "No reply follow-up (48h)",
        body: `Bumping this in case it got buried — still happy to send that quick teardown for [shop name].`,
      },
    ],
  },
  {
    id: "follow-up",
    title: "Follow-Up Scripts",
    description: "For leads who showed interest but didn’t book or stalled out.",
    scripts: [
      {
        title: "After missed reply",
        body: `Hey [name], circling back. Still down to show you where your booking flow is leaking clients?

Can do a quick breakdown this week if helpful.`,
      },
      {
        title: "After discovery call",
        body: `Good talking today. Biggest gap we found: [gap].

If we fix that first, you should see [outcome]. Want me to send the step-by-step plan + timeline?`,
      },
      {
        title: "Last nudge",
        body: `All good if timing isn’t right. Want me to close this out for now, or should I check back next month?`,
      },
    ],
  },
  {
    id: "objections",
    title: "Objection Handling",
    description: "Keep it calm, ask one clarifying question, then re-anchor to outcome.",
    scripts: [
      {
        title: "Need to think about it",
        body: `Totally fair. Usually that means timing is off or the value isn’t fully clear yet. Which one feels more true for you?`,
      },
      {
        title: "Too expensive",
        body: `I hear you. If you fixed no-shows and weak conversion, would that be worth solving right now for the shop?`,
      },
      {
        title: "We already use Booksy / IG",
        body: `Makes sense. We don’t replace what works — we tighten the path around it so more people actually complete bookings.`,
      },
      {
        title: "Busy right now",
        body: `No worries. Quick one before I let you go — biggest headache right now with bookings or retention?`,
      },
    ],
  },
  {
    id: "reactivation",
    title: "Past Client Reactivation",
    description: "Bring old leads or quiet clients back into conversation.",
    scripts: [
      {
        title: "Soft reopen",
        body: `Hey [name], been a minute — wanted to check in. We just rolled out a faster booking flow setup for barbershops.

Want me to send details to see if it fits [shop name]?`,
      },
      {
        title: "Value-led reactivation",
        body: `Quick win idea for you: [specific fix].

If you want, I can map this to your shop in 15 minutes this week.`,
      },
    ],
  },
  {
    id: "referrals",
    title: "Referral Ask Scripts",
    description: "Ask happy clients for intros without making it awkward.",
    scripts: [
      {
        title: "Referral ask",
        body: `Appreciate you, [name]. If you know 1–2 shop owners who’d benefit from a tighter booking flow, would you be open to introducing us?`,
      },
      {
        title: "Easy handoff",
        body: `You can just send: “Talk to Cozy Digital — they helped us tighten bookings and follow-up.” I’ll take it from there.`,
      },
    ],
  },
] as const;

const cozyNav = [
  { href: "/cozy-boss", label: "Cozy Boss" },
  { href: "/cozy-leads", label: "Lead Spreadsheet" },
  { href: "/cozy-boss/bookings", label: "Bookings" },
  { href: "/scripts", label: "Scripts" },
  { href: "/cozy", label: "Public Site" },
  { href: "/service", label: "Service" },
  { href: "/collab", label: "Partner Collab" },
];

export default function ScriptsPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="border-b border-amber-300/20 bg-gradient-to-br from-amber-900/30 via-zinc-900 to-zinc-950">
        <div className="mx-auto max-w-6xl px-6 py-8 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Cozy Digital Command Center</p>
          <h1 className="mt-2 text-3xl font-semibold">Scripts</h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-zinc-300">Organized script bank by category so you can move faster in outreach and closes.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {cozyNav.map((item) => (
              <a key={item.href} href={item.href} className={`btn ${item.href === "/scripts" ? "btn-primary" : ""}`}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-6">
        <div className="rounded-2xl border border-amber-300/20 bg-amber-500/5 p-4">
          <p className="text-xs uppercase tracking-[0.15em] text-amber-200">Script Categories</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {categories.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs text-zinc-200 hover:border-amber-300/40 hover:text-amber-100">
                {c.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-6 px-6 pb-10">
        {categories.map((category) => (
          <section id={category.id} key={category.id} className="scroll-mt-24 rounded-2xl border border-white/10 bg-black/20 p-6">
            <h2 className="text-lg font-semibold">{category.title}</h2>
            <p className="mt-1 text-sm text-zinc-300">{category.description}</p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {category.scripts.map((script) => (
                <ScriptCard key={script.title} title={script.title} body={script.body} />
              ))}
            </div>
          </section>
        ))}
      </section>
    </main>
  );
}

function ScriptCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/30 p-4">
      <p className="text-sm font-semibold text-white">{title}</p>
      <pre className="mt-2 whitespace-pre-wrap text-sm text-zinc-300">{body}</pre>
    </div>
  );
}
