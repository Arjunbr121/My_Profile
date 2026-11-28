"use client";
import { useEffect, useRef } from "react";

// Twinkling stars with the occasional shooting star.
export default function Starfield({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0;
    let stars: { x: number; y: number; r: number; p: number; s: number }[] = [];
    let shooter: { x: number; y: number; vx: number; vy: number; life: number } | null = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.floor((w * h) / 5200);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.2,
        p: Math.random() * Math.PI * 2,
        s: Math.random() * 0.03 + 0.008,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const st of stars) {
        st.p += st.s;
        const a = 0.35 + Math.sin(st.p) * 0.35 + 0.3;
        ctx.fillStyle = `rgba(233,221,255,${a * (1 - st.y / h) + 0.05})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!shooter && Math.random() < 0.004) {
        shooter = { x: Math.random() * w * 0.7, y: Math.random() * h * 0.3, vx: 7 + Math.random() * 4, vy: 2.5 + Math.random() * 2, life: 1 };
      }
      if (shooter) {
        const g = ctx.createLinearGradient(shooter.x, shooter.y, shooter.x - shooter.vx * 12, shooter.y - shooter.vy * 12);
        g.addColorStop(0, `rgba(61,245,255,${shooter.life})`);
        g.addColorStop(1, "rgba(61,245,255,0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(shooter.x, shooter.y);
        ctx.lineTo(shooter.x - shooter.vx * 12, shooter.y - shooter.vy * 12);
        ctx.stroke();
        shooter.x += shooter.vx;
        shooter.y += shooter.vy;
        shooter.life -= 0.015;
        if (shooter.life <= 0 || shooter.x > w + 50) shooter = null;
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className={`h-full w-full ${className}`} aria-hidden="true" />;
}
