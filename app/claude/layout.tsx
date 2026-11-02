import type { Metadata } from "next";
import "./claude.css";

export const metadata: Metadata = {
  // 위장 화면: 탭 제목은 터미널처럼 두고(template 미적용), 검색 노출은 /claude-code 소개 페이지가 맡습니다.
  title: { absolute: "claude" },
  description: "Claude Code",
  robots: { index: false, follow: true },
};

export default function ClaudeLayout({ children }: LayoutProps<"/claude">) {
  return children;
}
