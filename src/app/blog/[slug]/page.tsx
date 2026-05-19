import Link from "next/link";
import { notFound } from "next/navigation";
import { cozyBlogPosts, getCozyBlogPost, type CozyBlogBlock } from "@/lib/cozy-blog-posts";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return cozyBlogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getCozyBlogPost(slug);

  if (!post) {
    return {
      title: "Blog Post Not Found | Cozy Digital",
    };
  }

  return {
    title: `${post.title} | Cozy Digital Blog`,
    description: post.description,
  };
}

function BlogBlock({ block }: { block: CozyBlogBlock }) {
  if (block.type === "h2") {
    return <h2 className="mt-10 text-3xl font-black leading-tight text-white">{block.text}</h2>;
  }

  if (block.type === "ul") {
    return (
      <ul className="my-7 space-y-3">
        {block.items.map((item) => (
          <li key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-base leading-relaxed text-zinc-300">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber-400" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }

  return <p className="text-lg leading-8 text-zinc-300">{block.text}</p>;
}

export default async function CozyBlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getCozyBlogPost(slug);

  if (!post) notFound();

  const related = cozyBlogPosts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <article>
        <section className="relative overflow-hidden border-b border-white/8 px-6 py-16 md:py-24">
          <div className="absolute inset-0 bg-grid opacity-25" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 70% 45% at 50% -10%, rgba(34,211,238,0.19) 0%, transparent 60%), radial-gradient(ellipse 55% 35% at 80% 50%, rgba(217,70,239,0.17) 0%, transparent 55%)",
            }}
          />
          <div className="relative mx-auto max-w-4xl">
            <Link href="/blog" className="mb-8 inline-flex text-sm font-bold text-cyan-200 transition-colors hover:text-cyan-100">
              ← Back to Blog
            </Link>
            <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-[0.18em] text-zinc-500">
              <span className="rounded-full border border-amber-300/25 bg-amber-500/10 px-3 py-1 text-amber-200">{post.category}</span>
              <span>{post.readTime}</span>
            </div>
            <h1 className="text-4xl font-black leading-[1.02] tracking-tight text-white md:text-6xl">{post.title}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-zinc-300 md:text-xl">{post.description}</p>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-14 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-20">
          <div className="min-w-0 space-y-6 rounded-3xl border border-white/10 bg-white/[0.025] p-6 md:p-10">
            {post.blocks.map((block, index) => (
              <BlogBlock key={`${post.slug}-${index}`} block={block} />
            ))}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-cyan-500/[0.10] via-blue-500/[0.07] to-fuchsia-500/[0.10] p-6">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan-200">Want this system?</p>
              <h2 className="mt-3 text-2xl font-black leading-tight text-white">Turn content into booked conversations.</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Schedule a 30-minute call and we’ll look at your website, content, and booking path.
              </p>
              <Link
                href="/cozy-booking"
                className="mt-5 inline-flex w-full justify-center rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-cyan-900/25 transition-all hover:from-cyan-400 hover:via-blue-500 hover:to-fuchsia-500"
              >
                Schedule a Call
              </Link>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
              <p className="mb-4 text-xs font-black uppercase tracking-[0.18em] text-amber-300">Read next</p>
              <div className="space-y-4">
                {related.map((item) => (
                  <Link key={item.slug} href={`/blog/${item.slug}`} className="block rounded-2xl border border-white/8 bg-black/20 p-4 transition-colors hover:border-cyan-300/35 hover:bg-white/[0.045]">
                    <p className="text-sm font-black leading-snug text-white">{item.title}</p>
                    <p className="mt-2 text-xs text-zinc-500">{item.readTime}</p>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </section>
      </article>
    </main>
  );
}
