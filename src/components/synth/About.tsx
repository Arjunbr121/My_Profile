"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Avatar from "./Avatar";
import { profile, works, videos } from "@/data/profile";

// "Who is this guy?": a PLAYER INFO window plus the origin story.
export default function About({ episodeCount }: { episodeCount: number }) {
  const [playing, setPlaying] = useState(true);
  const rows = profile.player.filter((r) => r.v);
  const stats = [
    { k: "Story arcs", v: works.length },
    { k: "Episodes", v: episodeCount },
    ...(videos.length ? [{ k: "Videos", v: videos.length }] : []),
  ];

  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden px-5 py-28 md:py-36">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading label="who is this guy?" command="whoami" title="Player one, ready" />

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          {/* PLAYER INFO window */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="cut border border-cyan/40 bg-night-deep/80 shadow-[0_0_40px_rgba(61,245,255,.12)]"
          >
            <div className="flex items-center justify-between border-b border-cyan/30 bg-cyan/10 px-4 py-2 font-mono text-xs text-cyan">
              <span>player_info.exe</span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#3dff8a] shadow-[0_0_8px_#3dff8a]" /> online
              </span>
            </div>
            <div className="flex items-center gap-4 border-b border-violet/25 p-4">
              <button
                onClick={() => setPlaying((p) => !p)}
                className="cut-sm relative h-20 w-20 shrink-0 overflow-hidden border border-magenta/60"
                aria-label={playing ? "Pause the character" : "Make the character dance"}
                title="Click me"
              >
                <Avatar playing={playing} className="h-full w-full" />
              </button>
              <div>
                <p className="font-display text-xl text-white">{profile.name}</p>
                <p className="text-sm text-lilac-dim">{profile.role}</p>
              </div>
            </div>
            <dl>
              {rows.map((r, i) => (
                <motion.div
                  key={r.k}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 border-b border-violet/15 px-4 py-3 last:border-0"
                >
                  <dt className="font-mono text-xs uppercase text-lilac-dim">{r.k}</dt>
                  <dd className="text-right text-sm text-white">{r.v}</dd>
                </motion.div>
              ))}
            </dl>
          </motion.div>

          {/* Origin story */}
          <div>
            <p className="mb-5 font-mono text-xs text-amber">origin_story.md</p>
            <div className="space-y-5 text-lg leading-relaxed text-lilac">
              {profile.story.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {stats.map((s) => (
                <div key={s.k} className="cut-sm border border-violet/40 bg-violet/10 px-5 py-3">
                  <p className="font-display text-2xl text-white">{s.v}</p>
                  <p className="font-mono text-xs text-lilac-dim">{s.k}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
