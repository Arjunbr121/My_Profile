import BootScreen from "@/components/synth/BootScreen";
import Navbar from "@/components/synth/Navbar";
import Hero from "@/components/synth/Hero";
import Ticker from "@/components/synth/Ticker";
import About from "@/components/synth/About";
import Abilities from "@/components/synth/Abilities";
import StoryArcs from "@/components/synth/StoryArcs";
// import OnAir from "@/components/synth/OnAir"; // YouTube TV section: turn back on when the channel is live
import Episodes from "@/components/synth/Episodes";
import Contact from "@/components/synth/Contact";
import Footer from "@/components/synth/Footer";
import { getAllPosts } from "@/lib/posts";
import { works } from "@/data/profile";

export default function Home() {
  const posts = getAllPosts().map(({ content: _content, ...meta }) => meta);
  const latest = posts.filter((p) => !p.draft);
  const onAir = [
    ...latest.slice(0, 2).map((p) => ({ href: `/blog/${p.slug}`, label: p.title, kind: `EP.${String(p.number).padStart(2, "0")}` })),
    ...(works[0] ? [{ href: "/#work", label: works[0].title, kind: "ARC" }] : []),
  ];

  return (
    <>
      <BootScreen />
      <Navbar />
      <main>
        <Hero onAir={onAir} />
        <Ticker />
        <About episodeCount={latest.length} />
        <Abilities />
        <StoryArcs />
        {/* <OnAir /> */}
        <Episodes posts={latest.slice(0, 3)} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
