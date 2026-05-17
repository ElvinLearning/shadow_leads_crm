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

const packages = ["Website Builder Tool", "Extension Package", "Done-For-You Build", "Website + Social Growth Stack"];

export default function WebsiteBuilderPage() {
  return (
    <main className="min-h-screen px-6 py-12 text-zinc-100">
      <div className="mx-auto max-w-5xl space-y-6">
        <section className="rounded-2xl border border-amber-200/20 bg-gradient-to-br from-[#22170f] via-[#14141a] to-[#101a26] p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-200/90">Cozy Digital · Website Intake</p>
          <h1 className="mt-2 text-3xl font-semibold md:text-4xl">Tell us what type of site you want. We’ll map the right build + consultation.</h1>
          <p className="mt-3 max-w-3xl text-zinc-300">Pick your site type and package preference. Once submitted, we route you into a focused consultation with the exact next steps.</p>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
          <h2 className="text-xl font-semibold">Start your website request</h2>
          <p className="mt-1 text-sm text-zinc-400">Fast intake, then direct consultation.</p>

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
            <a href="https://calendly.com/messagewasdeleted/30min" target="_blank" rel="noreferrer" className="btn">Book Consultation Directly</a>
            <Link href="/service" className="btn">View Services</Link>
            <Link href="/pricing" className="btn">See Pricing</Link>
          </div>
        </section>

        <section className="rounded-2xl border border-indigo-300/20 bg-white/[0.03] p-6">
          <h2 className="text-xl font-semibold">New Client Onboarding Call</h2>
          <p className="mt-1 text-sm text-zinc-400">Pick a 30-minute slot with our onboarding calendar.</p>
          <div
            className="calendly-inline-widget mt-4"
            data-url="https://calendly.com/elvinqmclaughlin/30min"
            style={{ minWidth: "320px", height: "760px" }}
          />
        </section>
      </div>

      <script src="https://assets.calendly.com/assets/external/widget.js" async />
    </main>
  );
}
