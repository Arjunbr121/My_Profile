"use client";
import { useEffect, useRef } from "react";

// A glowing dot plus a lagging neon trail. Hidden on touch devices.
export default function NeonCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current!;
    const dot = dotRef.current!;
    const ctx = canvas.getContext("2d")!;
    let w = (canvas.width = document.documentElement.clientWidth);
    let h = (canvas.height = window.innerHeight);
    const points: { x: number; y: number; life: number }[] = [];
    let mouse = { x: -100, y: -100 };
    let hovering = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mouse = { x: e.clientX, y: e.clientY };
      points.push({ x: e.clientX, y: e.clientY, life: 1 });
      const t = e.target as HTMLElement;
      hovering = !!t.closest("a, button, [role='button'], input, textarea, label");
    };
    const onResize = () => {
      w = canvas.width = document.documentElement.clientWidth;
      h = canvas.height = window.innerHeight;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        p.life -= 0.045;
        if (i > 0) {
          const prev = points[i - 1];
          ctx.strokeStyle = `rgba(${i % 2 ? "255,60,172" : "61,245,255"},${Math.max(p.life, 0) * 0.8})`;
          ctx.lineWidth = Math.max(p.life, 0) * 4;
          ctx.lineCap = "round";
          ctx.shadowBlur = 12;
          ctx.shadowColor = "#ff3cac";
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }
      }
      while (points.length && points[0].life <= 0) points.shift();
      dot.style.transform = `translate(${mouse.x}px, ${mouse.y}px) translate(-50%, -50%) scale(${hovering ? 2.4 : 1})`;
      raf = requestAnimationFrame(draw);
    };

    document.documentElement.style.cursor = "none";
    canvas.style.display = "block";
    dot.style.display = "block";
    window.addEventListener("mousemove", onMove);
    window.addEventListener("resize", onResize);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.cursor = "";
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <style>{`@media (pointer: fine) { a, button, input, textarea, label { cursor: none; } }`}</style>
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[80] hidden h-full w-full" aria-hidden="true" />
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[81] hidden h-3 w-3 rounded-full border border-white/70 bg-magenta transition-[width,height] duration-150"
        style={{ boxShadow: "0 0 12px #ff3cac, 0 0 28px #ff3cac" }}
        aria-hidden="true"
      />
    </>
  );
}
