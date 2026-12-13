import Image from "next/image";
import { profile, skills } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="section section--alt" aria-labelledby="about-h">
      <div className="wrap about">
        <div className="about__story">
          <h2 id="about-h">The short version, if you’re hiring</h2>
          <dl className="facts">
            {profile.facts.map((f) => <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>)}
          </dl>
          <div className="btn-row">
            {profile.resumeUrl && <a className="btn btn--primary" href={profile.resumeUrl}>Read my résumé</a>}
            <a className="btn btn--primary" href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">Open my LinkedIn</a>
            <a className="btn btn--text" href={profile.socials.github} target="_blank" rel="noopener noreferrer">See my code</a>
          </div>
        </div>
        <ul className="skills">
          {skills.map((s) => (
            <li key={s.title}>
              <Image src={s.art} alt="" />
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <p className="muted">{s.tools.join(", ")}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
