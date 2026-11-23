/*
 * 막 구성 위장 화면(Claude Code, Codex) 공용: 주소 파라미터 읽기와 입력 처리
 */
import { TOPICS, type Topic } from "./scenarios";

export const LAST_ACT = 4;

/** ?topic=1~4 주제 고정(없으면 랜덤), ?act=0~4 시작 막, ?speed=10 배속(개발 확인용) */
export function readScreenParams(search: string): { topic: Topic; act: number; speed: number } {
  const params = new URLSearchParams(search);
  const topicNo = Number(params.get("topic"));
  const act = Number(params.get("act") ?? 0);
  return {
    topic: topicNo >= 1 && topicNo <= TOPICS.length ? TOPICS[topicNo - 1] : TOPICS[Math.floor(Math.random() * TOPICS.length)],
    act: Number.isInteger(act) && act >= 0 && act <= LAST_ACT ? act : 0,
    speed: Math.max(1, Number(params.get("speed")) || 1),
  };
}

const STEP_KEYS: Record<string, 1 | -1> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

function toggleFullscreen() {
  if (document.fullscreenElement) {
    document.exitFullscreen?.().catch(() => {});
  } else {
    document.documentElement.requestFullscreen?.({ navigationUI: "hide" }).catch(() => {});
  }
}

/**
 * F11 또는 왼쪽 클릭 → 전체 화면 전환/해제, 방향키 → 막 이동(화면에는 아무 표시 없음), 우클릭 메뉴 차단.
 * 정리 함수를 돌려줍니다.
 */
export function bindScreenControls(step: (dir: 1 | -1) => void) {
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "F11") {
      event.preventDefault();
      toggleFullscreen();
      return;
    }
    const dir = STEP_KEYS[event.key];
    if (!dir) return;
    event.preventDefault();
    step(dir);
  };
  const handleClick = (event: MouseEvent) => {
    if (event.button === 0) toggleFullscreen();
  };
  const blockContextMenu = (event: MouseEvent) => event.preventDefault();

  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("click", handleClick);
  window.addEventListener("contextmenu", blockContextMenu);
  return () => {
    window.removeEventListener("keydown", handleKeyDown);
    window.removeEventListener("click", handleClick);
    window.removeEventListener("contextmenu", blockContextMenu);
  };
}
