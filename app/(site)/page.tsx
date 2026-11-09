import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { posts } from "@/lib/posts";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, screenPages } from "@/lib/site";
import { PostCard } from "./blog/post-card";
import { CalculatorCard } from "./_components/calculator-card";
import { ScreenIcon } from "./_components/screen-icon";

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
      <div className="home-top">
        <header className="home-hero reveal">
          <h1 className="hero-title">월급 좀도둑</h1>
          <p className="hero-subtitle">당신의 월급은 루팡이라 부르기엔 너무 적습니다...</p>
        </header>
        <CalculatorCard />
      </div>

      <section className="screen-section" aria-labelledby="home-screens">
        <div className="screen-section-head reveal" style={{ animationDelay: "120ms" }}>
          <h2 id="home-screens">일하는 척 화면</h2>
          <span>{screenPages.length}개</span>
        </div>
        <ul className="screen-grid">
          {screenPages.map(({ path, screen }, i) => (
            <li key={path} className="reveal" style={{ animationDelay: `${160 + i * 40}ms` }}>
              <Link href={path} className="screen-card glass">
                <ScreenIcon id={screen.id} />
                <div className="screen-card-body">
                  <h3>{screen.name}</h3>
                  <p>{screen.tagline}</p>
                </div>
                <span className="screen-card-cta">
                  띄우기
                  <ArrowUpRight size={14} weight="bold" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-posts reveal" style={{ animationDelay: "320ms" }} aria-labelledby="home-posts">
        <div className="home-posts-head">
          <h2 id="home-posts">블로그</h2>
          <Link href="/blog">
            전체 글 보기
            <ArrowUpRight size={14} weight="bold" />
          </Link>
        </div>
        <ul className="post-list">
          {posts.slice(0, 4).map((post) => (
            <li key={post.slug}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      </section>

      <p className="landing-footer reveal" style={{ animationDelay: "400ms" }}>
        모든 화면은 웃자고 만든 패러디이며, 컴퓨터에 아무것도 설치하거나 바꾸지 않습니다. 각 프로그램의 제작사와는
        관계없습니다. 화면을 띄운 뒤 클릭하거나 F11을 누르면 전체 화면이 됩니다.
      </p>
    </>
  );
}
