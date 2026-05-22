import Link from "next/link";

const services = [
  "Relationship coaching and therapy-informed support",
  "Couples communication and conflict repair",
  "Black women’s wellness, boundaries, and emotional peace",
  "Private sessions, intensives, and group program pathways",
];

const pathways = [
  { label: "Start Here", text: "A clear first step for people who want support but are not sure which offer fits yet." },
  { label: "Work With Dr. Alicia", text: "Position private support, couples work, and coaching pathways without overwhelming visitors." },
  { label: "Content Hub", text: "Route warm visitors from Instagram, TikTok, YouTube, and email into the right next action." },
];

export default function DrAliciaWebsitePage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(168,85,247,0.2),transparent_34%),radial-gradient(circle_at_top_right,rgba(251,146,60,0.16),transparent_30%),#08070b] text-zinc-50">
      <section className="border-b border-white/10 px-6 py-5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-orange-200/80">Coaching With Dr. Alicia</p>
            <p className="text-sm text-zinc-400">New website hub preview</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/projects?folder=dr-alicia" className="btn">Back to Workspace</Link>
            <Link href="/projects/dr-alicia/content-scheduler" className="btn">Content Scheduler</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-200">Therapy-informed coaching for love, healing, and emotional safety</p>
          <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight sm:text-6xl">
            Build healthier relationships without losing yourself in the process.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
            A polished hub for Dr. Alicia’s coaching, therapy-informed education, relationship support, and content funnel — designed to turn social attention into booked calls and clear next steps.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="mailto:Support@healingwithdralicia.com" className="btn btn-primary">Request a Discovery Call</a>
            <a href="#pathways" className="btn">Explore Support</a>
          </div>
        </div>

        <aside className="rounded-[2rem] border border-orange-200/20 bg-white/[0.06] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur">
          <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-orange-200">Website Role</p>
            <h2 className="mt-2 text-2xl font-bold">One central hub</h2>
            <p className="mt-3 text-sm leading-6 text-zinc-300">
              Route visitors from Shopify, Alma, Instagram, TikTok, YouTube, email, and ads into one clean decision path.
            </p>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {services.map((service) => (
              <div key={service} className="rounded-2xl border border-white/10 bg-zinc-950/60 p-4 text-sm text-zinc-200">
                {service}
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section id="pathways" className="mx-auto max-w-6xl px-6 pb-16">
        <div className="rounded-[2rem] border border-white/10 bg-black/25 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-indigo-200">Conversion Pathways</p>
          <h2 className="mt-2 text-3xl font-bold">Simple choices for warm visitors</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {pathways.map((item) => (
              <article key={item.label} className="rounded-2xl border border-white/10 bg-zinc-900/70 p-5">
                <h3 className="text-lg font-semibold text-white">{item.label}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-300">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
