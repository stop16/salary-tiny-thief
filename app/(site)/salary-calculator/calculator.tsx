"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowClockwise, ArrowUpRight, Copy, PencilSimple, Trash } from "@phosphor-icons/react";
import {
  DEFAULT_MONTHLY_HOURS,
  type ScreenId,
  clearLog,
  formatDuration,
  formatWon,
  minimumWage,
  saveSalary,
  totalMs,
  withObject,
  wonPerSecond,
} from "@/lib/steal-log";
import { SITE_URL, screenPages } from "@/lib/site";
import { ScreenIcon } from "../_components/screen-icon";
import { useElapsed, useSalary, useStealLog } from "../_components/use-steal";
import { LootList, LootSpotlight, PayslipCard } from "./settlement";
import { payslip } from "@/lib/payslip";

// 화면 ID → 이름과 소개 페이지. 목록은 lib/site.ts 한 곳에서 관리합니다.
const SCREENS = new Map(screenPages.map((p) => [p.screen.id, { name: p.screen.name, guide: p.path }]));
const screenName = (id: ScreenId) => SCREENS.get(id)?.name ?? id;

const RECENT_COUNT = 8;

const toNumber = (text: string) => {
  const n = Number(text.replace(/[^\d.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 0;
};

/** 숫자만 남기고 천 단위 쉼표를 찍습니다: "2156880" → "2,156,880" */
const withCommas = (text: string) => {
  const digits = text.replace(/\D/g, "").replace(/^0+/, "");
  return digits ? Number(digits).toLocaleString("ko-KR") : "";
};

const sessionTime = (start: number) =>
  new Date(start).toLocaleString("ko-KR", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" });

type Source = "live" | "stolen";

/**
 * 맨 위 큰 카드: 번 돈과, 그 돈으로 얻은 물건. 페이지에 들어오자마자 눈에 들어와야 하는 부분입니다.
 * 금액은 '이 페이지를 연 뒤로 번 돈'과 '가짜 화면으로 훔친 돈' 중에서 고릅니다.
 */
function Hero({
  source,
  onSource,
  hasRecord,
  ms,
  won,
  perSecond,
  onReset,
}: {
  source: Source;
  onSource: (s: Source) => void;
  hasRecord: boolean;
  ms: number;
  won: number;
  perSecond: number;
  onReset: () => void;
}) {
  const salary = useSalary();

  return (
    <section className="calc-card calc-hero glass reveal" style={{ animationDelay: "80ms" }} aria-labelledby="calc-live">
      <div className="calc-hero-main">
        <div className="calc-hero-head">
          <h2 id="calc-live" className="calc-label">
            {source === "live" ? "이 페이지를 연 뒤로 번 월급" : "가짜 화면으로 훔친 월급"}
          </h2>
          {hasRecord && (
            <div className="calc-toggle" role="group" aria-label="보여 줄 금액">
              <button type="button" aria-pressed={source === "live"} onClick={() => onSource("live")}>
                이 페이지
              </button>
              <button type="button" aria-pressed={source === "stolen"} onClick={() => onSource("stolen")}>
                가짜 화면
              </button>
            </div>
          )}
        </div>
        <p className="calc-counter" aria-live="off">
          {Math.round(won).toLocaleString("ko-KR")}
          <span className="calc-counter-unit">원</span>
        </p>
        <div className="calc-counter-meta">
          <span>
            {source === "live" ? `${formatDuration(ms)} 경과` : `총 ${formatDuration(ms)}`},{" "}
            {salary.isDefault ? "최저시급 기준" : `월급 ${formatWon(salary.monthly)} 기준`}
          </span>
          {salary.isDefault && (
            <button type="button" className="calc-button calc-button-quiet" onClick={goToSalaryForm}>
              <PencilSimple size={14} weight="bold" />
              내 월급 입력하기
            </button>
          )}
          {source === "live" && (
            <button type="button" className="calc-button calc-button-quiet" onClick={onReset}>
              <ArrowClockwise size={14} weight="bold" />
              다시 재기
            </button>
          )}
        </div>
      </div>
      <LootSpotlight won={won} perSecond={perSecond} />
    </section>
  );
}

/** 아래 '내 월급' 칸으로 내려가서 월급 입력란에 바로 커서를 둡니다. */
function goToSalaryForm() {
  const section = document.getElementById("calc-salary")?.closest("section");
  const input = document.getElementById("calc-monthly");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  section?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  input?.focus({ preventScroll: true });
}

/** 월급 입력: 입력 중인 글자는 따로 들고 있어서 저장소가 막혀 있어도 입력은 됩니다. */
function SalaryForm() {
  const salary = useSalary();
  const [monthlyDraft, setMonthlyDraft] = useState<string | null>(null);
  const [hoursDraft, setHoursDraft] = useState<string | null>(null);

  const wage = minimumWage();
  const perSecond = wonPerSecond(salary);
  const rates = [
    { label: "1초", won: perSecond },
    { label: "1분", won: perSecond * 60 },
    { label: "1시간", won: perSecond * 3600 },
    { label: "하루 8시간", won: perSecond * 3600 * 8 },
  ];
  const monthlyText = monthlyDraft ?? salary.monthly.toLocaleString("ko-KR");
  const hoursText = hoursDraft ?? String(salary.hours);

  // 월급 칸을 비우면 최저시급 기준으로 돌아갑니다.
  const update = (monthly: string, hours: string) => {
    saveSalary(toNumber(monthly) || null, toNumber(hours) || DEFAULT_MONTHLY_HOURS);
  };

  return (
    <section className="calc-card glass reveal" style={{ animationDelay: "140ms" }} aria-labelledby="calc-salary">
      <h2 id="calc-salary" className="calc-label">
        내 월급
      </h2>
      <div className="calc-fields">
        <label className="calc-field">
          <span>월급(세전)</span>
          <span className="calc-input">
            <input
              id="calc-monthly"
              inputMode="numeric"
              autoComplete="off"
              placeholder={(wage.hourly * salary.hours).toLocaleString("ko-KR")}
              value={monthlyText}
              onChange={(e) => {
                const text = withCommas(e.target.value);
                setMonthlyDraft(text);
                update(text, hoursText);
              }}
            />
            <span>원</span>
          </span>
        </label>
        <label className="calc-field">
          <span>한 달 근무시간</span>
          <span className="calc-input">
            <input
              inputMode="decimal"
              autoComplete="off"
              value={hoursText}
              onChange={(e) => {
                setHoursDraft(e.target.value);
                // 월급이 최저시급 기본값이면 근무시간에 맞춰 다시 계산되도록 월급은 저장하지 않습니다.
                update(salary.isDefault && monthlyDraft === null ? "" : monthlyText, e.target.value);
              }}
            />
            <span>시간</span>
          </span>
        </label>
      </div>
      <p className="calc-chip-row">
        <span className={`calc-chip${salary.isDefault ? " calc-chip-on" : ""}`}>
          {salary.isDefault ? `${wage.year}년 최저시급 ${formatWon(wage.hourly)} 기준` : "직접 입력한 월급"}
        </span>
      </p>
      <p className="calc-note">
        {salary.isDefault ? "월급을 넣으면 내 월급으로 바뀝니다. " : "월급 칸을 비우면 최저시급 기준으로 돌아갑니다. "}
        근무시간 209시간은 주 40시간 기준 법정 월 소정근로시간입니다. 입력한 값은 이 브라우저에만 저장되고 어디로도
        보내지 않습니다.
      </p>
      <dl className="calc-rates calc-rates-small">
        {rates.map(({ label, won }) => (
          <div key={label}>
            <dt>{label}에</dt>
            <dd>{formatWon(won)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** 가짜 화면을 띄워 둔 시간과 그동안 번 월급 */
function StealRecord() {
  const salary = useSalary();
  const log = useStealLog();
  const [copied, setCopied] = useState(false);
  const total = totalMs(log);
  const won = (ms: number) => formatWon((ms / 1000) * wonPerSecond(salary));

  const screens = [...SCREENS.keys()].filter((id) => (log.totals[id] ?? 0) >= 1000);
  const recent = log.sessions.filter((s) => s.ms >= 1000).slice(0, RECENT_COUNT);

  const copyShareText = () => {
    const text = `월급 좀도둑에서 지금까지 ${formatDuration(total)}, 월급 ${withObject(won(total))} 좀도둑질했습니다. ${SITE_URL}/salary-calculator`;
    navigator.clipboard
      ?.writeText(text)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  };

  return (
    <section className="calc-card glass reveal" style={{ animationDelay: "200ms" }} aria-labelledby="calc-record">
      <h2 id="calc-record" className="calc-label">
        가짜 화면으로 훔친 월급
      </h2>
      {total < 1000 ? (
        <>
          <p className="calc-record-total calc-record-empty">0원</p>
          <p className="calc-note">
            아래 화면 중 하나를 띄워 두면 그 시간이 몰래 쌓입니다. 위장 화면에는 숫자나 표시가 전혀 나오지 않습니다.
          </p>
          <ul className="calc-screen-links">
            {screenPages.map(({ path, screen }) => (
              <li key={screen.id}>
                <Link href={path}>
                  <ScreenIcon id={screen.id} size={28} />
                  {screen.name}
                  <ArrowUpRight size={14} weight="bold" className="calc-screen-arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <p className="calc-record-total">{won(total)}</p>
          <p className="calc-counter-meta">총 {formatDuration(total)} 동안</p>

          <ul className="calc-breakdown">
            {screens.map((id) => {
              const ms = log.totals[id] ?? 0;
              return (
                <li key={id}>
                  <ScreenIcon id={id} size={28} />
                  <Link href={SCREENS.get(id)!.guide} className="calc-breakdown-name">
                    {screenName(id)}
                  </Link>
                  <span className="calc-breakdown-time">{formatDuration(ms)}</span>
                  <strong>{won(ms)}</strong>
                  <span className="calc-bar" style={{ width: `${(ms / total) * 100}%` }} aria-hidden="true" />
                </li>
              );
            })}
          </ul>

          <details className="calc-recent">
            <summary>최근 기록 {recent.length}개</summary>
            <table className="calc-table">
              <tbody>
                {recent.map((s) => (
                  <tr key={`${s.screen}-${s.start}`}>
                    <th scope="row">{sessionTime(s.start)}</th>
                    <td>{screenName(s.screen)}</td>
                    <td>{formatDuration(s.ms)}</td>
                    <td>{won(s.ms)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>

          <div className="calc-actions">
            <button type="button" className="calc-button" onClick={copyShareText}>
              <Copy size={14} weight="bold" />
              {copied ? "복사했습니다" : "자랑 문구 복사"}
            </button>
            <button
              type="button"
              className="calc-button calc-button-quiet"
              onClick={() => {
                if (window.confirm("가짜 화면 기록을 모두 지울까요? 월급 설정은 그대로 둡니다.")) clearLog();
              }}
            >
              <Trash size={14} weight="bold" />
              기록 지우기
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export function SalaryCalculator() {
  const salary = useSalary();
  const log = useStealLog();
  const { elapsed, reset } = useElapsed();
  const [picked, setPicked] = useState<Source | null>(null);

  const perSecond = wonPerSecond(salary);
  const stolenMs = totalMs(log);
  const hasRecord = stolenMs >= 1000;
  // 고르지 않았으면 가짜 화면 기록이 있을 때 그쪽을 보여 줍니다.
  const source: Source = hasRecord ? (picked ?? "stolen") : "live";
  const ms = source === "live" ? elapsed : stolenMs;
  const won = (ms / 1000) * perSecond;

  return (
    <div className="calc-layout">
      <Hero
        source={source}
        onSource={setPicked}
        hasRecord={hasRecord}
        ms={ms}
        won={won}
        perSecond={perSecond}
        onReset={reset}
      />
      <LootList won={won} />
      <PayslipCard slip={payslip(won, salary.monthly)} ms={ms} />
      <SalaryForm />
      <StealRecord />
    </div>
  );
}
