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

type Screen = {
  name: string;
  desc: string;
  icon: Icon;
  /** 소개 페이지 경로. 없으면 준비 중 */
  href?: string;
  /** 아이콘 배경 색 변형 */
  tone?: "windows" | "claude" | "excel";
};

const screens: Screen[] = [
  {
    name: "Windows 업데이트",
    desc: "37%에서 멈춘 채 꿈쩍도 않는 업데이트 화면입니다. 모니터에 띄워 두면 한동안 아무도 말을 걸지 않습니다.",
    icon: WindowsLogo,
    href: "/windows-update",
    tone: "windows",
  },
  {
    name: "Claude Code",
    desc: "코드를 열심히 고치던 AI가 과부하에 걸려 끝없이 기다리는 터미널입니다. AI한테 일 맡겨 놨다고 하면 그만입니다.",
    icon: Asterisk,
    href: "/claude-code",
    tone: "claude",
  },
  {
    name: "Excel",
    desc: "분기 매출 보고서가 '계산 중'에서 끝나지 않는 시트입니다. 보고서 돌려 놨다고 하면 다들 조용히 기다려 줍니다.",
    icon: MicrosoftExcelLogo,
    href: "/excel",
    tone: "excel",
  },
  { name: "Codex", desc: "재시도만 하다 하루가 가는 작업", icon: TerminalWindow },
  { name: "VS Code", desc: "'응답 없음'에서 돌아오지 않는 에디터", icon: Code },
  { name: "PowerPoint", desc: "저장하다 그대로 굳어 버린 발표 자료", icon: MicrosoftPowerpointLogo },
];

export default function Landing() {
  return (
    <>
      <header className="hero reveal">
        <h1 className="hero-title">월급 좀도둑</h1>
        <p className="hero-subtitle">당신의 월급은 루팡이라 부르기엔 너무 적습니다...</p>
      </header>

      <ul className="board">
        {screens.map(({ name, desc, icon: ScreenIcon, href, tone }, i) => {
          const body = (
            <>
              <span className={`feature-icon${tone ? ` feature-icon-${tone}` : ""}`}>
                <ScreenIcon size={26} weight={tone === "windows" || tone === "excel" ? "fill" : "bold"} />
              </span>
              <div className="feature-body">
                <h2 className="feature-name">{name}</h2>
                <p className="feature-desc">{desc}</p>
              </div>
              {href ? (
                <span className="feature-cta">
                  화면 띄우기
                  <ArrowUpRight size={16} weight="bold" />
                </span>
              ) : (
                <span className="feature-soon">준비 중</span>
              )}
            </>
          );
          return (
            <li key={name} className="reveal" style={{ animationDelay: `${80 + i * 40}ms` }}>
              {href ? (
                <Link href={href} className="feature glass">
                  {body}
                </Link>
              ) : (
                <div className="feature feature-upcoming glass" aria-disabled="true">
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <p className="landing-footer reveal" style={{ animationDelay: "360ms" }}>
        화면을 띄운 뒤 클릭하거나 F11을 누르면 전체 화면이 됩니다. 들켰을 때의 일은 각자 알아서.
      </p>
    </>
  );
}
