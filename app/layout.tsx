import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

// 한글 기본 폰트 (Windows에서 맑은 고딕이 없을 때의 대체 폰트로도 사용)
const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  variable: "--font-fallback-kr",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "월급 좀도둑 - 일하기 싫을 때 띄워두는 일하는 척 화면 모음",
    template: "%s | 월급 좀도둑",
  },
  description: SITE_DESCRIPTION,
  alternates: {
    types: { "application/rss+xml": "/rss.xml" },
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: SITE_NAME,
  },
  verification: {
    other: {
      "naver-site-verification": "00d8b47d6488ca2192d054585578768c1cd3d3ba",
    },
  },
  other: {
    "google-adsense-account": "ca-pub-2542471886305263",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`h-full ${notoSansKr.variable}`}>
      <head>
        {/* Google AdSense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2542471886305263"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
