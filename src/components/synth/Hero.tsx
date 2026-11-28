"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { FaYoutube } from "react-icons/fa";
import Starfield from "./Starfield";
import Avatar from "./Avatar";
import { profile } from "@/data/profile";

type OnAirItem = { href: string; label: string; kind: string };

// The sun setting over a neon grid, with Arjun's character standing in front of it.
// Move the mouse: the scene shifts in parallax and the grid speeds up near the floor.
export default function Hero({ onAir }: { onAir: OnAirItem[] }) {
  const ref = useRef<HTMLElement>(null);
  const floorRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const sunSink = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const contentFade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const sunX = useTransform(sx, (v) => v * 18);
  const farX = useTransform(sx, (v) => v * 30);
  const nearX = useTransform(sx, (v) => v * 60);
  const starX = useTransform(sx, (v) => v * -12);
  const starY = useTransform(sy, (v) => v * -8);
  const avatarX = useTransform(sx, (v) => v * -14);

  useEffect(() => {
    const el = ref.current!;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height;
      mx.set(nx);
      my.set(ny - 0.5);
      floorRef.current?.style.setProperty("--grid-speed", `${(1.6 - Math.min(Math.max(ny, 0), 1) * 1.25).toFixed(2)}s`);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, [mx, my]);

  return (
    <section ref={ref} id="top" className="relative min-h-[100svh] overflow-hidden">
      {/* Sky */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#0c031b 0%,#1a0838 40%,#3b0d5c 62%,#120626 62.2%)" }} />
      <motion.div className="absolute inset-x-0 top-0 h-[62%]" style={{ x: starX, y: starY }}>
        <Starfield />
      </motion.div>

      {/* Sun, sitting behind the character on desktop */}
      <div className="absolute inset-x-0 top-0 flex h-[62%] items-end justify-center overflow-hidden md:justify-end md:pr-[2%] lg:pr-[6%]" aria-hidden="true">
        <motion.div style={{ x: sunX, y: sunSink }} className="relative">
          <motion.div initial={{ y: 320 }} animate={{ y: 0 }} transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}>
            <div className="relative translate-y-[30%]">
              <div className="sun-halo absolute -inset-40 rounded-full" />
              <div className="sun relative h-[min(80vw,480px)] w-[min(80vw,480px)] rounded-full" />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Mountains */}
      <div className="absolute inset-x-0 top-[62%] -translate-y-full" aria-hidden="true">
        <motion.svg style={{ x: farX }} className="relative left-[-10%] block h-[90px] w-[120%] md:h-[150px]" viewBox="0 0 1440 220" preserveAspectRatio="none">
          <path d="M0 220 L120 120 L210 170 L330 60 L450 150 L560 90 L660 160 L760 110 L900 180 L1010 70 L1120 150 L1230 100 L1340 160 L1440 110 L1440 220 Z" fill="#240b46" stroke="#9d4edd" strokeWidth="2" />
        </motion.svg>
      </div>
      <div className="absolute inset-x-0 top-[62%] -translate-y-full" aria-hidden="true">
        <motion.svg style={{ x: nearX }} className="relative left-[-15%] block h-[60px] w-[130%] md:h-[90px]" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0 120 L80 70 L180 100 L300 30 L420 95 L520 60 L640 110 L1000 110 L1100 50 L1210 95 L1320 40 L1440 90 L1440 120 Z" fill="#170631" stroke="#ff3cac" strokeWidth="2.5" style={{ filter: "drop-shadow(0 0 6px #ff3cac)" }} />
        </motion.svg>
      </div>

      {/* Character standing on the horizon */}
      <div className="pointer-events-none absolute inset-x-0 top-[62%] hidden -translate-y-full justify-center md:flex md:justify-end md:pr-[4%] lg:pr-[8%]">
        <motion.div style={{ x: avatarX }} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.9, ease: "easeOut" }} className="relative">
          <div className="relative w-[min(46vw,230px)] md:w-[250px] lg:w-[320px] xl:w-[360px]">
            <Avatar backdrop={false} className="block w-full" />
            {/* HUD frame */}
            <span className="absolute left-0 top-[18%] h-6 w-6 border-l-2 border-t-2 border-cyan" />
            <span className="absolute right-0 top-[18%] h-6 w-6 border-r-2 border-t-2 border-cyan" />
            <span className="absolute -right-2 top-[14%] rounded-sm border border-cyan/70 bg-night/80 px-2 py-0.5 font-mono text-[10px] text-cyan md:-right-10 md:text-xs">
              vibe: synced<span className="cursor-blink">_</span>
            </span>
          </div>
        </motion.div>
      </div>

      {/* Horizon glow */}
      <div className="absolute inset-x-0 top-[62%] h-[3px] bg-magenta" style={{ boxShadow: "0 0 20px 4px #ff3cac, 0 0 60px 10px rgba(255,60,172,.5)" }} />

      {/* Grid floor */}
      <div ref={floorRef} className="absolute inset-x-0 bottom-0 top-[62%] overflow-hidden" aria-hidden="true">
        <div className="grid-floor" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(255,60,172,.25), transparent 30%, rgba(18,6,38,.4) 70%, #120626)" }} />
      </div>

      {/* Content */}
      <motion.div style={{ opacity: contentFade }} className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col px-5 pb-28 pt-24 md:pt-28">
        {/* On air strip */}
        {onAir.length > 0 && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mb-8 flex flex-wrap items-center gap-2 md:mb-12">
            <span className="flex items-center gap-2 font-mono text-xs text-magenta">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-magenta opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-magenta" />
              </span>
              on air
            </span>
            {onAir.map((o) => (
              <Link
                key={o.href}
                href={o.href}
                className="cut-sm group flex items-center gap-2 bg-night-soft/80 px-3 py-1.5 text-xs text-lilac backdrop-blur transition hover:bg-magenta/20 hover:text-white"
              >
                <span className="font-mono text-amber">{o.kind}</span>
                <span className="max-w-[14rem] truncate">{o.label}</span>
              </Link>
            ))}
          </motion.div>
        )}

        <div className="max-w-2xl md:mt-6">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mb-4 font-mono text-xs text-cyan md:text-sm">
            EP.01 · {profile.episodeTag}
          </motion.p>
          <h1>
            <motion.span
              initial={{ opacity: 0, x: -30, filter: "blur(10px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
              className="block"
            >
              <span className="chrome glitch block -skew-x-6 font-display text-[clamp(3rem,10vw,5rem)] lg:text-[clamp(5rem,7.5vw,7.5rem)] font-extrabold leading-[0.92] tracking-tight" data-text={profile.name.toUpperCase()}>
                {profile.name.toUpperCase()}
              </span>
            </motion.span>
          </h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="mt-4">
            <RoleTyper />
          </motion.div>
        </div>

        {/* lower block sits over the grid; a panel keeps it readable */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.7 }}
          className="mt-auto max-w-xl rounded-2xl bg-night/55 p-4 backdrop-blur-sm md:mt-24 md:bg-transparent md:p-0 md:backdrop-blur-0"
        >
          <p className="text-base leading-relaxed text-lilac md:text-lg" style={{ textShadow: "0 2px 12px #120626" }}>
            {profile.tagline}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Magnetic>
              <Link href="/#blog" className="neon-btn">Watch the episodes</Link>
            </Magnetic>
            <Magnetic>
              <Link href="/#work" className="ghost-btn" style={{ background: "rgba(18,6,38,.6)" }}>See story arcs</Link>
            </Magnetic>
            {profile.socials.youtube && (
              <a href={profile.socials.youtube} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-2 py-3 text-sm text-lilac hover:text-white">
                <FaYoutube className="text-lg text-[#ff3d3d]" aria-hidden="true" /> YouTube
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function RoleTyper() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = profile.roles[i % profile.roles.length];
    let t: ReturnType<typeof setTimeout> | undefined;
    if (!deleting && text === full) t = setTimeout(() => setDeleting(true), 1800);
    else if (deleting && text === "") {
      setDeleting(false);
      setI((v) => v + 1);
    } else t = setTimeout(() => setText(full.slice(0, text.length + (deleting ? -1 : 1))), deleting ? 28 : 55);
    return () => clearTimeout(t);
  }, [text, deleting, i]);

  return (
    <p className="h-7 font-mono text-sm text-amber glow-amber md:text-base" aria-live="polite">
      <span className="text-magenta">$ </span>
      {text}
      <span className="cursor-blink">▊</span>
    </p>
  );
}

function Magnetic({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });
  return (
    <motion.div
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.3);
        y.set((e.clientY - r.top - r.height / 2) * 0.4);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
