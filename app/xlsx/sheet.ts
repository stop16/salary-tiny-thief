// 위장 시트의 내용과 '계산 중' 진행 규칙

export const FILE_NAME = "2026_4분기_지점별_매출보고서_최종_진짜최종.xlsx";

export const COLS = "ABCDEFGHIJKLMNOPQRS".split("");
// 기본 열 너비는 64px, 표가 있는 열만 넓힘
export const COL_WIDTHS = [104, 64, 96, 96, 64, 108, 104, 76, 104, 84, 64, 64, 64, 64, 64, 64, 64, 64, 64];
export const ROW_COUNT = 50;
export const ACTIVE = { col: "H", row: 12 };
export const FORMULA =
  '=IFERROR(SUMPRODUCT((매출_원본!$B$2:$B$1048576=$A12)*(MONTH(매출_원본!$D$2:$D$1048576)>=10)*매출_원본!$H$2:$H$1048576)/G12,"")';

const HEADER_ROW = 4;
const FIRST_DATA_ROW = 5;
const HEADERS = ["지점", "담당", "10월", "11월(누적)", "12월", "4분기 합계", "분기 목표", "달성률", "전년 동기", "증감률"];

// 16개 지점의 10~11월 매출(천원). 기준일이 11월 초라 11월은 일부만, 12월은 비어 있음
const BRANCHES = [
  ["서울 강남", "김도윤"], ["서울 여의도", "이서연"], ["서울 성수", "박지호"], ["경기 판교", "최하은"],
  ["경기 수원", "정민준"], ["인천 송도", "강수아"], ["대전 둔산", "조예준"], ["대구 수성", "윤지우"],
  ["부산 해운대", "장서진"], ["부산 서면", "임도현"], ["광주 상무", "한유나"], ["울산 삼산", "오시우"],
  ["창원 상남", "서하린"], ["전주 효자", "신건우"], ["청주 복대", "권나연"], ["제주 노형", "황준서"],
];

// 서버와 브라우저가 같은 숫자를 그리도록 고정 시드 난수 사용
let seed = 20261102;
const seeded = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;

const ROWS = BRANCHES.map(([name, owner]) => {
  const oct = Math.round(180000 + seeded() * 420000);
  const nov = Math.round(oct * (0.04 + seeded() * 0.04));
  const target = Math.round((oct * (2.7 + seeded() * 0.6)) / 1000) * 1000;
  // 전년 동기 = 작년 같은 기간(10/1~11/2) 매출. 지점마다 -15% ~ +20% 차이
  const prev = Math.round((oct + nov) / (0.85 + seeded() * 0.35));
  return { name, owner, oct, nov, target, prev };
});
const TOTAL_ROW = FIRST_DATA_ROW + ROWS.length;

const fmt = (n: number) => n.toLocaleString("ko-KR");
const pct = (n: number) => `${(n * 100).toFixed(1)}%`;

export type Cell = { text: string; className?: string };
const BUSY: Cell = { text: "#BUSY!", className: "busy" };
const EMPTY: Cell = { text: "" };

/** 진행률에 따라 계산이 끝난 지점 수. 마지막 지점과 합계는 끝내 계산되지 않음 */
export function doneRows(progress: number) {
  return Math.min(Math.floor((ROWS.length * progress) / 100), ROWS.length - 1);
}

export function rowClass(row: number) {
  if (row === HEADER_ROW) return "head";
  if (row === TOTAL_ROW) return "total";
  const i = row - FIRST_DATA_ROW;
  return i >= 0 && i < ROWS.length && i % 2 ? "band" : undefined;
}

export function cellAt(col: string, row: number, done: number): Cell {
  if (row === 1) return col === "A" ? { text: "2026년 4분기 지점별 매출 보고서", className: "title" } : EMPTY;
  if (row === 2) return col === "A" ? { text: "단위: 천원, 기준일: 2026-11-02, 작성: 영업기획팀", className: "note" } : EMPTY;
  if (row === HEADER_ROW) return { text: HEADERS[COLS.indexOf(col)] ?? "" };
  if (row === TOTAL_ROW) return col === "A" ? { text: "합계" } : "CDEFGHIJ".includes(col) ? BUSY : EMPTY;
  if (row === TOTAL_ROW + 2 && col === "A") {
    return { text: "※ 달성률과 증감률은 매출_원본 시트(1,048,575행) 기준 자동 계산", className: "note" };
  }

  const i = row - FIRST_DATA_ROW;
  const d = ROWS[i];
  if (!d) return EMPTY;
  const num = (text: string, extra = ""): Cell => ({ text, className: `num${extra}` });

  switch (col) {
    case "A": return { text: d.name };
    case "B": return { text: d.owner };
    case "C": return num(fmt(d.oct));
    case "D": return num(fmt(d.nov));
    case "E": return num("-");
    case "G": return num(fmt(d.target));
  }
  if (!"FHIJ".includes(col)) return EMPTY;
  if (i >= done) return BUSY;

  const sum = d.oct + d.nov;
  const yoy = sum / d.prev - 1;
  switch (col) {
    case "F": return num(fmt(sum));
    case "H": return num(pct(sum / d.target));
    case "I": return num(fmt(d.prev));
    default: return num(`${yoy > 0 ? "▲" : "▼"}${pct(Math.abs(yoy))}`, yoy < 0 ? " neg" : "");
  }
}

/** 다음 진행률과 그때까지 기다릴 시간(ms). 37%에서 한참 멈추고, 99%에 닿으면 처음부터 다시 계산 */
export function nextStep(progress: number): { progress: number; wait: number } {
  if (progress >= 99) return { progress: 0, wait: 9000 };
  return {
    // 36에서 2칸 뛰면 37%의 멈춤을, 98에서 뛰면 99%를 건너뛰므로 그 두 자리에서는 1칸만 갑니다.
    progress: progress + (progress !== 36 && progress !== 98 && Math.random() < 0.15 ? 2 : 1),
    wait: progress === 37 ? 25000 : 600 + Math.random() * 2400,
  };
}
