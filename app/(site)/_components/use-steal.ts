"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { getLogRaw, getSalaryRaw, getServerRaw, parseLog, parseSalary, subscribe } from "@/lib/steal-log";

/** 월급 설정. 입력 전에는 올해 최저시급 기준 월급 */
export function useSalary() {
  const raw = useSyncExternalStore(subscribe, getSalaryRaw, getServerRaw);
  return useMemo(() => parseSalary(raw), [raw]);
}

/** 위장 화면 사용 기록. 다른 탭에서 화면을 띄워 두면 저장될 때마다 갱신됩니다. */
export function useStealLog() {
  const raw = useSyncExternalStore(subscribe, getLogRaw, getServerRaw);
  return useMemo(() => parseLog(raw), [raw]);
}

/** 화면을 연 뒤로 흐른 시간(ms). 0.1초마다 갱신하고, reset으로 다시 잽니다. */
export function useElapsed() {
  const [clock, setClock] = useState<{ start: number; now: number } | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      setClock((c) => ({ start: c?.start ?? now, now }));
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const reset = () => {
    const now = Date.now();
    setClock({ start: now, now });
  };
  // start는 서버 렌더링 때는 null이라, 시각을 찍는 쪽은 null일 때 빈칸으로 둡니다.
  return { elapsed: clock ? clock.now - clock.start : 0, start: clock?.start ?? null, reset };
}
