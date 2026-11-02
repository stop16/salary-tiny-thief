import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { posts } from "@/lib/posts";
import { SITE_NAME } from "@/lib/site";
import { PostCard } from "./post-card";

export const metadata: Metadata = {
  title: "블로그",
  description: `${SITE_NAME} 블로그. 직장생활, 업무 효율, 사무실 건강에 관한 이야기를 씁니다.`,
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  return (
    <>
      <Link href="/" className="guide-back reveal">
        <ArrowLeft size={16} weight="bold" />
        월급 좀도둑
      </Link>

      <header className="hero reveal" style={{ animationDelay: "40ms" }}>
        <h1 className="guide-title">블로그</h1>
        <p className="hero-subtitle">
          잘 쉬는 법과 잘 일하는 법은 생각보다 가까이 있습니다. 직장생활, 업무 효율, 사무실 건강에 관한 이야기를
          씁니다.
        </p>
      </header>

      <ul className="post-list">
        {posts.map((post, i) => (
          <li key={post.slug} className="reveal" style={{ animationDelay: `${100 + i * 30}ms` }}>
            <PostCard post={post} />
          </li>
        ))}
      </ul>
    </>
  );
}
