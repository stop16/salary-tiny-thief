import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

// 한글 기본 폰트 (Windows에서 맑은 고딕이 없을 때의 대체 폰트로도 사용)
const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  variable: "--font-fallback-kr",
});

export const metadata: Metadata = {
  title: {
    default: "월급 좀도둑 - 일하기 싫을 때 띄워두는 일하는 척 화면 모음",
    template: "%s | 월급 좀도둑",
  },
  description:
    "일하기 싫을 때 모니터에 띄워 두는 가짜 화면 모음. 멈춘 윈도우 업데이트처럼 일하는 척하기 좋은 화면을 설치 없이 브라우저에서 바로 띄우세요.",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "월급 좀도둑",
  },
  verification: {
    other: {
      "naver-site-verification": "00d8b47d6488ca2192d054585578768c1cd3d3ba",
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`h-full ${notoSansKr.variable}`}>
      <body>{children}</body>
    </html>
  );
}
