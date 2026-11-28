import SectionHeading from "./SectionHeading";
import EpisodeCard from "./EpisodeCard";
import type { PostMeta } from "@/lib/post-utils";

// Home page: latest 3 blog posts as episodes.
export default function Episodes({ posts }: { posts: PostMeta[] }) {
  const [first, ...rest] = posts;
  return (
    <section id="blog" className="relative scroll-mt-20 overflow-hidden px-5 py-28 md:py-36">
      <div className="pointer-events-none absolute right-10 top-10 h-80 w-80 rounded-full bg-cyan/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          label="latest episodes"
          command="ls ./blog"
          title={`Top ${Math.max(posts.length, 1)} episodes`}
          intro="Practical notes on AI and building software: what I tried, what broke, and what finally worked."
          action={{ href: "/blog", text: "All episodes →" }}
        />
        {first ? (
          <div className="grid gap-6">
            <EpisodeCard post={first} big />
            {rest.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2">
                {rest.map((p) => (
                  <EpisodeCard key={p.slug} post={p} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="cut border border-dashed border-violet/50 p-12 text-center">
            <p className="font-display text-2xl text-white">First episode loading</p>
            <p className="mt-2 text-lilac-dim">New episodes land here first. Check back soon.</p>
          </div>
        )}
      </div>
    </section>
  );
}
