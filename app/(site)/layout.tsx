import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

const footerLinks = [
  { href: "/blog", label: "블로그" },
  { href: "/about", label: "소개" },
  { href: "/contact", label: "연락처" },
  { href: "/privacy", label: "개인정보처리방침" },
];

// 글이 있는 일반 페이지 공통 틀. 위장 화면(/win11update, /claude, /codex, /xlsx)은 이 그룹 밖에 두어 광고 스크립트가 붙지 않게 합니다.
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="landing">
      {/* Google AdSense: React가 <head>로 끌어올립니다 */}
      <script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2542471886305263"
        crossOrigin="anonymous"
      />

      <div className="backdrop" aria-hidden="true">
        <span className="blob blob-a" />
        <span className="blob blob-b" />
        <span className="blob blob-c" />
        <span className="grain" />
      </div>

      <div className="landing-inner">
        {children}

        <footer className="site-footer">
          <nav aria-label="사이트 정보">
            {footerLinks.map(({ href, label }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <p>© 2026 {SITE_NAME}</p>
        </footer>
      </div>
    </main>
  );
}
