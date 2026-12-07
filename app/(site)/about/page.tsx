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
          성실하고 체계적으로 지원합니다.
        </p>
      </header>

      <article className="guide policy doc-sheet" style={{ animationDelay: "120ms" }}>
        <section>
          <h2>기업 비전 및 핵심 역량</h2>
          <p>
            멈춘 윈도우 업데이트, 끝나지 않는 엑셀 계산, 응답 없는 AI처럼 직장인이라면 익숙한 화면을 브라우저에 그대로
            공급합니다. 컴퓨터가 알아서 멈춰 주던 그 고마운 순간을 이제는 기다리지 않고 온디맨드로 고를 수 있습니다.
          </p>
          <p>
            창립 이래 야근률 0%를 수성했고, 37%에서 멈춘 진행률만큼은 업계에서 가장 안정적인 Uptime(99.99%)으로
            유지하고 있습니다. 아무 일도 일어나지 않는 것이 당사의 독보적 핵심 기술입니다.
          </p>
          <p>
            물론 투자설명서 밖의 진실을 말씀드리자면, 실제로 일을 속이거나 업무를 방해하려는 도구가 아닙니다. 모든
            화면은 그림일 뿐이라 컴퓨터에 아무것도 설치하거나 바꾸지 않습니다. 잠깐 숨을 돌리는 장난감이자 동료와 같이
            웃는 농담이니, 들켜도 웃으며 넘길 수 있는 선에서 즐겨 주세요.
          </p>
        </section>

        <section>
          <h2>주요 사업 분야</h2>
          <ul>
            <li>
              <Link href="/windows-update">가짜 윈도우 업데이트 화면</Link>: 37%에서 멈춘 Windows 11 업데이트 화면입니다.
              저희 제품 가운데 가장 오래, 가장 꾸준히 아무것도 하지 않습니다.
            </li>
            <li>
              <Link href="/claude-code">가짜 Claude Code 화면</Link>: 코드를 고치다 과부하로 끝없이 대기하는 AI 터미널
              화면입니다. AI도 쉬는데 사람이 못 쉴 이유는 없습니다.
            </li>
            <li>
              <Link href="/codex-cli">가짜 Codex 화면</Link>: 연결이 끊겨 재연결만 반복하는 AI 터미널 화면입니다. 포기를
              모르는 자세만큼은 본받을 만합니다.
            </li>
            <li>
              <Link href="/excel">가짜 엑셀 계산 중 화면</Link>: 분기 매출 보고서가 &lsquo;계산 중&rsquo;에서 끝나지 않는
              엑셀 화면입니다. 보고서는 언제나 곧 나옵니다.
            </li>
            <li>
              <Link href="/salary-calculator">월급 좀도둑 계산기</Link>: 월급과 근무시간(기본 209시간)을 기준으로 초당
              단가와 시급 환산, 2026년 4대 보험과 세금을 반영한 어림 급여명세서, 물가 환산과 화면 사용 시간 기록을
              브라우저 안에서만 계산합니다. 이 문장을 읽는 동안 번 돈도 여기서 확인할 수 있습니다.
            </li>
            <li>
              <Link href="/salary-table">연봉별 좀도둑 단가표</Link>: 2026년 4대 보험과 소득세 요율로 연봉 2,400만 원부터
              1억 원까지의 월 실수령액, 초당 단가, 화장실 10분과 회의 1시간의 값, 치킨 한 마리 소요 시간을 표로
              정리했습니다. 화장실에 다녀오는 일이 얼마짜리 업무인지 알 수 있습니다.
            </li>
            <li>
              <Link href="/meeting-cost">회의 비용 계산기</Link>: 참석 인원, 시간, 평균 월급을 넣으면 회의 인건비와 1분당
              비용을 실시간 미터기와 영수증으로 계산합니다. 이메일로 끝낼 수 있었던 회의에 청구서를 붙여 드립니다.
            </li>
            <li>
              <Link href="/blog">사내 게시판(블로그)</Link>: 연차 계산, 엑셀과 윈도우 단축키, 번아웃 회복, AI 업무 활용 등
              직장생활과 업무 효율에 관한 실용 글을 연재합니다. 이쪽은 농담이 아니라 정말로 쓸모가 있습니다.
            </li>
          </ul>
        </section>

        <section>
          <h2>이용 절차</h2>
          <ol>
            <li>홈에서 원하는 화면 카드 아래 &lsquo;즉시 배포&rsquo; 버튼을 누르면 바로 열립니다. 처음이라면 카드를 눌러 사용 안내 페이지를 읽은 뒤 제목 옆 &lsquo;화면 띄우기&rsquo;를 눌러도 됩니다.</li>
            <li>화면을 클릭하거나 F11을 눌러 전체 화면으로 바꿉니다.</li>
            <li>누가 다가오면 심각한 표정으로 모니터를 바라봅니다. 이 단계만큼은 저희가 대신해 드릴 수 없습니다.</li>
            <li>다시 클릭하거나 F11 또는 Esc를 누르면 원래대로 돌아옵니다.</li>
          </ol>
          <p>
            회원가입, 설치, 결제가 없습니다. 품의서와 결재도 필요 없습니다. 브라우저만 있으면 PC 어디서든 바로 쓸 수
            있습니다.
          </p>
        </section>

        <section>
          <h2>누가 만드나요</h2>
          <p>
            개인이 취미로 만들고 운영하는 사이트입니다. 회사 소개서라고 적어 두었지만 회사는 아니고, 대표와 인턴과
            탕비실 담당이 모두 같은 사람입니다. 운영비는 Google AdSense 광고로 충당하며, 광고와 쿠키에 관한 내용은{" "}
            <Link href="/privacy">개인정보처리방침</Link>, 패러디 화면과 계산기의 면책 기준은{" "}
            <Link href="/terms">이용약관</Link>에 정리해 두었습니다.
          </p>
          <p>
            만들었으면 하는 화면이나 고장 난 부분이 있다면 <Link href="/contact">연락처</Link>로 알려 주세요. 답장은
            조금 늦을 수 있습니다. 저희도 딴짓을 하기 때문입니다.
          </p>
        </section>
      </article>
    </>
  );
}
