"use client";
import { motion, useScroll, useSpring } from "framer-motion";

// A neon bar on the left edge that fills as you read a post.
export default function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return (
    <motion.div
      style={{ scaleY, background: "linear-gradient(180deg,#3df5ff,#ff3cac,#ffb43a)", boxShadow: "0 0 12px #ff3cac" }}
      className="fixed bottom-0 left-0 top-0 z-[70] hidden w-[3px] origin-top md:block"
      aria-hidden="true"
    />
  );
}
