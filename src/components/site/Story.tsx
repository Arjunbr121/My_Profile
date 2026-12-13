"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { profile } from "@/data/profile";
import underline from "@/assets/art/Underline.svg";
import poster from "@/assets/art/arjun-hello.webp";
import roomzy from "@/assets/work/roomzy-spin.webp";
import type { ArjunScene } from "./arjun3d";
import Arrow from "./Arrow";

// The top of the home page: 3D Arjun says hello, then acts out how he works as you scroll.
// The words live in src/data/profile.ts. The character lives in arjun3d.ts.
export default function Story() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ArjunScene | null>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [line, setLine] = useState(0);
  const [atStart, setAtStart] = useState(true);

  useEffect(() => {
    let off = false;
    const clean: (() => void)[] = [];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // three.js is large, so it loads after the words and the still picture are on screen
    import("./arjun3d").then(({ createArjun }) => {
      const cv = canvas.current, box = stage.current, wrap = root.current;
      if (off || !cv || !box || !wrap) return;
      let s: ArjunScene;
      try {
        s = createArjun(cv, { screen: roomzy.src, still, onReady: () => setReady(true) });
      } catch {
        return; // no 3D on this device: the still picture stays
      }
      scene.current = s;
      const chapters = [...wrap.querySelectorAll<HTMLElement>("[data-chapter]")];
      const onScroll = () => {
        const b = box.getBoundingClientRect(), beside = b.width < innerWidth * 0.8;
        const read = beside ? innerHeight / 2 : (b.bottom + innerHeight) / 2; // the height people read at
        // the middle of each chapter's words, ignoring the empty space around them
        const mid = chapters.map((c) => (c.firstElementChild!.getBoundingClientRect().top + c.lastElementChild!.getBoundingClientRect().bottom) / 2);
        let p = mid[0] >= read ? 0 : chapters.length - 1;
        for (let i = 0; i < mid.length - 1; i++) if (mid[i] < read && mid[i + 1] >= read) p = i + (read - mid[i]) / (mid[i + 1] - mid[i]);
        s.setProgress(p);
        setAtStart(p < 0.35);
      };
      const onMove = (e: PointerEvent) => {
        const b = box.getBoundingClientRect();
        s.setPointer((e.clientX - (b.left + b.width / 2)) / (innerWidth / 2), -(e.clientY - (b.top + b.height * 0.35)) / (innerHeight / 2));
      };
      const size = new ResizeObserver(() => { s.resize(); onScroll(); });
      const seen = new IntersectionObserver(([e]) => s.setVisible(e.isIntersecting));
      size.observe(cv);
      seen.observe(wrap);
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("pointermove", onMove, { passive: true });
      onScroll();
      if (process.env.NODE_ENV === "development") (window as unknown as { arjun?: ArjunScene }).arjun = s;
      clean.push(() => {
        size.disconnect();
        seen.disconnect();
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("pointermove", onMove);
        s.dispose();
        scene.current = null;
      });
    });
    return () => {
      off = true;
      clean.forEach((f) => f());
    };
  }, []);

  const poke = () => {
    setLine((line + 1) % profile.says.length);
    scene.current?.wave();
  };
  const togglePause = () => {
    scene.current?.setPaused(!paused);
    setPaused(!paused);
  };
  const [before, marked, after] = profile.headline.split("*");

  return (
    <div className="story wrap" ref={root}>
      <div className="stage" ref={stage}>
        <Image className="stage__poster" src={poster} alt="Arjun as a drawn character in headphones and a hoodie, waving from his desk" priority sizes="(min-width: 1024px) 50vw, 90vw" data-gone={ready || undefined} />
        <canvas ref={canvas} aria-hidden="true" data-on={ready || undefined} />
        <button className="stage__poke" type="button" onClick={poke} aria-label="Say hi to Arjun" tabIndex={atStart ? 0 : -1} disabled={!atStart} />
        <p className="bubble" aria-live="polite" data-on={atStart || undefined}>{profile.says[line]}</p>
        {ready && (
          <button className="stage__pause" type="button" onClick={togglePause} aria-label={paused ? "Play animation" : "Pause animation"}>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d={paused ? "M4 2.5v11l9-5.5z" : "M4 3h2.6v10H4zM9.4 3H12v10H9.4z"} fill="currentColor" /></svg>
          </button>
        )}
      </div>

      <div className="chapters">
        <section className="chapter chapter--hello" data-chapter aria-labelledby="hero-h">
          <h1 id="hero-h">
            <span className="hello">{profile.greeting}</span>{" "}
            {before}
            {marked && <span className="marked">{marked}<Image src={underline} alt="" priority /></span>}
            {after}
          </h1>
          <p className="lead">{profile.intro}</p>
          <div className="btn-row">
            <a className="btn btn--primary" href="#story">See how I work <Arrow /></a>
            <a className="btn btn--text" href="#work">Skip to my projects</a>
          </div>
        </section>
        {profile.story.map((c, i) => (
          <section className="chapter" data-chapter key={c.title} id={i === 0 ? "story" : undefined}>
            <h2>{c.title}</h2>
            <p className="lead">{c.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
