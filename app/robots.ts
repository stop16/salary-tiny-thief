import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// 전부 허용합니다. 위장 화면(/win11update, /claude, /codex, /xlsx)은 막지 않고 페이지의 noindex로 색인만 뺍니다
// (막으면 크롤러가 noindex를 못 읽음).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
