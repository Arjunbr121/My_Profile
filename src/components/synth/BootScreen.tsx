"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// A short VHS-style intro. Shows once per browser session, about 1.6s,
// and any click or key skips it. The real page renders underneath, so
// search engines and link previews still see your content.
export default function BootScreen() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("arjunfm-booted") === "1";
      sessionStorage.setItem("arjunfm-booted", "1");
    } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShow(true);
    const t = setTimeout(() => setShow(false), 1700);
    const skip = () => setShow(false);
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="boot"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-night-deep"
          exit={{ opacity: 0, scaleY: 0.005, transition: { duration: 0.35, ease: "easeIn" } }}
        >
          <div className="vhs-bar absolute left-0 right-0 h-16 bg-white/5 blur-sm" />
          <div className="absolute left-6 top-6 font-display text-sm text-lilac/80">PLAY ▶</div>
          <div className="absolute right-6 top-6 font-display text-sm text-lilac/60">SP 0:00:01</div>
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.6em" }}
            animate={{ opacity: 1, letterSpacing: "0.12em" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="font-script text-7xl text-magenta glow-magenta md:text-8xl"
          >
            Arjun FM
          </motion.p>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 220 }}
            transition={{ duration: 1.3, ease: "easeInOut" }}
            className="mt-6 h-[3px] rounded-full"
            style={{ background: "linear-gradient(90deg,#ffb43a,#ff3cac,#3df5ff)", boxShadow: "0 0 16px #ff3cac" }}
          />
          <p className="mt-4 text-sm text-lilac-dim">Rewinding tape. Click to skip.</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
