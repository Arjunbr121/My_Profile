import type { Config } from "tailwindcss";

// The site's look lives in src/app/globals.css. Tailwind supplies the base
// reset, plus utility classes if you want them in new components.
export default {
  content: ["./src/components/site/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: { extend: { colors: { ground: "#f5f1e7", ink: "#1f1d1a", accent: "#a8492a" } } },
  plugins: [],
} satisfies Config;
