import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MicrosoftExcelLogo } from "@phosphor-icons/react/dist/ssr";
import { GuideExtras } from "../_components/guide-extras";
import { StealSummary } from "../_components/steal-summary";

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
    q: "개인정보가 저장되나요?",
    a: "화면은 아무것도 입력받지 않습니다. 월급 좀도둑 계산기를 위해 화면을 띄워 둔 시간만 이 브라우저에 기록하며, 서버로 보내지 않습니다. 사이트 전체의 쿠키와 광고에 관한 내용은 개인정보처리방침에 정리해 두었습니다.",
  },
];

export default function ExcelGuide() {
  return (
    <>
      <Link href="/" className="guide-back reveal">
        <ArrowLeft size={16} weight="bold" />
        월급 좀도둑
      </Link>

      <header className="hero reveal" style={{ animationDelay: "40ms" }}>
        <span className="feature-icon feature-icon-excel">
          <MicrosoftExcelLogo size={26} weight="fill" />
        </span>
        <h1 className="guide-title">가짜 엑셀 계산 중 화면</h1>
        <p className="hero-subtitle">
          &ldquo;보고서 돌려 놨어요&rdquo; 한마디면 충분합니다. 분기 매출 보고서가 &lsquo;계산 중&rsquo;에서 끝나지 않는
          엑셀 화면입니다. 설치도, 회원가입도 필요 없습니다.
        </p>
      </header>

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
        화면을 띄우면 브라우저 탭 제목도 보고서 파일 이름으로 바뀝니다. 들켰을 때의 일은 각자 알아서.
      </p>
    </>
  );
}
