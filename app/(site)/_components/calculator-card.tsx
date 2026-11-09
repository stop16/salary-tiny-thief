"use client";

import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { formatDuration, formatWon, totalMs, wonPerSecond } from "@/lib/steal-log";
import { useElapsed, useSalary, useStealLog } from "./use-steal";

/**
 * 홈 상단 오른쪽의 계산기 카드. 화면 목록이 늘어나도 높이가 그대로라 항상 첫 화면에 보입니다.
 * 가짜 화면 기록이 있으면 누적 금액을, 없으면 이 페이지를 연 뒤로 번 월급을 실시간으로 보여 줍니다.
 */
export function CalculatorCard() {
  const salary = useSalary();
  const log = useStealLog();
  const { elapsed } = useElapsed();
  const perSecond = wonPerSecond(salary);
  const recorded = totalMs(log);
  const hasRecord = recorded >= 1000;
  const ms = hasRecord ? recorded : elapsed;

  return (
    <Link href="/salary-calculator" className="home-calc glass reveal" style={{ animationDelay: "80ms" }}>
      <span className="home-calc-label">
        <span className="calc-live-dot" aria-hidden="true" />
        {hasRecord ? "지금까지 가짜 화면으로 훔친 월급" : "이 페이지를 연 뒤로 번 월급"}
      </span>
      <span className="home-calc-amount" aria-live="off">
        {formatWon((ms / 1000) * perSecond)}
      </span>
      <span className="home-calc-sub">
        {hasRecord ? `총 ${formatDuration(ms)}` : `${formatDuration(ms)} 경과`} ·{" "}
        {salary.isDefault ? "최저시급 기준" : "내 월급 기준"} · 1시간에 {formatWon(perSecond * 3600)}
      </span>
      <span className="home-calc-cta">
        계산기 열기
        <ArrowUpRight size={14} weight="bold" />
      </span>
    </Link>
  );
}
