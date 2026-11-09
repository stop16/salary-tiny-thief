import type { ScreenId } from "./steal-log";

export const SITE_URL = "https://www.salarytinythief.com";
export const SITE_NAME = "월급 좀도둑";
export const CONTACT_EMAIL = "whitelyjng1128@gmail.com";
export const SITE_DESCRIPTION =
  "일하기 싫을 때 모니터에 띄워 두는 가짜 화면 모음. 멈춘 윈도우 업데이트처럼 일하는 척하기 좋은 화면을 설치 없이 브라우저에서 바로 띄우세요.";

// 사이트맵·RSS에 노출할 페이지. 위장 화면(/win11update, /claude, /codex, /xlsx)은 noindex라 넣지 않습니다.
/** 홈 화면 목록에 쓰는 위장 화면 정보. 아이콘은 app/(site)/_components/screen-icon.tsx에 있습니다. */
type ScreenInfo = { id: ScreenId; name: string; tagline: string };

type Page = {
  path: string;
  title: string;
  description: string;
  published: string;
  /** 위장 화면 소개 페이지면 그 화면 정보. 없으면 계산기 같은 도구 페이지 */
  screen?: ScreenInfo;
};

export const pages: Page[] = [
  {
    path: "/windows-update",
    screen: { id: "win11update", name: "Windows 업데이트", tagline: "37%에서 멈춘 채 꿈쩍도 않는 업데이트 화면" },
    title: "가짜 윈도우 업데이트 화면 - 일하는 척 모니터에 띄워두기",
    description:
      "37%에서 멈춘 Windows 11 업데이트 화면을 브라우저 전체 화면으로 띄웁니다. 일하기 싫을 때, 자리를 비울 때 설치 없이 바로 쓰는 가짜 업데이트 화면.",
    published: "2026-09-28",
  },
  {
    path: "/claude-code",
    screen: { id: "claude", name: "Claude Code", tagline: "과부하에 걸려 끝없이 기다리는 AI 터미널" },
    title: "가짜 Claude Code 화면 - AI한테 일 시키는 척 모니터에 띄워두기",
    description:
      "Claude Code가 열심히 코드를 고치다 과부하로 끝없이 대기하는 터미널 화면을 브라우저 전체 화면으로 띄웁니다. 방향키로 장면을 넘길 수 있고, 설치 없이 바로 씁니다.",
    published: "2026-11-02",
  },
  {
    path: "/codex-cli",
    screen: { id: "codex", name: "Codex", tagline: "연결이 끊겨 재연결만 반복하는 터미널" },
    title: "가짜 Codex 화면 - 재연결만 하다 하루가 가는 AI 터미널 띄워두기",
    description:
      "Codex CLI가 코드를 고치다 연결이 끊겨 재시도만 반복하는 터미널 화면을 브라우저 전체 화면으로 띄웁니다. 방향키로 장면을 넘길 수 있고, 설치 없이 바로 씁니다.",
    published: "2026-11-02",
  },
  {
    path: "/excel",
    screen: { id: "xlsx", name: "Excel", tagline: "'계산 중'에서 끝나지 않는 분기 매출 보고서" },
    title: "가짜 엑셀 계산 중 화면 - 보고서 돌리는 척 모니터에 띄워두기",
    description:
      "분기 매출 보고서가 '계산 중'에서 끝나지 않는 엑셀 화면을 브라우저 전체 화면으로 띄웁니다. 진행률이 오르다 멈추고 다시 처음부터 계산합니다. 설치 없이 바로 씁니다.",
    published: "2026-11-02",
  },
  {
    path: "/salary-calculator",
    title: "월급 좀도둑 계산기 - 지금 이 순간 훔치고 있는 월급 실시간 계산",
    description:
      "월급을 넣으면 초당 얼마를 받는지, 이 페이지를 연 뒤로 얼마를 벌었는지 실시간으로 올라갑니다. 가짜 화면을 띄워 둔 시간도 몰래 재서 지금까지 좀도둑질한 월급을 모아 보여 줍니다.",
    published: "2026-11-09",
  },
];

/** 위장 화면 소개 페이지 목록. 새 화면은 위 pages에 screen을 붙여 추가하면 홈·계산기·내부 링크에 자동으로 나옵니다. */
export const screenPages = pages.filter((p): p is Page & { screen: ScreenInfo } => Boolean(p.screen));
