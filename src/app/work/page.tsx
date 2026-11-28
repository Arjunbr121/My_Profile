import type { Metadata } from "next";
import Navbar from "@/components/synth/Navbar";
import Footer from "@/components/synth/Footer";
import Starfield from "@/components/synth/Starfield";
import WorkGrid from "@/components/synth/WorkGrid";

export const metadata: Metadata = {
  title: "Work",
  description: "Projects, tools and fun things built by Arjun BR. Many of them you can try right now.",
};

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main className="relative min-h-screen px-5 pb-28 pt-36">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-70">
          <Starfield />
        </div>
        <div className="relative mx-auto max-w-6xl">
          <p className="font-script text-5xl text-magenta glow-magenta md:text-6xl">The full album</p>
          <h1 className="section-title mt-2 text-white">Everything I&apos;ve made</h1>
          <p className="mt-4 max-w-2xl text-lg text-lilac-dim">
            Apps that solve real problems, tools you can use today, and a few things built just for fun. Pick a filter or try one out.
          </p>
          <div className="mt-14">
            <WorkGrid />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
