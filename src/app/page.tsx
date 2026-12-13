import Link from "next/link";
import Nav from "@/components/site/Nav";
import Story from "@/components/site/Story";
import Work from "@/components/site/Work";
import About from "@/components/site/About";
import PostList from "@/components/site/PostList";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import Arrow from "@/components/site/Arrow";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const posts = getAllPosts().filter((p) => !p.draft).slice(0, 3);
  return (
    <>
      <Nav />
      <main id="main">
        <Story />
        <Work />
        <About />
        <section className="section" aria-labelledby="writing-h">
          <div className="wrap">
            <div className="head head--row">
              <h2 id="writing-h">Build it, break it, write it down</h2>
              <Link className="btn btn--text" href="/blog">See all writing <Arrow /></Link>
            </div>
            <PostList posts={posts} />
          </div>
        </section>
      </main>
      <Footer><Contact /></Footer>
    </>
  );
}
