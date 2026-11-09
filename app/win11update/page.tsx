"use client";

import { useEffect } from "react";
import { startStealTracker } from "@/lib/steal-log";

const DOT_COUNT = 5;

export default function Home() {
  // 월급 좀도둑 계산기용 사용 시간 기록 (화면에는 아무 표시 없음)
  useEffect(() => startStealTracker("win11update"), []);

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
    // 왼쪽 클릭으로만 전환 (가운데·오른쪽 클릭은 무시)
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

  return (
    <main className="update-screen">
      <div className="spinner" role="progressbar" aria-valuenow={37} aria-valuemin={0} aria-valuemax={100}>
        {Array.from({ length: DOT_COUNT }, (_, index) => (
          <span className="spinner-dot" key={index} style={{ animationDelay: `${index * 0.24}s` }} />
        ))}
      </div>
      <div className="update-text">
        <p>업데이트 작업 중</p>
        <p>37%</p>
        <p>컴퓨터를 계속 켜 두세요.</p>
      </div>
    </main>
  );
}
