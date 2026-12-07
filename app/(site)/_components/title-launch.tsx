import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

/**
 * 소개 페이지 제목 옆의 '화면 띄우기' 버튼.
 * 검색으로 들어온 사람이 스크롤하지 않고 첫 화면에서 바로 위장 화면을 띄울 수 있게 제목과 한 줄에 둡니다.
 * (시나리오를 고르는 화면은 아래 패널에서 고르고, 여기서는 무작위로 띄웁니다.)
 */
export function TitleLaunch({ title, href }: { title: string; href: string }) {
  return (
    <div className="guide-title-row">
      <h1 className="guide-title">{title}</h1>
      <Link href={href} className="feature-cta title-launch">
        화면 띄우기
        <ArrowUpRight size={16} weight="bold" />
      </Link>
    </div>
  );
}
