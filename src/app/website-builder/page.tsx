import Link from "next/link";
import { createPublicLeadInquiry } from "@/actions/tracker";

const siteTypes = [
  "Lead Gen Website",
  "Service Booking Website",
  "Portfolio / Personal Brand",
  "Ecommerce / Product Sales",
  "Landing Page Funnel",
  "Not sure yet — need guidance",
];

const packages = [
  "Website Builder Tool",
  "Extension Package",
  "Done-For-You Build",
  "Website + Social Growth Stack",
];

export default function WebsiteBuilderPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 px-6 py-12">
      <div className="mx-auto max-w-5xl space-y-6">
        <section className="rounded-2xl border border-amber-300/20 bg-gradient-to-br from-amber-900/25 via-zinc-900 to-zinc-950 p-7">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Cozy Digital</p>
          <h1 className="mt-2 text-3xl md:text-4xl font-semibold">Join Cozy + tell us what type of website you want.</h1>
          <p className="mt-3 text-zinc-300 max-w-3xl">Pick your site type, choose your package, and we’ll route you straight into a consultation so we can map the right build for your goals.</p>
        </section>

        <section className="rounded-2xl border border-white/10 bg-black/25 p-6">
          <h2 className="text-xl font-semibold">Start your website request</h2>
          <p className="mt-1 text-sm text-zinc-400">Once submitted, we’ll follow up and book your consultation.</p>

          <form action={createPublicLeadInquiry} className="mt-5 grid gap-3 md:grid-cols-2">
            <input name="name" className="input" placeholder="Your name" required />
            <input name="business" className="input" placeholder="Business name" required />
            <input name="contactEmail" type="email" className="input" placeholder="Email" required />
            <input name="contactPhone" className="input" placeholder="Phone" />

            <div className="md:col-span-2">
              <label className="mb-1 block text-xs uppercase tracking-[0.16em] text-zinc-400">What type of site do you want?</label>
              <select name="website" className="input" defaultValue="">
                <option value="" disabled>Select a site type</option>
                {siteTypes.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-1 block text-xs uppercase tracking-[0.16em] text-zinc-400">Package preference</label>
              <select name="notes" className="input" defaultValue="">
                <option value="" disabled>Select a package</option>
                {packages.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <textarea
              name="message"
              className="input md:col-span-2"
              rows={4}
              placeholder="What do you want this website to do for your business? (book calls, get leads, sell products, etc.)"
            />

            <button type="submit" className="btn btn-primary md:col-span-2">Continue to Consultation</button>
          </form>

          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/cozy-booking" className="btn">Book Consultation Directly</Link>
            <Link href="/service" className="btn">View Services</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
