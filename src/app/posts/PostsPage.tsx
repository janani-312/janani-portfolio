"use client";

import { useState } from "react";
import Link from "next/link";
import type { Post } from "@/lib/posts";

type Props = {
  posts: Post[];
  topics: string[];
};

export default function PostsPageClient({ posts, topics }: Props) {
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic)
        ? prev.filter((t) => t !== topic)
        : [...prev, topic]
    );
  };

  const clearTopics = () => setSelectedTopics([]);

  const filteredPosts =
    selectedTopics.length === 0
      ? posts
      : posts.filter((post) => {
        const pt = post.meta.topics ?? [];
        return pt.some((t) => selectedTopics.includes(t));
      });

  return (
    <>
      {/* Header */}
      <header className="mb-6 space-y-3">
        <div className="mb-6">
          <Link
            href="/"
            className="text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-500 hover:text-rose-600"
          >
            ← Home
          </Link>
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Hello!!! 👋
        </h1>
        <p className="max-w-2xl text-sm text-slate-500 sm:text-base italic">
          A collection of things I've built, broken, experienced and slowly understood - one project, 
          one idea at a time.
        </p>
      </header>

      {/* Topic filter bar (minimal, rose-y) */}
      {topics.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-3">
          {/* "All" chip */}
          <button
            type="button"
            onClick={clearTopics}
            className={
              "rounded-full border px-3 py-1 text-xs font-medium transition-colors " +
              (selectedTopics.length === 0
                ? "border-rose-300 bg-rose-300 text-white"
                : "border-rose-100 bg-rose-50 text-rose-700 hover:border-rose-300")
            }
          >
            All
          </button>

          {/* Topic chips */}
          <div className="flex flex-wrap gap-2">
            {topics.map((topic) => {
              const active = selectedTopics.includes(topic);
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => toggleTopic(topic)}
                  className={
                    "rounded-full border px-3 py-1 text-xs font-medium transition-colors " +
                    (active
                      ? "border-rose-300 bg-rose-300 text-white"
                      : "border-rose-100 bg-rose-50 text-rose-700 hover:border-rose-300")
                  }
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Posts list */}
      <ul className="space-y-4">
        {filteredPosts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/posts/${post.slug}`}
              className="group block rounded-2xl border border-rose-100 bg-white p-5 shadow-[0_8px_20px_rgba(251,113,133,0.06)] transition-all hover:-translate-y-0.5 hover:border-rose-300 hover:shadow-[0_16px_30px_rgba(251,113,133,0.12)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-2">
                  <h2 className="text-base font-semibold tracking-tight text-slate-900 group-hover:text-rose-600">
                    {post.meta?.title ?? post.slug}
                  </h2>

                  {post.meta?.description && (
                    <p className="text-sm text-slate-500">
                      {post.meta.description}
                    </p>
                  )}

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

                {post.meta?.date && (
                  <span className="shrink-0 text-xs text-slate-400">
                    {post.meta.date}
                  </span>
                )}
              </div>

              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-500">
                Read post →
              </p>
            </Link>
          </li>
        ))}

        {filteredPosts.length === 0 && (
          <p className="text-sm text-slate-500">
            No posts match the selected topics.
          </p>
        )}
      </ul>
    </>
  );
}
