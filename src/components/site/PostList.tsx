import Link from "next/link";
import { formatDate, type PostMeta } from "@/lib/post-utils";

export default function PostList({ posts, level: H = "h3" }: { posts: PostMeta[]; level?: "h2" | "h3" }) {
  return (
    <ul className="posts">
      {posts.map((p) => (
        <li key={p.slug}>
          <Link href={`/blog/${p.slug}`}>
            <div className="posts__meta">
              <time dateTime={p.date}>{formatDate(p.date)}</time>
              <span>{p.readingMinutes} min read</span>
              {p.draft && <span>Draft, only on your computer</span>}
            </div>
            <div>
              <H>{p.title}</H>
              <p>{p.summary}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
