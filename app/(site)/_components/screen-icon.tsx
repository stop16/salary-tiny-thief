import type { Icon } from "@phosphor-icons/react";
import { AppleLogo, Asterisk, MicrosoftExcelLogo, TerminalWindow, WindowsLogo } from "@phosphor-icons/react/dist/ssr";
import type { ScreenId } from "@/lib/steal-log";

// 위장 화면별 아이콘과 배경 색. 새 화면을 추가하면 여기에도 한 줄 넣습니다.
const ICONS: Record<ScreenId, { glyph: Icon; tone: string; weight: "fill" | "bold" }> = {
  win11update: { glyph: WindowsLogo, tone: "", weight: "fill" },
  claude: { glyph: Asterisk, tone: "feature-icon-claude", weight: "bold" },
  codex: { glyph: TerminalWindow, tone: "feature-icon-codex", weight: "bold" },
  xlsx: { glyph: MicrosoftExcelLogo, tone: "feature-icon-excel", weight: "fill" },
  macosupdate: { glyph: AppleLogo, tone: "", weight: "fill" },
};

/** 화면 아이콘 타일. size는 타일 한 변(px)이고, 글리프는 그 절반 크기입니다. */
export function ScreenIcon({ id, size = 44, className = "" }: { id: ScreenId; size?: number; className?: string }) {
  const { glyph: Glyph, tone, weight } = ICONS[id];
  return (
    <span
      className={`feature-icon screen-icon ${tone} ${className}`}
      style={{ width: size, height: size, borderRadius: Math.round(size * 0.28) }}
      aria-hidden="true"
    >
      <Glyph size={Math.round(size / 2)} weight={weight} />
    </span>
  );
}
