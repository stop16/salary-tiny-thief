"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowClockwise, Pause, Play } from "@phosphor-icons/react";
import { LOOT, lootFor } from "@/lib/loot";
import { payslip } from "@/lib/payslip";
import { formatDuration, formatWon, minimumWage } from "@/lib/steal-log";
import { useSalary } from "../_components/use-steal";

const CHICKEN = LOOT.find((item) => item.name === "치킨")!;

// 영수증 바코드 막대 굵기(1~3). 홈 영수증과 모양만 다르게 고정해 둡니다.
const BARS = "1231132112213312121323112132113221231121".split("").map(Number);

const toNumber = (text: string) => {
  const n = Number(text.replace(/[^\d.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 0;
};

/** 숫자만 남기고 천 단위 쉼표를 찍습니다. */
const withCommas = (text: string) => {
  const digits = text.replace(/\D/g, "").replace(/^0+/, "");
  return digits ? Number(digits).toLocaleString("ko-KR") : "";
};

const pad = (n: number) => String(n).padStart(2, "0");
const timeOf = (ms: number) => {
  const d = new Date(ms);
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

/** 치킨 마릿수: 한 자리 소수까지 (내림) */
const chickens = (won: number) => (Math.floor((won / CHICKEN.price) * 10) / 10).toLocaleString("ko-KR");

type Timer = { running: boolean; startedAt: number | null; base: number; since: number; now: number };
const IDLE: Timer = { running: false, startedAt: null, base: 0, since: 0, now: 0 };

/** 회의 시작 버튼용 타이머. 시각은 setInterval 안에서만 읽어 렌더링을 순수하게 둡니다. */
function useMeetingTimer() {
  const [timer, setTimer] = useState<Timer>(IDLE);

  useEffect(() => {
    if (!timer.running) return;
    const id = setInterval(() => setTimer((t) => ({ ...t, now: Date.now() })), 250);
    return () => clearInterval(id);
  }, [timer.running]);

  const elapsed = timer.base + (timer.running ? Math.max(0, timer.now - timer.since) : 0);

  const start = () => {
    const now = Date.now();
    setTimer((t) => ({ ...t, running: true, startedAt: t.startedAt ?? now, since: now, now }));
  };
  const pause = () => {
    const now = Date.now();
    setTimer((t) => ({ ...t, running: false, base: t.base + Math.max(0, now - t.since), now }));
  };
  const reset = () => setTimer(IDLE);

  return { elapsed, running: timer.running, startedAt: timer.startedAt, start, pause, reset };
}

type Mode = "plan" | "live";

export function MeetingCalculator() {
  const salary = useSalary();
  const wage = minimumWage();
  const [peopleText, setPeopleText] = useState("5");
  const [minutesText, setMinutesText] = useState("60");
  const [monthlyDraft, setMonthlyDraft] = useState<string | null>(null);
  const [picked, setPicked] = useState<Mode | null>(null);
  const timer = useMeetingTimer();

  const people = Math.floor(toNumber(peopleText));
  const minutes = toNumber(minutesText);
  // 평균 월급을 직접 넣지 않았으면 계산기에 저장한 내 월급, 그것도 없으면 최저시급 기준 월급을 씁니다.
  const monthlyText = monthlyDraft ?? salary.monthly.toLocaleString("ko-KR");
  const monthly = toNumber(monthlyText);
  const hours = salary.hours;

  const perSecondEach = monthly / (hours * 3600);
  const perSecond = perSecondEach * people;
  const perMinute = perSecond * 60;

  const hasLive = timer.startedAt !== null;
  const mode: Mode = hasLive ? (picked ?? "live") : "plan";
  const ms = mode === "live" ? timer.elapsed : minutes * 60_000;
  const total = perSecond * (ms / 1000);
  const perPerson = people > 0 ? total / people : 0;
  const { got, count } = lootFor(total);
  const employerExtra = payslip(total, monthly).employerExtra;

  const salaryNote =
    monthlyDraft !== null
      ? "직접 입력한 평균 월급"
      : salary.isDefault
        ? `${wage.year}년 최저시급 ${formatWon(wage.hourly)} 기준`
        : "월급 좀도둑 계산기에 저장한 내 월급";

  return (
    <div className="calc-layout meet-layout">
      <div className="meet-inputs">
        <section className="calc-card" aria-labelledby="meet-input">
          <h2 id="meet-input" className="calc-label">
            회의 정보
          </h2>
          <div className="calc-fields meet-fields">
            <label className="calc-field">
              <span>참석 인원</span>
              <span className="calc-input">
                <input
                  inputMode="numeric"
                  autoComplete="off"
                  value={peopleText}
                  onChange={(e) => setPeopleText(e.target.value.replace(/\D/g, "").slice(0, 4))}
                />
                <span>명</span>
              </span>
            </label>
            <label className="calc-field">
              <span>회의 시간</span>
              <span className="calc-input">
                <input
                  inputMode="numeric"
                  autoComplete="off"
                  value={minutesText}
                  onChange={(e) => {
                    setMinutesText(e.target.value.replace(/\D/g, "").slice(0, 4));
                    setPicked("plan");
                  }}
                />
                <span>분</span>
              </span>
            </label>
            <label className="calc-field meet-field-wide">
              <span>참석자 평균 월급(세전)</span>
              <span className="calc-input">
                <input
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder={salary.monthly.toLocaleString("ko-KR")}
                  value={monthlyText}
                  onChange={(e) => setMonthlyDraft(withCommas(e.target.value))}
                />
                <span>원</span>
              </span>
            </label>
          </div>
          <p className="calc-chip-row">
            <span className={`calc-chip${monthlyDraft === null && salary.isDefault ? " calc-chip-on" : ""}`}>
              {salaryNote}
            </span>
            {monthlyDraft !== null && (
              <button type="button" className="calc-button calc-button-quiet meet-undo" onClick={() => setMonthlyDraft(null)}>
                기본값으로
              </button>
            )}
          </p>
          <p className="calc-note">
            월 {hours}시간 근무 기준입니다. 여기서 바꾼 평균 월급은 저장하지 않고, 이 페이지를 닫으면 사라집니다. 어떤 값도
            서버로 보내지 않습니다.
          </p>
          <dl className="calc-rates calc-rates-small">
            <div>
              <dt>1분마다</dt>
              <dd>{formatWon(perMinute)}</dd>
            </div>
            <div>
              <dt>1시간마다</dt>
              <dd>{formatWon(perMinute * 60)}</dd>
            </div>
          </dl>
        </section>

        <section className="calc-card" aria-labelledby="meet-timer">
          <h2 id="meet-timer" className="calc-label">
            실시간 회의 미터기
          </h2>
          <p className="meet-meter" aria-live="off">
            {Math.round(perSecond * (timer.elapsed / 1000)).toLocaleString("ko-KR")}
            <span className="calc-counter-unit">원</span>
          </p>
          <p className="calc-counter-meta">
            <span>
              {hasLive ? `${formatDuration(timer.elapsed)} 경과` : "회의가 시작되면 눌러 주세요"}, 초당{" "}
              {perSecond.toFixed(2)}원
            </span>
          </p>
          <div className="calc-actions">
            {timer.running ? (
              <button type="button" className="calc-button" onClick={timer.pause}>
                <Pause size={14} weight="bold" />
                잠깐 멈춤
              </button>
            ) : (
              <button
                type="button"
                className="calc-button"
                onClick={() => {
                  timer.start();
                  setPicked("live");
                }}
              >
                <Play size={14} weight="bold" />
                {hasLive ? "다시 이어서" : "회의 시작"}
              </button>
            )}
            {hasLive && (
              <button
                type="button"
                className="calc-button calc-button-quiet"
                onClick={() => {
                  timer.reset();
                  setPicked(null);
                }}
              >
                <ArrowClockwise size={14} weight="bold" />
                처음부터
              </button>
            )}
          </div>
          <p className="calc-note">
            탭을 닫거나 새로고침하면 미터기도 처음으로 돌아갑니다. 회의실에서 화면을 띄워 두는 것은 권하지 않습니다.
          </p>
        </section>
      </div>

      <section className="receipt meet-receipt" aria-labelledby="meet-receipt">
        <header className="receipt-head">
          <h2 id="meet-receipt">회의 감사 영수증</h2>
          <p>(주)월급좀도둑 홀딩스 대회의실</p>
          <p>안건: 다음 회의 날짜를 정하기 위한 사전 회의</p>
          <p>{timer.startedAt ? timeOf(timer.startedAt) : "----.--.-- --:--"}</p>
        </header>

        {hasLive ? (
          <div className="receipt-modes" role="group" aria-label="영수증에 넣을 시간">
            <button type="button" aria-pressed={mode === "plan"} onClick={() => setPicked("plan")}>
              예정 {minutes.toLocaleString("ko-KR")}분
            </button>
            <button type="button" aria-pressed={mode === "live"} onClick={() => setPicked("live")}>
              실제 진행
            </button>
          </div>
        ) : (
          <p className="receipt-kind">[ 예정된 회의 ]</p>
        )}

        <table className="receipt-items">
          <thead>
            <tr>
              <th scope="col">품목</th>
              <th scope="col">수량</th>
              <th scope="col">금액</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">참석자 인건비</th>
              <td>{people.toLocaleString("ko-KR")}명</td>
              <td>{Math.round(total).toLocaleString("ko-KR")}</td>
            </tr>
            <tr>
              <th scope="row">회의 시간</th>
              <td>{formatDuration(ms)}</td>
              <td>-</td>
            </tr>
            <tr>
              <th scope="row">회의실 사용료</th>
              <td>1실</td>
              <td>0</td>
            </tr>
            <tr>
              <th scope="row">결론</th>
              <td>0건</td>
              <td>0</td>
            </tr>
          </tbody>
        </table>

        <dl className="receipt-rows">
          <div>
            <dt>1인당</dt>
            <dd>{formatWon(perPerson)}</dd>
          </div>
          <div>
            <dt>1분당</dt>
            <dd>{formatWon(perMinute)}</dd>
          </div>
        </dl>

        <div className="receipt-total">
          <span>합계</span>
          <strong aria-live="off">
            {Math.round(total).toLocaleString("ko-KR")}
            <small>원</small>
          </strong>
        </div>
        <p className="receipt-fine">세전 월급 기준, 사업주 부담분 미포함</p>

        <div className="receipt-loot">
          <p className="receipt-kind">[ 이 회의는 ]</p>
          <p className="receipt-loot-name">
            {CHICKEN.emoji} {CHICKEN.name} {chickens(total)}
            {CHICKEN.unit}
          </p>
          <p className="receipt-loot-line">
            {got
              ? `또는 ${got.name} ${count.toLocaleString("ko-KR")}${got.unit}. ${got.line}`
              : "아직 휴지 한 칸도 안 됩니다. 이대로 끝내면 최고의 회의입니다."}
          </p>
          <p className="receipt-fine">
            회사는 여기에 사업주 부담 4대 보험 약 {formatWon(employerExtra)}을 더 냅니다.
          </p>
        </div>

        <div className="receipt-barcode" aria-hidden="true">
          {BARS.map((w, i) => (
            <span key={i} style={{ width: w * 2, marginRight: ((i * 5) % 3) + 1 }} />
          ))}
        </div>
        <p className="receipt-thanks">
          *** 내부 감사 제출용 ***
          <br />
          이 회의는 슬랙 메시지 2줄로 대체 가능했습니다
        </p>

        <Link href="/salary-calculator" className="receipt-link">
          내 월급으로 다시 계산하기 →
        </Link>
      </section>
    </div>
  );
}
