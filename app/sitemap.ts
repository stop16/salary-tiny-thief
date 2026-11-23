import type { MetadataRoute } from "next";
import { SITE_URL, pages } from "@/lib/site";
import { posts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    ...pages.map((page) => ({
      url: `${SITE_URL}${page.path}`,
      lastModified: new Date(page.updated ?? page.published),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    // 블로그 목록은 가장 최근에 쓰거나 고친 글의 날짜를 씁니다.
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(posts.map((post) => post.updated ?? post.published).sort().at(-1)!),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.updated ?? post.published),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    // 소개 페이지는 기능이나 화면 목록이 바뀔 때마다 날짜를 갱신합니다.
    { url: `${SITE_URL}/about`, lastModified: new Date("2026-11-23"), changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacy`, lastModified: new Date("2026-11-23"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: new Date("2026-11-23"), changeFrequency: "yearly", priority: 0.3 },
  ];
}
