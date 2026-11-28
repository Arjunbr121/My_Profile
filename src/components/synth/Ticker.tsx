import { tickerWords } from "@/data/profile";

// Two rows scrolling in opposite directions: keywords and "tool calls".
export default function Ticker() {
  const isCall = (w: string) => /[(:]|--|\+\+/.test(w);
  const words = tickerWords.filter((w) => !isCall(w));
  const calls = tickerWords.filter(isCall);
  return (
    <div className="relative -rotate-1 overflow-hidden border-y border-magenta/50 bg-night-deep" style={{ boxShadow: "0 0 30px rgba(255,60,172,.25)" }}>
      <Row items={words} className="py-3 font-display text-lg text-white md:text-2xl" sep="✦" />
      <Row items={calls} className="border-t border-violet/30 py-2 font-mono text-xs text-cyan md:text-sm" sep="//" reverse />
    </div>
  );
}

function Row({ items, className, sep, reverse }: { items: string[]; className: string; sep: string; reverse?: boolean }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className={className}>
      <div
        className="flex w-max animate-marquee gap-8 whitespace-nowrap hover:[animation-play-state:paused]"
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            {w}
            <span className="text-magenta" aria-hidden="true">{sep}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
