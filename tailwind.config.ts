import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      colors: {
        night: { DEFAULT: "#120626", deep: "#0C031B", soft: "#1E0B3A", line: "#3A1D66" },
        magenta: "#FF3CAC",
        amber: "#FFB43A",
        cyan: "#3DF5FF",
        violet: "#9D4EDD",
        lilac: { DEFAULT: "#E9DDFF", dim: "#A895CC" },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
        mono: ["var(--font-mono)", "monospace"],
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        flicker: {
          "0%, 18%, 22%, 25%, 53%, 57%, 100%": { opacity: "1" },
          "20%, 24%, 55%": { opacity: "0.35" },
        },
        eq: { "0%,100%": { transform: "scaleY(0.3)" }, "50%": { transform: "scaleY(1)" } },
        spin: { to: { transform: "rotate(360deg)" } },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        flicker: "flicker 4s linear infinite",
        eq: "eq 0.9s ease-in-out infinite",
        reel: "spin 3s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
