"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/salary-calculator", label: "계산기" },
  { href: "/salary-table", label: "단가표" },
  { href: "/meeting-cost", label: "회의 비용" },
  { href: "/blog", label: "블로그" },
  { href: "/about", label: "소개" },
];

/** 상단 메뉴. 지금 보고 있는 곳(블로그 글 안이면 블로그)에 밑줄을 그어 둡니다. */
export function SiteNav() {
  const pathname = usePathname();
  return (
    <nav className="site-nav" aria-label="주 메뉴">
      {/* 어느 페이지에서든 바로 화면 고르는 곳으로 */}
      <Link href="/#screens" className="site-nav-cta">
        화면 띄우기
      </Link>
      {links.map(({ href, label }) => {
        const current = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link key={href} href={href} aria-current={current ? "page" : undefined}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
