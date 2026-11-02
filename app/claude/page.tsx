"use client";

import { useEffect, useRef } from "react";
import { createTerminal, pickTopic } from "./terminal";

const STEP_KEYS: Record<string, 1 | -1> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

export default function ClaudeCodeScreen() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const spinnerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const scroll = scrollRef.current;
    const spinner = spinnerRef.current;
    const input = inputRef.current;
    if (!scroll || !spinner || !input) return;

    // ?topic=1~4로 주제 고정(없으면 랜덤), ?act=0~4로 시작 막 지정, ?speed=10으로 배속 확인
    const params = new URLSearchParams(window.location.search);
    const terminal = createTerminal(
      { scroll, spinner, input },
      { topic: pickTopic(params.get("topic")), speed: Math.max(1, Number(params.get("speed")) || 1) },
    );
    terminal.start(Number(params.get("act") ?? 0));

    // 전체 화면 전환/해제: F11과 클릭 모두 Fullscreen API로 처리
    const toggleFullscreen = () => {
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      } else {
        document.documentElement.requestFullscreen?.({ navigationUI: "hide" }).catch(() => {});
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "F11") {
        event.preventDefault();
        toggleFullscreen();
        return;
      }
      // 방향키: 화면에 아무 표시 없이 막을 앞뒤로 넘긴다
      const dir = STEP_KEYS[event.key];
      if (!dir) return;
      event.preventDefault();
      terminal.step(dir);
    };
    const blockContextMenu = (event: MouseEvent) => event.preventDefault();

    // 왼쪽 클릭으로만 전환 (가운데·오른쪽 클릭은 무시)
    const handleClick = (event: MouseEvent) => {
      if (event.button === 0) toggleFullscreen();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("click", handleClick);
    window.addEventListener("contextmenu", blockContextMenu);
    return () => {
      terminal.dispose();
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("contextmenu", blockContextMenu);
    };
  }, []);

  return (
    <main className="cc-screen">
      <div className="cc-log">
        <div ref={scrollRef} className="cc-scroll" />
      </div>
      <div ref={spinnerRef} className="cc-spinner" aria-live="off" />
      <div className="cc-prompt">
        <span className="cc-dim">&gt;</span> <span className="cc-caret" />
        <span ref={inputRef} />
      </div>
      <div className="cc-hints">
        <span>? for shortcuts</span>
        <span>
          ⏵⏵ accept edits on <span className="cc-faint">(shift+tab to cycle)</span>
        </span>
      </div>
    </main>
  );
}
