import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

// 한글 기본 폰트 (Windows에서 맑은 고딕이 없을 때의 대체 폰트로도 사용)
const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  variable: "--font-fallback-kr",
});

export const metadata: Metadata = {
  title: "월급 좀도둑",
  description: "당신의 월급은 루팡이라기엔 너무 작습니다...",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`h-full ${notoSansKr.variable}`}>
      <body>{children}</body>
    </html>
  );
}
