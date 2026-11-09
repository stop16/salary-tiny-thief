import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/posts";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { PostCard } from "./blog/post-card";
import type { Icon } from "@phosphor-icons/react";
import {
  ArrowUpRight,
  Asterisk,
  MicrosoftExcelLogo,
  TerminalWindow,
  WindowsLogo,
} from "@phosphor-icons/react/dist/ssr";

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

type Screen = {
  name: string;
  desc: string;
  icon: Icon;
  /** 소개 페이지 경로. 없으면 준비 중 */
  href?: string;
  /** 아이콘 배경 색 변형 */
  tone?: "windows" | "claude" | "codex" | "excel";
};

const screens: Screen[] = [
  {
    name: "Windows 업데이트",
    desc: "37%에서 멈춘 채 꿈쩍도 않는 업데이트 화면입니다. 모니터에 띄워 두면 한동안 아무도 말을 걸지 않습니다.",
    icon: WindowsLogo,
    href: "/windows-update",
    tone: "windows",
  },
  {
    name: "Claude Code",
    desc: "코드를 열심히 고치던 AI가 과부하에 걸려 끝없이 기다리는 터미널입니다. AI한테 일 맡겨 놨다고 하면 그만입니다.",
    icon: Asterisk,
    href: "/claude-code",
    tone: "claude",
  },
  {
    name: "Codex",
    desc: "코드를 고치던 Codex가 연결이 끊겨 재연결만 반복하는 터미널입니다. 재시도만 하다 하루가 갑니다.",
    icon: TerminalWindow,
    href: "/codex-cli",
    tone: "codex",
  },
  {
    name: "Excel",
    desc: "분기 매출 보고서가 '계산 중'에서 끝나지 않는 시트입니다. 보고서 돌려 놨다고 하면 다들 조용히 기다려 줍니다.",
    icon: MicrosoftExcelLogo,
    href: "/excel",
    tone: "excel",
  },
];

export default function Landing() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <header className="hero reveal">
        <h1 className="hero-title">월급 좀도둑</h1>
        <p className="hero-subtitle">당신의 월급은 루팡이라 부르기엔 너무 적습니다...</p>
      </header>

      <ul className="board">
        {screens.map(({ name, desc, icon: ScreenIcon, href, tone }, i) => {
          const body = (
            <>
              <span className={`feature-icon${tone ? ` feature-icon-${tone}` : ""}`}>
                <ScreenIcon size={26} weight={tone === "windows" || tone === "excel" ? "fill" : "bold"} />
              </span>
              <div className="feature-body">
                <h2 className="feature-name">{name}</h2>
                <p className="feature-desc">{desc}</p>
              </div>
              {href ? (
                <span className="feature-cta">
                  화면 띄우기
                  <ArrowUpRight size={16} weight="bold" />
                </span>
              ) : (
                <span className="feature-soon">준비 중</span>
              )}
            </>
          );
          return (
            <li key={name} className="reveal" style={{ animationDelay: `${80 + i * 40}ms` }}>
              {href ? (
                <Link href={href} className="feature glass">
                  {body}
                </Link>
              ) : (
                <div className="feature feature-upcoming glass" aria-disabled="true">
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <section className="home-posts reveal" style={{ animationDelay: "240ms" }} aria-labelledby="home-posts">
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

      <p className="landing-footer reveal" style={{ animationDelay: "360ms" }}>
        모든 화면은 웃자고 만든 패러디이며, 컴퓨터에 아무것도 설치하거나 바꾸지 않습니다. 각 프로그램의 제작사와는
        관계없습니다. 화면을 띄운 뒤 클릭하거나 F11을 누르면 전체 화면이 됩니다.
      </p>
    </>
  );
}
