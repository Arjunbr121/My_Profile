"use client";
import { useRef } from "react";

// A card whose neon border and glow follow the cursor.
export default function Spotlight({
  children,
  className = "",
  color = "255,60,172",
}: {
  children: React.ReactNode;
  className?: string;
  color?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        ref.current!.style.setProperty("--x", `${e.clientX - r.left}px`);
        ref.current!.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}
      className={`group relative rounded-[20px] p-px ${className}`}
      style={{
        background: `radial-gradient(420px circle at var(--x,50%) var(--y,0%), rgba(${color},.9), rgba(157,78,221,.25) 40%, rgba(157,78,221,.18) 70%)`,
      }}
    >
      <div
        className="relative h-full overflow-hidden rounded-[19px] bg-night"
        style={{ backgroundImage: `radial-gradient(500px circle at var(--x,50%) var(--y,0%), rgba(${color},.12), transparent 45%)` }}
      >
        {children}
      </div>
    </div>
  );
}
