import type { Metadata } from "next";
import Link from "next/link";
import { LOOT } from "@/lib/loot";
import { EMPLOYER_RATES, RATES } from "@/lib/payslip";
import { post as meetingsPost } from "@/lib/posts/meetings";
import { DEFAULT_MONTHLY_HOURS, formatWon, minimumWage } from "@/lib/steal-log";
import { GuideExtras } from "../_components/guide-extras";
import { ToolLinks } from "../_components/tool-links";
import { MeetingCalculator } from "./meeting-calculator";

export const metadata: Metadata = {
  title: "회의 비용 계산기 - 이 회의는 치킨 몇 마리인가",
  description:
    "참석 인원, 회의 시간, 평균 월급을 넣으면 회의 한 번에 들어간 인건비와 1분당 비용을 계산해 회의 영수증으로 뽑아 줍니다. 회의 시작 버튼을 누르면 비용이 1초마다 올라가고, 그 돈이면 치킨 몇 마리인지도 알려 줍니다.",
  alternates: { canonical: "/meeting-cost" },
};

// ── 본문 예시: 모두 계산기와 같은 식으로 구한 값입니다 ──

const HOURS = DEFAULT_MONTHLY_HOURS;
const CHICKEN = LOOT.find((item) => item.name === "치킨")!;
const WAGE = minimumWage();
/** 사람 수 × 분 × 월급으로 회의 비용(세전) */
const cost = (people: number, minutes: number, monthly: number) => (monthly / (HOURS * 60)) * minutes * people;
const chickens = (won: number) => (Math.floor((won / CHICKEN.price) * 10) / 10).toLocaleString("ko-KR");

const MIN_MEETING = cost(5, 60, WAGE.hourly * HOURS);
const TEAM_MEETING = cost(8, 60, 4_000_000);
// 매주 한 번 하는 회의의 한 달 비용: 한 달 평균 주 수는 365일 ÷ 7일 ÷ 12개월 ≈ 4.345주
const WEEKS_PER_MONTH = 365 / 7 / 12;
const WEEKLY_MONTHLY = TEAM_MEETING * WEEKS_PER_MONTH;
const EMPLOYER_RATE =
  EMPLOYER_RATES.pension + EMPLOYER_RATES.health * (1 + RATES.longTermCare) + EMPLOYER_RATES.employment;
const meetingsHref = `/blog/${meetingsPost.slug}`;

const faqs = [
  {
    q: "회의 비용은 어떻게 계산하나요?",
    a: `참석자 평균 월급(세전)을 한 달 근무시간 ${HOURS}시간으로 나눠 1인 시급을 구하고, 참석 인원과 회의 시간을 곱합니다. 월 400만 원을 받는 8명이 1시간 회의를 하면 약 ${formatWon(TEAM_MEETING)}입니다. 소수점 아래는 표시할 때만 반올림합니다.`,
  },
  {
    q: "평균 월급은 꼭 정확해야 하나요?",
    a: "아니요. 참석자 월급을 하나하나 알기는 어렵고, 알아서도 곤란합니다. 직급이 섞인 회의라면 대략 가운데쯤 되는 월급을 넣으면 충분합니다. 처음에는 월급 좀도둑 계산기에 저장한 내 월급이, 저장한 적이 없다면 올해 최저시급 기준 월급이 들어가 있습니다.",
  },
  {
    q: "회의 시작 버튼은 무엇인가요?",
    a: "누르는 순간부터 지금까지 흐른 시간으로 비용을 1초마다 다시 계산하는 미터기입니다. 잠깐 멈췄다가 이어서 잴 수 있고, 영수증에서는 예정 시간과 실제 진행 시간 중 하나를 골라 볼 수 있습니다. 탭을 닫거나 새로고침하면 처음으로 돌아갑니다.",
  },
  {
    q: "사업주 부담 4대 보험은 왜 따로 보여 주나요?",
    a: `회사는 월급 말고도 국민연금, 건강보험, 장기요양보험, 고용보험의 사업주 몫을 냅니다. 이 계산기에 있는 요율로는 월급의 약 ${(EMPLOYER_RATE * 100).toFixed(2)}%이고, 업종마다 다른 산재보험은 빠져 있습니다. 합계는 참석자가 받는 세전 월급 기준으로 두고, 회사가 실제로 쓴 돈은 영수증 아래에 참고로만 적었습니다.`,
  },
  {
    q: "입력한 값은 어디에 저장되나요?",
    a: "이 페이지에서 바꾼 인원, 시간, 평균 월급은 저장하지 않습니다. 브라우저 화면 안에서만 계산하고 서버로 보내지 않으며, 페이지를 닫으면 사라집니다. 기본값으로 쓰는 내 월급은 월급 좀도둑 계산기에서 저장한 값을 이 브라우저에서 읽어 오기만 합니다.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function MeetingCostPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <header className="hero calc-header">
        <p className="docno">
          <span>내부 감사 리포트 #0001</span>
          <span>무의미한 미팅 비용 청구서</span>
        </p>
        <div>
          <h1 className="guide-title">회의 비용 계산기</h1>
          <p className="hero-subtitle">
            회의실 문이 닫히고 첫 마디가 나오기도 전에 회사의 현금은 증발하기 시작합니다. 인원과 시간만 입력하면 이
            탁상공론이 치킨 몇 마리 값인지 감사 영수증을 즉시 발행합니다.
          </p>
        </div>
      </header>

      <MeetingCalculator />

      <article className="guide policy doc-sheet">
        <section>
          <h2>어떻게 계산하나요</h2>
          <p>
            식은 단순합니다. <strong>참석자 평균 월급 ÷ {HOURS}시간 × 참석 인원 × 회의 시간</strong>입니다.{" "}
            {HOURS}시간은 주 40시간 근무에 유급 주휴를 더한 한 달 소정근로시간으로, 최저임금 월 환산액을 구할 때 쓰는
            숫자와 같습니다. 월급을 이 시간으로 나누면 1인 시급이 나오고, 거기에 사람 수와 시간을 곱하면 그 회의에
            들어간 인건비가 됩니다.
          </p>
          <p>
            예를 들어 {WAGE.year}년 최저시급({formatWon(WAGE.hourly)})을 받는 다섯 명이 1시간 회의를 하면{" "}
            {formatWon(MIN_MEETING)}, 치킨 {chickens(MIN_MEETING)}마리입니다. 월 400만 원을 받는 여덟 명이 1시간
            회의를 하면 {formatWon(TEAM_MEETING)}, 치킨 {chickens(TEAM_MEETING)}마리입니다. 이 회의가 매주 열리면 한
            달(평균 {WEEKS_PER_MONTH.toFixed(3)}주)에 약 {formatWon(WEEKLY_MONTHLY)}이 회의실 안에서 쓰입니다.
          </p>
          <p>
            평균 월급 칸에는 처음에 <Link href="/salary-calculator">월급 좀도둑 계산기</Link>에 저장해 둔 내 월급이
            들어갑니다. 저장한 적이 없으면 올해 최저시급으로 계산한 월급이 들어갑니다. 연봉으로만 알고 있다면{" "}
            <Link href="/salary-table">연봉별 좀도둑 단가표</Link>에서 월 세전 금액을 찾아 넣으면 됩니다.
          </p>
        </section>

        <section>
          <h2>이 영수증에 없는 것</h2>
          <p>
            영수증의 합계는 참석자들이 회의 시간 동안 받는 <strong>세전 월급</strong>만 셉니다. 실제로 회사가 쓰는 돈은
            이보다 큽니다. 일부러 빼 둔 항목은 다음과 같습니다.
          </p>
          <ul>
            <li>
              <strong>사업주 부담 4대 보험.</strong> 회사는 월급과 별도로 국민연금, 건강보험, 장기요양보험, 고용보험의
              사업주 몫을 냅니다. 이 사이트의 요율로 월급의 약 {(EMPLOYER_RATE * 100).toFixed(2)}%이며, 영수증 아래에
              참고로 따로 적었습니다. 업종마다 다른 산재보험과 퇴직금 적립분은 넣지 않았습니다.
            </li>
            <li>
              <strong>준비와 정리 시간.</strong> 발표 자료를 만들고, 회의실을 잡고, 끝나고 회의록을 쓰는 시간은 회의
              시간에 들어가지 않습니다.
            </li>
            <li>
              <strong>흐름이 끊기는 비용.</strong> 오후 3시 회의 때문에 2시부터 아무것도 시작하지 못한 시간은 숫자로
              잡기 어려워 뺐습니다. 체감상으로는 이게 제일 비쌉니다.
            </li>
            <li>
              <strong>회의실, 전기, 탕비실 커피.</strong> 영수증에서는 0원으로 적었지만 공짜는 아닙니다.
            </li>
          </ul>
          <p>그래서 이 계산기의 숫자는 회의 비용의 바닥값에 가깝습니다. 회사가 실제로 쓰는 돈은 대개 이보다 큽니다.</p>
        </section>

        <section>
          <h2>회의가 제값을 할 때</h2>
          <p>
            비싸다고 해서 나쁜 회의는 아닙니다. 치킨 열 마리짜리 회의라도 그 자리에서 결정이 나고 다음 한 주의 헛수고를
            막았다면 남는 장사입니다. 반대로 치킨 두 마리짜리 회의라도 끝나고 나서 아무도 무엇이 정해졌는지 모른다면
            그대로 날린 돈입니다.
          </p>
          <p>회의를 열기 전에 다음 세 가지를 스스로 물어보면 대부분 판단이 섭니다.</p>
          <ol>
            <li>이 회의가 끝나면 무엇이 정해져 있어야 하는가. 한 문장으로 말할 수 없다면 아직 회의를 열 때가 아닙니다.</li>
            <li>꼭 같은 시간에 모여야 하는가. 공유만 하는 자리라면 문서나 메일로 충분할 때가 많습니다.</li>
            <li>이 사람이 꼭 있어야 하는가. 참석자 한 명을 줄이면 영수증 합계도 그만큼 줄어듭니다.</li>
          </ol>
          <p>
            회의 시간을 줄이는 구체적인 방법은 블로그 글 <Link href={meetingsHref}>{meetingsPost.title}</Link>에 정리해
            두었습니다. 이 계산기는 그 글을 팀장님께 보여 드릴 명분을 숫자로 만들어 드릴 뿐입니다. 보여 드릴지는 각자의
            판단에 맡깁니다.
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

      <ToolLinks exclude="/meeting-cost" />

      <GuideExtras path="/meeting-cost" />

      <p className="landing-footer">
        계산은 재미로 보는 어림값이며 실제 인건비와는 다를 수 있습니다. 자세한 기준과 면책 사항은{" "}
        <Link href="/terms">이용약관</Link>에서 확인할 수 있습니다.
      </p>
    </>
  );
}
