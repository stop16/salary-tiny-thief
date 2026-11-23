import Link from "next/link";
import { SITE_NAME, SITE_URL, pages } from "@/lib/site";
import { LaunchPad } from "./launch-pad";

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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="sec" aria-labelledby="other-screens">
        <div className="sec-head">
          <h2 id="other-screens">{page.screen ? "다른 화면" : "가짜 화면 띄우러 가기"}</h2>
          <Link href="/#screens">전체 화면 목록 보기 →</Link>
        </div>
        <LaunchPad exclude={path} />
      </section>
    </>
  );
}
