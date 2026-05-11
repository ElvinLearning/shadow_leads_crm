import Image from "next/image";

const products = [
  {
    name: "Chair Fill Kit Extended",
    price: "$14.99",
    badge: "Best main offer",
    description: "Your strongest barber content bundle for cleaner promos, stronger visuals, and faster posting.",
    bullets: ["Editable Canva templates", "Caption bank", "CTA bank", "Hashtag support"],
    href: "https://www.etsy.com/listing/4495806091/barbershop-instagram-templates-barber",
    cta: "Get Extended Pack",
  },
  {
    name: "Barbershop Canva Post Pack",
    price: "$20",
    badge: "Direct buy option",
    description: "A simple Gumroad option for people who want 10 editable barber Instagram templates right now.",
    bullets: ["10 editable IG templates", "Fast Gumroad checkout", "Easy promo pack starter"],
    href: "https://cozydigital123.gumroad.com/l/cd-basic",
    cta: "Buy on Gumroad",
  },
  {
    name: "Chair Fill Kit Basic",
    price: "$9.99",
    badge: "Starter option",
    description: "A lower-cost template pack for barbers who want cleaner posts without grabbing the bigger bundle yet.",
    bullets: ["Barber IG templates", "Editable in Canva", "Good entry-level offer"],
    href: "https://www.etsy.com/listing/4495800619/barbershop-canva-templates-barber?ls=r&ref=related-4&dd=1&content_source=62f5358e9284f656e6c076e63a40d159%253ALTbc7a671be81769845fe37e085844816e04e53a51&logging_key=62f5358e9284f656e6c076e63a40d159%3ALTbc7a671be81769845fe37e085844816e04e53a51",
    cta: "Get Basic Pack",
  },
  {
    name: "Barbershop Caption Bank + CTA Ideas",
    price: "$5.99",
    badge: "Low-ticket add-on",
    description: "Quick plug-in captions, CTA ideas, and promo copy prompts for barbershop content.",
    bullets: ["Caption bank", "CTA ideas", "Fast content help"],
    href: "https://www.etsy.com/listing/4495812833/barbershop-caption-bank-barber-cta-ideas?ls=r&ref=related-1&dd=1&content_source=f188d8f0fb5554ded904df33b3e8d5a6%253ALT9006b544eb03d3655b220ed512d724e63b8c8e0d&logging_key=f188d8f0fb5554ded904df33b3e8d5a6%3ALT9006b544eb03d3655b220ed512d724e63b8c8e0d",
    cta: "Get Caption Bank",
  },
];

const chairFillBasicTemplateLinks = [
  { name: "Back to School Cuts", href: "https://canva.link/k84ghsfflwbf44o" },
  { name: "Client Testimonial", href: "https://canva.link/zeqjnfpc0ed1n9v" },
  { name: "Haircut Special", href: "https://canva.link/386fluy3m2wck4v" },
  { name: "Kids Cuts", href: "https://canva.link/cb7l26erp2sv44l" },
  { name: "Limited Slots This Week", href: "https://canva.link/3gyxny9xybee0ko" },
  { name: "Premium Barber Experience", href: "https://canva.link/1xlhi1e9yujituu" },
  { name: "Same-Day Appointments", href: "https://canva.link/wtu6i8p8majmucw" },
  { name: "Haircut Special Alt", href: "https://canva.link/sdielwu4fe8yind" },
  { name: "Kids Cuts Color Version", href: "https://canva.link/5hdc5iypv4xbxgy" },
  { name: "Limited Slots This Week Alt", href: "https://canva.link/makv65cbz2a7qgf" },
];

const ideas = [
  "Barber Story Template Pack",
  "Barber Holiday Promo Pack",
  "Back-to-School Barber Promo Pack",
  "New Barber Announcement Pack",
  "Barber Review/Testimonial Post Pack",
  "Barber Booking Follow-Up Script Pack",
];

export default function BarberToolsPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="relative overflow-hidden border-b border-amber-300/20 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #f59e0b 0, transparent 30%), radial-gradient(circle at 80% 20%, #dc2626 0, transparent 28%), radial-gradient(circle at 50% 80%, #52525b 0, transparent 35%)" }} />
        <div className="relative mx-auto max-w-6xl px-6 py-20 text-center">
          <div className="mx-auto mb-5 flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
            <Image src="/brand/cozy-digital-logo.jpg" alt="Cozy Digital logo" width={44} height={44} className="rounded-xl border border-white/10 bg-white/5" />
            <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Cozy Digital · Barber Tools</p>
          </div>
          <h1 className="text-4xl font-semibold leading-tight md:text-5xl">Barber marketing tools built to help your content look better and sell faster.</h1>
          <p className="mx-auto mt-5 max-w-3xl text-base text-zinc-300 md:text-lg">Editable Canva templates, caption banks, and promo tools for barbershops that want cleaner content without starting from scratch.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={products[0].href} className="btn btn-primary">Get the Extended Pack</a>
            <a href="https://www.etsy.com/shop/CozyDigitalTools?ref=shop-header-name" className="btn">Shop Etsy</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Best first buy", "Chair Fill Kit Extended"],
            ["Best direct traffic move", "Send people here from bio"],
            ["Best daily rule", "1 post, 1 story, 10 DMs"],
          ].map(([title, value]) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">{title}</p>
              <p className="mt-2 text-lg font-semibold text-white">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-14">
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-semibold">Featured products</h2>
          <p className="mt-2 text-zinc-300">Lead with the strongest pack first, then give lower-ticket options below it.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {products.map((product, index) => (
            <div key={product.name} className={`rounded-3xl border p-6 backdrop-blur-sm ${index === 0 ? "border-amber-300/30 bg-gradient-to-br from-amber-500/10 via-white/5 to-red-500/10" : "border-white/10 bg-white/5"}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-amber-200">{product.badge}</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">{product.name}</h3>
                </div>
                <div className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-sm font-semibold text-white">{product.price}</div>
              </div>
              <p className="mt-4 text-sm text-zinc-300">{product.description}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-zinc-300">
                {product.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="mt-6">
                <a href={product.href} className="btn btn-primary">{product.cta}</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-14">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
          <h2 className="text-2xl font-semibold">Use this page as your bio link</h2>
          <p className="mt-2 max-w-3xl text-sm text-zinc-300">Instead of sending people to random product links, push them to one clean page that makes the offer feel more legit and gives them better buying options.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={products[0].href} className="btn btn-primary">Main CTA</a>
            <a href={products[1].href} className="btn">Gumroad Option</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-14">
        <div className="rounded-3xl border border-amber-300/20 bg-amber-500/10 p-6">
          <h2 className="text-2xl font-semibold">Chair-Fill Kit Basic — Canva Template Links</h2>
          <p className="mt-2 text-sm text-zinc-200">Link to brand template with 10 posts: <a className="underline" href="https://www.canva.com/brand/brand-templates/EAHH4k58_6U">https://www.canva.com/brand/brand-templates/EAHH4k58_6U</a></p>
          <div className="mt-4 grid gap-2 md:grid-cols-2">
            {chairFillBasicTemplateLinks.map((item) => (
              <a key={item.href} href={item.href} className="rounded-xl border border-white/15 bg-black/20 px-4 py-3 text-sm text-zinc-100 hover:border-white/30">
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-3xl border border-white/10 bg-black/20 p-6">
          <h2 className="text-2xl font-semibold">Next digital products to build</h2>
          <p className="mt-2 text-sm text-zinc-300">Barber templates are hot right now, so stay close to the same buyer and expand around what they already want.</p>
          <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {ideas.map((idea) => (
              <div key={idea} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-200">{idea}</div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
