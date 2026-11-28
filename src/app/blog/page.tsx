import type { Metadata } from "next";
import Navbar from "@/components/synth/Navbar";
import Footer from "@/components/synth/Footer";
import BlogList from "@/components/synth/BlogList";
import Starfield from "@/components/synth/Starfield";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Episodes",
  description: "Practical episodes on building with AI: Claude, RAG, token optimization, and shipping real products.",
};

export default function BlogIndex() {
  const posts = getAllPosts().map(({ content: _content, ...m }) => m);

  return (
    <>
      <Navbar />
      <main className="relative min-h-screen px-5 pb-28 pt-36">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-70">
          <Starfield />
        </div>
        <div className="relative mx-auto max-w-6xl">
          <p className="font-mono text-xs text-magenta md:text-sm">
            // all episodes<span className="text-lilac-dim"> · <span className="text-cyan">$ ls -la ./blog</span></span>
          </p>
          <h1 className="section-title mt-3 text-white">Every episode, so far</h1>
          <p className="mt-4 max-w-2xl text-lg text-lilac-dim">
            Hands-on notes on AI and building software. Filter by topic or search for what you need.
          </p>
          <div className="mt-14">
            {posts.length ? <BlogList posts={posts} /> : <p className="text-lilac-dim">The first episode is on its way.</p>}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
