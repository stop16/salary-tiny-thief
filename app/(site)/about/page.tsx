import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "소개",
  description: `${SITE_NAME}은 일하기 싫은 날 모니터에 띄워 두는 가짜 화면을 모아 둔 유머 사이트입니다. 어떤 사이트이고 어떻게 쓰는지 소개합니다.`,
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <Link href="/" className="guide-back reveal">
        <ArrowLeft size={16} weight="bold" />
        월급 좀도둑
      </Link>

      <header className="hero reveal" style={{ animationDelay: "40ms" }}>
        <h1 className="guide-title">월급 좀도둑 소개</h1>
        <p className="hero-subtitle">
          일하기 싫은 날, 모니터에 띄워 두면 그럴듯하게 바빠 보이는 가짜 화면을 모아 둔 사이트입니다. 누구나 한 번쯤
          겪어 본 &lsquo;컴퓨터가 알아서 멈춰 준 순간&rsquo;을 웃자고 재현합니다.
        </p>
      </header>

      <article className="guide policy glass reveal" style={{ animationDelay: "120ms" }}>
        <section>
          <h2>어떤 사이트인가요</h2>
          <p>
            멈춘 윈도우 업데이트, 끝나지 않는 계산, 응답 없는 프로그램처럼 직장인이라면 익숙한 화면을 브라우저에서
            그대로 띄울 수 있게 만듭니다. 잠깐 숨을 돌리고 싶을 때 쓰는 장난감이자, 동료에게 보여 주며 웃는 농담입니다.
          </p>
          <p>
            실제로 일을 속이거나 업무를 방해하려는 도구가 아닙니다. 모든 화면은 그림일 뿐이라 컴퓨터에 아무것도
            설치하거나 바꾸지 않습니다. 들켰을 때의 일은 웃으며 넘길 수 있는 선에서 즐겨 주세요.
          </p>
        </section>

        <section>
          <h2>지금 쓸 수 있는 화면</h2>
          <ul>
            <li>
              <Link href="/windows-update">가짜 윈도우 업데이트 화면</Link>: 37%에서 멈춘 Windows 11 업데이트 화면입니다.
            </li>
            <li>
              <Link href="/claude-code">가짜 Claude Code 화면</Link>: 코드를 고치다 과부하로 끝없이 대기하는 AI 터미널 화면입니다.
            </li>
            <li>
              <Link href="/excel">가짜 엑셀 계산 중 화면</Link>: 분기 매출 보고서가 &lsquo;계산 중&rsquo;에서 끝나지 않는 엑셀 화면입니다.
            </li>
          </ul>
          <p>
            Codex, VS Code, PowerPoint의 &lsquo;멈춘 순간&rsquo;도 준비하고 있습니다. 화면이 하나
            완성될 때마다 사용법과 함께 이 사이트에 추가합니다.
          </p>
        </section>

        <section>
          <h2>어떻게 쓰나요</h2>
          <ol>
            <li>원하는 화면의 소개 페이지에서 &lsquo;화면 띄우기&rsquo;를 누릅니다.</li>
            <li>화면을 클릭하거나 F11을 눌러 전체 화면으로 바꿉니다.</li>
            <li>다시 클릭하거나 F11 또는 Esc를 누르면 원래대로 돌아옵니다.</li>
          </ol>
          <p>회원가입, 설치, 결제가 없습니다. 브라우저만 있으면 PC 어디서든 바로 쓸 수 있습니다.</p>
        </section>

        <section>
          <h2>누가 만드나요</h2>
          <p>
            개인이 취미로 만들고 운영하는 사이트입니다. 사이트는 Google AdSense 광고로 운영비를 충당하며, 광고와 쿠키에
            관한 내용은 <Link href="/privacy">개인정보처리방침</Link>에 정리해 두었습니다.
          </p>
          <p>
            만들었으면 하는 화면이나 고장 난 부분이 있다면 <Link href="/contact">연락처</Link>로 알려 주세요.
          </p>
        </section>
      </article>
    </>
  );
}
