import type { ReactNode } from "react";
import Link from "next/link";
import { profile } from "@/data/profile";
import Mark from "./Mark";

const ext = { target: "_blank", rel: "noopener noreferrer" };

// The home page passes the contact form in; other pages get a short invitation.
export default function Footer({ children }: { children?: ReactNode }) {
  return (
    <footer className="footer" id="contact">
      {children ?? (
        <div className="wrap footer__close">
          <h2>Got a tangle? Tell me about it.</h2>
          <Link className="btn btn--light" href="/#contact">Send me a message</Link>
        </div>
      )}
      <div className="wrap footer__row">
        <span className="logo"><Mark /> {profile.name}</span>
        <nav aria-label="Footer">
          <Link href="/#work">Projects</Link>
          <Link href="/blog">Writing</Link>
          <a href={profile.socials.github} {...ext}>GitHub</a>
          <a href={profile.socials.linkedin} {...ext}>LinkedIn</a>
        </nav>
        <span className="footer__year">© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
