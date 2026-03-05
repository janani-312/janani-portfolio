import Link from "next/link";
import { getPostBySlug, getPostSlugs } from "@/lib/posts";
import Markdown from "react-markdown";

type BlogPostProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function BlogPost({ params }: BlogPostProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Back link */}
      <div className="mb-6">
        <Link
          href="/posts"
          className="text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-500 hover:text-rose-600"
        >
          ← All posts
        </Link>
      </div>

      {/* Header */}
      <header className="mb-8 space-y-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {post.meta.title ?? slug}
        </h1>

        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
          {post.meta.date && <span>{post.meta.date}</span>}

          {post.meta.topics && post.meta.topics.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {post.meta.topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full bg-rose-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-rose-500"
                >
                  {topic}
                </span>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* Body */}
      <article className="prose prose-slate max-w-none">
        <Markdown
          components={{
            img: ({ src, alt, title }) => (
              <figure className="my-8 flex flex-col items-center">
                <img
                  src={src ?? ""}
                  alt={alt ?? ""}
                  className="mx-auto max-w-[28rem] w-full rounded-2xl shadow-md shadow-rose-100"
                />
                {(title || alt) && (
                  <figcaption className="mt-2 text-xs text-slate-500 text-center">
                    {title || alt}
                  </figcaption>
                )}
              </figure>
            ),
          }}
        >
          {post.content}
        </Markdown>
      </article>
    </main>
  );
}
