// ─────────────────────────────────────────────────────────────
//  ARJUN FM — everything the site says about you lives here.
//  Edit this file to update your story, skills, projects, links.
//  Lines marked "EDIT ME" are guesses — replace them with the truth.
// ─────────────────────────────────────────────────────────────
import type { StaticImageData } from "next/image";
import tomato from "@/assets/project1.png";
import secretlySaid from "@/assets/project3.png";
import familyGolf from "@/assets/proj3.png";
import keepable from "@/assets/project4.png";

export const profile = {
  name: "Arjun BR",
  firstName: "Arjun",
  role: "SDE 2 · Forward Deployed Engineer",
  // the small label above your name in the hero
  episodeTag: "AI engineer × full stack",
  // Rotates under your name in the hero
  roles: [
    "Shipping AI into real products",
    "Forward deployed: I sit with the users",
    "Frontend that feels alive",
    "Backends that don't fall over",
  ],
  tagline:
    "I take AI from demo to production. I embed with the people who'll use it, build the whole thing end to end, from the LLM pipeline to the last pixel, and then write up what I learned.",
  location: "India", // EDIT ME: your city, e.g. "Bengaluru, IN"
  email: "arjunbr270@gmail.com",
  resumeUrl: "", // EDIT ME: e.g. "/Arjun_BR_Resume.pdf" (put the PDF in /public)
  socials: {
    github: "https://github.com/Arjunbr121",
    linkedin: "https://www.linkedin.com/in/arjunajjubr",
    youtube: "", // EDIT ME: your channel URL, e.g. "https://www.youtube.com/@arjunfm"
    x: "", // optional
  },
  // The PLAYER INFO window. Leave a value "" to hide that row.
  player: [
    { k: "Class", v: "SDE 2 · Forward Deployed Engineer" },
    { k: "Guild", v: "" }, // EDIT ME: your company
    { k: "Base", v: "India" }, // EDIT ME: your city
    { k: "Main weapon", v: "LLMs + TypeScript" },
    { k: "Sub weapon", v: "React.js · Next.js · Node.js · Python" },
    { k: "Current quest", v: "Putting AI agents into real workflows" }, // EDIT ME
    { k: "Side quest", v: "" }, // later: "Building in public on YouTube"
  ],
  // Your origin story, in your voice. Each string is a paragraph.
  story: [
    "I'm Arjun. I studied Information Science Engineering and got hooked on the moment code turns into something people actually use. That's still the part I chase.",
    "Today I work as an SDE 2 and forward deployed engineer. That means I don't just get a ticket. I sit with the people who have the problem, figure out what they really need, and ship it into their world, usually with an LLM somewhere in the loop.",
    "I'm strongest where AI meets real software: retrieval, agents, prompts that hold up in production, and the frontend and backend around them. When I learn something worth sharing, it becomes an episode here.",
  ],
};

// ─── ABILITIES ───────────────────────────────────────────────
// tier: "Ultimate" (your signature), "Active" (core skills), "Passive" (how you work)
// glyph: the big faded symbol in the card corner (1–3 characters)
// loadout: tools shown when someone opens the card
export const abilities: {
  tier: "Ultimate" | "Active" | "Passive";
  title: string;
  body: string;
  glyph: string;
  loadout: string[];
}[] = [
  {
    tier: "Ultimate",
    title: "AI engineering",
    body: "LLM apps that survive real users: RAG pipelines, agents with tools, evals, and prompts tuned for quality, speed and token cost.",
    glyph: "λ",
    loadout: ["Claude API", "OpenAI API", "RAG", "Embeddings", "Vector search", "Agents and tool use", "Evals", "Prompt caching"], // EDIT ME
  },
  {
    tier: "Active",
    title: "Frontend craft",
    body: "Interfaces that load fast, read clearly and move with purpose. Accessible by default, animated where it helps.",
    glyph: "</>",
    loadout: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion"],
  },
  {
    tier: "Active",
    title: "Backend systems",
    body: "APIs, auth, data models and the plumbing that keeps AI features reliable when traffic shows up.",
    glyph: "db",
    loadout: ["Node.js", "Python", "Express", "MongoDB", "REST APIs", "Auth", "Queues and jobs"], // EDIT ME
  },
  {
    tier: "Passive",
    title: "Forward deployed",
    body: "I embed with customers, turn messy requirements into a plan, and own it until it works in production.",
    glyph: "⌖",
    loadout: ["Discovery", "Scoping", "Integration", "Demos", "Shipping in their stack"],
  },
  // Bring this back when the YouTube channel goes live:
  // {
  //   tier: "Passive",
  //   title: "Teach on camera",
  //   body: "If I can't explain it simply, I don't understand it yet. Videos and episodes keep me honest.",
  //   glyph: "▶",
  //   loadout: ["YouTube", "Technical writing", "Live demos"],
  // },
];

// ─── YOUTUBE ─────────────────────────────────────────────────
// Add videos by their YouTube ID (the part after "v=" in the URL).
export const videos: { id: string; title: string }[] = [
  // { id: "dQw4w9WgXcQ", title: "How I use Claude every day" },
];

// ─── YOUR WORK ───────────────────────────────────────────────
// Everything you make goes here: projects, tools people can use,
// fun stuff, experiments. To add one, copy a block and edit it.
//   kind      → which filter it appears under on /work
//   problem   → the problem it solves, in one line (shown on the card)
//   featured  → true = also shown on the home page (pick 3–4)
//   image     → put a screenshot in src/assets and import it at the top
export const workKinds = ["Project", "Tool", "Just for fun", "Experiment"] as const;
export type WorkKind = (typeof workKinds)[number];

export type Work = {
  title: string;
  kind: WorkKind;
  summary: string;
  problem?: string;
  stack: string[];
  live?: string;
  code?: string;
  image?: StaticImageData;
  status: "Live" | "In progress" | "Coming soon";
  featured?: boolean;
  accent: "magenta" | "cyan" | "amber" | "violet";
};

export const works: Work[] = [
  {
    title: "Secretly Said",
    kind: "Project",
    summary: "A private space to write down thoughts and feelings you can't say out loud, designed to feel calm and safe.",
    problem: "Gives people somewhere safe to let things out without being judged.",
    stack: ["Next.js", "Tailwind"],
    live: "https://secretly-said-deb4.vercel.app/",
    code: "https://github.com/Arjunbr121/secretly_said",
    image: secretlySaid,
    status: "Live",
    featured: true,
    accent: "magenta",
  },
  {
    title: "Keepable",
    kind: "Tool",
    summary: "Save, organise, and tag links and notes in seconds, so the good stuff you find online stops getting lost.",
    problem: "Ends the endless pile of open tabs and lost bookmarks.",
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://keepable.vercel.app/",
    code: "https://github.com/Arjunbr121/keepable",
    image: keepable,
    status: "Live",
    featured: true,
    accent: "cyan",
  },
  {
    title: "Tomato",
    kind: "Project",
    summary: "A food delivery app inspired by Zomato: browse restaurants, build a cart, and order, with a full MERN backend.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    image: tomato,
    status: "Live",
    featured: true,
    accent: "amber",
  },
  {
    title: "Family Golf",
    kind: "Experiment",
    summary: "A responsive landing page for a family golf venue, built to sharpen layout and vanilla JavaScript skills.",
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://practse-project-1.vercel.app/",
    code: "https://github.com/Arjunbr121/Practse-project-1.git",
    image: familyGolf,
    status: "Live",
    featured: true,
    accent: "violet",
  },
];

// Words that scroll in the ticker under the hero
export const tickerWords = [
  "AGENTS",
  'claude.call("plan")',
  "RAG",
  "rag.retrieve(k=20)",
  "EVALS",
  "cache_control: ephemeral",
  "NEXT.JS",
  "deploy --prod",
  "NODE.JS",
  "tokens.saved++",
  "FORWARD DEPLOYED",
];

// The tracklist: nav + section order
export const tracks = [
  { id: "about", label: "About" },
  { id: "abilities", label: "Abilities" },
  { id: "work", label: "Story arcs" },
  { id: "blog", label: "Episodes" },
  { id: "contact", label: "Contact" },
];
