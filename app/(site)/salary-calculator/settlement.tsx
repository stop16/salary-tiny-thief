"use client";

import { DEDUCTION_LABELS, RATE_YEAR, type Payslip } from "@/lib/payslip";
import { LOOT, lootFor } from "@/lib/loot";
import { formatDuration, formatWon, withObject } from "@/lib/steal-log";

/** 쓸데없이 정밀하게: 소수점 둘째 자리까지 */
const preciseWon = (won: number) =>
  `${won.toLocaleString("ko-KR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}원`;

const percent = (ratio: number) => `${(ratio * 100).toFixed(3)}%`;

/** 맨 위 큰 카드 오른쪽: 지금 금액으로 얻은 물건과 다음 목표 */
export function LootSpotlight({ won, perSecond }: { won: number; perSecond: number }) {
  const { got, count, next } = lootFor(won);
  const remaining = next ? next.price - won : 0;
  const etaMs = next && perSecond > 0 ? (remaining / perSecond) * 1000 : null;
  const prevPrice = got?.price ?? 0;
  const progress = next ? Math.min(1, Math.max(0, (won - prevPrice) / (next.price - prevPrice))) : 1;

  return (
    <div className="calc-spot">
      <p className="calc-spot-label">이 시간이라면 당신은</p>
      <div className="calc-spot-got">
        <span key={got?.name ?? "none"} className={`calc-spot-emoji${got ? "" : " calc-spot-emoji-empty"}`} aria-hidden="true">
          {got?.emoji ?? "🫥"}
        </span>
        <div>
          <p className="calc-spot-name">
            {got
              ? `${withObject(`${got.name} ${count.toLocaleString("ko-KR")}${got.unit}`)} 얻었습니다`
              : "아직 아무것도 얻지 못했습니다"}
          </p>
          <p className="calc-spot-line">{got?.line ?? "1초만 버티세요."}</p>
        </div>
      </div>

      {next && (
        <div className="calc-spot-next">
          <p>
            다음 <span aria-hidden="true">{next.emoji}</span> <strong>{next.name}</strong>까지 {formatWon(Math.ceil(remaining))}
            {etaMs !== null && <>, 약 {formatDuration(etaMs)} 더 버티기</>}
          </p>
          <span className="calc-loot-bar" aria-hidden="true">
            <span style={{ width: `${progress * 100}%` }} />
          </span>
        </div>
      )}
    </div>
  );
}

/** 지금 금액으로 각각 몇 개를 살 수 있는지 */
export function LootList({ won }: { won: number }) {
  return (
    <article className="calc-card glass calc-loot" aria-labelledby="calc-loot">
      <h2 id="calc-loot" className="calc-label">
        이 돈이면 살 수 있는 것
      </h2>
      <ul className="calc-loot-list">
        {LOOT.map((item) => {
          const n = Math.floor(won / item.price);
          return (
            <li key={item.name} className={n > 0 ? "calc-loot-on" : undefined}>
              <span aria-hidden="true">{item.emoji}</span>
              <span className="calc-loot-item">{item.name}</span>
              <span className="calc-loot-count">{n > 0 ? `×${n.toLocaleString("ko-KR")}` : formatWon(item.price)}</span>
            </li>
          );
        })}
      </ul>
      <p className="calc-note">세전 금액 기준. 가격은 2026년 한국의 대략적인 값입니다.</p>
    </article>
  );
}

/** 훔친 금액에서 4대 보험과 세금까지 뗀 명세서 */
export function PayslipCard({ slip, ms }: { slip: Payslip; ms: number }) {
  return (
    <article className="calc-card glass calc-slip" aria-labelledby="calc-slip">
      <h2 id="calc-slip" className="calc-label">
        {RATE_YEAR}년 귀속 좀도둑 급여명세서
      </h2>
      <p className="calc-slip-meta">근무(한 척) 시간 {formatDuration(ms)}</p>

      <table className="calc-table calc-slip-table">
        <tbody>
          <tr className="calc-slip-gross">
            <th scope="row">루팡 수당 (세전)</th>
            <td />
            <td>{preciseWon(slip.gross)}</td>
          </tr>
          {slip.lines.map(({ key, amount, ratio }) => (
            <tr key={key}>
              <th scope="row">
                {DEDUCTION_LABELS[key].name}
                <span className="calc-slip-joke">{DEDUCTION_LABELS[key].joke}</span>
              </th>
              <td className="calc-slip-rate">{percent(ratio)}</td>
              <td>−{preciseWon(amount)}</td>
            </tr>
          ))}
          <tr className="calc-slip-sum">
            <th scope="row">공제 합계</th>
            <td />
            <td>−{preciseWon(slip.totalDeduction)}</td>
          </tr>
        </tbody>
      </table>

      <p className="calc-slip-net-label">실수령 비공식 수익</p>
      <p className="calc-slip-net">{preciseWon(slip.net)}</p>
      <p className="calc-note">
        회사는 당신의 품격 있는 딴짓을 지원하기 위해 사업주 부담 4대 보험료 {preciseWon(slip.employerExtra)}을 추가 집행했습니다. 박수를 보냅니다.
      </p>
    </article>
  );
}
