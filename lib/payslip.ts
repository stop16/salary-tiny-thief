/*
 * 좀도둑 명세서: 훔친 월급에서도 4대 보험과 세금을 떼 봅니다.
 *
 * 월급 전체로 한 달 공제액을 어림한 뒤, 그 비율을 훔친 금액에 그대로 적용합니다.
 * 소득세는 간이세액표를 흉내 낸 어림값(본인 1명, 비과세 수당 없음)이라 실제 원천징수액과는 다릅니다.
 * 요율은 해마다 바뀌니 1월에 확인해서 고칩니다.
 */

export const RATE_YEAR = 2026;

/** 근로자 부담분 요율 */
export const RATES = {
  pension: 0.0475, // 국민연금 9.5%의 절반
  health: 0.03595, // 건강보험 7.19%의 절반
  longTermCare: 0.1314, // 장기요양: 건강보험료의 13.14%
  employment: 0.009, // 고용보험(실업급여)
};

/** 사업주 부담분 요율. 산재보험은 업종마다 달라 뺍니다. */
export const EMPLOYER_RATES = {
  pension: 0.0475,
  health: 0.03595,
  employment: 0.0115, // 실업급여 0.9% + 고용안정과 직업능력개발 0.25%(150인 미만)
};

/** 근로소득공제 */
function earnedIncomeDeduction(annual: number) {
  let d: number;
  if (annual <= 5_000_000) d = annual * 0.7;
  else if (annual <= 15_000_000) d = 3_500_000 + (annual - 5_000_000) * 0.4;
  else if (annual <= 45_000_000) d = 7_500_000 + (annual - 15_000_000) * 0.15;
  else if (annual <= 100_000_000) d = 12_000_000 + (annual - 45_000_000) * 0.05;
  else d = 14_750_000 + (annual - 100_000_000) * 0.02;
  return Math.min(d, 20_000_000);
}

/** 종합소득세 기본세율 */
function basicTax(base: number) {
  const brackets: [number, number, number][] = [
    [14_000_000, 0.06, 0],
    [50_000_000, 0.15, 1_260_000],
    [88_000_000, 0.24, 5_760_000],
    [150_000_000, 0.35, 15_440_000],
    [300_000_000, 0.38, 19_940_000],
    [500_000_000, 0.4, 25_940_000],
    [1_000_000_000, 0.42, 35_940_000],
    [Infinity, 0.45, 65_940_000],
  ];
  const [, rate, minus] = brackets.find(([limit]) => base <= limit)!;
  return Math.max(0, base * rate - minus);
}

/** 근로소득세액공제(한도 포함) */
function earnedIncomeTaxCredit(tax: number, annual: number) {
  const credit = tax <= 1_300_000 ? tax * 0.55 : 715_000 + (tax - 1_300_000) * 0.3;
  let cap: number;
  if (annual <= 33_000_000) cap = 740_000;
  else if (annual <= 70_000_000) cap = Math.max(740_000 - (annual - 33_000_000) * 0.008, 660_000);
  else if (annual <= 120_000_000) cap = Math.max(660_000 - (annual - 70_000_000) * 0.5, 500_000);
  else cap = Math.max(500_000 - (annual - 120_000_000) * 0.5, 200_000);
  return Math.min(credit, cap);
}

export type Deductions = {
  pension: number;
  health: number;
  longTermCare: number;
  employment: number;
  incomeTax: number;
  localTax: number;
};

/** 월급 한 달치 공제액 */
export function monthlyDeductions(monthly: number): Deductions {
  const pension = monthly * RATES.pension;
  const health = monthly * RATES.health;
  const longTermCare = health * RATES.longTermCare;
  const employment = monthly * RATES.employment;

  const annual = monthly * 12;
  const base = Math.max(
    0,
    annual -
      earnedIncomeDeduction(annual) -
      1_500_000 - // 본인 기본공제
      pension * 12 - // 연금보험료공제
      (health + longTermCare + employment) * 12, // 보험료 특별소득공제
  );
  const tax = basicTax(base);
  const incomeTax = Math.max(0, tax - earnedIncomeTaxCredit(tax, annual)) / 12;

  return { pension, health, longTermCare, employment, incomeTax, localTax: incomeTax * 0.1 };
}

export const DEDUCTION_LABELS: Record<keyof Deductions, { name: string; joke: string }> = {
  pension: { name: "국민연금", joke: "미래의 나에게 보내는 비동기 연금 투자" },
  health: { name: "건강보험", joke: "가짜 화면을 뚫어져라 쳐다본 안구 피로 보상금" },
  longTermCare: { name: "장기요양보험", joke: "건강보험에 얹어가는 프리미엄 부가세" },
  employment: { name: "고용보험", joke: "비자발적 퇴근(권고사직) 대비 리스크 헤지" },
  incomeTax: { name: "소득세", joke: "국세청은 당신의 딴짓에도 똑같이 과세합니다" },
  localTax: { name: "지방소득세", joke: "지자체도 무임승차에 지분 10%를 요구합니다" },
};

export type Payslip = {
  gross: number;
  lines: { key: keyof Deductions; amount: number; ratio: number }[];
  totalDeduction: number;
  net: number;
  employerExtra: number;
};

/** 훔친 금액(세전)에 한 달 공제 비율을 그대로 적용한 명세서 */
export function payslip(gross: number, monthly: number): Payslip {
  const month = monthlyDeductions(monthly);
  const lines = (Object.keys(month) as (keyof Deductions)[]).map((key) => {
    const ratio = monthly > 0 ? month[key] / monthly : 0;
    return { key, amount: gross * ratio, ratio };
  });
  const totalDeduction = lines.reduce((sum, l) => sum + l.amount, 0);
  const employerRate =
    EMPLOYER_RATES.pension + EMPLOYER_RATES.health * (1 + RATES.longTermCare) + EMPLOYER_RATES.employment;
  return { gross, lines, totalDeduction, net: gross - totalDeduction, employerExtra: gross * employerRate };
}
