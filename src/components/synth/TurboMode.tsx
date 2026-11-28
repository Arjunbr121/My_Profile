"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Easter egg: type the Konami code (↑ ↑ ↓ ↓ ← → ← → B A) to toggle turbo mode,
// which cycles the whole site's colours.
const CODE = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

export default function TurboMode() {
  const [on, setOn] = useState(false);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    let i = 0;
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      i = key === CODE[i] ? i + 1 : key === CODE[0] ? 1 : 0;
      if (i === CODE.length) {
        i = 0;
        setOn((v) => !v);
        setToast(true);
        setTimeout(() => setToast(false), 2600);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("turbo", on);
    if (!on) {
      document.documentElement.style.removeProperty("--hue");
      return;
    }
    let hue = 0;
    const id = setInterval(() => {
      hue = (hue + 4) % 360;
      document.documentElement.style.setProperty("--hue", `${hue}deg`);
    }, 60);
    return () => clearInterval(id);
  }, [on]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          className="fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 rounded-full border border-amber px-6 py-3 font-display text-sm text-amber glow-amber"
          style={{ background: "rgba(18,6,38,.92)" }}
          role="status"
        >
          {on ? "Turbo mode on. Enter the code again to turn it off." : "Turbo mode off"}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
