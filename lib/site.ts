import type { ScreenId } from "./steal-log";

export const SITE_URL = "https://www.salarytinythief.com";
export const SITE_NAME = "월급 좀도둑";
export const CONTACT_EMAIL = "whitelyjng1128@gmail.com";
export const SITE_DESCRIPTION =
  "비동기적 휴식 최적화 선도 기업 월급 좀도둑 홀딩스. Windows 업데이트, AI 터미널, Excel 계산 지연 솔루션을 무설치 클라우드로 즉시 배포합니다.";

// 사이트맵과 RSS에 노출할 페이지. 위장 화면(/win11update, /claude, /codex, /xlsx, /macosupdate)은 noindex라 넣지 않습니다.
/** 홈 화면 목록에 쓰는 위장 화면 정보. 아이콘은 app/(site)/_components/screen-icon.tsx에 있습니다. */
/** status는 홈 대장의 상태 칸에 들어가는 짧은 말입니다. */
type ScreenInfo = { id: ScreenId; name: string; tagline: string; status: string };

type Page = {
  path: string;
  title: string;
  description: string;
  published: string;
  updated?: string;
  /** 위장 화면 소개 페이지면 그 화면 정보. 없으면 계산기 같은 도구 페이지 */
  screen?: ScreenInfo;
};

export const pages: Page[] = [
  {
    path: "/windows-update",
    screen: { id: "win11update", name: "Windows 업데이트", tagline: "37%의 미학을 완성한 초안정형 무응답 시스템", status: "37%에서 영원히 숙성 중" },
    title: "가짜 윈도우 업데이트 화면 - 일하는 척 모니터에 띄워두기",
    description:
      "37%에서 멈춘 Windows 11 업데이트 화면을 브라우저 전체 화면으로 띄웁니다. 일하기 싫을 때, 자리를 비울 때 설치 없이 바로 쓰는 가짜 업데이트 화면.",
    published: "2026-09-28",
  },
  {
    path: "/claude-code",
    screen: { id: "claude", name: "Claude Code", tagline: "고급 인력이 AI에게 책임을 전가할 때 쓰는 엔터프라이즈 터미널", status: "529 과부하 명상 중" },
    title: "가짜 Claude Code 화면 - AI한테 일 시키는 척 모니터에 띄워두기",
    description:
      "Claude Code가 열심히 코드를 고치다 과부하로 끝없이 대기하는 터미널 화면을 브라우저 전체 화면으로 띄웁니다. 방향키로 장면을 넘길 수 있고, 설치 없이 바로 씁니다.",
    published: "2026-11-02",
  },
  {
    path: "/codex-cli",
    screen: { id: "codex", name: "Codex", tagline: "끊어진 네트워크를 탓하며 퇴근 시간까지 버티는 재연결 솔루션", status: "재연결 4/5 (희망 고문)" },
    title: "가짜 Codex 화면 - 재연결만 하다 하루가 가는 AI 터미널 띄워두기",
    description:
      "Codex CLI가 코드를 고치다 연결이 끊겨 재시도만 반복하는 터미널 화면을 브라우저 전체 화면으로 띄웁니다. 방향키로 장면을 넘길 수 있고, 설치 없이 바로 씁니다.",
    published: "2026-11-02",
  },
  {
    path: "/excel",
    screen: { id: "xlsx", name: "Excel", tagline: "결론은 내기 싫고 바쁜 척은 해야 할 때 여는 104만 행 보고서", status: "계산 중 61% (#BUSY!)" },
    title: "가짜 엑셀 계산 중 화면 - 보고서 돌리는 척 모니터에 띄워두기",
    description:
      "분기 매출 보고서가 '계산 중'에서 끝나지 않는 엑셀 화면을 브라우저 전체 화면으로 띄웁니다. 진행률이 오르다 멈추고 다시 처음부터 계산합니다. 설치 없이 바로 씁니다.",
    published: "2026-11-02",
  },
  {
    path: "/macos-update",
    screen: { id: "macosupdate", name: "macOS 업데이트", tagline: "도달할 듯 절대 도달하지 않는 품격 있는 진행 막대", status: "거의 다 됨 (영원히)" },
    title: "가짜 맥 업데이트 화면 - 일하는 척 맥북에 띄워두기",
    description:
      "검은 화면에 로고와 진행 막대만 있는 macOS 업데이트 설치 화면을 브라우저 전체 화면으로 띄웁니다. 막대는 천천히 차오르다 끝 바로 앞에서 멈춥니다. 설치 없이 바로 씁니다.",
    published: "2026-11-23",
  },
  {
    path: "/salary-calculator",
    title: "월급 좀도둑 계산기 - 지금 이 순간 훔치고 있는 월급 실시간 계산",
    description:
      "월급을 넣으면 초당 얼마를 받는지, 이 페이지를 연 뒤로 얼마를 벌었는지 실시간으로 올라갑니다. 가짜 화면을 띄워 둔 시간도 몰래 재서 좀도둑질한 월급을 4대 보험과 세금까지 뗀 명세서로 정산하고, 그 돈이면 치킨 몇 마리인지 알려 줍니다.",
    published: "2026-11-09",
    updated: "2026-11-23",
  },
  {
    path: "/salary-table",
    title: "연봉별 좀도둑 단가표 - 2026년 연봉 실수령액과 초당 월급 한눈에",
    description:
      "2026년 요율로 계산한 연봉 2,400만 원부터 1억 원까지의 월 세전, 4대 보험과 세금 공제액, 월 실수령액을 표 하나에 정리했습니다. 초당 단가, 화장실 10분, 회의 1시간의 값과 치킨 한 마리를 버는 데 걸리는 시간까지 함께 봅니다.",
    published: "2026-11-23",
  },
  {
    path: "/meeting-cost",
    title: "회의 비용 계산기 - 이 회의는 치킨 몇 마리인가",
    description:
      "참석 인원, 회의 시간, 평균 월급을 넣으면 회의 한 번에 들어간 인건비와 1분당 비용을 계산해 회의 영수증으로 뽑아 줍니다. 회의 시작 버튼을 누르면 비용이 1초마다 올라가고, 그 돈이면 치킨 몇 마리인지도 알려 줍니다.",
    published: "2026-11-23",
  },
];

/** 위장 화면 소개 페이지 목록. 새 화면은 위 pages에 screen을 붙여 추가하면 홈, 계산기, 내부 링크에 자동으로 나옵니다. */
export const screenPages = pages.filter((p): p is Page & { screen: ScreenInfo } => Boolean(p.screen));
