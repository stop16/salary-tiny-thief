import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, WindowsLogo } from "@phosphor-icons/react/dist/ssr";
import { GuideExtras } from "../_components/guide-extras";
import { StealSummary } from "../_components/steal-summary";

export const metadata: Metadata = {
  title: "가짜 윈도우 업데이트 화면 - 일하는 척 모니터에 띄워두기",
  description:
    "37%에서 멈춘 Windows 11 업데이트 화면을 브라우저 전체 화면으로 띄웁니다. 일하기 싫을 때, 자리를 비울 때 설치 없이 바로 쓰는 가짜 업데이트 화면.",
  alternates: { canonical: "/windows-update" },
};

const steps = [
  "아래 '화면 띄우기' 버튼을 누릅니다.",
  "화면을 한 번 클릭하거나 F11을 누르면 전체 화면이 됩니다. 주소창과 작업 표시줄이 사라집니다.",
  "마우스를 화면 밖으로 치워 두면 끝입니다. 다시 클릭하거나 F11을 누르면 원래대로 돌아옵니다.",
];

const faqs = [
  {
    q: "진짜 업데이트가 설치되나요?",
    a: "아니요. 브라우저에 그린 그림일 뿐이라 컴퓨터에는 아무것도 설치되거나 바뀌지 않습니다. 탭을 닫으면 그대로 사라집니다. Microsoft와는 관계없는 패러디 화면입니다.",
  },
  {
    q: "전체 화면은 어떻게 끄나요?",
    a: "화면을 다시 클릭하거나 F11 또는 Esc를 누르면 원래 창으로 돌아옵니다. 그다음 탭을 닫으면 됩니다.",
  },
  {
    q: "맥에서도 쓸 수 있나요?",
    a: "네. 맥에서는 화면을 클릭하면 전체 화면이 켜지고 꺼집니다. 화면 모양은 Windows 11 그대로라, 맥 사용자라면 오히려 수상해 보일 수 있습니다.",
  },
  {
    q: "띄워 두면 모니터가 꺼지지 않나요?",
    a: "이 화면은 절전을 막지 않습니다. 오래 띄워 두려면 운영체제의 화면 끄기·절전 시간을 늘려 두세요. 업데이트 중인데 모니터가 꺼지면 꽤 어색합니다.",
  },
  {
    q: "오른쪽 클릭이 안 되는데 고장인가요?",
    a: "일부러 막아 두었습니다. 진짜 업데이트 화면에는 오른쪽 클릭 메뉴가 뜨지 않기 때문입니다. 탭을 닫으면 원래대로 쓸 수 있습니다.",
  },
  {
    q: "개인정보가 저장되나요?",
    a: "화면은 아무것도 입력받지 않습니다. 월급 좀도둑 계산기를 위해 화면을 띄워 둔 시간만 이 브라우저에 기록하며, 서버로 보내지 않습니다. 사이트 전체의 쿠키와 광고에 관한 내용은 개인정보처리방침에 정리해 두었습니다.",
  },
];

export default function WindowsUpdateGuide() {
  return (
    <>
      <Link href="/" className="guide-back reveal">
        <ArrowLeft size={16} weight="bold" />
        월급 좀도둑
      </Link>

      <header className="hero reveal" style={{ animationDelay: "40ms" }}>
        <span className="feature-icon">
          <WindowsLogo size={26} weight="fill" />
        </span>
        <h1 className="guide-title">가짜 윈도우 업데이트 화면</h1>
        <p className="hero-subtitle">
          일하기 싫은 날, 모니터에 띄워 두기만 하면 되는 Windows 11 업데이트 화면입니다. 진행률은 37%에서 절대 움직이지
          않습니다. 설치도, 회원가입도 필요 없습니다.
        </p>
      </header>

      <section className="guide glass reveal" style={{ animationDelay: "120ms" }} aria-labelledby="guide-steps">
        <h2 id="guide-steps" className="queue-title">사용 방법</h2>
        <ol className="guide-steps">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <Link href="/win11update" className="feature-cta guide-launch">
          화면 띄우기
          <ArrowUpRight size={16} weight="bold" />
        </Link>
      </section>

      <StealSummary screen="win11update" />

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

      <GuideExtras path="/windows-update" />

      <p className="landing-footer reveal" style={{ animationDelay: "200ms" }}>
        화면을 띄우면 브라우저 탭 제목도 &lsquo;Windows 업데이트&rsquo;로 바뀝니다. 들켰을 때의 일은 각자 알아서.
      </p>
    </>
  );
}
