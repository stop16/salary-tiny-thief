import type { Metadata } from "next";
import { SiteShell } from "./(site)/_components/site-shell";
import { NotFoundBody } from "./(site)/_components/not-found-body";

// 루트 not-found는 루트 레이아웃 안에서만 그려지고 (site) 그룹 레이아웃 밖에 있습니다.
// 없는 주소와 notFound()(블로그의 없는 글 포함)가 모두 여기로 오므로, 같은 틀(SiteShell)로 감싸
// 다른 페이지와 같은 머리글과 바닥글을 붙입니다. 오류 페이지라 광고 스크립트는 뺍니다.
// 404 응답에는 Next.js가 noindex 메타를 자동으로 넣어 줍니다.
export const metadata: Metadata = {
  title: "페이지를 찾을 수 없습니다",
  description: "요청하신 페이지가 없습니다. 위장 화면, 계산기, 최근 글로 이동할 수 있습니다.",
};

export default function NotFound() {
  return (
    <SiteShell ads={false}>
      <NotFoundBody />
    </SiteShell>
  );
}
