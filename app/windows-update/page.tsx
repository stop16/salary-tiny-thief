import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, WindowsLogo } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "가짜 윈도우 업데이트 화면 - 일하는 척 모니터에 띄워두기",
  description:
    "37%에서 멈춘 Windows 11 업데이트 화면을 브라우저 전체 화면으로 띄웁니다. 일하기 싫을 때, 자리를 비울 때 설치 없이 바로 쓰는 가짜 업데이트 화면.",
};

const steps = [
  "아래 '화면 띄우기' 버튼을 누릅니다.",
  "F11을 눌러 전체 화면으로 바꿉니다. 주소창과 작업 표시줄이 사라집니다.",
  "마우스를 화면 밖으로 치워 두면 끝입니다. 다시 F11을 누르면 원래대로 돌아옵니다.",
];

export default function WindowsUpdateGuide() {
  return (
    <main className="landing">
      <div className="backdrop" aria-hidden="true">
        <span className="blob blob-a" />
        <span className="blob blob-b" />
        <span className="blob blob-c" />
        <span className="grain" />
      </div>

      <div className="landing-inner">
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

        <p className="landing-footer reveal" style={{ animationDelay: "200ms" }}>
          화면을 띄우면 브라우저 탭 제목도 &lsquo;Windows 업데이트&rsquo;로 바뀝니다. 들켰을 때의 일은 각자 알아서.
        </p>
      </div>
    </main>
  );
}
