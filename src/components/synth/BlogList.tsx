"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import EpisodeCard from "./EpisodeCard";
import type { PostMeta } from "@/lib/post-utils";

// Filterable episode list for /blog.
export default function BlogList({ posts }: { posts: PostMeta[] }) {
  const [tag, setTag] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const tags = useMemo(() => Array.from(new Set(posts.flatMap((p) => p.tags))).sort(), [posts]);
  const visible = posts.filter(
    (p) => (!tag || p.tags.includes(tag)) && (!q || (p.title + " " + p.summary).toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <>
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by tag">
          {[null, ...tags].map((t) => (
            <button
              key={t ?? "all"}
              onClick={() => setTag(t)}
              aria-pressed={tag === t}
              className={`cut-sm border px-4 py-1.5 font-mono text-xs transition md:text-sm ${
                tag === t ? "border-cyan bg-cyan/15 text-cyan" : "border-violet/40 text-lilac-dim hover:text-white"
              }`}
            >
              {t ?? "All episodes"}
            </button>
          ))}
        </div>
        <label className="relative md:w-72">
          <span className="sr-only">Search episodes</span>
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-sm text-magenta">$</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="grep episodes"
            className="cut-sm w-full border border-violet/40 bg-night-deep/70 py-2.5 pl-9 pr-4 font-mono text-sm text-white outline-none placeholder:text-lilac-dim/60 focus:border-cyan"
          />
        </label>
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
              <EpisodeCard post={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {!visible.length && (
        <p className="py-16 text-center text-lilac-dim">
          No episodes match that.{" "}
          <button onClick={() => { setTag(null); setQ(""); }} className="text-cyan underline">
            Show all episodes
          </button>
        </p>
      )}
    </>
  );
}
