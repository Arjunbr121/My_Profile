"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";
import Mark from "./Mark";

const links = [
  { href: "/#story", label: "How I work" },
  { href: "/#work", label: "Projects" },
  { href: "/#about", label: "If you’re hiring" },
  { href: "/blog", label: "Writing" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const [here, setHere] = useState("");

  // On the home page, mark the part you are reading.
  useEffect(() => {
    if (path !== "/") return setHere("");
    const ids = ["story", "work", "about", "contact"];
    const onScroll = () => {
      const passed = ids.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight * 0.5);
      setHere(passed.at(-1) ?? "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const wide = window.matchMedia("(min-width: 640px)");
    const onWide = () => {
      if (wide.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const current = (href: string) =>
    href.startsWith("/#") ? (here && href === `/#${here}` ? ("true" as const) : undefined) : path === href || path.startsWith(href + "/") ? ("page" as const) : undefined;

  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip" href="#main">Skip to content</a>
        <Link className="logo" href="/" onClick={() => setOpen(false)}>
          <Mark /> {profile.name}
        </Link>
        <nav className="nav__links" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={current(l.href)}>{l.label}</Link>
          ))}
        </nav>
        <Link className="btn btn--primary nav__cta" href="/#contact">Contact me</Link>
        <button
          ref={toggle}
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span /><span />
        </button>
      </div>
      <nav id="menu" className="menu" aria-label="Mobile" hidden={!open}>
        {[...links, { href: "/#contact", label: "Contact" }].map((l) => (
          <Link key={l.href} href={l.href} aria-current={current(l.href)} onClick={() => setOpen(false)}>{l.label}</Link>
        ))}
      </nav>
    </header>
  );
}
