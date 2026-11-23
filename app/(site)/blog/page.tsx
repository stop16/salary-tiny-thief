import type { Metadata } from "next";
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
      <header className="hero reveal" style={{ animationDelay: "40ms" }}>
        <p className="docno">
          <span>인사팀 비추천 매거진</span>
          <span>합법적 생존 전략 리포트</span>
        </p>
        <h1 className="guide-title">사내 게시판</h1>
        <p className="hero-subtitle">
          위대한 태만에는 철저한 이론적 토대가 필요합니다. 연차 방어, 칼퇴 단축키, 번아웃 관리 등 임직원 생존을 위한
          실전 브리핑을 발행합니다.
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
