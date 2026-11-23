"use client";

import Link from "next/link";
import { ArrowUpRight, Coins } from "@phosphor-icons/react";
import { type ScreenId, formatDuration, formatWon, totalMs, withObject, wonPerSecond } from "@/lib/steal-log";
import { useSalary, useStealLog } from "./use-steal";

/**
 * 좀도둑질 기록 한 줄 요약. screen을 주면 그 화면 기록만, 없으면 전체 합계를 보여 줍니다.
 * 기록이 없으면 계산기 안내로 대신합니다.
 */
export function StealSummary({ screen, delay = 180 }: { screen?: ScreenId; delay?: number }) {
  const salary = useSalary();
  const log = useStealLog();
  const ms = screen ? (log.totals[screen] ?? 0) : totalMs(log);

  const text =
    ms < 1000
      ? `${screen ? "이 모듈의" : "위장 솔루션의"} 가동 시간은 은밀히 집계됩니다. 비공식 성과급을 즉시 확인하세요.`
      : `${screen ? "이 모듈로" : "누적"} ${formatDuration(ms)} 가동, 급여 ${withObject(formatWon((ms / 1000) * wonPerSecond(salary)))} 합법적 회수 완료.`;

  return (
    <Link href="/salary-calculator" className="steal-summary glass reveal" style={{ animationDelay: `${delay}ms` }}>
      <Coins size={22} weight="duotone" className="steal-summary-icon" />
      <span className="steal-summary-text">{text}</span>
      <span className="steal-summary-cta">
        월급 좀도둑 계산기
        <ArrowUpRight size={14} weight="bold" />
      </span>
    </Link>
  );
}
