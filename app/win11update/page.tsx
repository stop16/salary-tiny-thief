"use client";

import { useEffect } from "react";

const DOT_COUNT = 5;

export default function Home() {
  useEffect(() => {
    // F11: 브라우저 기본 전체화면 대신 Fullscreen API로 전환/해제
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "F11") return;
      event.preventDefault();
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      } else {
        document.documentElement.requestFullscreen?.({ navigationUI: "hide" }).catch(() => {});
      }
    };
    const blockContextMenu = (event: MouseEvent) => event.preventDefault();

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("contextmenu", blockContextMenu);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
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
