import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero, Reveal } from "@/components/ui/primitives";
import { blogPosts } from "@/lib/data/blog";

export const metadata: Metadata = {
  title: "Blog | DAZZSOFT",
  description:
    "Ideas sobre desarrollo de software, automatización e inteligencia artificial para empresas.",
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("es-EC", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export default function BlogPage() {
  const posts = [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <main className="min-h-screen">
      <Navigation />
      <PageHero
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Blog" }]}
        eyebrow="Blog"
        title={
          <>
            Ideas sobre software, <span className="grad">IA y automatización</span>
          </>
        }
        description="Reflexiones prácticas sobre cómo tomar mejores decisiones de tecnología en tu empresa."
      />

      <section className="relative px-6 pb-24 lg:pb-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 0.08}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="card card-hover group flex h-full flex-col p-6"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-primary-soft">
                    {post.tag}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold">{post.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{post.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-primary/10 pt-4 text-xs text-mist-dim">
                    <span>{formatDate(post.date)}</span>
                    <span>{post.readingMinutes} min de lectura</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
