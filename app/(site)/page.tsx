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
          <span>대외비 솔루션 브로슈어 #0037</span>
          <span>시안 A · 기업 홍보관 톤</span>
        </p>
        <h1 className="hero-title">월급 좀도둑 홀딩스</h1>
        <p className="hero-subtitle">생산성은 과대평가되었습니다. 당신의 비동기적 휴식을 지금 바로 혁신하세요.</p>
        <p className="hero-subtitle">
          월급 좀도둑 홀딩스는 땀 흘리지 않고도 바빠 보이는 엔터프라이즈급 위장 디스플레이를 무설치 SaaS 형태로
          무상 제공합니다. Windows 업데이트, Excel 계산 지연, Claude Code·Codex 터미널을 원클릭 배포하고, 실시간
          월급 회수 영수증과 연봉 단가표, 회의 인건비 청구서까지 한 번에 받아보세요. 전 세계 임원진과 인사팀이 가장
          껄끄러워하는 비공식 복지 플랫폼입니다.
        </p>
      </header>

      <div className="home-main">
        <section id="screens" className="home-launch" aria-labelledby="home-screens">
          <div className="sec-head">
            <h2 id="home-screens">배포 가능한 위장 솔루션</h2>
            <span>카드를 누르면 도입 안내서로 이동하며, IT 팀 승인 없이 즉시 실행됩니다</span>
          </div>
          <LaunchPad quickLaunch />
        </section>
        <CalculatorCard />
      </div>

      <ToolLinks title="근무 가치 환산 & 회의 감사 도구" note="2026년 요율 기반 어림 정산" />

      <section className="sec" aria-labelledby="home-posts">
        <div className="sec-head">
          <h2 id="home-posts">사내 윤리규범 위반 매거진</h2>
          <span>임직원 필독</span>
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
