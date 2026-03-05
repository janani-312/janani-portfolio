import { getAllPosts, type Post } from "@/lib/posts";
import PostsPageClient from "./PostsPage";

export default function PostsPage() {
  const posts = getAllPosts();

  // Collect unique topics from all posts
  const topicSet = new Set<string>();
  for (const post of posts) {
    for (const t of post.meta.topics ?? []) {
      topicSet.add(t);
    }
  }
  const topics = Array.from(topicSet).sort();

  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <PostsPageClient posts={posts} topics={topics} />
    </main>
  );
}
