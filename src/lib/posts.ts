import fs from "fs";
import path from "path";
import type { Post } from "./post-utils";

export type { Post, PostMeta } from "./post-utils";
export { formatDate } from "./post-utils";

// Blog posts are plain Markdown files in src/content/blog.
// To publish a post: add a new .md file there with the header block (see existing posts).

const POSTS_DIR = path.join(process.cwd(), "src", "content", "blog");

function parseFrontmatter(raw: string): { data: Record<string, string>; content: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, content: raw };
  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim().replace(/^["']|["']$/g, "");
    if (key) data[key] = value;
  }
  return { data, content: match[2] };
}

function readPost(file: string): Omit<Post, "number"> {
  const slug = file.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = parseFrontmatter(raw);
  const words = content.trim().split(/\s+/).length;
  return {
    slug,
    title: data.title || slug,
    date: data.date || "1970-01-01",
    summary: data.summary || "",
    tags: (data.tags || "")
      .replace(/^\[|\]$/g, "")
      .split(",")
      .map((t) => t.trim().replace(/^["']|["']$/g, ""))
      .filter(Boolean),
    draft: data.draft === "true",
    readingMinutes: Math.max(1, Math.round(words / 220)),
    content,
  };
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  let n = 0; // episode counter: oldest published post = EP.01, drafts = EP.00
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map(readPost)
    .filter((p) => !p.draft || process.env.NODE_ENV === "development")
    .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.slug.localeCompare(b.slug)))
    .map((p) => (p.draft ? { ...p, number: 0 } : { ...p, number: ++n }))
    .reverse();
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

