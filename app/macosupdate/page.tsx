"use client";

import { useEffect, useState } from "react";
import { startStealTracker } from "@/lib/steal-log";

/** 처음 보이는 진행률과, 아무리 기다려도 넘지 못하는 진행률 */
const START = 0.06;
const LIMIT = 0.88;
/** 값이 클수록 천천히 찹니다. 5분에 절반쯤, 30분이면 사실상 LIMIT에 붙어 멈춥니다. */
const TIME_CONSTANT_SEC = 300;

/** 띄운 지 seconds초가 지났을 때의 진행률(0~1). 처음엔 눈에 띄게 차다가 LIMIT 앞에서 한없이 느려집니다. */
function progressAt(seconds: number) {
  return START + (LIMIT - START) * (1 - Math.exp(-seconds / TIME_CONSTANT_SEC));
}

export default function MacosUpdate() {
  const [progress, setProgress] = useState(START);

  // 월급 좀도둑 계산기용 사용 시간 기록 (화면에는 아무 표시 없음)
  useEffect(() => startStealTracker("macosupdate"), []);

  useEffect(() => {
    // 개발 확인용: ?speed=60 이면 60배 빨리 차고, ?t=300 이면 300초 지난 상태에서 시작합니다
    const params = new URLSearchParams(window.location.search);
    const speed = Math.max(1, Number(params.get("speed")) || 1);
    const offset = Math.max(0, Number(params.get("t")) || 0);
    const startedAt = performance.now();
    const tick = () => setProgress(progressAt(offset + ((performance.now() - startedAt) / 1000) * speed));
    const first = window.setTimeout(tick, 50);
    const timer = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    // 전체 화면 전환/해제: F11과 클릭 모두 Fullscreen API로 처리
    const toggleFullscreen = () => {
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      } else {
        document.documentElement.requestFullscreen?.({ navigationUI: "hide" }).catch(() => {});
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "F11") return;
      event.preventDefault();
      toggleFullscreen();
    };
    // 왼쪽 클릭으로만 전환 (가운데, 오른쪽 클릭은 무시)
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
  }, []);

  const percent = Math.round(progress * 100);

  return (
    <main className="mac-update-screen">
      <svg className="mac-logo" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
        />
      </svg>
      <div
        className="mac-progress"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="업데이트를 설치하는 중입니다."
      >
        <div className="mac-progress-fill" style={{ width: `${progress * 100}%` }} />
      </div>
    </main>
  );
}
