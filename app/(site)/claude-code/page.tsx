import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Asterisk } from "@phosphor-icons/react/dist/ssr";
import { GuideExtras } from "../_components/guide-extras";
import { StealSummary } from "../_components/steal-summary";
import ScreenLauncher from "../_components/screen-launcher";

export const metadata: Metadata = {
  title: "가짜 Claude Code 화면 - AI한테 일 시키는 척 모니터에 띄워두기",
  description:
    "Claude Code가 열심히 코드를 고치다 과부하로 끝없이 대기하는 터미널 화면을 브라우저 전체 화면으로 띄웁니다. 방향키로 장면을 넘길 수 있고, 설치 없이 바로 씁니다.",
  alternates: { canonical: "/claude-code" },
};

const steps = [
  "아래에서 시나리오를 고르고 '화면 띄우기' 버튼을 누릅니다. 고르지 않으면 무작위로 나옵니다.",
  "화면을 한 번 클릭하거나 F11을 누르면 전체 화면이 됩니다. 주소창과 작업 표시줄이 사라집니다.",
  "그대로 두면 Claude Code가 파일을 읽고, 코드를 고치고, 테스트를 돌리다가 과부하에 걸려 하염없이 기다립니다.",
  "기다릴 시간이 없다면 → 키로 다음 장면, ← 키로 이전 장면으로 넘길 수 있습니다. 화면에는 아무 표시도 나지 않습니다.",
];

const acts = [
  { name: "시작", desc: "시작 화면과 깜빡이는 입력창. 약 10초." },
  { name: "착수", desc: "요청을 타이핑하고, 코드베이스를 조사하고, 할 일 목록을 세웁니다. 약 1분." },
  { name: "작업", desc: "파일 읽기, 검색, 코드 diff, 테스트 실패와 수정이 이어지며 화면이 계속 밀려 올라갑니다. 약 7분." },
  { name: "버벅임", desc: "과부하(529) 재시도가 몇 번 끼었다가 회복하고, 마지막 검증 단계에 들어갑니다. 약 3분." },
  { name: "무한 대기", desc: "마지막 명령이 '실행 중'인 채로 멈춥니다. 경과 시간만 영원히 올라갑니다." },
];

const faqs = [
  {
    q: "진짜 Claude Code가 실행되나요?",
    a: "아니요. 미리 짜 둔 장면을 브라우저에 그릴 뿐입니다. 컴퓨터의 파일이나 계정에는 아무것도 하지 않고, AI 사용량도 들지 않습니다. Anthropic과는 관계없는 패러디 화면입니다.",
  },
  {
    q: "어떤 작업을 하는 척하나요?",
    a: "대시보드 버그 수정, 인증 마이그레이션, 레거시 결제 코드 리팩토링, 아키텍처 다이어그램 작성 중에서 고를 수 있습니다. '랜덤'으로 두면 띄울 때마다 무작위로 나옵니다.",
  },
  {
    q: "장면은 어떻게 넘기나요?",
    a: "→ 또는 ↓ 키는 다음 장면, ← 또는 ↑ 키는 이전 장면입니다. 넘긴 장면 앞의 출력은 한꺼번에 채워지고, 대기 시간도 그만큼 기다린 것처럼 맞춰집니다. 위의 막 목록에서 '여기부터'를 누르면 처음부터 그 장면으로 띄울 수도 있습니다.",
  },
  {
    q: "전체 화면은 어떻게 끄나요?",
    a: "화면을 다시 클릭하거나 F11 또는 Esc를 누르면 원래 창으로 돌아옵니다. 맥에서 F11이 안 먹히면 클릭으로 켜고 끄면 됩니다.",
  },
  {
    q: "띄워 두면 모니터가 꺼지지 않나요?",
    a: "이 화면은 절전을 막지 않습니다. 오래 띄워 두려면 운영체제의 화면 끄기·절전 시간을 늘려 두세요. AI가 일하는 중인데 모니터가 꺼지면 꽤 어색합니다.",
  },
  {
    q: "개인정보가 저장되나요?",
    a: "화면은 아무것도 입력받지 않습니다. 월급 좀도둑 계산기를 위해 화면을 띄워 둔 시간만 이 브라우저에 기록하며, 서버로 보내지 않습니다. 사이트 전체의 쿠키와 광고에 관한 내용은 개인정보처리방침에 정리해 두었습니다.",
  },
];

export default function ClaudeCodeGuide() {
  return (
    <>
      <Link href="/" className="guide-back reveal">
        <ArrowLeft size={16} weight="bold" />
        월급 좀도둑
      </Link>

      <header className="hero reveal" style={{ animationDelay: "40ms" }}>
        <span className="feature-icon feature-icon-claude">
          <Asterisk size={26} weight="bold" />
        </span>
        <h1 className="guide-title">가짜 Claude Code 화면</h1>
        <p className="hero-subtitle">
          AI에게 일을 맡겨 두고 기다리는 중이라면, 아무도 재촉하지 않습니다. 열심히 코드를 고치던 Claude Code가 과부하에
          걸려 끝없이 대기하는 터미널 화면입니다. 설치도, 회원가입도 필요 없습니다.
        </p>
      </header>

      <ScreenLauncher screenPath="/claude" steps={steps} acts={acts} />

      <StealSummary screen="claude" />

      <section className="guide policy glass reveal" style={{ animationDelay: "200ms" }} aria-labelledby="guide-faq">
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

      <GuideExtras path="/claude-code" />

      <p className="landing-footer reveal" style={{ animationDelay: "240ms" }}>
        화면을 띄우면 브라우저 탭 제목도 &lsquo;claude&rsquo;로 바뀝니다. 들켰을 때의 일은 각자 알아서.
      </p>
    </>
  );
}
