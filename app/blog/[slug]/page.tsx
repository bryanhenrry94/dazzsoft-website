import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { blogPosts, getPostBySlug } from "@/lib/data/blog";

type Params = { slug: string };

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("es-EC", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | DAZZSOFT Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <main className="min-h-screen">
      <Navigation />

      <div className="mx-auto max-w-3xl px-6 pb-10 pt-36">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-mist-dim"
        >
          <Link href="/" className="transition-colors hover:text-mist-light">
            Inicio
          </Link>
          <span className="text-mist-dim/60">/</span>
          <Link href="/blog" className="transition-colors hover:text-mist-light">
            Blog
          </Link>
          <span className="text-mist-dim/60">/</span>
          <span className="text-mist-light">{post.tag}</span>
        </nav>

        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight md:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-sm text-mist-dim">
          {formatDate(post.date)} · {post.readingMinutes} min de lectura
        </p>
      </div>

      <article className="mx-auto max-w-3xl space-y-8 px-6 pb-20">
        {post.content.map((block, i) => (
          <div key={i}>
            {block.heading && (
              <h2 className="mb-3 font-display text-2xl font-bold">{block.heading}</h2>
            )}
            {block.paragraphs.map((p, j) => (
              <p key={j} className="mt-3 leading-relaxed text-mist-light first:mt-0">
                {p}
              </p>
            ))}
          </div>
        ))}
      </article>

      {otherPosts.length > 0 && (
        <section className="mx-auto max-w-3xl border-t border-primary/10 px-6 py-16">
          <h2 className="font-display text-xl font-bold">Más artículos</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {otherPosts.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="card card-hover p-5"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-primary-soft">
                  {p.tag}
                </span>
                <h3 className="mt-2 font-semibold leading-snug">{p.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
