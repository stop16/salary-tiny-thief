import type { Metadata } from "next";
import "./codex.css";

export const metadata: Metadata = {
  // 위장 화면: 탭 제목은 터미널처럼 두고(template 미적용), 검색 노출은 /codex-cli 소개 페이지가 맡습니다.
  title: { absolute: "codex" },
  description: "Codex",
  robots: { index: false, follow: true },
};

export default function CodexLayout({ children }: LayoutProps<"/codex">) {
  return children;
}
