import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, pages } from "@/lib/site";
import { posts } from "@/lib/posts";

export const dynamic = "force-static";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const entries = [
    ...pages,
    ...posts.map((post) => ({
      path: `/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      published: post.published,
    })),
  ].sort((a, b) => b.published.localeCompare(a.published));
  const items = entries
    .map(
      (page) => `    <item>
      <title>${escape(page.title)}</title>
      <link>${SITE_URL}${page.path}</link>
      <guid>${SITE_URL}${page.path}</guid>
      <description>${escape(page.description)}</description>
      <pubDate>${new Date(page.published).toUTCString()}</pubDate>
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(SITE_NAME)}</title>
    <link>${SITE_URL}</link>
    <description>${escape(SITE_DESCRIPTION)}</description>
    <language>ko</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
