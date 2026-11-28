import SectionHeading from "./SectionHeading";
import ArcCard from "./ArcCard";
import { works } from "@/data/profile";

// Home page: top 3 featured works.
export default function StoryArcs() {
  const featured = works.filter((w) => w.featured);
  const top = (featured.length ? featured : works).slice(0, 3);
  return (
    <section id="work" className="relative scroll-mt-20 overflow-hidden px-5 py-28 md:py-36">
      <div className="pointer-events-none absolute left-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-violet/15 blur-[140px]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          label="story arcs"
          command="ls ./projects"
          title={`Top ${top.length} arcs`}
          intro="Things I've built that solve real problems, tools you can use, and a few made just for fun."
          action={{ href: "/work", text: "All story arcs →" }}
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {top.map((w) => (
            <ArcCard key={w.title} w={w} n={works.indexOf(w) + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
