import type { Metadata } from "next";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import PostList from "@/components/site/PostList";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes by Arjun BR on building with AI: Claude, retrieval, token costs and shipping products.",
};

export default function BlogIndex() {
  return (
    <>
      <Nav />
      <main id="main">
        <div className="wrap page-head">
          <h1>Notes on building with AI</h1>
          <p className="lead">The fastest way I learn is to build something and then explain it. These are the explanations.</p>
        </div>
        <div className="wrap page-body"><PostList posts={getAllPosts()} level="h2" /></div>
      </main>
      <Footer />
    </>
  );
}
