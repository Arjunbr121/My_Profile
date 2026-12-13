import type { CSSProperties } from "react";
import Image from "next/image";
import { apps, sites } from "@/data/profile";

const ext = { target: "_blank", rel: "noopener noreferrer" };

// One full-screen colour panel per app. On desktop each panel holds its place
// while the next one slides over it (plain CSS: position: sticky).
export function AppPanels() {
  return (
    <div className="panels">
      {apps.map((w) => (
        <article className="panel" key={w.title} style={{ "--panel": w.colour } as CSSProperties}>
          <div className="wrap panel__in">
            <div className="panel__text">
              {w.art && <Image className="panel__art" src={w.art} alt="" />}
              <p className="panel__q">{w.question}</p>
              <h3>{w.title}</h3>
              <p className="panel__what">{w.what}</p>
              <p>{w.body}</p>
              <dl className="facts">
                <div><dt>Status</dt><dd>{w.status}</dd></div>
                <div><dt>Platform</dt><dd>{w.platform}</dd></div>
                <div><dt>Built with</dt><dd>{w.stack.join(", ")}</dd></div>
              </dl>
              {w.code && <a className="link" href={w.code} {...ext}>See {w.title}’s code</a>}
            </div>
            <div className="panel__shots">
              {w.shots.map((s) => (
                <div className="phone" key={s.alt}>
                  <Image src={s.src} alt={s.alt} sizes="(min-width: 1024px) 300px, 45vw" />
                </div>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function SiteCards() {
  return (
    <div className="sites">
      {sites.map((w) => (
        <article className="site" key={w.title}>
          <a className="site__shot" href={w.live} {...ext} style={{ "--panel": w.colour } as CSSProperties} aria-label={`Open ${w.title}`}>
            <Image src={w.shots[0].src} alt={w.shots[0].alt} sizes="(min-width: 768px) 760px, 120vw" />
          </a>
          <p className="site__q">{w.question}</p>
          <h3>{w.title}</h3>
          <p className="site__what">{w.what}</p>
          <p>{w.body}</p>
          <p className="site__links">
            <a className="link" href={w.live} {...ext}>Open {w.title}</a>
            {w.code && <a className="link" href={w.code} {...ext} aria-label={`See ${w.title}'s code`}>See its code</a>}
          </p>
        </article>
      ))}
    </div>
  );
}

export default function Work() {
  return (
    <>
      <section id="work" className="work" aria-labelledby="work-h">
        <div className="wrap head">
          <h2 id="work-h">Everyday questions, and the apps I built for them</h2>
          <p>The first three are Android apps that aren’t in the store yet, so these are screens from the working builds, with made-up names. The last two are live.</p>
        </div>
        <AppPanels />
      </section>
      <section className="section" aria-labelledby="sites-h">
        <div className="wrap">
          <h2 id="sites-h" className="head">Two you can open right now</h2>
          <SiteCards />
        </div>
      </section>
    </>
  );
}
