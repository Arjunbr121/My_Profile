"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaCheck, FaCopy, FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";
import { profile } from "@/data/profile";

// Messages are sent to your existing Getform inbox.
const FORM_ENDPOINT = "https://getform.io/f/amddklrb";

type Status = { kind: "idle" | "sending" | "sent" | "error"; msg?: string };

const topics = [
  { id: "hire", label: "Hire me", hint: "We're hiring for a role and think you'd fit..." },
  { id: "ai", label: "Build an AI feature", hint: "We want to add AI to our product. The problem is..." },
  { id: "collab", label: "Collab on a project", hint: "I'm building something and would love your help with..." },
  { id: "hi", label: "Just say hi", hint: "Loved the site. Quick question..." },
];

export default function Contact() {
  const [topic, setTopic] = useState(topics[0]);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Enter your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email, like name@company.com";
    if (form.message.trim().length < 10) e.message = "Write at least a sentence so I know what you need";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus({ kind: "sending" });
    try {
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => data.append(k, v));
      data.append("topic", topic.label);
      const res = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      setStatus({ kind: "sent", msg: "Message sent. I'll get back to you within a couple of days." });
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus({ kind: "error", msg: `Your message didn't send. Try again, or email me at ${profile.email}.` });
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const field = (name: keyof typeof form) => ({
    id: name,
    name,
    value: form[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [name]: e.target.value }));
      if (errors[name]) setErrors((er) => ({ ...er, [name]: "" }));
    },
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className:
      "w-full rounded-xl border border-violet/40 bg-night-deep/70 px-4 py-3 text-white placeholder:text-lilac-dim/60 outline-none transition focus:border-cyan focus:shadow-[0_0_0_3px_rgba(61,245,255,.2),0_0_24px_rgba(61,245,255,.25)]",
  });

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden px-5 py-28 md:py-36">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-magenta/15 blur-[140px]" />
      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="mb-3 font-mono text-xs text-magenta md:text-sm">
            // next episode<span className="text-lilac-dim"> · <span className="text-cyan">$ ./join --player 2</span></span>
          </p>
          <h2 className="section-title text-white">
            Player 2,
            <br />
            <span className="sunset-text">press start</span>
          </h2>
          <p className="mb-10 mt-4 text-lg leading-relaxed text-lilac-dim">
            Hiring, building something with AI, or want to collab on a project? Pick a quest and send a message. I reply to every one.
          </p>
          <div className="space-y-4">
            <button onClick={copyEmail} className="group flex items-center gap-3 text-lg text-white md:text-xl">
              <span className="sunset-text font-display">{profile.email}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-violet/50 text-sm text-lilac transition group-hover:border-cyan group-hover:text-cyan">
                {copied ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
              </span>
              <span className="sr-only">Copy email address</span>
            </button>
            <AnimatePresence>
              {copied && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm text-cyan" role="status">
                  Email copied
                </motion.p>
              )}
            </AnimatePresence>
            <div className="flex gap-4 pt-4">
              {profile.socials.github && (
                <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-lilac hover:text-white">
                  <FaGithub aria-hidden="true" /> GitHub
                </a>
              )}
              {profile.socials.linkedin && (
                <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-lilac hover:text-white">
                  <FaLinkedin aria-hidden="true" /> LinkedIn
                </a>
              )}
              {profile.socials.youtube && (
                <a href={profile.socials.youtube} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-lilac hover:text-white">
                  <FaYoutube aria-hidden="true" /> YouTube
                </a>
              )}
            </div>
          </div>
        </div>

        <form onSubmit={submit} noValidate className="cut space-y-5 border border-magenta/40 bg-night-deep/80 p-6 md:p-9">
          <fieldset>
            <legend className="mb-3 font-mono text-xs text-amber">select your quest</legend>
            <div className="flex flex-wrap gap-2">
              {topics.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTopic(t)}
                  aria-pressed={topic.id === t.id}
                  className={`cut-sm border px-3 py-1.5 text-sm transition ${
                    topic.id === t.id ? "border-magenta bg-magenta/20 text-white shadow-[0_0_14px_rgba(255,60,172,.4)]" : "border-violet/40 text-lilac-dim hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="name" className="mb-2 block text-sm text-lilac">Your name</label>
            <input {...field("name")} placeholder="Priya Sharma" autoComplete="name" />
            {errors.name && <p id="name-error" className="mt-1.5 text-sm text-magenta">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-lilac">Email</label>
            <input {...field("email")} type="email" placeholder="priya@company.com" autoComplete="email" />
            {errors.email && <p id="email-error" className="mt-1.5 text-sm text-magenta">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm text-lilac">What are you working on?</label>
            <textarea {...field("message")} rows={5} placeholder={topic.hint} />
            {errors.message && <p id="message-error" className="mt-1.5 text-sm text-magenta">{errors.message}</p>}
          </div>
          <button type="submit" disabled={status.kind === "sending"} className="neon-btn w-full justify-center disabled:opacity-70">
            {status.kind === "sending" ? "Sending..." : "Insert coin: send message"}
          </button>
          <AnimatePresence>
            {(status.kind === "sent" || status.kind === "error") && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                role="status"
                className={`rounded-xl border px-4 py-3 text-sm ${status.kind === "sent" ? "border-cyan/50 text-cyan" : "border-magenta/50 text-magenta"}`}
              >
                {status.msg}
              </motion.p>
            )}
          </AnimatePresence>
        </form>
      </div>
    </section>
  );
}
