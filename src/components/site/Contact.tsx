"use client";
import { useState } from "react";
import Image from "next/image";
import me from "@/assets/art/arjun-wave.webp";
import { profile } from "@/data/profile";

// Messages go to your existing Getform inbox.
const FORM_ENDPOINT = "https://getform.io/f/amddklrb";

type Fields = { name: string; email: string; message: string };
const empty: Fields = { name: "", email: "", message: "" };

function check(f: Fields) {
  const e: Partial<Fields> = {};
  if (!f.name.trim()) e.name = "Write your name.";
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = "Write an email address, like name@company.com.";
  if (f.message.trim().length < 10) e.message = "Write a sentence or two about what you need.";
  return e;
}

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const submit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (status === "sending") return;
    const found = check(form);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setStatus("idle");
      (ev.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => data.append(k, v.trim()));
      const res = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      setForm(empty);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const field = (name: keyof Fields) => ({
    id: name,
    name,
    value: form[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm({ ...form, [name]: e.target.value });
      if (errors[name]) setErrors({ ...errors, [name]: undefined });
    },
  });
  const error = (name: keyof Fields) =>
    errors[name] && <p className="field__error" id={`${name}-error`}>{errors[name]}</p>;

  return (
    <div className="wrap contact">
      <div className="contact__text">
        <h2 id="contact-h">Got a tangle? Tell me about it.</h2>
        <p>If you’re hiring an engineer for AI products, or you have one to build, send me a message. I reply within a couple of days.</p>
        <a className="contact__mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        <Image className="contact__art" src={me} alt="" sizes="(min-width: 1024px) 400px, 70vw" />
      </div>
      <form onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input {...field("name")} autoComplete="name" />
          {error("name")}
        </div>
        <div className="field">
          <label htmlFor="email">Your email</label>
          <input {...field("email")} type="email" autoComplete="email" spellCheck={false} />
          {error("email")}
        </div>
        <div className="field">
          <label htmlFor="message">The role or project</label>
          <textarea {...field("message")} rows={4} />
          {error("message")}
        </div>
        <button className="btn btn--light" type="submit">{status === "sending" ? "Sending…" : "Send message"}</button>
        <p className="form__status" role="status">
          {status === "sent" && "Your message is sent. I’ll reply within a couple of days."}
          {status === "failed" && `Your message didn’t send. Try again, or email ${profile.email}.`}
        </p>
      </form>
    </div>
  );
}
