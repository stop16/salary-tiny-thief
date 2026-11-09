import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { SITE_NAME, SITE_URL, pages } from "@/lib/site";

// 화면 소개 페이지 하단 공통 부분.
// 검색엔진용 구조화 데이터(웹 앱 + 이동 경로)와, 다른 화면 소개 페이지로 가는 내부 링크를 붙입니다.
export function GuideExtras({ path }: { path: string }) {
  const page = pages.find((p) => p.path === path);
  if (!page) return null;
  const url = `${SITE_URL}${page.path}`;
  const name = page.title.split(" - ")[0];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name,
      description: page.description,
      url,
      applicationCategory: "EntertainmentApplication",
      operatingSystem: "Web browser",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
      datePublished: page.published,
      inLanguage: "ko-KR",
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
        { "@type": "ListItem", position: 2, name, item: url },
      ],
    },
  ];

  // 내부 링크는 위장 화면 소개 페이지끼리만. 계산기는 위의 기록 요약에서 이어집니다.
  const others = pages.filter((p) => p.screen && p.path !== path);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="home-posts reveal" style={{ animationDelay: "180ms" }} aria-labelledby="other-screens">
        <div className="home-posts-head">
          <h2 id="other-screens">{page.screen ? "다른 화면" : "가짜 화면 띄우러 가기"}</h2>
          <Link href="/">
            전체 화면 보기
            <ArrowUpRight size={14} weight="bold" />
          </Link>
        </div>
        <ul className="post-list">
          {others.map((p) => (
            <li key={p.path}>
              <Link href={p.path} className="post-card glass">
                <h3 className="post-card-title">{p.title.split(" - ")[0]}</h3>
                <p className="post-card-desc">{p.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
