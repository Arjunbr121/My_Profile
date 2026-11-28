import Link from "next/link";

// Terminal-style section heading:  // LATEST EPISODES · $ ls ./blog
export default function SectionHeading({
  label,
  command,
  title,
  intro,
  action,
}: {
  label: string;
  command?: string;
  title: React.ReactNode;
  intro?: string;
  action?: { href: string; text: string };
}) {
  return (
    <div className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <p className="mb-3 font-mono text-xs text-magenta md:text-sm">
          // {label}
          {command && <span className="text-lilac-dim"> · <span className="text-cyan">$ {command}</span></span>}
        </p>
        <h2 className="section-title text-white">{title}</h2>
        {intro && <p className="mt-4 text-lg leading-relaxed text-lilac-dim">{intro}</p>}
      </div>
      {action && (
        <Link href={action.href} className="cut-sm shrink-0 self-start border border-cyan px-5 py-2.5 font-mono text-xs text-cyan transition hover:bg-cyan hover:text-night md:self-auto md:text-sm">
          {action.text}
        </Link>
      )}
    </div>
  );
}
