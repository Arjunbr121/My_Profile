"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { abilities } from "@/data/profile";

const tierStyle = {
  Ultimate: { text: "text-magenta", rgb: "255,60,172", border: "border-magenta/60" },
  Active: { text: "text-cyan", rgb: "61,245,255", border: "border-cyan/50" },
  Passive: { text: "text-amber", rgb: "255,180,58", border: "border-amber/50" },
};

// Skill cards like a game's ability screen. Click (or press Enter) to equip
// a card and reveal its loadout.
export default function Abilities() {
  const [open, setOpen] = useState<number | null>(0);
  const [cast, setCast] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpen((o) => (o === i ? null : i));
    setCast(i);
    setTimeout(() => setCast(null), 500);
  };

  return (
    <section id="abilities" className="relative scroll-mt-20 overflow-hidden px-5 py-28 md:py-36">
      <div className="pointer-events-none absolute right-0 top-10 h-96 w-96 rounded-full bg-magenta/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          label="abilities unlocked"
          command="cat skills.json"
          title="What I bring to the party"
          intro="AI is my ultimate. Frontend and backend are the skills I use every day. Click a card to see the loadout."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {abilities.map((a, i) => {
            const t = tierStyle[a.tier];
            const isOpen = open === i;
            const tierIndex = i + 1;
            // the Ultimate card is wide; a lone Passive card is too, so the grid stays full
            const wide = a.tier === "Ultimate" || (a.tier === "Passive" && abilities.filter((x) => x.tier === "Passive").length === 1);
            return (
              <motion.button
                key={a.title}
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className={`cut group relative flex min-h-[260px] flex-col overflow-hidden border bg-night-deep/80 p-6 text-left transition-colors md:p-7 ${t.border} ${
                  wide ? "md:col-span-2 md:min-h-[300px]" : ""
                } ${isOpen ? "bg-night-soft" : ""}`}
                style={{ boxShadow: isOpen ? `0 0 40px rgba(${t.rgb},.35), inset 0 0 30px rgba(${t.rgb},.08)` : undefined }}
              >
                {/* flash when equipped */}
                <AnimatePresence>
                  {cast === i && (
                    <motion.span
                      initial={{ opacity: 0.7, scale: 0.6 }}
                      animate={{ opacity: 0, scale: 2.4 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="pointer-events-none absolute inset-0 m-auto h-40 w-40 rounded-full"
                      style={{ background: `radial-gradient(circle, rgba(${t.rgb},.8), transparent 70%)` }}
                    />
                  )}
                </AnimatePresence>

                {/* faded glyph */}
                <span
                  className="pointer-events-none absolute -bottom-6 -right-2 select-none font-display text-[9rem] leading-none opacity-[0.07] transition-opacity duration-300 group-hover:opacity-[0.16]"
                  style={{ color: `rgb(${t.rgb})` }}
                  aria-hidden="true"
                >
                  {a.glyph}
                </span>

                <p className={`font-mono text-xs ${t.text}`}>
                  Skill {String(tierIndex).padStart(2, "0")} · {a.tier.toUpperCase()}
                </p>
                <h3 className={`mt-3 font-display font-bold text-white ${a.tier === "Ultimate" ? "text-3xl md:text-4xl" : "text-2xl"}`}>{a.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-lilac-dim">{a.body}</p>

                <div className="mt-auto pt-6">
                  <AnimatePresence initial={false} mode="wait">
                    {isOpen ? (
                      <motion.ul
                        key="loadout"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className="flex flex-wrap gap-2"
                      >
                        {a.loadout.map((l, j) => (
                          <motion.li
                            key={l}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: j * 0.04 }}
                            className="cut-sm px-3 py-1 font-mono text-xs text-night"
                            style={{ background: `rgb(${t.rgb})` }}
                          >
                            {l}
                          </motion.li>
                        ))}
                      </motion.ul>
                    ) : (
                      <motion.span key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={`font-mono text-xs ${t.text}`}>
                        [ equip to see loadout ]
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
