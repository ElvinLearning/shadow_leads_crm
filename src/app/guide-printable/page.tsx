import Script from "next/script";

export const metadata = {
  title: "Top 10 Reasons Your Business Isn't Growing Online | Cozy Digital",
};

const tips = [
  {
    n: 1,
    title: "Your website isn't converting visitors into leads",
    desc: "Traffic means nothing if people leave without taking action. Most small business websites have no clear call-to-action, slow load times, or look outdated on mobile — all of which kill conversions immediately.",
    fix: "Add a clear CTA above the fold. Test on mobile. Speed matters.",
  },
  {
    n: 2,
    title: "You have no system to capture leads consistently",
    desc: "If someone visits your site and leaves, you've lost them forever — unless you have a way to capture their info. No lead form, no email list, no follow-up = no pipeline.",
    fix: "Add a lead magnet (like this guide) tied to an email opt-in.",
  },
  {
    n: 3,
    title: "You're invisible on Google (local SEO is broken)",
    desc: "When someone Googles your service + city, do you show up? An incomplete Google Business profile, no reviews strategy, and zero local SEO means you're handing business to competitors.",
    fix: "Claim & fully optimize your Google Business Profile today.",
  },
  {
    n: 4,
    title: "Your social media has no strategy behind it",
    desc: "Posting randomly without a plan doesn't grow a business. Every post should have a purpose tied to a real business goal — not just content for content's sake.",
    fix: "Pick 1 platform, post 3x/week, always include a CTA.",
  },
  {
    n: 5,
    title: "You're not running paid ads — or running them wrong",
    desc: "Organic reach on most platforms is near zero. If you're not running Meta or Google ads with proper targeting, you're relying on luck. Bad ads are often worse than none.",
    fix: "Start with a $10/day Meta ad targeted to your local area.",
  },
  {
    n: 6,
    title: "You have no follow-up sequence for new leads",
    desc: "Most sales happen after 5+ touchpoints. If you're not following up automatically via email or SMS, you're leaving money on the table every single day.",
    fix: "Set up a 3-email welcome sequence for every new lead.",
  },
  {
    n: 7,
    title: "Your Google Business profile is incomplete or unoptimized",
    desc: "Missing hours, no photos, no responses to reviews — these are red flags to potential customers and hurt your local search ranking.",
    fix: "Add photos, respond to every review, keep hours updated.",
  },
  {
    n: 8,
    title: "You're not consistently reaching new audiences",
    desc: "Relying only on word of mouth or repeat customers is a growth ceiling. Without a system to reach cold audiences, you can't scale beyond your existing network.",
    fix: "Run a cold audience ad campaign monthly to build your funnel.",
  },
  {
    n: 9,
    title: "Your brand looks inconsistent across platforms",
    desc: "Different logos, colors, and messaging across your website, Instagram, and Google profile erodes trust — even if your product or service is excellent.",
    fix: "Standardize your logo, colors, and bio across every platform.",
  },
  {
    n: 10,
    title: "You have no data telling you what's actually working",
    desc: "If you're not tracking where leads come from, what pages convert, or which ads perform — you're flying blind. Every marketing dollar should be measurable.",
    fix: "Install Google Analytics and set up conversion tracking.",
  },
];

export default function GuidePrintablePage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: Inter, sans-serif; background: #f0ede8; }
        .page-actions { position: fixed; top: 1rem; right: 1rem; display: flex; gap: .5rem; z-index: 100; }
        .page-actions button { background: #1a1810; color: #fff; border: none; border-radius: 8px; padding: .5rem 1rem; font-family: inherit; font-size: .85rem; font-weight: 600; cursor: pointer; }
        @media print {
          body { background: none; }
          .page-actions { display: none; }
          .pdf-page { box-shadow: none; }
          .cover, .num, .fix, .guide-footer { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>

      <div className="page-actions">
        <button type="button" data-print-button>Save as PDF</button>
      </div>
      <Script id="guide-print-button" strategy="afterInteractive">
        {`document.querySelector('[data-print-button]')?.addEventListener('click', () => window.print());`}
      </Script>

      <div style={{ display: "flex", justifyContent: "center", padding: "2rem 1rem" }}>
        <div style={{ background: "#fff", width: "816px", minHeight: "1056px", boxShadow: "0 4px 30px rgba(0,0,0,.15)", display: "flex", flexDirection: "column" }}>

          {/* Cover */}
          <div style={{ background: "#1a1810", color: "#fff", padding: "3rem 3.5rem 2.5rem", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -60, right: -60, width: 300, height: 300, background: "#f5c518", borderRadius: "50%", opacity: .07 }} />
            <div style={{ display: "flex", alignItems: "center", gap: ".6rem", marginBottom: "2.5rem" }}>
              <div style={{ width: 10, height: 10, background: "#f5c518", borderRadius: "50%" }} />
              <span style={{ fontSize: ".8rem", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: "rgba(255,255,255,.55)" }}>Cozy Digital — Free Business Guide</span>
            </div>
            <div style={{ display: "inline-block", background: "#f5c518", color: "#1a1810", fontSize: ".7rem", fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", padding: ".25rem .75rem", borderRadius: 20, marginBottom: "1rem" }}>Free Guide · 2026</div>
            <h1 style={{ fontSize: "2.6rem", fontWeight: 900, lineHeight: 1.1, marginBottom: "1rem" }}>
              Top 10 Reasons Your<br /><span style={{ color: "#f5c518" }}>Business Isn&apos;t Growing Online</span>
            </h1>
            <p style={{ fontSize: ".95rem", color: "rgba(255,255,255,.65)", maxWidth: 500, lineHeight: 1.6 }}>
              Most small businesses are losing customers every day without realizing it. This guide breaks down the 10 silent killers — and what to do about each one.
            </p>
          </div>

          {/* Body */}
          <div style={{ padding: "2.5rem 3.5rem", flex: 1 }}>
            <div style={{ background: "#faf9f6", borderLeft: "4px solid #f5c518", padding: "1rem 1.25rem", borderRadius: "0 8px 8px 0", marginBottom: "1.75rem", fontSize: ".88rem", color: "#444", lineHeight: 1.7 }}>
              <strong>Hey — we put this together for you.</strong> We work with small businesses every day and see the same problems come up over and over. None of these are hard to fix once you know what to look for.
            </div>

            {tips.map((tip) => (
              <div key={tip.n} style={{ display: "flex", gap: "1.1rem", padding: "1rem 0", borderBottom: "1px solid #f0ede8" }}>
                <div className="num" style={{ background: "#1a1810", color: "#f5c518", fontWeight: 900, fontSize: ".82rem", width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                  {tip.n}
                </div>
                <div>
                  <p style={{ fontSize: ".97rem", fontWeight: 800, marginBottom: ".2rem" }}>{tip.title}</p>
                  <p style={{ fontSize: ".84rem", color: "#555", lineHeight: 1.6 }}>{tip.desc}</p>
                  <span className="fix" style={{ display: "inline-block", marginTop: ".35rem", fontSize: ".76rem", fontWeight: 700, color: "#1a1810", background: "#f5c518", padding: ".15rem .5rem", borderRadius: 4 }}>
                    Fix: {tip.fix}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="guide-footer" style={{ background: "#1a1810", color: "rgba(255,255,255,.65)", padding: "1.5rem 3.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: ".78rem" }}>
            <div>
              <span style={{ color: "#f5c518", fontWeight: 700 }}>Cozy Digital</span> &nbsp;·&nbsp; We help small businesses grow online.<br />
              Websites · Paid Ads · Local SEO · Lead Systems
            </div>
            <div style={{ textAlign: "right" }}>
              Ready to fix these?<br />
              <span style={{ color: "#f5c518" }}>www.cozydigital.org</span>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
