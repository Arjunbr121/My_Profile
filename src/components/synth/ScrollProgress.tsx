"use client";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return (
    <motion.div
      style={{ scaleX, background: "linear-gradient(90deg,#ffb43a,#ff3cac,#9d4edd,#3df5ff)" }}
      className="fixed left-0 right-0 top-0 z-[70] h-[3px] origin-left"
      aria-hidden="true"
    />
  );
}
