import Link from "next/link";
import type { Icon } from "@phosphor-icons/react";
import {
  ArrowUpRight,
  Asterisk,
  Code,
  MicrosoftExcelLogo,
  MicrosoftPowerpointLogo,
  TerminalWindow,
  WindowsLogo,
} from "@phosphor-icons/react/dist/ssr";

type Upcoming = {
  name: string;
  desc: string;
  icon: Icon;
};

const upcoming: Upcoming[] = [
  { name: "Codex", desc: "재시도만 하다 하루가 가는 작업", icon: TerminalWindow },
  { name: "VS Code", desc: "'응답 없음'에서 돌아오지 않는 에디터", icon: Code },
  { name: "Excel", desc: "계산 중에서 넘어가지 않는 시트", icon: MicrosoftExcelLogo },
  { name: "PowerPoint", desc: "저장하다 그대로 굳어 버린 발표 자료", icon: MicrosoftPowerpointLogo },
];

export default function Landing() {
  return (
    <>
      <header className="hero reveal">
        <h1 className="hero-title">월급 좀도둑</h1>
        <p className="hero-subtitle">당신의 월급은 루팡이라 부르기엔 너무 적습니다...</p>
      </header>

      <div className="board">
        <Link href="/windows-update" className="feature glass reveal" style={{ animationDelay: "80ms" }}>
          <span className="feature-icon">
            <WindowsLogo size={26} weight="fill" />
          </span>
          <div className="feature-body">
            <h2 className="feature-name">Windows 업데이트</h2>
            <p className="feature-desc">
              37%에서 멈춘 채 꿈쩍도 않는 업데이트 화면입니다. 모니터에 띄워 두면 한동안 아무도 말을 걸지 않습니다.
            </p>
          </div>
          <span className="feature-cta">
            화면 띄우기
            <ArrowUpRight size={16} weight="bold" />
          </span>
        </Link>

        <Link href="/claude-code" className="feature glass reveal" style={{ animationDelay: "120ms" }}>
          <span className="feature-icon feature-icon-claude">
            <Asterisk size={26} weight="bold" />
          </span>
          <div className="feature-body">
            <h2 className="feature-name">Claude Code</h2>
            <p className="feature-desc">
              코드를 열심히 고치던 AI가 과부하에 걸려 끝없이 기다리는 터미널입니다. AI한테 일 맡겨 놨다고 하면 그만입니다.
            </p>
          </div>
          <span className="feature-cta">
            화면 띄우기
            <ArrowUpRight size={16} weight="bold" />
          </span>
        </Link>

        <section className="queue glass reveal" style={{ animationDelay: "160ms" }} aria-labelledby="queue-title">
          <h2 id="queue-title" className="queue-title">준비 중인 화면</h2>
          <ul className="queue-list">
            {upcoming.map(({ name, desc, icon: ItemIcon }) => (
              <li key={name} className="queue-item">
                <span className="queue-icon">
                  <ItemIcon size={18} weight="regular" />
                </span>
                <span>
                  <span className="queue-name">{name}</span>
                  <span className="queue-desc">{desc}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <p className="landing-footer reveal" style={{ animationDelay: "240ms" }}>
        화면을 띄운 뒤 F11을 누르면 전체 화면이 됩니다. 들켰을 때의 일은 각자 알아서.
      </p>
    </>
  );
}
