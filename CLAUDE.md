# Arjun BR: portfolio (project notes for Claude)

Arjun BR's personal portfolio. Goal: a better job, so recruiters must quickly see who he is.
The site is about the person first, projects second. Every section should help someone get to know him.
Owner is new to vibe coding: explain steps simply and say exactly what to run (PowerShell).

## Stack
- Next.js 16 (App Router, Turbopack), React 19, TypeScript
- Look: plain CSS in `src/app/globals.css`. Tailwind 3 only supplies the reset and spare utilities.
- three.js for the 3D character, loaded after the page so the words appear first
- Blog: Markdown in `src/content/blog/*.md`, read by `src/lib/posts.ts`. `draft: true` hides a post online.

## Where things live
- `src/data/profile.ts`: ALL the words, facts, projects and links. `EDIT ME` marks what only Arjun knows.
- `src/components/site/arjun3d.ts`: the 3D character and his four scenes. Looks are in `LOOK` at the top.
- `src/components/site/Story.tsx`: hello + three chapters that move the 3D scene as you scroll
- `src/components/site/*`: the rest of the current site (Work, About, PostList, Contact, Nav, Footer)
- `src/assets/work`: app screenshots. `src/assets/art`: drawings, and two still pictures of the 3D character
  (`arjun-hello.webp`, `arjun-wave.webp`). If his look changes, remake both: in dev, `window.arjun.still()` returns a PNG.
- `scripts/draw.mjs`: makes the ink drawings (`node scripts/draw.mjs`). Don't edit those SVG files by hand.
- `src/components/*.tsx` (not in `site/`): old green-terminal components, unused.

## Design rules
- Warm paper, black ink, clay/sage/sky shapes, hand-drawn lines. Arjun approved this: keep it.
- Fonts: Newsreader (headings), Hanken Grotesk (text).
- The character: fair skin, messy black hair, headphones, hoodie. Never a real photo of his face.
- The tangled thread is the site's one idea: untangling a problem until it becomes an app.
- Plain first-person words. Never invent facts, customers, numbers or history about him.

## Known issues
- `next/font/google` crashes Turbopack in Next 16. Fonts load with a `<link>` in `src/app/layout.tsx`. Keep it that way.
- The contact form sends to a live Getform inbox (`https://getform.io/f/amddklrb`). Don't submit it when testing.
- `/work` redirects to the projects part of the home page.

## Skills
- `portfolio-update`: use it to add a project or blog post, or to change personal details.
- `design-taste-frontend` (Taste Skill): the design is approved, so use it only when Arjun asks for a redesign.
  Its automatic finish checker was switched off at his request. Don't run or re-arm `gate.mjs` unless he asks.
