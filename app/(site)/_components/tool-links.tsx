import Link from "next/link";
import { pages } from "@/lib/site";

// 계산기 같은 도구 페이지끼리 서로 잇는 목록. 위장 화면 소개 페이지는 LaunchPad가 따로 보여 줍니다.
const TOOLS: Record<string, string> = {
  "/salary-calculator": "지금 이 순간 훔치는 월급을 실시간으로 세고, 세금까지 뗀 명세서로 정산합니다.",
  "/salary-table": "연봉 2,400만 원부터 1억 원까지 실수령액과 초당 단가를 표 하나로 봅니다.",
  "/meeting-cost": "참석 인원과 시간을 넣으면 회의 한 번이 치킨 몇 마리인지 영수증으로 뽑습니다.",
};

export function ToolLinks({
  exclude,
  title = "같이 쓰면 좋은 계산기",
  note,
}: {
  exclude?: string;
  title?: string;
  note?: string;
}) {
  const tools = pages.filter((p) => !p.screen && p.path !== exclude && TOOLS[p.path]);
  if (!tools.length) return null;

  return (
    <section className="sec" aria-labelledby="tool-links">
      <div className="sec-head">
        <h2 id="tool-links">{title}</h2>
        {note && <span>{note}</span>}
      </div>
      <ul className="tool-links">
        {tools.map((p) => (
          <li key={p.path}>
            <Link href={p.path}>
              <strong>{p.title.split(" - ")[0]}</strong>
              <span>{TOOLS[p.path]}</span>
              <span className="tool-links-go" aria-hidden="true">
                바로 가기 →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
