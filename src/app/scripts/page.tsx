const opener = `Hey, is this [name]?

Hey [name], this is [your name] from Cozy Digital. Quick reason I’m calling, I took a look at [shop name] and noticed a couple easy ways you could tighten the booking flow and turn more profile traffic into actual appointments. Do you have a quick minute?`;

const transition = `Perfect. The reason I’m reaching out is not to pitch you some vague marketing package. We help barbershops get more booked appointments with a cleaner website, booking flow, and follow-up system.

Before I say too much, what would you say is the biggest problem you’re dealing with right now when it comes to getting or keeping appointments?`;

const discoveryQuestions = [
  "Where are most of your new clients coming from right now?",
  "When people find you on Instagram or Booksy, do you feel like the booking process is smooth or do people drop off?",
  "Do no-shows or missed bookings feel like a real issue for the shop right now?",
  "What have you already tried to get more consistent appointments?",
  "If nothing changes in the next 6 to 12 months, what does that do to the business?",
  "Best case, what would you actually want your shop to look like in the next year?",
];

const diagnosis = `Got it. So from what you’re telling me, the main issue is [repeat their problem back clearly]. That makes sense.

What we usually do for shops in that position is clean up the whole client flow, from profile visit to booking to follow-up, so more of that attention turns into actual appointments.`;

const offer = `The best next step would be a free barbershop audit. On that call, we’ll look at your current booking flow, show you exactly where people are dropping off, and give you a few real ways to improve it.

So whether you work with us or not, you’ll leave with clear next steps that can help you get more booked appointments.`;

const close = `Does that sound helpful?

If so, when’s a good time to get you booked in for that free audit?`;

const objections = [
  {
    label: "Need to think about it",
    response: "Totally fair. Usually when someone says that, it means either the timing feels off or they’re not fully sure this would help. Which one feels more true for you?",
  },
  {
    label: "Too expensive",
    response: "I get that. Money aside for a second, do you feel like fixing the booking flow and getting more appointments is something the shop actually needs right now?",
  },
  {
    label: "We already use Booksy / Instagram",
    response: "That’s completely fine. We’re not trying to rip out what’s already working, we’re trying to make the path around it convert better so more people actually book.",
  },
  {
    label: "Busy right now",
    response: "No worries. Quick question before I let you go, what’s been the biggest headache lately with bookings or no-shows? If it makes sense after that, we can just set a better time.",
  },
];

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
          <p className="mx-auto mt-2 max-w-2xl text-sm text-zinc-300">Business-only script bank for the new barbershop-only positioning.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {cozyNav.map((item) => (
              <a key={item.href} href={item.href} className={`btn ${item.href === "/scripts" ? "btn-primary" : ""}`}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-6 px-6 py-8">
        <section className="rounded-2xl border border-white/10 bg-black/20 p-6">
          <h2 className="text-lg font-semibold">Cold Call / Warm Lead Script</h2>
          <ScriptCard title="Opener" body={opener} />
          <ScriptCard title="Transition" body={transition} />
          <ScriptCard title="Diagnosis" body={diagnosis} />
          <ScriptCard title="Offer" body={offer} />
          <ScriptCard title="Close" body={close} />
        </section>

        <section className="rounded-2xl border border-white/10 bg-black/20 p-6">
          <h2 className="text-lg font-semibold">Discovery Questions</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-200">
            {discoveryQuestions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-white/10 bg-black/20 p-6">
          <h2 className="text-lg font-semibold">Objection Handling</h2>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            {objections.map((item) => (
              <div key={item.label} className="rounded-xl border border-amber-300/20 bg-black/20 p-4">
                <p className="font-semibold text-white">{item.label}</p>
                <p className="mt-2 whitespace-pre-wrap text-sm text-zinc-300">{item.response}</p>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

function ScriptCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-4">
      <p className="text-sm font-semibold text-white">{title}</p>
      <pre className="mt-2 whitespace-pre-wrap text-sm text-zinc-300">{body}</pre>
    </div>
  );
}
