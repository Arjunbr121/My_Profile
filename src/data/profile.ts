// ─────────────────────────────────────────────────────────────
//  Everything the site says about you lives in this file.
//  Edit the words here and the whole website updates.
//  Lines marked "EDIT ME" are waiting for something only you know.
// ─────────────────────────────────────────────────────────────
import type { StaticImageData } from "next/image";
import roomzySpin from "@/assets/work/roomzy-spin.webp";
import roomzyMoney from "@/assets/work/roomzy-money.webp";
import playnestHome from "@/assets/work/playnest-home.webp";
import playnestLudo from "@/assets/work/playnest-ludo.webp";
import prayatnaQuest from "@/assets/work/prayatna-quest.webp";
import prayatnaDhyan from "@/assets/work/prayatna-dhyan.webp";
import plate from "@/assets/art/Plate.svg";
import dice from "@/assets/art/Dice.svg";
import lamp from "@/assets/art/Lamp.svg";
import skillAi from "@/assets/art/SkillAi.svg";
import skillApps from "@/assets/art/SkillApps.svg";
import skillBackend from "@/assets/art/SkillBackend.svg";
import skillField from "@/assets/art/SkillField.svg";
import keepable from "@/assets/work/keepable.webp";
import secretlySaid from "@/assets/work/secretly-said.webp";

export const profile = {
  name: "Arjun BR",
  role: "AI and full-stack engineer",
  greeting: "Hi, I’m Arjun.",
  // The *starred* words get the hand-drawn line under them.
  headline: "I *untangle* problems and turn them into apps.",
  intro:
    "I’m an AI and full-stack engineer in India. I work beside the people who have the problem, from the first conversation to the last screen.",
  // What the 3D character says. Each click on him shows the next line.
  says: [
    "Hello! Come and sit down.",
    "I learn by building, then explaining.",
    "My rule is on the wall.",
    "There’s usually an LLM in the loop.",
    "Got a tangle? Write to me below.",
  ],
  description:
    "Arjun BR is an SDE 2 and forward deployed engineer in India who builds LLM features, web apps and Android apps from first conversation to release.",
  email: "arjunbr270@gmail.com",
  resumeUrl: "", // EDIT ME: put your PDF in the "public" folder, then write "/Arjun_BR_Resume.pdf"
  socials: {
    github: "https://github.com/Arjunbr121",
    linkedin: "https://www.linkedin.com/in/arjunajjubr",
  },
  // Three short chapters. The 3D scene acts out each one, so keep them in this order:
  // working alone → sitting with someone → the finished app.
  story: [
    {
      title: "I got hooked on one moment",
      body: "I studied Information Science Engineering, and the part that stuck was when code turns into something people use. I still chase that.",
    },
    {
      title: "I sit down with the person who’s stuck",
      body: "My job is called forward deployed engineer. It means I don’t wait for a ticket. I sit with the people who have the problem and work out what they need.",
    },
    {
      title: "Then I pull the thread until it’s an app",
      body: "I build all of it: the AI, the backend and the screen you touch. Here, “whose turn is it to wash up?” becomes Roomzy.",
    },
  ],
  // The quick answers a recruiter looks for.
  facts: [
    { k: "Job now", v: "SDE 2 and forward deployed engineer" },
    { k: "Based in", v: "India" }, // EDIT ME: add your city
    { k: "Studied", v: "Information Science Engineering" },
    { k: "Best at", v: "Putting AI features into products people already use" },
  ],
};

// What you do, shown as a list in the About section.
export const skills: { title: string; body: string; tools: string[]; art: StaticImageData }[] = [
  {
    title: "AI engineering",
    body: "Retrieval, agents that use tools, evals, and prompts tuned for quality, speed and token cost.",
    tools: ["Claude API", "OpenAI API", "RAG", "Vector search", "Evals"],
    art: skillAi,
  },
  {
    title: "Web and mobile apps",
    body: "Interfaces that load fast, read clearly and work from a keyboard or a thumb.",
    tools: ["React", "Next.js", "TypeScript", "React Native", "Expo"],
    art: skillApps,
  },
  {
    title: "Backend systems",
    body: "APIs, sign-in, data models and the jobs that keep AI features running when traffic arrives.",
    tools: ["Node.js", "Python", "Express", "MongoDB", "Supabase"],
    art: skillBackend,
  },
  {
    title: "Forward deployment",
    body: "I turn loose requirements into a plan with the customer and own it until it runs in production.",
    tools: ["Discovery", "Scoping", "Integration", "Demos"],
    art: skillField,
  },
];

// ─── YOUR WORK ───────────────────────────────────────────────
//   kind    → "app" gets a full-colour panel with two phone screens
//             "web" gets a card with one wide screenshot
//   status  → keep this honest: "Live", "Beta", "In testing" or "In development"
//   colour  → the panel colour (a hex code)
// To add screenshots, put them in src/assets/work and import them at the top.
export type Work = {
  title: string;
  kind: "app" | "web";
  question: string; // the everyday question it answers, shown large
  what: string;
  body: string;
  platform: string;
  status: "Live" | "Beta" | "In testing" | "In development";
  stack: string[];
  live?: string;
  code?: string;
  colour: string;
  art?: StaticImageData; // small drawing above the app’s name
  shots: { src: StaticImageData; alt: string }[];
};

export const works: Work[] = [
  {
    title: "Roomzy",
    kind: "app",
    question: "Whose turn is it to wash up?",
    what: "Chores and bills for people who share a home",
    body: "A wheel picks who does the next chore, and whoever has done less lately gets better odds. Shared bills settle through UPI.",
    platform: "Android",
    status: "In testing",
    stack: ["React Native", "Expo", "TypeScript", "Supabase"],
    colour: "#c3cfae",
    art: plate,
    shots: [
      { src: roomzySpin, alt: "Roomzy’s chore wheel, split between flatmates Aarav, Riya and Kabir" },
      { src: roomzyMoney, alt: "Roomzy’s money screen, showing two flatmates who each owe 800 rupees" },
    ],
  },
  {
    title: "PlayNest",
    kind: "app",
    question: "What can we play with no signal?",
    what: "Ten party games on one phone, with no internet",
    body: "Ludo, Dumb Charades, Mr. White and seven more. One phone goes round the room, and nobody needs an account or a signal.",
    platform: "Android",
    status: "Beta",
    stack: ["React Native", "Expo", "TypeScript", "Zustand"],
    colour: "#e9b7a3",
    art: dice,
    shots: [
      { src: playnestHome, alt: "PlayNest’s home screen, asking how many people are playing" },
      { src: playnestLudo, alt: "A two-player game of Ludo in PlayNest" },
    ],
  },
  {
    title: "Prayatna",
    kind: "app",
    question: "Did I look after myself today?",
    what: "One daily quest for body and mind",
    body: "Push-ups and a walk sit beside jaap, meditation and a Gita verse. It works offline and keeps every record on the phone.",
    platform: "Android",
    status: "In development",
    stack: ["React Native", "Expo", "TypeScript", "Zustand"],
    code: "https://github.com/Arjunbr121/prayatna",
    colour: "#e6c88f",
    art: lamp,
    shots: [
      { src: prayatnaQuest, alt: "Prayatna’s daily quest with push-ups, squats and jaap completed" },
      { src: prayatnaDhyan, alt: "Prayatna’s meditation screen, choosing what to focus on" },
    ],
  },
  {
    title: "Keepable",
    kind: "web",
    question: "Where did I save that link?",
    what: "A bookmark manager",
    body: "Save links and notes, sort them into projects and tags, and search the lot.",
    platform: "Web",
    status: "Live",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    live: "https://keepable.vercel.app/",
    code: "https://github.com/Arjunbr121/keepable",
    colour: "#e8d9b5",
    shots: [{ src: keepable, alt: "Keepable’s main page with pinned bookmarks and saved links" }],
  },
  {
    title: "Secretly Said",
    kind: "web",
    question: "Who can I tell this to?",
    what: "A place to write what you can’t say out loud",
    body: "It asks one question, gives you an empty page to answer on, and shows stories below.",
    platform: "Web",
    status: "Live",
    stack: ["Next.js", "Tailwind CSS"],
    live: "https://secretly-said-deb4.vercel.app/",
    code: "https://github.com/Arjunbr121/secretly_said",
    colour: "#b5c9d4",
    shots: [{ src: secretlySaid, alt: "Secretly Said asking: what childhood memory do you remember the most?" }],
  },
];

export const apps = works.filter((w) => w.kind === "app");
export const sites = works.filter((w) => w.kind === "web");
