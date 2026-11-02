import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Asterisk } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "가짜 Claude Code 화면 - AI한테 일 시키는 척 모니터에 띄워두기",
  description:
    "Claude Code가 열심히 코드를 고치다 과부하로 끝없이 대기하는 터미널 화면을 브라우저 전체 화면으로 띄웁니다. 방향키로 장면을 넘길 수 있고, 설치 없이 바로 씁니다.",
};

const steps = [
  "아래 '화면 띄우기' 버튼을 누릅니다.",
  "F11을 눌러 전체 화면으로 바꿉니다. 주소창과 작업 표시줄이 사라집니다.",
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
    a: "대시보드 버그 수정, 인증 마이그레이션, 레거시 결제 코드 리팩토링, 아키텍처 다이어그램 작성 중 하나가 띄울 때마다 무작위로 나옵니다. 특정 주제로 고정하려면 주소 끝에 ?topic=1부터 ?topic=4까지 붙이면 됩니다.",
  },
  {
    q: "장면은 어떻게 넘기나요?",
    a: "→ 또는 ↓ 키는 다음 장면, ← 또는 ↑ 키는 이전 장면입니다. 넘긴 장면 앞의 출력은 한꺼번에 채워지고, 대기 시간도 그만큼 기다린 것처럼 맞춰집니다. 위의 막 목록에서 '여기부터'를 누르면 처음부터 그 장면으로 띄울 수도 있습니다.",
  },
  {
    q: "전체 화면은 어떻게 끄나요?",
    a: "F11을 한 번 더 누르거나 Esc를 누르면 원래 창으로 돌아옵니다. 맥은 Control + Command + F로 켜고 끕니다.",
  },
  {
    q: "띄워 두면 모니터가 꺼지지 않나요?",
    a: "이 화면은 절전을 막지 않습니다. 오래 띄워 두려면 운영체제의 화면 끄기·절전 시간을 늘려 두세요. AI가 일하는 중인데 모니터가 꺼지면 꽤 어색합니다.",
  },
  {
    q: "개인정보가 저장되나요?",
    a: "화면은 아무것도 입력받거나 저장하지 않습니다. 사이트 전체의 쿠키와 광고에 관한 내용은 개인정보처리방침에 정리해 두었습니다.",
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

      <section className="guide glass reveal" style={{ animationDelay: "120ms" }} aria-labelledby="guide-steps">
        <h2 id="guide-steps" className="queue-title">사용 방법</h2>
        <ol className="guide-steps">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <Link href="/claude" className="feature-cta guide-launch">
          화면 띄우기
          <ArrowUpRight size={16} weight="bold" />
        </Link>
      </section>

      <section className="guide policy glass reveal" style={{ animationDelay: "160ms" }} aria-labelledby="guide-acts">
        <h2 id="guide-acts" className="queue-title">화면은 이렇게 흘러갑니다</h2>
        <dl className="faq">
          {acts.map(({ name, desc }, i) => (
            <div key={name} className="act-row">
              <dt>
                {i}막 · {name}
              </dt>
              <dd>{desc}</dd>
              <dd className="act-launch-cell">
                <Link href={`/claude?act=${i}`} className="act-launch" aria-label={`${i}막 ${name}부터 화면 띄우기`}>
                  여기부터
                  <ArrowUpRight size={14} weight="bold" />
                </Link>
              </dd>
            </div>
          ))}
        </dl>
      </section>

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

      <p className="landing-footer reveal" style={{ animationDelay: "240ms" }}>
        화면을 띄우면 브라우저 탭 제목도 &lsquo;claude&rsquo;로 바뀝니다. 들켰을 때의 일은 각자 알아서.
      </p>
    </>
  );
}
