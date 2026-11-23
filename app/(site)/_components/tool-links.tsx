import Link from "next/link";
import { pages } from "@/lib/site";

// 계산기 같은 도구 페이지끼리 서로 잇는 목록. 위장 화면 소개 페이지는 LaunchPad가 따로 보여 줍니다.
const TOOLS: Record<string, string> = {
  "/salary-calculator": "자리에 앉아 있는 매 초를 수익으로 환산하고, 국세청 몫까지 뗀 순수익 명세서를 발급합니다.",
  "/salary-table": "연봉 2,400만 원부터 1억 원까지 실수령액과 화장실 체류 가치를 투명하게 공시합니다.",
  "/meeting-cost": "결론 없는 회의를 인건비 영수증과 치킨 마릿수로 감사하여 메일 대체를 권고합니다.",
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
