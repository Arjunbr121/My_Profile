---
name: portfolio-update
description: Add or change a project, blog post, personal fact or résumé on Arjun's portfolio site. Use when he says things like "add this project", "write a blog post about", "update my job/city/résumé" or "change what my character says".
---

# Update the portfolio

Read only the file you need. Change only what was asked. Never invent facts, users, numbers or
history: if something is missing, ask for everything missing in one message.

## Add a project
File: `src/data/profile.ts`, the `works` list. Copy the closest existing entry.

1. Ask for anything missing: what it does, who it's for, honest status (Live, Beta, In testing,
   In development), tools used, live link, code link, screenshots.
2. `question` is the everyday question the project answers, in plain words (like
   "Whose turn is it to wash up?"). It is shown large, so keep it under 8 words.
3. Screenshots go in `src/assets/work` as `.webp`, imported at the top of the file.
   `kind: "app"` needs two phone screens about 780px wide. `kind: "web"` needs one about 1800px wide.
   No real people's names, numbers or messages may show in them.
4. `colour` is a soft shade that fits the warm paper theme (see the existing ones).
5. `art` is optional. Don't add a drawing unless asked.
6. Open every link to check it works. Leave out private repos.
7. `src/components/site/Work.tsx` has text that counts the projects ("The first three…",
   "The last two…", "Two you can open right now"). Update it to match.

## Write a blog post
1. Add `src/content/blog/<short-name>.md`, starting from the header in `post-template.md`.
2. Start with `draft: true`. Drafts show only on his computer. Remove that line only when he says publish.
3. Write as Arjun: first person, simple words, short sections, real examples. Link sources for any claim.

## Change personal details
All in `src/data/profile.ts`: `facts` (job, city, studies), `story`, `says` (what the 3D character says,
under 40 characters each), `skills`, `socials`.
Résumé: put the PDF in `public/`, then set `resumeUrl: "/Arjun_BR_Resume.pdf"`.

## Before saying it's done
1. Run `npx next build` and fix any error.
2. Look at the changed part at 1440px and 390px wide.
3. Don't submit the contact form: it sends to his real inbox.
4. Tell him in simple words what changed. Commit or push only when he asks.
