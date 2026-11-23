import type { Metadata } from "next";
import Link from "next/link";
import { LOOT } from "@/lib/loot";
import { RATES, RATE_YEAR, monthlyDeductions } from "@/lib/payslip";
import { DEFAULT_MONTHLY_HOURS, formatWon, minimumWage } from "@/lib/steal-log";
import { GuideExtras } from "../_components/guide-extras";
import { ToolLinks } from "../_components/tool-links";

export const metadata: Metadata = {
  title: "연봉별 좀도둑 단가표 - 2026년 연봉 실수령액과 초당 월급 한눈에",
  description:
    "2026년 요율로 계산한 연봉 2,400만 원부터 1억 원까지의 월 세전, 4대 보험과 세금 공제액, 월 실수령액을 표 하나에 정리했습니다. 초당 단가, 화장실 10분, 회의 1시간의 값과 치킨 한 마리를 버는 데 걸리는 시간까지 함께 봅니다.",
  alternates: { canonical: "/salary-table" },
};

// ── 표 계산: 빌드할 때 한 번 계산해서 그대로 HTML로 나갑니다 ──

const HOURS = DEFAULT_MONTHLY_HOURS;
const CHICKEN = LOOT.find((item) => item.name === "치킨")!;
// 표는 항상 RATE_YEAR 기준이라, 빌드한 날짜와 상관없이 그해 최저시급을 씁니다.
const WAGE = minimumWage(new Date(`${RATE_YEAR}-07-01T12:00:00+09:00`));
const MIN_ANNUAL = WAGE.hourly * HOURS * 12;

const ANNUALS = [
  ...Array.from({ length: 19 }, (_, i) => 24_000_000 + i * 2_000_000), // 2,400만 ~ 6,000만, 200만 간격
  65_000_000,
  70_000_000,
  75_000_000,
  80_000_000,
  90_000_000,
  100_000_000,
];

type Row = {
  annual: number;
  isMinimum: boolean;
  monthly: number;
  deduction: number;
  net: number;
  rate: number;
  perSecond: number;
  chickenSeconds: number;
};

function rowFor(annual: number, isMinimum = false): Row {
  const monthly = annual / 12;
  const deduction = Object.values(monthlyDeductions(monthly)).reduce((sum, n) => sum + n, 0);
  const perSecond = monthly / (HOURS * 3600);
  return {
    annual,
    isMinimum,
    monthly,
    deduction,
    net: monthly - deduction,
    rate: deduction / monthly,
    perSecond,
    chickenSeconds: CHICKEN.price / perSecond,
  };
}

const ROWS = [...ANNUALS.map((a) => rowFor(a)), rowFor(MIN_ANNUAL, true)].sort((a, b) => a.annual - b.annual);
const byAnnual = (annual: number) => ROWS.find((r) => r.annual === annual && !r.isMinimum)!;

// ── 표시용 ──

const man = (won: number) =>
  won >= 100_000_000 && won % 100_000_000 === 0
    ? `${won / 100_000_000}억`
    : `${Math.round(won / 10_000).toLocaleString("ko-KR")}만`;
const pct = (ratio: number, digits = 1) => `${(ratio * 100).toFixed(digits)}%`;
const perSec = (won: number) => `${won.toFixed(2)}원`;
/** 치킨까지 걸리는 시간: 분 단위로 올림해서 '적어도 이만큼'으로 보여 줍니다. */
function minutesText(seconds: number) {
  const total = Math.ceil(seconds / 60);
  const h = Math.floor(total / 60);
  const m = total % 60;
  return h ? `${h}시간${m ? ` ${m}분` : ""}` : `${m}분`;
}
const times = (ratio: number) => `${ratio.toFixed(2)}배`;

// ── 본문에 쓰는 관찰: 모두 위 표에서 계산한 값입니다 ──

const MIN = ROWS.find((r) => r.isMinimum)!;
const LOW = byAnnual(24_000_000);
const TOP = byAnnual(100_000_000);
const R30 = byAnnual(30_000_000);
const R60 = byAnnual(60_000_000);
const R50 = byAnnual(50_000_000);
const MEETING_BEATS_CHICKEN = ROWS.find((r) => r.perSecond * 3600 >= CHICKEN.price)!;
const percentRate = (r: number) => `${+(r * 100).toFixed(3)}%`;

const faqs = [
  {
    q: "표의 실수령액이 내 급여명세서와 다른 이유는 무엇인가요?",
    a: `이 표는 본인 1명, 비과세 수당 없음으로 가정하고 연봉을 12로 똑같이 나눠 계산했습니다. 실제 회사는 국세청 간이세액표로 소득세를 떼고, 식대 같은 비과세 수당, 부양가족 수, 국민연금 기준소득월액 상한을 반영합니다. 그래서 같은 연봉이라도 실제 원천징수액과 몇만 원씩 차이가 날 수 있습니다. 표는 대략적인 크기를 비교하는 용도로 보시고, 정확한 금액은 급여명세서를 기준으로 하세요.`,
  },
  {
    q: "퇴직금이 포함된 연봉이면 어떻게 보나요?",
    a: `이 표는 연봉을 12로 나눈 금액을 월급으로 봅니다. 계약서의 연봉에 퇴직금이 포함되어 있다면 실제로 매달 받는 돈은 연봉을 13으로 나눈 금액에 가깝습니다. 이 경우에는 표에서 연봉을 찾지 말고 월급을 직접 월급 좀도둑 계산기에 넣는 편이 정확합니다.`,
  },
  {
    q: "초당 단가는 어떻게 구하나요?",
    a: `세전 월급을 한 달 근무시간 ${HOURS}시간과 3,600초로 나눈 값입니다. 연봉 3,000만 원이면 월 ${formatWon(R30.monthly)}이고, 초당 ${perSec(R30.perSecond)}입니다. 화장실 10분은 초당 단가에 600초를, 회의 1시간은 3,600초를 곱했습니다. 세금을 떼기 전 금액이라 실수령액 기준으로는 조금 더 작습니다.`,
  },
  {
    q: "최저임금 행은 어떻게 계산했나요?",
    a: `${WAGE.year}년 최저시급 ${formatWon(WAGE.hourly)}에 월 ${HOURS}시간을 곱한 월 ${formatWon(MIN.monthly)}, 연 ${formatWon(MIN.annual)}입니다. 이 행만 초당 단가가 시급을 정확히 3,600으로 나눈 값이 됩니다.`,
  },
  {
    q: "표에 없는 연봉은 어떻게 보나요?",
    a: `월 세전 금액은 연봉을 12로 나누면 되고, 공제액은 표의 위아래 두 행 사이 어딘가에 있습니다. 정확히 보고 싶다면 월급 좀도둑 계산기에 월급을 넣으세요. 같은 방식으로 4대 보험과 세금을 뗀 좀도둑 급여명세서를 보여 줍니다.`,
  },
  {
    q: "왜 하필 치킨인가요?",
    a: `직장인이 퇴근길에 가장 자주 떠올리는 보상이라서입니다. 가격은 ${CHICKEN.price.toLocaleString("ko-KR")}원으로 잡았고, 브랜드와 지역에 따라 다릅니다. 치킨 한 마리를 버는 시간은 세전 초당 단가로 ${CHICKEN.price.toLocaleString("ko-KR")}원을 나눈 뒤 분 단위로 올림했습니다.`,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function SalaryTablePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <header className="hero calc-header">
        <p className="docno">
          <span>문서번호 좀도둑-{RATE_YEAR}-단가</span>
          <span>{RATE_YEAR}년 요율 적용</span>
          <span>대외비 아님</span>
        </p>
        <div>
          <h1 className="guide-title">연봉별 좀도둑 단가표</h1>
          <p className="hero-subtitle">
            연봉이 얼마면 한 달에 실제로 얼마가 들어오는지, 그리고 화장실에 다녀오는 10분이 얼마짜리인지 표 하나로
            정리했습니다. 왼쪽 네 칸은 진지한 숫자, 오른쪽 네 칸은 진지하게 계산한 농담입니다.
          </p>
        </div>
      </header>

      <section className="rate-sheet" aria-labelledby="rate-title">
        <div className="rate-sheet-head">
          <h2 id="rate-title" className="calc-label">
            {RATE_YEAR}년 연봉별 월 실수령액과 좀도둑 단가
          </h2>
          <p className="calc-note">
            단위: 원, 월 {HOURS}시간 근무 기준. 본인 1명, 비과세 수당 없음으로 가정한 어림값입니다.
          </p>
        </div>
        <div className="rate-scroll" role="region" aria-labelledby="rate-title" tabIndex={0}>
          <table className="rate-table">
            <thead>
              <tr>
                <th scope="col">연봉</th>
                <th scope="col">월 세전</th>
                <th scope="col">공제 합계</th>
                <th scope="col">월 실수령액</th>
                <th scope="col" className="rate-joke-start">
                  초당 단가
                </th>
                <th scope="col">화장실 10분</th>
                <th scope="col">회의 1시간</th>
                <th scope="col">
                  {CHICKEN.name} 한 {CHICKEN.unit}까지
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={`${r.annual}-${r.isMinimum}`} className={r.isMinimum ? "rate-row-min" : undefined}>
                  <th scope="row">
                    {r.isMinimum ? (
                      <>
                        {man(r.annual)}
                        <span className="rate-tag">최저임금</span>
                      </>
                    ) : (
                      man(r.annual)
                    )}
                  </th>
                  <td>{Math.round(r.monthly).toLocaleString("ko-KR")}</td>
                  <td>
                    {Math.round(r.deduction).toLocaleString("ko-KR")}
                    <span className="rate-sub">{pct(r.rate)}</span>
                  </td>
                  <td className="rate-net">{Math.round(r.net).toLocaleString("ko-KR")}</td>
                  <td className="rate-joke-start">{perSec(r.perSecond)}</td>
                  <td>{Math.round(r.perSecond * 600).toLocaleString("ko-KR")}</td>
                  <td>{Math.round(r.perSecond * 3600).toLocaleString("ko-KR")}</td>
                  <td>{minutesText(r.chickenSeconds)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="calc-note rate-scroll-hint">표가 잘리면 옆으로 밀어서 보세요.</p>
      </section>

      <article className="guide policy doc-sheet">
        <section>
          <h2>이 표를 읽는 법</h2>
          <p>
            왼쪽 네 칸은 실제로 쓸모 있는 숫자입니다. 연봉을 12로 나눈 <strong>월 세전</strong>에서 국민연금,
            건강보험, 장기요양보험, 고용보험, 소득세, 지방소득세를 뺀 <strong>공제 합계</strong>를 빼면{" "}
            <strong>월 실수령액</strong>이 나옵니다. 공제 합계 아래 작은 숫자는 월급에서 공제가 차지하는 비율입니다.
            이직이나 연봉 협상 때 &quot;그래서 통장에 얼마 찍히는데요?&quot;를 빠르게 가늠하는 용도로 쓰면 됩니다.
          </p>
          <p>
            오른쪽 네 칸은 같은 월급을 시간으로 쪼갠 값입니다. 숫자는 진지하게 계산했지만 쓰임새는 농담에
            가깝습니다. <strong>초당 단가</strong>는 회사에 앉아 있는 1초마다 쌓이는 세전 월급이고,{" "}
            <strong>화장실 10분</strong>과 <strong>회의 1시간</strong>은 그 시간 동안 쌓이는 금액입니다. 마지막 칸은
            치킨 한 마리({CHICKEN.price.toLocaleString("ko-KR")}원)를 버는 데 걸리는 근무시간입니다. 회의 1시간 칸은
            참석자 한 명 몫이라, 여러 명이 모인 회의라면 <Link href="/meeting-cost">회의 비용 계산기</Link>로 인원수만큼
            곱해 보세요.
          </p>
        </section>

        <section>
          <h2>숫자는 이렇게 계산했습니다</h2>
          <p>
            월 세전은 연봉 ÷ 12입니다. 4대 보험은 {RATE_YEAR}년 근로자 부담 요율을 그대로 곱했습니다.
          </p>
          <ul>
            <li>국민연금: 월 세전의 {percentRate(RATES.pension)}</li>
            <li>건강보험: 월 세전의 {percentRate(RATES.health)}</li>
            <li>장기요양보험: 건강보험료의 {percentRate(RATES.longTermCare)}</li>
            <li>고용보험: 월 세전의 {percentRate(RATES.employment)}</li>
          </ul>
          <p>
            소득세는 연봉에서 근로소득공제, 본인 기본공제 150만 원, 국민연금과 보험료 공제를 뺀 과세표준에 기본세율을
            매기고, 근로소득세액공제를 뺀 뒤 12로 나눴습니다. 지방소득세는 소득세의 10%입니다. 이렇게 하면 회사가
            매달 떼는 간이세액표 금액과 비슷한 크기가 나오지만 똑같지는 않습니다.
          </p>
          <p>그래서 이 표에는 다음과 같은 가정이 깔려 있습니다.</p>
          <ul>
            <li>부양가족 없이 본인 1명만 공제합니다.</li>
            <li>식대, 자가운전보조금 같은 비과세 수당이 전혀 없다고 봅니다. 비과세 수당이 있으면 실수령액이 표보다 조금 많습니다.</li>
            <li>국민연금 기준소득월액 상한을 반영하지 않아, 월급이 높은 구간에서는 국민연금이 실제보다 많게 잡힙니다.</li>
            <li>신용카드 소득공제나 의료비 같은 연말정산 항목은 넣지 않았습니다.</li>
            <li>근무시간은 주 40시간에 유급 주휴를 더한 월 {HOURS}시간입니다. 야근 수당은 없는 것으로 봅니다. 슬프게도 현실과 비슷합니다.</li>
          </ul>
          <p>
            최저임금 행은 {WAGE.year}년 최저시급 {formatWon(WAGE.hourly)} × {HOURS}시간 × 12개월 = 연{" "}
            {formatWon(MIN.annual)}입니다. 표에서는 만 원 단위로 반올림해 {man(MIN.annual)}으로 적었습니다.
          </p>
        </section>

        <section>
          <h2>표에서 보이는 것들</h2>
          <p>
            <strong>연봉이 오르는 만큼 통장이 오르지는 않습니다.</strong> 연봉 {man(LOW.annual)} 원에서 공제는 월급의{" "}
            {pct(LOW.rate)}지만 {man(TOP.annual)} 원에서는 {pct(TOP.rate)}입니다. 연봉이 {man(R30.annual)} 원에서{" "}
            {man(R60.annual)} 원으로 딱 두 배가 되어도 월 실수령액은 {formatWon(R30.net)}에서 {formatWon(R60.net)}으로{" "}
            {times(R60.net / R30.net)}가 됩니다. 소득세가 누진세라 위로 갈수록 세금이 차지하는 몫이 커지기
            때문입니다.
          </p>
          <p>
            <strong>치킨까지 걸리는 시간은 꽤 빨리 줄어듭니다.</strong> 최저임금으로는 치킨 한 마리에{" "}
            {minutesText(MIN.chickenSeconds)}이 걸리고, 연봉 {man(R50.annual)} 원이면{" "}
            {minutesText(R50.chickenSeconds)}, {man(TOP.annual)} 원이면 {minutesText(TOP.chickenSeconds)}입니다. 오후
            회의 한 번이면 누군가는 치킨을 벌고, 누군가는 반 마리를 법니다.
          </p>
          <p>
            <strong>회의 1시간이 치킨 한 마리를 넘는 지점</strong>은 이 표에서 연봉 {man(MEETING_BEATS_CHICKEN.annual)} 원
            행입니다. 이 행부터는 참석자 한 명이 회의에 1시간 앉아 있을 때마다 세전 기준으로 치킨 한 마리 값보다 많은{" "}
            {formatWon(MEETING_BEATS_CHICKEN.perSecond * 3600)}이 흘러갑니다. 이런 분이 다섯 명 모인 회의는 1시간에
            치킨 다섯 마리입니다.
          </p>
          <p>
            <strong>화장실 10분의 값</strong>은 최저임금 기준 {formatWon(MIN.perSecond * 600)}, 연봉{" "}
            {man(TOP.annual)} 원 기준 {formatWon(TOP.perSecond * 600)}입니다. 물론 화장실은 사람이라면 누구나 가야 하는 곳이니
            죄책감은 갖지 않으셔도 됩니다. 이 표는 그 시간에도 월급이 성실히 쌓이고 있다는 사실을 확인시켜
            드릴 뿐입니다.
          </p>
        </section>

        <section>
          <h2>내 월급으로 직접 계산하려면</h2>
          <p>
            표의 연봉이 내 연봉과 딱 맞지 않거나 근무시간이 다르다면 <Link href="/salary-calculator">월급 좀도둑 계산기</Link>
            에 월급을 넣어 보세요. 지금 이 순간 쌓이는 월급을 실시간으로 보여 주고, 같은 방식으로 세금까지 뗀 명세서를
            만들어 줍니다. 오늘 오후 회의가 얼마짜리인지 궁금하다면 <Link href="/meeting-cost">회의 비용 계산기</Link>
            가 영수증을 뽑아 드립니다.
          </p>
        </section>
      </article>

      <section className="guide policy calc-faq" aria-labelledby="guide-faq">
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

      <ToolLinks exclude="/salary-table" />

      <GuideExtras path="/salary-table" />

      <p className="landing-footer">
        표의 숫자는 재미로 보는 어림값이며 실제 급여나 세금과는 다를 수 있습니다. 자세한 기준과 면책 사항은{" "}
        <Link href="/terms">이용약관</Link>에서 확인할 수 있습니다.
      </p>
    </>
  );
}
