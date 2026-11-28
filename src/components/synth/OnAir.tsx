"use client";
import { useEffect, useRef, useState } from "react";
import { FaPlay, FaYoutube } from "react-icons/fa";
import SectionHeading from "./SectionHeading";
import { profile, videos } from "@/data/profile";

// YouTube section, styled as a retro CRT. With no videos yet, the TV shows static.
export default function OnAir() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const current = videos[active];
  const channel = profile.socials.youtube;

  return (
    <section id="on-air" className="relative scroll-mt-20 overflow-hidden px-5 py-28 md:py-36">
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          label="on air"
          command="yt --channel"
          title="Now broadcasting"
          intro="Videos on building with AI, shipping real products, and what actually works. Same energy as the episodes, with more screen-sharing."
        />

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          {/* CRT */}
          <div className="relative rounded-[28px] border-2 border-violet/50 bg-gradient-to-b from-[#2b0f52] to-[#12052a] p-4 shadow-[0_0_50px_rgba(157,78,221,.3)] md:p-6">
            <div className="relative aspect-video overflow-hidden rounded-[18px] border border-black/60 bg-black">
              {current ? (
                playing ? (
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${current.id}?autoplay=1`}
                    title={current.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={`Play ${current.title}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`https://i.ytimg.com/vi/${current.id}/hqdefault.jpg`} alt="" className="h-full w-full object-cover opacity-80 transition group-hover:opacity-100" />
                    <span className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full bg-magenta text-night shadow-[0_0_30px_#ff3cac] transition group-hover:scale-110">
                      <FaPlay className="ml-1" />
                    </span>
                  </button>
                )
              ) : (
                <Static />
              )}
              {/* scanlines + vignette */}
              <div className="pointer-events-none absolute inset-0" style={{ background: "repeating-linear-gradient(0deg, rgba(0,0,0,.25) 0 1px, transparent 1px 3px)" }} />
              <div className="pointer-events-none absolute inset-0 rounded-[18px] shadow-[inset_0_0_80px_rgba(0,0,0,.8)]" />
              {!current && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <p className="bg-night/80 px-4 py-2 font-display text-lg text-white md:text-2xl">Channel warming up</p>
                  <p className="mt-2 bg-night/80 px-3 py-1 font-mono text-xs text-cyan">first broadcast soon_</p>
                </div>
              )}
            </div>
            <div className="mt-4 flex items-center justify-between px-1">
              <span className="font-mono text-xs text-lilac-dim">CH 01 · ARJUN FM</span>
              <span className="flex gap-2">
                <span className="h-4 w-4 rounded-full border border-violet/60 bg-night" />
                <span className="h-4 w-4 rounded-full border border-violet/60 bg-night" />
              </span>
            </div>
          </div>

          {/* Playlist / channel */}
          <div>
            {videos.length > 0 ? (
              <ul className="space-y-2">
                {videos.slice(0, 5).map((v, i) => (
                  <li key={v.id}>
                    <button
                      onClick={() => {
                        setActive(i);
                        setPlaying(false);
                      }}
                      className={`cut-sm flex w-full items-center gap-3 border px-4 py-3 text-left transition ${
                        i === active ? "border-magenta bg-magenta/15 text-white" : "border-violet/30 text-lilac hover:border-violet"
                      }`}
                    >
                      <span className="font-mono text-xs text-amber">{String(i + 1).padStart(2, "0")}</span>
                      <span className="line-clamp-2">{v.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-lg leading-relaxed text-lilac">
                The channel is where the episodes come to life: walkthroughs, builds from scratch, and honest takes on AI tools.
              </p>
            )}
            {channel ? (
              <a href={channel} target="_blank" rel="noopener noreferrer" className="neon-btn mt-8">
                <FaYoutube aria-hidden="true" /> Subscribe on YouTube
              </a>
            ) : (
              <p className="mt-8 font-mono text-sm text-lilac-dim">Subscribe link drops with the first video.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// Animated TV static
function Static() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const w = (c.width = 160);
    const h = (c.height = 90);
    const img = ctx.createImageData(w, h);
    let raf = 0;
    let frame = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = () => {
      if (frame++ % 2 === 0) {
        for (let i = 0; i < img.data.length; i += 4) {
          const v = Math.random() * 255;
          img.data[i] = v * 0.8;
          img.data[i + 1] = v * 0.55;
          img.data[i + 2] = v;
          img.data[i + 3] = 255;
        }
        ctx.putImageData(img, 0, 0);
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} className="absolute inset-0 h-full w-full opacity-60 [image-rendering:pixelated]" aria-hidden="true" />;
}
