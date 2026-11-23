"use client";

import { useEffect, useSyncExternalStore } from "react";
import { startStealTracker } from "@/lib/steal-log";

type Locale = "ko" | "en";

const DOT_COUNT = 6;
const subscribeNoop = () => () => {};
const getServerLocale = (): Locale => "ko";

function getClientLocale(): Locale {
  const param = new URLSearchParams(window.location.search).get("lang")?.toLowerCase();
  if (param === "ko" || param === "en") return param;
  const primary = (navigator.languages?.[0] ?? navigator.language ?? "").toLowerCase();
  return primary.startsWith("ko") ? "ko" : "en";
}

export default function Home() {
  const locale = useSyncExternalStore(subscribeNoop, getClientLocale, getServerLocale);

  // 월급 좀도둑 계산기용 사용 시간 기록 (화면에는 아무 표시 없음)
  useEffect(() => startStealTracker("win11update"), []);

  useEffect(() => {
    const nextTitle = locale === "ko" ? "Windows 업데이트" : "Windows Update";
    document.title = nextTitle;
    const id = requestAnimationFrame(() => {
      document.title = nextTitle;
    });
    return () => cancelAnimationFrame(id);
  }, [locale]);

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

  return (
    <main className={`update-screen update-screen-${locale}`} lang={locale}>
      <div className="update-center">
        <div
          className="spinner"
          role="progressbar"
          aria-valuenow={37}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={locale === "ko" ? "업데이트 작업 중" : "Updates are underway"}
        >
          {Array.from({ length: DOT_COUNT }, (_, index) => (
            <span
              className="spinner-dot"
              key={index}
              style={{ animationDelay: `${(-1.45 + index * 0.17).toFixed(2)}s` }}
            />
          ))}
        </div>
        <div className="update-text">
          {locale === "ko" ? (
            <>
              <p>업데이트 작업 중 37%</p>
              <p>PC를 끄지 마세요. 이 작업은 시간이 걸립니다.</p>
            </>
          ) : (
            <>
              <p>You&apos;re 37% there.</p>
              <p>Please keep your computer on.</p>
            </>
          )}
        </div>
      </div>
      {locale === "ko" && <p className="update-footer">PC가 여러 번 다시 시작됩니다.</p>}
    </main>
  );
}
