/*
 * 월급 좀도둑 계산기: 월급 설정과 위장 화면 사용 기록.
 * 모든 값은 이 브라우저의 localStorage에만 두고 서버로 보내지 않습니다.
 */

/** 위장 화면 ID. 화면 정보(이름과 소개 페이지)는 lib/site.ts의 pages에 있습니다. */
export type ScreenId = "win11update" | "claude" | "codex" | "xlsx" | "macosupdate";

/** 근로기준법 주 40시간 기준 월 소정근로시간(유급 주휴 포함) */
export const DEFAULT_MONTHLY_HOURS = 209;

/** 해마다 고시되는 최저시급. 새 해 고시가 나오면 맨 앞에 추가합니다. (적용 시작일은 한국 시간 기준) */
const MINIMUM_WAGES = [
  { from: "2027-01-01", year: 2027, hourly: 10_700 },
  { from: "2026-01-01", year: 2026, hourly: 10_320 },
];

/** 오늘(한국 시간) 적용되는 최저시급 */
export function minimumWage(date = new Date()) {
  const today = date.toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" });
  return MINIMUM_WAGES.find((w) => w.from <= today) ?? MINIMUM_WAGES[MINIMUM_WAGES.length - 1];
}

/** isDefault: 월급을 입력하지 않아 최저시급 × 근무시간으로 계산한 값 */
export type SalarySettings = { monthly: number; hours: number; isDefault: boolean };

export type StealSession = { screen: ScreenId; start: number; ms: number };
export type StealLog = { totals: Partial<Record<ScreenId, number>>; sessions: StealSession[] };

const SALARY_KEY = "sst:salary";
const LOG_KEY = "sst:steal-log";
const CHANGE_EVENT = "sst:change";
const MAX_SESSIONS = 30;

// ── 저장소 읽기/쓰기 (사생활 보호 모드 등에서 막혀도 화면은 그대로 동작) ──

function readRaw(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeRaw(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    return;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** useSyncExternalStore용 구독: 같은 탭의 변경과 다른 탭(위장 화면)의 변경을 모두 받습니다. */
export function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

// 스냅샷은 문자열 그대로 돌려줘야 값이 같을 때 다시 그리지 않습니다. 파싱은 받는 쪽에서 합니다.
export const getSalaryRaw = () => readRaw(SALARY_KEY);
export const getLogRaw = () => readRaw(LOG_KEY);
export const getServerRaw = () => null;

/** 저장된 월급 설정. 월급을 넣지 않았으면 올해 최저시급 기준 월급을 씁니다. */
export function parseSalary(raw: string | null): SalarySettings {
  let saved: { monthly?: number; hours?: number } = {};
  try {
    saved = (raw && JSON.parse(raw)) || {};
  } catch {}
  const hours = Number(saved.hours) > 0 ? Number(saved.hours) : DEFAULT_MONTHLY_HOURS;
  const monthly = Number(saved.monthly);
  if (monthly > 0) return { monthly, hours, isDefault: false };
  return { monthly: minimumWage().hourly * hours, hours, isDefault: true };
}

export function parseLog(raw: string | null): StealLog {
  try {
    const log = raw ? JSON.parse(raw) : null;
    if (log && typeof log.totals === "object" && Array.isArray(log.sessions)) return log;
  } catch {}
  return { totals: {}, sessions: [] };
}

/** monthly가 null이면 최저시급 기준으로 돌아갑니다. 둘 다 기본값이면 저장 자체를 지웁니다. */
export function saveSalary(monthly: number | null, hours: number) {
  const settings = { ...(monthly ? { monthly } : {}), ...(hours !== DEFAULT_MONTHLY_HOURS ? { hours } : {}) };
  writeRaw(SALARY_KEY, Object.keys(settings).length ? JSON.stringify(settings) : null);
}

export function clearLog() {
  writeRaw(LOG_KEY, null);
}

/** 위장 화면 세션 하나에 시간을 더합니다. 세션은 시작 시각으로 구분합니다. */
function addTime(screen: ScreenId, start: number, ms: number) {
  if (ms <= 0) return;
  const log = parseLog(getLogRaw());
  log.totals[screen] = (log.totals[screen] ?? 0) + ms;
  const session = log.sessions.find((s) => s.screen === screen && s.start === start);
  if (session) session.ms += ms;
  else log.sessions = [{ screen, start, ms }, ...log.sessions].slice(0, MAX_SESSIONS);
  writeRaw(LOG_KEY, JSON.stringify(log));
}

// ── 계산 ──

/** 초당 월급(원) */
export const wonPerSecond = ({ monthly, hours }: SalarySettings) => monthly / (hours * 3600);

export const totalMs = (log: StealLog) => Object.values(log.totals).reduce((sum, ms) => sum + (ms ?? 0), 0);

/** 원 단위로 반올림해서 표시합니다. */
export const formatWon = (won: number) => `${Math.round(won).toLocaleString("ko-KR")}원`;

/** 목적격 조사를 붙입니다: "3분" → "3분을", "5초" → "5초를" */
export function withObject(word: string) {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  const hasFinal = code >= 0 && code < 11172 && code % 28 !== 0;
  return word + (hasFinal ? "을" : "를");
}

export function formatDuration(ms: number) {
  const total = Math.floor(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h) return `${h}시간 ${m}분 ${s}초`;
  if (m) return `${m}분 ${s}초`;
  return `${s}초`;
}

// ── 위장 화면용 기록기 ──

// 1초마다 저장해서 계산기 탭의 금액이 초 단위로 올라가게 합니다.
const FLUSH_MS = 1_000;
// 타이머 간격보다 훨씬 긴 공백은 절전이나 잠자기로 보고 버립니다.
const MAX_GAP_MS = 60_000;

/**
 * 위장 화면이 떠 있는 동안 시간을 몰래 기록합니다. 화면에는 아무것도 그리지 않습니다.
 * 탭이 보일 때만 세고, 1초마다, 탭이 가려질 때, 페이지를 떠날 때 저장합니다. 정리 함수를 돌려줍니다.
 */
export function startStealTracker(screen: ScreenId) {
  const start = Date.now();
  let last = start;
  let counting = document.visibilityState === "visible";

  const flush = () => {
    const now = Date.now();
    const gap = now - last;
    last = now;
    if (counting && gap <= MAX_GAP_MS) addTime(screen, start, gap);
  };
  const handleVisibility = () => {
    flush();
    counting = document.visibilityState === "visible";
  };

  const timer = setInterval(flush, FLUSH_MS);
  document.addEventListener("visibilitychange", handleVisibility);
  window.addEventListener("pagehide", flush);
  return () => {
    flush();
    clearInterval(timer);
    document.removeEventListener("visibilitychange", handleVisibility);
    window.removeEventListener("pagehide", flush);
  };
}
