import { SiteShell } from "./_components/site-shell";

// 글이 있는 일반 페이지 공통 틀. 위장 화면(/win11update, /claude, /codex, /xlsx, /macosupdate)은 이 그룹 밖에 두어 광고 스크립트가 붙지 않게 합니다.
// 머리글과 바닥글은 _components/site-shell.tsx에 있고, 404 페이지도 같은 틀을 광고 없이 씁니다.
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return <SiteShell>{children}</SiteShell>;
}
