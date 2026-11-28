# Arjun FM — portfolio (project notes for Claude)

Arjun BR's personal portfolio, rebuilt as a synthwave "mixtape" site.
Owner is new to vibe coding: explain steps simply and say exactly what to run.

## Stack
- Next.js 16 (App Router, Turbopack dev server), React 19, TypeScript
- Tailwind CSS 3 (config in `tailwind.config.ts`, global styles + neon utilities in `src/app/globals.css`)
- Framer Motion for animation, react-icons
- Blog: Markdown files in `src/content/blog/*.md`, parsed by `src/lib/posts.ts`, rendered with react-markdown + remark-gfm

## Where things live
- `src/data/profile.ts` — ALL personal content: story, roles, skills, works (projects/tools/fun), links. Lines marked `EDIT ME` are placeholders.
- `src/app/page.tsx` — home page (Hero, Ticker, About, Capabilities, Work, Skills, Blog preview, Contact)
- `src/app/work/page.tsx` — all work, filterable by kind
- `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx` — blog
- `src/components/synth/*` — the new synthwave components (current site)
- `src/components/*.tsx` (About, Hero, Protfolio, Skils, ...) — OLD green-terminal components, no longer used. Safe to delete once the new site is confirmed working.
- `src/components/synth/Avatar.tsx` — original SVG character used instead of a photo (owner doesn't want to show his face)

## Design system
Colours: night #120626, magenta #FF3CAC, amber #FFB43A, cyan #3DF5FF, violet #9D4EDD, lilac #E9DDFF.
Fonts: Unbounded (display), Outfit (body), Mr Dafoe (script, "Arjun FM" sign only).
Theme: site = a synthwave mixtape; sections are "tracks". Keep the hero as the one bold moment.

## Known issues / history
- `next/font/google` with Unbounded crashes Turbopack in Next 16
  ("next/font/google queries have exactly one entry"). Fonts are therefore loaded with a
  Google Fonts `<link>` in `src/app/layout.tsx` and mapped to CSS vars in `globals.css`.
  Do NOT switch back to next/font/google. If the old error still shows, stop the dev server,
  delete the `.next` folder, and run `npm run dev` again.
- Contact form posts to Getform (`https://getform.io/f/amddklrb`).

## First task when opened in VS Code
Run `npm run dev`, open http://localhost:3000, fix any errors, then check /work and /blog.
