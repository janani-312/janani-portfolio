import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDir = path.join(process.cwd(), "content", "posts");

export type PostMeta = {
  title?: string;
  date?: string;
  description?: string;
  topics?: string[];
};

export type Post = {
  slug: string;
  meta: PostMeta;
  content: string;
};

export function getPostSlugs(): string[] {
  return fs
    .readdirSync(postsDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => entry.name.replace(/\.md$/, ""));
}

export function getPostBySlug(slug: string): Post {
  const fullPath = path.join(postsDir, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  // Normalize topics to string[]
  let topics: string[] = [];
  if (Array.isArray(data.topics)) {
    topics = data.topics.map(String);
  } else if (typeof data.topics === "string") {
    topics = [data.topics];
  }

  const meta: PostMeta = { ...data, topics };

  return {
    slug,
    meta,
    content,
  };
}

// For lists: we only need metadata, not full content
export function getAllPosts(): Post[] {
  const slugs = getPostSlugs();
  return slugs
    .map(getPostBySlug)
    .sort((a, b) => (a.meta.date || "") < (b.meta.date || "") ? 1 : -1);
}

export function getAllTopics(posts: Post[]): string[] {
  const set = new Set<string>();
  for (const post of posts) {
    for (const t of post.meta.topics ?? []) {
      set.add(t);
    }
  }
  return Array.from(set).sort();
}
