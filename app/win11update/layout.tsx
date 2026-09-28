import type { Metadata } from "next";
import "./win11update.css";

export const metadata: Metadata = {
  // 위장 화면: 탭 제목은 진짜처럼 두고(template 미적용), 검색 노출은 /windows-update 소개 페이지가 맡습니다.
  title: { absolute: "Windows 업데이트" },
  description: "업데이트 작업 중",
  robots: { index: false, follow: true },
};

export default function Win11UpdateLayout({ children }: LayoutProps<"/win11update">) {
  return children;
}
