import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { GuideExtras } from "../_components/guide-extras";
import { StealSummary } from "../_components/steal-summary";
import { ScreenPreview } from "../_components/screen-preview";
import { TitleLaunch } from "../_components/title-launch";

export const metadata: Metadata = {
  title: "가짜 엑셀 계산 중 화면 - 보고서 돌리는 척 모니터에 띄워두기",
  description:
    "분기 매출 보고서가 '계산 중'에서 끝나지 않는 엑셀 화면을 브라우저 전체 화면으로 띄웁니다. 진행률이 오르다 멈추고 다시 처음부터 계산합니다. 설치 없이 바로 씁니다.",
  alternates: { canonical: "/excel" },
};

const steps = [
  "아래 '화면 띄우기' 버튼을 누릅니다.",
  "화면을 한 번 클릭하거나 F11을 누르면 전체 화면이 됩니다. 주소창과 작업 표시줄이 사라집니다.",
  "그대로 두면 상태 표시줄의 '계산 중' 진행률이 조금씩 오르고, 계산이 끝난 지점부터 표에 숫자가 채워집니다.",
  "37%에서 한참 멈췄다가, 99%까지 가면 처음부터 다시 계산합니다. 합계는 끝내 나오지 않습니다.",
];

const faqs = [
  {
    q: "진짜 엑셀 파일이 열리나요?",
    a: "아니요. 엑셀 화면을 브라우저에 그린 것일 뿐이라 엑셀이 없어도 되고, 컴퓨터의 파일은 건드리지 않습니다. Microsoft와는 관계없는 패러디 화면입니다.",
  },
  {
    q: "표에 있는 숫자는 뭔가요?",
    a: "16개 지점의 4분기 매출을 그럴듯하게 지어낸 예시입니다. 실제 회사나 사람과는 관계없습니다. 계산이 끝나지 않은 칸에는 '#BUSY!'가 표시됩니다.",
  },
  {
    q: "전체 화면은 어떻게 끄나요?",
    a: "화면을 다시 클릭하거나 F11 또는 Esc를 누르면 원래 창으로 돌아옵니다. 맥에서 F11이 안 먹히면 클릭으로 켜고 끄면 됩니다.",
  },
  {
    q: "띄워 두면 모니터가 꺼지지 않나요?",
    a: "크롬, 엣지 같은 최신 브라우저에서는 화면이 떠 있는 동안 모니터가 꺼지지 않도록 요청합니다. 브라우저가 지원하지 않으면 운영체제의 화면 끄기 시간을 늘려 두세요.",
  },
  {
    q: "오른쪽 클릭이 안 되는데 고장인가요?",
    a: "일부러 막아 두었습니다. 화면을 그린 그림이라 메뉴가 떠 봐야 쓸 데가 없고, 누가 보면 수상하기 때문입니다. 탭을 닫으면 원래대로 쓸 수 있습니다.",
  },
  {
    q: "띄울 때마다 표의 숫자가 바뀌나요?",
    a: "바뀌지 않습니다. 숫자는 고정된 규칙으로 지어낸 값이라 언제 띄워도 같은 보고서가 나옵니다. 바뀌는 것은 계산 진행률과, 그에 따라 숫자가 채워진 지점 수뿐입니다.",
  },
  {
    q: "계산이 99%까지 가면 어떻게 되나요?",
    a: "몇 초 쉬었다가 0%로 돌아가 처음부터 다시 계산합니다. 채워졌던 칸도 모두 '#BUSY!'로 돌아가고, 합계 줄은 어느 바퀴에서도 끝나지 않습니다.",
  },
  {
    q: "개인정보가 저장되나요?",
    a: "화면은 아무것도 입력받지 않습니다. 월급 좀도둑 계산기를 위해 화면을 띄워 둔 시간만 이 브라우저에 기록하며, 서버로 보내지 않습니다. 사이트 전체의 쿠키와 광고에 관한 내용은 개인정보처리방침에 정리해 두었습니다.",
  },
];

export default function ExcelGuide() {
  return (
    <>
      <header className="hero reveal" style={{ animationDelay: "40ms" }}>
        <p className="docno">
          <span>솔루션 04</span>
          <span>무한 연산 연출 매뉴얼</span>
        </p>
        <TitleLaunch title="가짜 엑셀 계산 중 화면" href="/xlsx" />
        <p className="hero-subtitle">
          &ldquo;매크로가 아직 돌고 있어서요.&rdquo; 104만 행의 분기 매출 보고서가 99%에서 다시 0%로 초기화되는 기적의
          무한 루프를 통해, 누구도 건드릴 수 없는 바쁜 직장인의 아우라를 제공합니다.
        </p>
      </header>

      <ScreenPreview
        src="/screens/excel-busy.png"
        alt="'2026년 4분기 지점별 매출 보고서' 엑셀 표. 위쪽 다섯 지점만 계산이 끝났고 나머지 칸과 합계 행은 #BUSY!로 남아 있으며, 아래 상태 표시줄에 '계산 중(8 스레드): 37%'가 뜬 가짜 엑셀 화면"
        caption="미리 보기: 실제로 뜨는 화면입니다. 다섯 지점까지 계산하고 37%에서 한참 멈춘 순간입니다. 합계 행은 끝내 #BUSY!입니다."
      />

      <section className="guide glass reveal" style={{ animationDelay: "120ms" }} aria-labelledby="guide-steps">
        <h2 id="guide-steps" className="queue-title">사용 방법</h2>
        <ol className="guide-steps">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <Link href="/xlsx" className="feature-cta guide-launch">
          화면 띄우기
          <ArrowUpRight size={16} weight="bold" />
        </Link>
      </section>

      <StealSummary screen="xlsx" />

      <article className="guide policy doc-sheet reveal" style={{ animationDelay: "150ms" }} aria-label="화면 해설과 제작 노트">
        <section>
          <h2>화면 해설: 이 보고서는 무엇을 계산하고 있나</h2>
          <p>
            제목 표시줄의 파일 이름은 &lsquo;2026_4분기_지점별_매출보고서_최종_진짜최종.xlsx&rsquo;입니다. 자동 저장은 꺼져 있고,
            그 옆에는 &lsquo;저장됨&rsquo;이라고 적혀 있습니다. 아래 시트 탭은 요약, 지점별, 매출_원본, 목표, 피벗_2026,
            전년대비(수정본) 여섯 개이고, 지금 열린 곳은 &lsquo;지점별&rsquo;입니다.
          </p>
          <p>
            표에는 서울 강남부터 제주 노형까지 16개 지점과 담당자가 있고, 열은 10월, 11월(누적), 12월, 4분기 합계, 분기 목표,
            달성률, 전년 동기, 증감률 순입니다. 기준일이 11월 2일이라 11월 매출은 이틀 치만 들어 있어 작고, 12월은 비어
            있습니다. 10월, 11월, 분기 목표는 처음부터 보이고, 4분기 합계와 달성률, 전년 동기, 증감률 네 칸은 계산이 끝난
            지점부터 위에서 아래로 숫자가 채워집니다. 나머지 칸에는 &lsquo;#BUSY!&rsquo;가 떠 있습니다.
          </p>
          <p>
            선택된 칸은 H12, 수식 입력줄에는 매출_원본 시트의 104만 행 전체를 월별로 걸러 더하는 SUMPRODUCT 수식이 걸려
            있습니다. 엑셀을 써 본 사람이라면 이 수식만 보고도 오래 걸리겠다고 고개를 끄덕일 만한 모양입니다. 아래 상태
            표시줄에는 &lsquo;계산 중(8 스레드)&rsquo;과 진행률이, 그 옆에는 &lsquo;평균: #BUSY!&rsquo;와 &lsquo;합계: #BUSY!&rsquo;가
            나옵니다. 표 위에 마우스를 올리면 커서도 &lsquo;작업 중&rsquo; 모양으로 바뀝니다.
          </p>
          <p>
            진행률은 0.6초에서 3초 사이마다 1%씩, 가끔은 2%씩 오릅니다. 37%에 닿으면 25초 동안 꼼짝하지 않고, 99%에 닿으면
            9초 쉬었다가 0%로 돌아가 모든 칸이 다시 &lsquo;#BUSY!&rsquo;가 됩니다. 한 바퀴는 대략 3~4분입니다. 마지막 지점인 제주
            노형과 맨 아래 합계 줄은 어느 바퀴에서도 계산이 끝나지 않습니다.
          </p>
        </section>

        <section>
          <h2>제작 노트: 왜 계산은 끝나지 않는가</h2>
          <p>
            윈도우 업데이트 화면은 숫자가 꼼짝하지 않지만, 엑셀은 그렇게 만들 수 없었습니다. 엑셀이 가만히 멈춰 있으면 사람들은
            &lsquo;응답 없음&rsquo;을 떠올리고, 누군가 친절하게 강제 종료를 권합니다. 그래서 숫자는 계속 움직이되, 끝에 닿으면
            처음부터 다시 계산하게 했습니다. &lsquo;수식 하나 고쳤더니 처음부터 다시 도네요&rsquo;는 엑셀 사용자라면 누구나 한
            번쯤 해 본 말입니다. 37%에서 한참 머무는 것은 윈도우 업데이트 화면에 대한 같은 회사 내부의 경의 표시입니다.
          </p>
          <p>
            숫자는 고정된 난수로 지어내서, 띄울 때마다 같은 값이 나옵니다. 오전에 본 동료가 오후에 다시 봐도 같은 보고서라
            수상하지 않습니다. 합계가 끝내 안 나오는 것도 의도입니다. 합계가 나오면 그 숫자를 보고 질문하는 사람이 생깁니다.
            그리고 이 화면은 다른 화면들과 달리, 지원하는 브라우저에서는 화면이 떠 있는 동안 모니터가 꺼지지 않게 요청합니다.
            큰 보고서를 돌리는 동안 화면이 꺼지면 그건 그것대로 이상하기 때문입니다.
          </p>
        </section>

        <section>
          <h2>어울리는 상황과 안 어울리는 상황</h2>
          <p>
            어울리는 때는 월말과 분기 마감, 어울리는 자리는 기획, 영업, 재무처럼 큰 엑셀 파일이 일상인 곳입니다. &lsquo;원본
            데이터가 100만 줄이라서요&rsquo;라는 말은 대체로 더 이상의 질문을 막아 줍니다.
          </p>
          <ul>
            <li>
              <strong>실제 영업기획팀 옆자리.</strong> 표 아래에 &lsquo;작성: 영업기획팀&rsquo;이라고 적혀 있어서, 그 팀
              사람이 보면 &lsquo;이 보고서 우리가 만든 적 없는데요&rsquo;가 바로 나옵니다.
            </li>
            <li>
              <strong>12월에 띄우는 경우.</strong> 기준일이 11월 2일에 멈춰 있고 12월 칸은 비어 있습니다. 한 달 넘게 같은
              보고서를 돌리고 있다는 설명은 꽤 어렵습니다.
            </li>
            <li>
              <strong>개발자 모니터.</strong> 터미널을 쓰는 자리라면 Claude Code나 Codex 화면 쪽이 더 자연스럽습니다.
            </li>
            <li>
              <strong>화면 잠금이 보안 규정인 곳.</strong> 모니터가 꺼지지 않게 하는 기능은 잠금과 정반대입니다. 자리를 비울
              때 잠가야 하는 곳이라면 이 화면보다 규정이 먼저입니다.
            </li>
          </ul>
        </section>
      </article>

      <section className="guide policy glass reveal" style={{ animationDelay: "160ms" }} aria-labelledby="guide-faq">
        <h2 id="guide-faq" className="queue-title">자주 묻는 질문</h2>
        <dl className="faq">
          {faqs.map(({ q, a }) => (
            <div key={q}>
              <dt>{q}</dt>
              <dd>{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <GuideExtras path="/excel" />

      <p className="landing-footer reveal" style={{ animationDelay: "200ms" }}>
        화면을 띄우면 브라우저 탭 제목도 보고서 파일 이름으로 바뀝니다. 이 화면은 직장인 유머 패러디이며, 실제 엑셀 프로그램이나 회사 파일과 무관합니다.
      </p>
    </>
  );
}
