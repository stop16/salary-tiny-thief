"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";

// 순서는 app/claude/scenarios.ts의 TOPICS와 같아야 합니다(?topic=1이 첫 번째).
// 시나리오 데이터 전체를 소개 페이지 번들에 싣지 않으려고 이름만 따로 둡니다.
const TOPIC_LABELS = ["대시보드 버그 수정", "인증 마이그레이션", "레거시 결제 리팩토링", "아키텍처 다이어그램 작성"];

type Act = { name: string; desc: string };

function screenHref(topic: number, act?: number) {
  const params = new URLSearchParams();
  if (topic > 0) params.set("topic", String(topic));
  if (act) params.set("act", String(act));
  const query = params.toString();
  return query ? `/claude?${query}` : "/claude";
}

export default function Launcher({ steps, acts }: { steps: string[]; acts: Act[] }) {
  // 0 = 랜덤, 1~4 = 시나리오 고정
  const [topic, setTopic] = useState(0);

  return (
    <>
      <section className="guide glass reveal" style={{ animationDelay: "120ms" }} aria-labelledby="guide-steps">
        <h2 id="guide-steps" className="queue-title">사용 방법</h2>
        <ol className="guide-steps">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>

        <fieldset className="topic-picker">
          <legend className="queue-title">시나리오</legend>
          {["랜덤", ...TOPIC_LABELS].map((label, i) => (
            <label key={label} className="topic-chip">
              <input type="radio" name="topic" value={i} checked={topic === i} onChange={() => setTopic(i)} />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>

        <Link href={screenHref(topic)} className="feature-cta guide-launch">
          화면 띄우기
          <ArrowUpRight size={16} weight="bold" />
        </Link>
      </section>

      <section className="guide policy glass reveal" style={{ animationDelay: "160ms" }} aria-labelledby="guide-acts">
        <h2 id="guide-acts" className="queue-title">화면은 이렇게 흘러갑니다</h2>
        <dl className="faq">
          {acts.map(({ name, desc }, i) => (
            <div key={name} className="act-row">
              <dt>
                {i}막 · {name}
              </dt>
              <dd>{desc}</dd>
              <dd className="act-launch-cell">
                <Link href={screenHref(topic, i)} className="act-launch" aria-label={`${i}막 ${name}부터 화면 띄우기`}>
                  여기부터
                  <ArrowUpRight size={14} weight="bold" />
                </Link>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
