"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { tracks } from "@/data/profile";

export default function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) {
      setActive(pathname.startsWith("/blog") ? "blog" : pathname.startsWith("/work") ? "work" : "");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    tracks.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [onHome, pathname]);

  const hrefFor = (id: string) => (!onHome && (id === "blog" || id === "work") ? `/${id}` : `/#${id}`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-violet/30 bg-night/80 backdrop-blur-lg" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3" aria-label="Main">
        <Link href="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)} aria-label="Arjun FM, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={34} height={34} className="h-[34px] w-[34px] transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110" />
          <span className="font-script text-4xl leading-none text-magenta glow-magenta">Arjun FM</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {tracks.map((t, i) => (
            <li key={t.id}>
              <Link
                href={hrefFor(t.id)}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                  active === t.id ? "text-white" : "text-lilac-dim hover:text-white"
                }`}
              >
                {active === t.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full border border-magenta/60 bg-magenta/10"
                    style={{ boxShadow: "0 0 16px rgba(255,60,172,.35)" }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">
                  <span className="mr-1.5 text-xs text-amber/80">{String(i + 1).padStart(2, "0")}</span>
                  {t.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <button
          className="relative h-10 w-10 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span className={`absolute left-2 right-2 h-0.5 bg-cyan transition-all ${open ? "top-5 rotate-45" : "top-3"}`} />
          <span className={`absolute left-2 right-2 top-5 h-0.5 bg-magenta transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`absolute left-2 right-2 h-0.5 bg-cyan transition-all ${open ? "top-5 -rotate-45" : "top-7"}`} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden px-5 md:hidden"
          >
            {tracks.map((t, i) => (
              <li key={t.id} className="border-t border-violet/20">
                <Link href={hrefFor(t.id)} onClick={() => setOpen(false)} className="flex items-baseline gap-3 py-4 font-display text-lg text-white">
                  <span className="text-xs text-amber">{String(i + 1).padStart(2, "0")}</span>
                  {t.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
