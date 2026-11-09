"use client";

import { useEffect, useRef } from "react";
import { bindScreenControls, readScreenParams } from "@/lib/fake-screens/controls";
import { createTerminal } from "./terminal";
import { startStealTracker } from "@/lib/steal-log";

export default function CodexScreen() {
  // 월급 좀도둑 계산기용 사용 시간 기록 (화면에는 아무 표시 없음)
  useEffect(() => startStealTracker("codex"), []);

  const scrollRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLSpanElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroll = scrollRef.current;
    const status = statusRef.current;
    const input = inputRef.current;
    const footer = footerRef.current;
    if (!scroll || !status || !input || !footer) return;

    const { topic, act, speed } = readScreenParams(window.location.search);
    const terminal = createTerminal({ scroll, status, input, footer }, { topic, speed });
    terminal.start(act);
    const unbind = bindScreenControls(terminal.step);

    return () => {
      terminal.dispose();
      unbind();
    };
  }, []);

  return (
    <main className="cx-screen">
      <div className="cx-log">
        <div ref={scrollRef} className="cx-scroll" />
      </div>
      <div ref={statusRef} className="cx-status" aria-live="off" />
      <div className="cx-composer">
        <span className="cx-chev">›</span> <span className="cx-caret" />
        <span ref={inputRef} />
      </div>
      <div ref={footerRef} className="cx-footer" />
    </main>
  );
}
