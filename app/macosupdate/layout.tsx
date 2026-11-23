import type { Metadata } from "next";
import "./macosupdate.css";

export const metadata: Metadata = {
  // 위장 화면: 탭 제목은 진짜처럼 두고(template 미적용), 검색 노출은 /macos-update 소개 페이지가 맡습니다.
  title: { absolute: "소프트웨어 업데이트" },
  description: "macOS 업데이트를 설치하는 중입니다.",
  robots: { index: false, follow: true },
};

export default function MacosUpdateLayout({ children }: LayoutProps<"/macosupdate">) {
  return children;
}
