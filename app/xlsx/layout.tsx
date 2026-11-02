import type { Metadata } from "next";
import "./xlsx.css";
import { FILE_NAME } from "./sheet";

export const metadata: Metadata = {
  // 위장 화면: 탭 제목은 파일 이름 그대로 두고(template 미적용), 검색 노출은 /excel 소개 페이지가 맡습니다.
  title: { absolute: FILE_NAME },
  description: "계산 중",
  robots: { index: false, follow: true },
};

export default function XlsxLayout({ children }: LayoutProps<"/xlsx">) {
  return children;
}
