import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Navbar from "@/components/synth/Navbar";
import Footer from "@/components/synth/Footer";
import ReadingProgress from "@/components/synth/ReadingProgress";
import { formatDate, getAllPosts, getPost } from "@/lib/posts";
import { profile } from "@/data/profile";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    openGraph: { title: post.title, description: post.summary, type: "article", publishedTime: post.date },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const all = getAllPosts();
  const idx = all.findIndex((p) => p.slug === slug);
  const newer = all[idx - 1];
  const older = all[idx + 1];

  return (
    <>
      <ReadingProgress />
      <Navbar />
      <main className="px-5 pb-28 pt-36">
        <article className="mx-auto max-w-3xl">
          <Link href="/blog" className="font-mono text-sm text-cyan hover:underline">
            $ cd ../episodes
          </Link>
          <header className="mb-12 mt-8 border-b border-violet/30 pb-10">
            <p className="mb-4 font-mono text-sm text-magenta">EP.{String(post.number).padStart(2, "0")}</p>
            <ul className="mb-5 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <li key={t} className="border border-cyan/40 px-2 py-0.5 font-mono text-[11px] text-cyan">
                  {t}
                </li>
              ))}
            </ul>
            <h1 className="font-display text-3xl font-bold leading-tight text-white md:text-5xl">{post.title}</h1>
            <p className="mt-5 text-lg text-lilac-dim">{post.summary}</p>
            <p className="mt-6 text-sm text-lilac-dim">
              {profile.name}
              <span className="mx-2 text-violet">/</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span className="mx-2 text-violet">/</span>
              {post.readingMinutes} min read
            </p>
          </header>

          <div className="prose-synth">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                a: ({ href, children }) => (
                  <a href={href} {...(href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {children}
                  </a>
                ),
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>

          <nav className="mt-20 grid gap-4 border-t border-violet/30 pt-10 sm:grid-cols-2" aria-label="More posts">
            {older ? (
              <Link href={`/blog/${older.slug}`} className="cut border border-violet/40 bg-night-deep/80 p-5 transition hover:border-magenta">
                <span className="font-mono text-xs text-lilac-dim">previous episode</span>
                <span className="mt-1 block font-display text-white">{older.title}</span>
              </Link>
            ) : <span />}
            {newer && (
              <Link href={`/blog/${newer.slug}`} className="cut border border-violet/40 bg-night-deep/80 p-5 text-right transition hover:border-magenta">
                <span className="font-mono text-xs text-lilac-dim">next episode</span>
                <span className="mt-1 block font-display text-white">{newer.title}</span>
              </Link>
            )}
          </nav>
          <p className="mt-12 font-mono text-sm text-lilac-dim">
            <span className="text-magenta">$</span> exit(0) · to be continued in the next episode
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
