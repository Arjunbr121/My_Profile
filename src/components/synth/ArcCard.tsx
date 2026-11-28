import Image from "next/image";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import type { Work } from "@/data/profile";

const accentRgb = { magenta: "255,60,172", cyan: "61,245,255", amber: "255,180,58", violet: "157,78,221" };

// A "story arc" card: one project, tool or experiment.
export default function ArcCard({ w, n }: { w: Work; n: number }) {
  const rgb = accentRgb[w.accent];
  const tryLabel = w.kind === "Tool" || w.kind === "Just for fun" ? "Try it" : "Live";
  return (
    <article className="cut group relative flex h-full flex-col border border-violet/35 bg-night-deep/80 transition duration-300 hover:-translate-y-1 hover:border-magenta/70">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-violet/30">
        {w.image ? (
          <Image
            src={w.image}
            alt={`Screenshot of ${w.title}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
          />
        ) : (
          <div className="absolute inset-0" style={{ background: `linear-gradient(180deg,#1a0838,#3b0d5c 60%,rgba(${rgb},.55))` }} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-night-deep via-night-deep/30 to-transparent" />
        <span className="outline-num absolute bottom-1 left-4 font-display text-6xl font-extrabold leading-none md:text-7xl">
          {String(n).padStart(2, "0")}
        </span>
        <span className="absolute right-3 top-3 font-mono text-xs" style={{ color: `rgb(${rgb})` }}>
          #{w.kind.toLowerCase().replace(/\s+/g, "-")}
        </span>
        {w.status !== "Live" && (
          <span className="absolute left-3 top-3 bg-amber px-2 py-0.5 font-mono text-[10px] text-night">{w.status}</span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <span className="mb-3 self-start border px-2 py-0.5 font-mono text-[11px]" style={{ borderColor: `rgba(${rgb},.6)`, color: `rgb(${rgb})` }}>
          {w.kind}
        </span>
        <h3 className="font-display text-xl text-white">{w.title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-lilac-dim">{w.summary}</p>
        {w.problem && (
          <p className="mt-3 text-[15px] leading-relaxed text-lilac">
            <span className="font-mono text-xs" style={{ color: `rgb(${rgb})` }}>solves → </span>
            {w.problem}
          </p>
        )}
        <p className="mt-4 font-mono text-xs text-lilac-dim">{w.stack.join(" · ")}</p>
        <div className="mt-auto flex gap-5 pt-5 text-sm">
          {w.live && (
            <a href={w.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-cyan hover:underline">
              <FaExternalLinkAlt aria-hidden="true" /> {tryLabel}
            </a>
          )}
          {w.code && (
            <a href={w.code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-lilac hover:text-white hover:underline">
              <FaGithub aria-hidden="true" /> Code
            </a>
          )}
          {!w.live && !w.code && <span className="font-mono text-xs text-lilac-dim">links loading...</span>}
        </div>
      </div>
    </article>
  );
}
