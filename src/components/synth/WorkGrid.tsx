"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ArcCard from "./ArcCard";
import { works, workKinds, type WorkKind } from "@/data/profile";

export default function WorkGrid() {
  const [kind, setKind] = useState<WorkKind | null>(null);
  const kinds = workKinds.filter((k) => works.some((w) => w.kind === k));
  const visible = works.filter((w) => !kind || w.kind === kind);
  const count = (k: WorkKind | null) => works.filter((w) => !k || w.kind === k).length;

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter by type">
        {[null, ...kinds].map((k) => (
          <button
            key={k ?? "all"}
            onClick={() => setKind(k)}
            aria-pressed={kind === k}
            className={`cut-sm border px-4 py-1.5 font-mono text-xs transition md:text-sm ${
              kind === k ? "border-magenta bg-magenta/20 text-white" : "border-violet/40 text-lilac-dim hover:text-white"
            }`}
          >
            {k ?? "Everything"} <span className="ml-1 opacity-70">{count(k)}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((w) => (
            <motion.div key={w.title} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
              <ArcCard w={w} n={works.indexOf(w) + 1} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
