// Shared by server and client code (no file-system access here).
export type PostMeta = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  summary: string;
  tags: string[];
  draft: boolean;
  readingMinutes: number;
  number: number; // episode number, oldest post = 1
};

export type Post = PostMeta & { content: string };

export function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
