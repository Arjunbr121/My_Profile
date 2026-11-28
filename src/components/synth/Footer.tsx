import Link from "next/link";
import { FaArrowUp, FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";
import { profile, tracks } from "@/data/profile";

export default function Footer() {
  const links = [
    { href: profile.socials.github, label: "GitHub", Icon: FaGithub },
    { href: profile.socials.linkedin, label: "LinkedIn", Icon: FaLinkedin },
    { href: profile.socials.youtube, label: "YouTube", Icon: FaYoutube },
  ].filter((l) => l.href);

  return (
    <footer className="relative overflow-hidden border-t border-magenta/40 px-5 pb-10 pt-20" style={{ boxShadow: "0 -1px 30px rgba(255,60,172,.2)" }}>
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-sm text-cyan">
              <span className="text-magenta">$</span> exit(0)
            </p>
            <p className="mt-4 font-display text-5xl font-extrabold leading-none text-white md:text-7xl">
              To be
              <br />
              <span className="sunset-text">continued...</span>
            </p>
            <p className="mt-5 max-w-md text-lilac-dim">New story arcs and episodes are always recording. Come back for the next one.</p>
          </div>
          <div className="flex flex-col items-start gap-6 md:items-end">
            <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm text-lilac-dim">
              {tracks.map((t) => (
                <Link key={t.id} href={t.id === "blog" ? "/blog" : t.id === "work" ? "/work" : `/#${t.id}`} className="hover:text-white">
                  {t.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-5 text-xl text-lilac">
              {links.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="hover:text-cyan">
                  <Icon />
                </a>
              ))}
              <Link href="/#top" aria-label="Back to top" className="cut-sm flex h-10 w-10 items-center justify-center border border-violet/50 text-sm hover:border-magenta hover:text-magenta">
                <FaArrowUp />
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-2 border-t border-violet/20 pt-6 font-mono text-xs text-lilac-dim/80 sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name} · Arjun FM</p>
          <p title="↑ ↑ ↓ ↓ ← → ← → B A">psst: there&apos;s a cheat code</p>
        </div>
      </div>
    </footer>
  );
}
