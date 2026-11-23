"use client";

import { useEffect, useState } from "react";
import { Ribbon, RibbonTabs, SheetBar, TitleBar } from "./chrome";
import { Icon, IconSprite } from "./icons";
import { ACTIVE, COL_WIDTHS, COLS, FORMULA, ROW_COUNT, cellAt, doneRows, nextStep, rowClass } from "./sheet";
import { startStealTracker } from "@/lib/steal-log";

const ROW_NUMBERS = Array.from({ length: ROW_COUNT }, (_, i) => i + 1);
const ROW_HEADER_WIDTH = 36;
// table-layout: fixed는 표 전체 너비가 있어야 열 너비를 그대로 지킴
const TABLE_WIDTH = COL_WIDTHS.reduce((sum, w) => sum + w, ROW_HEADER_WIDTH);

export default function ExcelScreen() {
  // 월급 좀도둑 계산기용 사용 시간 기록 (화면에는 아무 표시 없음)
  useEffect(() => startStealTracker("xlsx"), []);

  const [progress, setProgress] = useState(0);

  // 진행률: 들쭉날쭉 오르다 37%에서 한참 멈추고, 99%에 닿으면 처음부터 다시 계산
  useEffect(() => {
    let current = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const next = nextStep(current);
      timer = setTimeout(() => {
        current = next.progress;
        setProgress(current);
        tick();
      }, next.wait);
    };
    tick();
    return () => clearTimeout(timer);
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

    // 계산이 오래 걸리는 척하는 동안 모니터가 꺼지지 않게 (지원 브라우저만, 탭이 다시 보이면 재요청)
    let wakeLock: WakeLockSentinel | undefined;
    const requestWakeLock = () => {
      if (document.visibilityState !== "visible") return;
      navigator.wakeLock
        ?.request("screen")
        .then((lock) => (wakeLock = lock))
        .catch(() => {});
    };
    requestWakeLock();

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("click", handleClick);
    window.addEventListener("contextmenu", blockContextMenu);
    document.addEventListener("visibilitychange", requestWakeLock);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("contextmenu", blockContextMenu);
      document.removeEventListener("visibilitychange", requestWakeLock);
      wakeLock?.release().catch(() => {});
    };
  }, []);

  const done = doneRows(progress);

  return (
    <main className="xl-screen">
      <IconSprite />
      <TitleBar />
      <RibbonTabs />
      <Ribbon />

      <div className="fbar">
        <div className="box namebox">
          <span>
            {ACTIVE.col}
            {ACTIVE.row}
          </span>
          <Icon name="chev" />
        </div>
        <Icon name="kebab" className="kebab" />
        <div className="box fxbox">
          <Icon name="xmark" />
          <Icon name="check" />
          <span className="fx">fx</span>
          <Icon name="chev" style={{ width: 10, height: 10, marginLeft: -8 }} />
        </div>
        <div className="box finput">
          <span>{FORMULA}</span>
          <Icon name="chev" />
        </div>
      </div>

      <div className="sheet-area">
        <div className="grid-wrap">
          <table style={{ width: TABLE_WIDTH }}>
            <colgroup>
              <col style={{ width: ROW_HEADER_WIDTH }} />
              {COL_WIDTHS.map((width, i) => (
                <col key={COLS[i]} style={{ width }} />
              ))}
            </colgroup>
            <thead>
              <tr>
                <th className="corner" />
                {COLS.map((col) => (
                  <th key={col} className={col === ACTIVE.col ? "sel" : undefined}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROW_NUMBERS.map((row) => (
                <tr key={row} className={rowClass(row)}>
                  <th className={row === ACTIVE.row ? "sel" : undefined}>{row}</th>
                  {COLS.map((col) => {
                    const cell = cellAt(col, row, done);
                    const active = col === ACTIVE.col && row === ACTIVE.row;
                    const className = [cell.className, active && "active"].filter(Boolean).join(" ");
                    return (
                      <td key={col} className={className || undefined}>
                        {cell.text}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="vscroll">
          <span className="tri-up" />
          <span className="thumb" />
        </div>
      </div>

      <SheetBar />

      <div className="status">
        <span>준비</span>
        <span className="acc">
          <Icon name="a11y" />
          접근성: 조사 필요
        </span>
        <span className="spacer" />
        <span className="calc">계산 중(8 스레드): {progress}%</span>
        <span>평균: #BUSY!&nbsp;&nbsp;&nbsp;개수: 1&nbsp;&nbsp;&nbsp;합계: #BUSY!</span>
        <span className="views">
          <span className="on">
            <Icon name="vnormal" />
          </span>
          <span>
            <Icon name="vpage" />
          </span>
          <span>
            <Icon name="vbreak" />
          </span>
        </span>
        <span className="zoom">
          −<span className="slider" />+ <span>100%</span>
        </span>
      </div>
    </main>
  );
}
