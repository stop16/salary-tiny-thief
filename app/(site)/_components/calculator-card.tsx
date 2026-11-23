"use client";

import { useState } from "react";
import Link from "next/link";
import { lootFor } from "@/lib/loot";
import { screenPages } from "@/lib/site";
import { formatDuration, formatWon, totalMs, wonPerSecond } from "@/lib/steal-log";
import { useElapsed, useSalary, useStealLog } from "./use-steal";

type Mode = "all" | "live" | "fake";
const MODES: { id: Mode; label: string }[] = [
  { id: "all", label: "전체" },
  { id: "live", label: "이 페이지" },
  { id: "fake", label: "가짜 화면" },
];

// 바코드 막대 굵기(1~3). 매번 같은 모양이 나오도록 고정해 둡니다.
const BARS = "2131123211312213121132112312113221311213".split("").map(Number);

const pad = (n: number) => String(n).padStart(2, "0");
const timeOf = (ms: number) => {
  const d = new Date(ms);
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
};

/**
 * 홈 오른쪽의 세로로 긴 영수증. 화면 목록이 늘어나도 첫 화면에 보입니다.
 * 품목은 '자리에 앉아 있기'(이 페이지를 연 뒤로 흐른 시간)와 가짜 화면별 누적 시간입니다.
 * 기본은 둘을 더한 전체라 합계가 계속 올라가고, 가짜 화면 기록이 있으면 버튼으로 한쪽만 볼 수 있습니다.
 */
export function CalculatorCard() {
  const salary = useSalary();
  const log = useStealLog();
  const { elapsed, start } = useElapsed();
  const perSecond = wonPerSecond(salary);
  const recorded = totalMs(log);
  const hasRecord = recorded >= 1000;
  const [picked, setPicked] = useState<Mode>("all");
  const mode: Mode = hasRecord ? picked : "live";

  const liveItem = { name: "자리에 앉아 있기", ms: elapsed };
  const fakeItems = screenPages
    .map(({ screen }) => ({ name: screen.name, ms: log.totals[screen.id] ?? 0 }))
    .filter((item) => item.ms >= 1000);
  const items = mode === "live" ? [liveItem] : mode === "fake" ? fakeItems : [...fakeItems, liveItem];
  const ms = items.reduce((sum, item) => sum + item.ms, 0);
  const won = (ms / 1000) * perSecond;
  const { got, count, next } = lootFor(won);
  const wonOf = (t: number) => Math.round((t / 1000) * perSecond).toLocaleString("ko-KR");

  return (
    <section className="receipt" aria-labelledby="home-receipt">
      <header className="receipt-head">
        <h2 id="home-receipt">월급 좀도둑</h2>
        <p>(주)월급좀도둑 홀딩스</p>
        <p>인허가번호 비동기휴식-0037</p>
        <p>{start ? timeOf(start) : "----.--.-- --:--:--"}</p>
      </header>

      {hasRecord ? (
        <div className="receipt-modes" role="group" aria-label="영수증에 넣을 시간">
          {MODES.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={mode === id} onClick={() => setPicked(id)}>
              {label}
            </button>
          ))}
        </div>
      ) : (
        <p className="receipt-kind">[ 비생산적 체류 실시간 정산 ]</p>
      )}
      <table className="receipt-items">
        <thead>
          <tr>
            <th scope="col">품목</th>
            <th scope="col">시간</th>
            <th scope="col">금액</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.name}>
              <th scope="row">{item.name}</th>
              <td>{formatDuration(item.ms)}</td>
              <td>{wonOf(item.ms)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <dl className="receipt-rows">
        <div>
          <dt>{salary.isDefault ? "시급(최저)" : "시급(내 월급)"}</dt>
          <dd>{formatWon(perSecond * 3600)}</dd>
        </div>
        <div>
          <dt>초당</dt>
          <dd>{perSecond.toFixed(2)}원</dd>
        </div>
      </dl>

      <div className="receipt-total">
        <span>합계</span>
        <strong aria-live="off">
          {Math.round(won).toLocaleString("ko-KR")}
          <small>원</small>
        </strong>
      </div>
      <p className="receipt-fine">세전 금액, 4대 보험 미공제</p>

      <div className="receipt-loot">
        <p className="receipt-kind">[ 현물 인센티브 환산 ]</p>
        <p className="receipt-loot-name">
          {got ? `${got.name} × ${count.toLocaleString("ko-KR")}${got.unit}` : "승인 대기 중"}
        </p>
        <p className="receipt-loot-line">{got ? got.line : "휴지 한 칸이 2원입니다. 숨만 쉬어도 KPI가 달성됩니다."}</p>
        {next && (
          <p className="receipt-fine">
            차기 보상 {next.name}까지 {Math.max(0, Math.ceil(next.price - won)).toLocaleString("ko-KR")}원
          </p>
        )}
      </div>

      <div className="receipt-barcode" aria-hidden="true">
        {BARS.map((w, i) => (
          <span key={i} style={{ width: w * 2, marginRight: ((i * 7) % 3) + 1 }} />
        ))}
      </div>
      <p className="receipt-thanks">
        *** 임직원 기밀 영수증 ***
        <br />
        인사팀 적발 시 본사는 어떠한 책임도 지지 않습니다
      </p>

      <Link href="/salary-calculator" className="receipt-link">
        세금 공제 후 순수익 정산하기 →
      </Link>
    </section>
  );
}
