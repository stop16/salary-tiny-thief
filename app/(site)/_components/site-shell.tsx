import Link from "next/link";
import { IBM_Plex_Mono } from "next/font/google";
import { SITE_NAME } from "@/lib/site";
import { SiteNav } from "./site-nav";

// 숫자와 문서번호에 쓰는 고정폭 글꼴. 한글은 본문 글꼴로 넘어갑니다.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

const footerLinks = [
  { href: "/blog", label: "블로그" },
  { href: "/about", label: "소개" },
  { href: "/contact", label: "연락처" },
  { href: "/privacy", label: "개인정보처리방침" },
  { href: "/terms", label: "이용약관" },
];

/**
 * 글이 있는 일반 페이지 공통 틀(머리글, 본문, 바닥글).
 * ads가 false면 광고 스크립트를 넣지 않습니다. 내용이 없는 404 페이지에 광고가 실리지 않게 하려는 것입니다.
 */
export function SiteShell({ children, ads = true }: { children: React.ReactNode; ads?: boolean }) {
  return (
    <div className={`landing ${plexMono.variable}`}>
      {/* Google AdSense: React가 <head>로 끌어올립니다 */}
      {ads && (
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2542471886305263"
          crossOrigin="anonymous"
        />
      )}

      <header className="site-header">
        <Link href="/" className="site-logo">
          {SITE_NAME}
          <small>salarytinythief.com</small>
        </Link>
        <SiteNav />
      </header>

      <main className="landing-inner">{children}</main>

      <footer className="site-footer">
        <p>
          모든 화면은 웃자고 만든 패러디입니다. 컴퓨터에는 아무것도 설치되지 않고, 각 프로그램 제작사와도 관계없습니다.
          <br />© 2026 {SITE_NAME}
        </p>
        <nav aria-label="사이트 정보">
          {footerLinks.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
      </footer>
    </div>
  );
}
