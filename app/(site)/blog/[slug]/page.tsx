import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { formatDate, getPost, getRelated, posts, readingMinutes } from "@/lib/posts";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Prose } from "../prose";
import { PostCard } from "../post-card";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.published,
      modifiedTime: post.updated ?? post.published,
    },
  };
}

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.published,
    dateModified: post.updated ?? post.published,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    inLanguage: "ko-KR",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <Link href="/blog" className="guide-back reveal">
        <ArrowLeft size={16} weight="bold" />
        블로그
      </Link>

      <article className="post reveal" style={{ animationDelay: "40ms" }}>
        <header className="post-header">
          <span className="post-meta">
            <span className="post-category">{post.category}</span>
            <time dateTime={post.published}>{formatDate(post.published)}</time>
            <span>{readingMinutes(post)}분 읽기</span>
          </span>
          <h1 className="post-title">{post.title}</h1>
          <p className="post-lead">{post.description}</p>
        </header>

        <div className="post-body">
          <Prose blocks={post.body} />
        </div>
      </article>

      <section className="post-related reveal" style={{ animationDelay: "120ms" }} aria-labelledby="related">
        <h2 id="related" className="queue-title">함께 읽으면 좋은 글</h2>
        <ul className="post-list">
          {getRelated(post).map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
