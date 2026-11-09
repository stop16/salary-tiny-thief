import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, TerminalWindow } from "@phosphor-icons/react/dist/ssr";
import { GuideExtras } from "../_components/guide-extras";
import { StealSummary } from "../_components/steal-summary";
import ScreenLauncher from "../_components/screen-launcher";

export const metadata: Metadata = {
  title: "가짜 Codex 화면 - 재연결만 하다 하루가 가는 AI 터미널 띄워두기",
  description:
    "Codex CLI가 코드를 고치다 연결이 끊겨 재시도만 반복하는 터미널 화면을 브라우저 전체 화면으로 띄웁니다. 방향키로 장면을 넘길 수 있고, 설치 없이 바로 씁니다.",
  alternates: { canonical: "/codex-cli" },
};

const steps = [
  "아래에서 시나리오를 고르고 '화면 띄우기' 버튼을 누릅니다. 고르지 않으면 무작위로 나옵니다.",
  "화면을 한 번 클릭하거나 F11을 누르면 전체 화면이 됩니다. 주소창과 작업 표시줄이 사라집니다.",
  "그대로 두면 Codex가 코드를 살피고, 고치고, 테스트를 돌리다가 연결이 끊겨 재연결만 반복합니다.",
  "기다릴 시간이 없다면 → 키로 다음 장면, ← 키로 이전 장면으로 넘길 수 있습니다. 화면에는 아무 표시도 나지 않습니다.",
];

const acts = [
  { name: "시작", desc: "OpenAI Codex 헤더와 깜빡이는 입력창. 약 10초." },
  { name: "착수", desc: "요청을 타이핑하고, 코드베이스를 훑고, 계획(Plan)을 세웁니다. 약 1분." },
  { name: "작업", desc: "파일 탐색, 코드 diff, 테스트 실패와 수정이 이어지며 화면이 밀려 올라가고 남은 컨텍스트가 줄어듭니다. 약 7분." },
  { name: "끊김", desc: "Reconnecting... 5/5까지 버티다 끝내 연결이 끊기고, '계속해줘'로 겨우 이어 갑니다. 약 4분." },
  { name: "무한 대기", desc: "마지막 명령이 'Running'인 채로 멈춥니다. 경과 시간만 영원히 올라갑니다." },
];

const faqs = [
  {
    q: "진짜 Codex가 실행되나요?",
    a: "아니요. 미리 짜 둔 장면을 브라우저에 그릴 뿐입니다. 컴퓨터의 파일이나 계정에는 아무것도 하지 않고, AI 사용량도 들지 않습니다. OpenAI와는 관계없는 패러디 화면입니다.",
  },
  {
    q: "Claude Code 화면과 뭐가 다른가요?",
    a: "하는 일(시나리오)은 같지만 화면 모양이 Codex CLI 그대로입니다. 그리고 과부하로 기다리는 대신, 연결이 끊겨 재연결을 다섯 번씩 시도하다 실패하는 쪽으로 버벅입니다. 쓰는 도구에 맞춰 고르면 됩니다.",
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
    q: "개인정보가 저장되나요?",
    a: "화면은 아무것도 입력받지 않습니다. 월급 좀도둑 계산기를 위해 화면을 띄워 둔 시간만 이 브라우저에 기록하며, 서버로 보내지 않습니다. 사이트 전체의 쿠키와 광고에 관한 내용은 개인정보처리방침에 정리해 두었습니다.",
  },
];

export default function CodexGuide() {
  return (
    <>
      <Link href="/" className="guide-back reveal">
        <ArrowLeft size={16} weight="bold" />
        월급 좀도둑
      </Link>

      <header className="hero reveal" style={{ animationDelay: "40ms" }}>
        <span className="feature-icon feature-icon-codex">
          <TerminalWindow size={26} weight="bold" />
        </span>
        <h1 className="guide-title">가짜 Codex 화면</h1>
        <p className="hero-subtitle">
          &lsquo;지금 Codex가 돌리는 중이라서요&rsquo;라는 말이 통하는 화면입니다. 코드를 고치던 Codex가 연결이 끊겨
          재연결만 반복하다 끝없이 기다립니다. 설치도, 회원가입도 필요 없습니다.
        </p>
      </header>

      <ScreenLauncher screenPath="/codex" steps={steps} acts={acts} />

      <StealSummary screen="codex" />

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

      <GuideExtras path="/codex-cli" />

      <p className="landing-footer reveal" style={{ animationDelay: "240ms" }}>
        화면을 띄우면 브라우저 탭 제목도 &lsquo;codex&rsquo;로 바뀝니다. 들켰을 때의 일은 각자 알아서.
      </p>
    </>
  );
}
