import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import { formatDate, getAllPosts, getPost } from "@/lib/posts";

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
  const i = all.findIndex((p) => p.slug === slug);
  const next = all[i + 1] ?? all[i - 1];

  return (
    <>
      <Nav />
      <main id="main">
        <article className="wrap article">
          <header>
            <p className="posts__meta">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>{post.readingMinutes} min read</span>
            </p>
            <h1>{post.title}</h1>
            <p className="lead">{post.summary}</p>
          </header>
          <div className="prose">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                a: ({ href, children }) => (
                  <a href={href} {...(href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>
                ),
                table: ({ children }) => (
                  <div className="table" tabIndex={0} role="region" aria-label="Table"><table>{children}</table></div>
                ),
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>
          {next && (
            <p className="article__next">
              <span>Read next</span>
              <Link className="link" href={`/blog/${next.slug}`}>{next.title}</Link>
            </p>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
