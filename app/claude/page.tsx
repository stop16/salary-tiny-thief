"use client";

import { useEffect, useRef } from "react";
import { bindScreenControls, readScreenParams } from "@/lib/fake-screens/controls";
import { createTerminal } from "./terminal";
import { startStealTracker } from "@/lib/steal-log";

export default function ClaudeCodeScreen() {
  // 월급 좀도둑 계산기용 사용 시간 기록 (화면에는 아무 표시 없음)
  useEffect(() => startStealTracker("claude"), []);

  const scrollRef = useRef<HTMLDivElement>(null);
  const spinnerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const scroll = scrollRef.current;
    const spinner = spinnerRef.current;
    const input = inputRef.current;
    if (!scroll || !spinner || !input) return;

    const { topic, act, speed } = readScreenParams(window.location.search);
    const terminal = createTerminal({ scroll, spinner, input }, { topic, speed });
    terminal.start(act);
    const unbind = bindScreenControls(terminal.step);

    return () => {
      terminal.dispose();
      unbind();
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
