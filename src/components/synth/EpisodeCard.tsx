import Link from "next/link";
import { formatDate, type PostMeta } from "@/lib/post-utils";

// Blog post as an "episode" card with a huge outlined number.
export default function EpisodeCard({ post, big = false }: { post: PostMeta; big?: boolean }) {
  const tag = post.tags[0];
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`cut group relative flex h-full overflow-hidden border border-violet/35 bg-night-deep/80 transition duration-300 hover:border-magenta/70 ${
        big ? "flex-col md:flex-row" : "flex-col"
      }`}
    >
      <div className={`bg-grid relative flex items-end border-violet/30 p-5 ${big ? "min-h-[150px] border-b md:w-2/5 md:border-b-0 md:border-r" : "min-h-[140px] border-b"}`}>
        {tag && <span className="absolute right-4 top-4 font-mono text-sm text-amber">#{tag.toLowerCase().replace(/\s+/g, "-")}</span>}
        {post.draft && <span className="absolute left-4 top-4 bg-amber px-2 py-0.5 font-mono text-[10px] text-night">draft</span>}
        <span className={`outline-num font-display font-extrabold leading-none ${big ? "text-8xl md:text-9xl" : "text-7xl"}`}>
          {String(post.number).padStart(2, "0")}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <ul className="mb-3 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <li key={t} className="border border-cyan/40 px-2 py-0.5 font-mono text-[11px] text-cyan">
              {t}
            </li>
          ))}
        </ul>
        <h3 className={`font-display text-white transition-colors group-hover:text-magenta ${big ? "text-2xl md:text-3xl" : "text-lg md:text-xl"}`}>{post.title}</h3>
        <p className="mt-3 flex-1 leading-relaxed text-lilac-dim">{post.summary}</p>
        <p className="mt-5 font-mono text-xs text-lilac-dim">
          EP.{String(post.number).padStart(2, "0")} · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
        </p>
      </div>
    </Link>
  );
}
