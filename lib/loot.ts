/*
 * 훔친 월급으로 살 수 있는 물건. 가격은 2026년 한국 기준 대략적인 값이며 브랜드와 지역마다 다릅니다.
 * 가격 오름차순으로 둡니다.
 */

export type Loot = { emoji: string; name: string; unit: string; price: number; line: string };

export const LOOT: Loot[] = [
  { emoji: "🧻", name: "휴지", unit: "칸", price: 2, line: "1초 만에 1차 KPI 달성. 회사의 소모품은 곧 당신의 복지입니다." },
  { emoji: "📄", name: "A4 용지", unit: "장", price: 10, line: "종이 없는 사무실? 일단 비품실 자산부터 현금화하세요." },
  { emoji: "🥤", name: "종이컵", unit: "개", price: 30, line: "ESG 경영에 역행하는 짜릿한 30원의 자유." },
  { emoji: "☕", name: "믹스커피", unit: "봉", price: 150, line: "사내 복지 예산의 핵심. 두 봉 타면 임원급 성과입니다." },
  { emoji: "🍬", name: "사탕", unit: "개", price: 300, line: "임원실 회의 테이블에서 챙긴 듯한 프리미엄 당분." },
  { emoji: "🐟", name: "붕어빵", unit: "마리", price: 1_000, line: "겨울철 사내 비공식 인센티브 1단계입니다." },
  { emoji: "🍙", name: "삼각김밥", unit: "개", price: 1_500, line: "야근 식대 청구 없이도 자급자족하는 혁신 모델." },
  { emoji: "🧊", name: "저가 커피 아이스 아메리카노", unit: "잔", price: 2_000, line: "카페인 수혈 비용을 회사 비용으로 완벽히 전가했습니다." },
  { emoji: "🍱", name: "편의점 도시락", unit: "개", price: 5_500, line: "점심시간 외 시간으로 점심값을 조달하는 시너지." },
  { emoji: "🍰", name: "카페 조각 케이크", unit: "조각", price: 6_500, line: "주주들이 배당금을 논할 때, 당신은 디저트를 주문합니다." },
  { emoji: "🍲", name: "국밥", unit: "그릇", price: 11_000, line: "뜨끈한 국밥 한 그릇이 무임승차의 원동력입니다." },
  { emoji: "🎬", name: "영화 관람권", unit: "장", price: 15_000, line: "회사 모니터보다 큰 스크린을 감상할 자격을 얻었습니다." },
  { emoji: "🍗", name: "치킨", unit: "마리", price: 23_000, line: "비공식 성과급 1마리 승인 완료. 회계팀 승인 불필요." },
  { emoji: "🍕", name: "라지 피자", unit: "판", price: 32_000, line: "부서 단합용이 아니라 순수 개인 배당금입니다." },
  { emoji: "🥩", name: "삼겹살 2인분과 소주", unit: "세트", price: 50_000, line: "대표님 없는 진정한 자율 회식 패키지입니다." },
  { emoji: "✈️", name: "제주 왕복 항공권(비수기)", unit: "장", price: 150_000, line: "글로벌 워케이션(무단 이탈 아님) 준비 단계입니다." },
  { emoji: "🎧", name: "무선 이어폰", unit: "개", price: 199_000, line: "업무 몰입을 위해 팀장님의 지시를 완벽히 차단합니다." },
  { emoji: "🎮", name: "게임기", unit: "대", price: 650_000, line: "재택근무 생산성 극대화 장비로 분류 가능합니다." },
  { emoji: "💻", name: "노트북", unit: "대", price: 1_500_000, line: "이직 플랫폼 접속 전용 고성능 단말기 확보 완료." },
];

/** 지금 금액으로 살 수 있는 가장 비싼 물건과, 다음 목표 */
export function lootFor(won: number) {
  const index = LOOT.findLastIndex((item) => item.price <= won);
  return {
    got: index >= 0 ? LOOT[index] : null,
    count: index >= 0 ? Math.floor(won / LOOT[index].price) : 0,
    next: LOOT[index + 1] ?? null,
  };
}
