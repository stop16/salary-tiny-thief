import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Coins } from "@phosphor-icons/react/dist/ssr";
import { GuideExtras } from "../_components/guide-extras";
import { SalaryCalculator } from "./calculator";

export const metadata: Metadata = {
  title: "월급 좀도둑 계산기 - 지금 이 순간 훔치고 있는 월급 실시간 계산",
  description:
    "월급을 넣으면 초당 얼마를 받는지, 이 페이지를 연 뒤로 얼마를 벌었는지 실시간으로 올라갑니다. 가짜 화면을 띄워 둔 시간도 몰래 재서 지금까지 좀도둑질한 월급을 모아 보여 줍니다.",
  alternates: { canonical: "/salary-calculator" },
};

const faqs = [
  {
    q: "어떻게 계산하나요?",
    a: "월급을 한 달 근무시간(기본 209시간)과 3,600초로 나눠 초당 월급을 구한 뒤, 흘러간 시간을 곱하고 원 단위로 반올림합니다. 월급 300만 원이면 1초에 약 4원, 1시간에 약 14,354원입니다. 세금과 4대 보험은 빼지 않은 세전 기준입니다.",
  },
  {
    q: "월급을 안 넣으면 얼마로 계산하나요?",
    a: "올해 최저시급에 한 달 근무시간을 곱한 월급으로 계산합니다. 2026년은 시급 10,320원으로 월 2,156,880원, 2027년 1월 1일부터는 시급 10,700원으로 월 2,236,300원입니다(209시간 기준). 해가 바뀌면 기본값도 저절로 바뀝니다.",
  },
  {
    q: "209시간은 어디서 나온 숫자인가요?",
    a: "주 40시간 근무에 유급 주휴 8시간을 더한 48시간에, 한 달 평균 주 수(약 4.345주)를 곱한 값입니다. 최저임금 월 환산액도 이 시간으로 계산합니다. 근무시간이 다르면 직접 바꿔 넣으면 됩니다.",
  },
  {
    q: "가짜 화면 시간은 어떻게 재나요?",
    a: "윈도우 업데이트, Claude Code, Codex, 엑셀 화면을 띄워 두면 그 탭이 화면에 보이는 동안만 시간을 셉니다. 다른 탭으로 넘어가거나 컴퓨터가 잠들면 멈춥니다. 위장 화면에는 숫자나 표시가 전혀 나오지 않습니다.",
  },
  {
    q: "월급과 기록은 어디에 저장되나요?",
    a: "지금 쓰는 브라우저의 로컬 저장소(localStorage)에만 저장됩니다. 서버로 보내지 않으니 다른 기기나 브라우저에서는 보이지 않고, 브라우저 데이터를 지우면 함께 사라집니다. 기록은 '기록 지우기' 버튼으로, 입력한 월급은 월급 칸을 비우면 바로 지울 수 있습니다.",
  },
  {
    q: "월급을 바꾸면 지난 기록도 바뀌나요?",
    a: "네. 기록은 시간으로만 저장하고 금액은 볼 때마다 지금 월급으로 다시 계산합니다. 연봉이 오르면 과거의 좀도둑질도 함께 값이 오릅니다.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function SalaryCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Link href="/" className="guide-back reveal">
        <ArrowLeft size={16} weight="bold" />
        월급 좀도둑
      </Link>

      <header className="hero calc-header reveal" style={{ animationDelay: "40ms" }}>
        <span className="feature-icon feature-icon-calc">
          <Coins size={26} weight="fill" />
        </span>
        <div>
          <h1 className="guide-title">월급 좀도둑 계산기</h1>
          <p className="hero-subtitle">
            회사에 앉아 있는 1초마다 월급은 착실히 쌓입니다. 지금 이 순간에도요.
          </p>
        </div>
      </header>

      <SalaryCalculator />

      <section className="guide policy calc-faq glass reveal" style={{ animationDelay: "240ms" }} aria-labelledby="guide-faq">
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

      <GuideExtras path="/salary-calculator" />

      <p className="landing-footer reveal" style={{ animationDelay: "280ms" }}>
        계산은 재미로 보는 어림값이며 실제 급여·세금과는 다를 수 있습니다. 진짜로 일을 안 해도 된다는 뜻은 아닙니다.
      </p>
    </>
  );
}
