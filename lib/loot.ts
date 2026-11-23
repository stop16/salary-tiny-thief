/*
 * 훔친 월급으로 살 수 있는 물건. 가격은 2026년 한국 기준 대략적인 값이며 브랜드와 지역마다 다릅니다.
 * 가격 오름차순으로 둡니다.
 */

export type Loot = { emoji: string; name: string; unit: string; price: number; line: string };

export const LOOT: Loot[] = [
  { emoji: "🧻", name: "휴지", unit: "칸", price: 2, line: "1초 만에 해냈습니다. 회사 휴지는 원래 공짜지만요." },
  { emoji: "📄", name: "A4 용지", unit: "장", price: 10, line: "프린터 옆에서 한 장 챙긴 기분입니다." },
  { emoji: "🥤", name: "종이컵", unit: "개", price: 30, line: "탕비실 종이컵 하나, 정당하게 벌었습니다." },
  { emoji: "☕", name: "믹스커피", unit: "봉", price: 150, line: "탕비실의 금괴. 두 봉 타면 프로 루팡." },
  { emoji: "🍬", name: "사탕", unit: "개", price: 300, line: "시작이 반입니다. 나머지 반은 내일 훔치세요." },
  { emoji: "🐟", name: "붕어빵", unit: "마리", price: 1_000, line: "팥이냐 슈크림이냐는 퇴근 후에 고민합시다." },
  { emoji: "🍙", name: "삼각김밥", unit: "개", price: 1_500, line: "포장 뜯는 순서를 틀리면 김이 찢어집니다." },
  { emoji: "🧊", name: "저가 커피 아이스 아메리카노", unit: "잔", price: 2_000, line: "회사가 사 준 커피라고 생각하면 더 시원합니다." },
  { emoji: "🍱", name: "편의점 도시락", unit: "개", price: 5_500, line: "점심값을 일 안 하고 벌었습니다." },
  { emoji: "🍰", name: "카페 조각 케이크", unit: "조각", price: 6_500, line: "커피는 회사 탕비실에서, 케이크는 회사 돈으로." },
  { emoji: "🍲", name: "국밥", unit: "그릇", price: 11_000, line: "든든하게 먹고 오후에도 든든하게 쉬세요." },
  { emoji: "🎬", name: "영화 관람권", unit: "장", price: 15_000, line: "업무 시간에 번 돈으로 보는 영화가 제일 재밌습니다." },
  { emoji: "🍗", name: "치킨", unit: "마리", price: 23_000, line: "오늘 저녁은 회사가 쏩니다. 회사만 모를 뿐." },
  { emoji: "🍕", name: "라지 피자", unit: "판", price: 32_000, line: "팀원들과 나눠 먹으면 공범이 됩니다." },
  { emoji: "🥩", name: "삼겹살 2인분과 소주", unit: "세트", price: 50_000, line: "회식은 싫지만 이건 좋습니다." },
  { emoji: "✈️", name: "제주 왕복 항공권(비수기)", unit: "장", price: 150_000, line: "연차까지 훔치진 마세요." },
  { emoji: "🎧", name: "무선 이어폰", unit: "개", price: 199_000, line: "노이즈 캔슬링으로 팀장님 목소리를 지웁니다." },
  { emoji: "🎮", name: "게임기", unit: "대", price: 650_000, line: "다음 단계: 게임하는 척하는 화면이 필요합니다." },
  { emoji: "💻", name: "노트북", unit: "대", price: 1_500_000, line: "이쯤 되면 이직 준비용입니다." },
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
