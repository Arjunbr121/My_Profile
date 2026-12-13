import Link from "next/link";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="wrap page-head page-head--alone">
        <h1>This page doesn’t exist</h1>
        <p className="lead">The link may be old. My projects and writing are on the pages above.</p>
        <Link className="btn btn--primary" href="/">Go to the home page</Link>
      </main>
      <Footer />
    </>
  );
}
