import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "소개",
  description: `${SITE_NAME}은 유머 패러디 가짜 화면, 초당 월급 계산기, 2026년 연봉 실수령액 단가표, 회의 비용 계산기, 직장생활 블로그를 제공하는 사이트입니다.`,
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <header className="hero reveal" style={{ animationDelay: "40ms" }}>
        <p className="docno">
          <span>IR 기업 소개서</span>
          <span>FY2026</span>
        </p>
        <h1 className="guide-title">(주)월급 좀도둑 홀딩스</h1>
        <p className="hero-subtitle">
          글로벌 저생산성 혁신의 선두주자. 저희는 귀하의 합법적이고 품격 있는 근무 태만을 B2E 클라우드 기술로
          시스템화합니다.
        </p>
      </header>

      <article className="guide policy doc-sheet" style={{ animationDelay: "120ms" }}>
        <section>
          <h2>기업 비전 및 핵심 역량</h2>
          <p>
            멈춘 윈도우 업데이트, 영원히 끝나지 않는 엑셀 연산, 응답 없는 AI 터미널처럼 직장인이 가장 사랑하는
            &lsquo;합법적 정지 화면&rsquo;을 온디맨드로 공급합니다. 이제 컴퓨터가 알아서 고장 나기를 기도할 필요가 없습니다.
          </p>
          <p>
            창립 이래 야근률 0%를 수성했으며, 37%에 고정된 진행률 가동 시간(Uptime)은 업계 최고 수준인 99.99%를 자랑합니다.
            고객의 모니터 위에서 아무 일도 일어나지 않게 만드는 것, 그것이 당사의 독보적 원천 기술입니다.
          </p>
          <p>
            물론 투자설명서 밖의 진실을 말씀드리자면, 이 모든 것은 실제 업무 방해용 도구가 아니라 가벼운 유머 패러디입니다.
            브라우저에 그린 그림일 뿐 PC에 아무것도 설치하지 않으니, 팀장님과 웃으며 넘길 수 있는 선에서 즐겨 주세요.
          </p>
        </section>

        <section>
          <h2>주요 기능과 콘텐츠</h2>
          <ul>
            <li>
              <Link href="/windows-update">가짜 윈도우 업데이트 화면</Link>: 37%에서 멈춘 Windows 11 업데이트 화면입니다.
            </li>
            <li>
              <Link href="/claude-code">가짜 Claude Code 화면</Link>: 코드를 고치다 과부하로 끝없이 대기하는 AI 터미널 화면입니다.
            </li>
            <li>
              <Link href="/codex-cli">가짜 Codex 화면</Link>: 연결이 끊겨 재연결만 반복하는 AI 터미널 화면입니다.
            </li>
            <li>
              <Link href="/excel">가짜 엑셀 계산 중 화면</Link>: 분기 매출 보고서가 &lsquo;계산 중&rsquo;에서 끝나지 않는 엑셀 화면입니다.
            </li>
            <li>
              <Link href="/salary-calculator">월급 좀도둑 계산기</Link>: 월급과 근무시간(기본 209시간)을 기준으로 초당 단가와 시급 환산, 2026년 4대 보험과 세금을 반영한 어림 급여명세서, 물가 환산과 화면 사용 시간 기록을 브라우저 안에서만 계산합니다.
            </li>
            <li>
              <Link href="/salary-table">연봉별 좀도둑 단가표</Link>: 2026년 4대 보험과 소득세 요율로 연봉 2,400만 원부터 1억 원까지의 월 실수령액, 초당 단가, 화장실 10분과 회의 1시간의 값, 치킨 한 마리 소요 시간을 표로 정리했습니다.
            </li>
            <li>
              <Link href="/meeting-cost">회의 비용 계산기</Link>: 참석 인원, 시간, 평균 월급을 넣으면 회의 인건비와 1분당 비용을 실시간 미터기와 영수증으로 계산합니다.
            </li>
            <li>
              <Link href="/blog">사내 게시판(블로그)</Link>: 연차 계산, 엑셀과 윈도우 단축키, 번아웃 회복, AI 업무 활용 등 직장생활과 업무 효율에 관한 실용 글을 연재합니다.
            </li>
          </ul>
        </section>

        <section>
          <h2>어떻게 쓰나요</h2>
          <ol>
            <li>홈에서 원하는 화면 카드를 눌러 사용 안내 페이지로 이동한 뒤 &lsquo;화면 띄우기&rsquo;를 누릅니다. (홈 카드 아래 &lsquo;바로 띄우기&rsquo; 링크로 즉시 열 수도 있습니다.)</li>
            <li>화면을 클릭하거나 F11을 눌러 전체 화면으로 바꿉니다.</li>
            <li>다시 클릭하거나 F11 또는 Esc를 누르면 원래대로 돌아옵니다.</li>
          </ol>
          <p>회원가입, 설치, 결제가 없습니다. 브라우저만 있으면 PC 어디서든 바로 쓸 수 있습니다.</p>
        </section>

        <section>
          <h2>누가 만드나요</h2>
          <p>
            개인이 취미로 만들고 운영하는 사이트입니다. 사이트는 Google AdSense 광고로 운영비를 충당하며, 광고와 쿠키에
            관한 내용은 <Link href="/privacy">개인정보처리방침</Link>, 패러디 화면과 계산기의 면책 기준은{" "}
            <Link href="/terms">이용약관</Link>에 정리해 두었습니다.
          </p>
          <p>
            만들었으면 하는 화면이나 고장 난 부분이 있다면 <Link href="/contact">연락처</Link>로 알려 주세요.
          </p>
        </section>
      </article>
    </>
  );
}
