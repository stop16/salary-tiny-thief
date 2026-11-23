import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/posts";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { PostCard } from "./blog/post-card";
import { CalculatorCard } from "./_components/calculator-card";
import { LaunchPad } from "./_components/launch-pad";
import { ToolLinks } from "./_components/tool-links";

// 홈의 정식 주소. alternates를 덮어쓰므로 루트 레이아웃의 RSS 링크도 다시 넣습니다.
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/rss.xml" },
  },
};

// 검색 결과에 사이트 이름이 제대로 뜨도록 WebSite 구조화 데이터를 넣습니다.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: "salarytinythief",
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: "ko-KR",
};

export default function Landing() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <header className="home-intro">
        <p className="docno">
          <span>문서번호 좀도둑-0037</span>
          <span>보존기한 퇴근할 때까지</span>
        </p>
        <h1 className="hero-title">월급 좀도둑</h1>
        <p className="hero-subtitle">당신의 월급은 루팡이라 부르기엔 너무 적습니다...</p>
        <p className="hero-subtitle">
          월급 좀도둑은 일하는 척이 필요할 때 띄우는 가짜 업무 화면 모음입니다. Windows 업데이트, Excel 계산 중, Claude
          Code, Codex 화면을 아무것도 설치하지 않고 브라우저에서 바로 전체 화면으로 띄울 수 있으며, 월급 좀도둑
          계산기와 연봉별 단가표, 회의 비용 계산기, 직장생활 글을 모은 사내 게시판도 함께 비치되어 있습니다. 전부 웃자고
          만든 패러디이며, 실제 업무 성과는 보장하지 않습니다.
        </p>
      </header>

      <div className="home-main">
        <section id="screens" className="home-launch" aria-labelledby="home-screens">
          <div className="sec-head">
            <h2 id="home-screens">지금 띄울 화면</h2>
            <span>카드를 누르면 사용 안내 페이지로 이동하며, 설치 없이 바로 띄울 수 있습니다</span>
          </div>
          <LaunchPad quickLaunch />
        </section>
        <CalculatorCard />
      </div>

      <ToolLinks title="월급과 회의 계산 도구" note="2026년 요율 기준 어림 계산" />

      <section className="sec" aria-labelledby="home-posts">
        <div className="sec-head">
          <h2 id="home-posts">사내 게시판</h2>
          <span>최근 글</span>
        </div>
        <ul className="post-list">
          {posts.slice(0, 5).map((post) => (
            <li key={post.slug}>
              <PostCard post={post} compact />
            </li>
          ))}
        </ul>
        <Link href="/blog" className="more-link">
          글 {posts.length}개 전부 보기 →
        </Link>
      </section>
    </>
  );
}
