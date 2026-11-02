"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { TOPIC_LABELS } from "@/lib/fake-screens/topic-labels";

type Act = { name: string; desc: string };

/** 시나리오·막을 고르는 위장 화면 소개 페이지 공용 패널 (사용 방법 + 막 목록) */
export default function ScreenLauncher({ screenPath, steps, acts }: { screenPath: string; steps: string[]; acts: Act[] }) {
  // 0 = 랜덤, 1~4 = 시나리오 고정
  const [topic, setTopic] = useState(0);

  const href = (act?: number) => {
    const params = new URLSearchParams();
    if (topic > 0) params.set("topic", String(topic));
    if (act) params.set("act", String(act));
    const query = params.toString();
    return query ? `${screenPath}?${query}` : screenPath;
  };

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

        <Link href={href()} className="feature-cta guide-launch">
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
                <Link href={href(i)} className="act-launch" aria-label={`${i}막 ${name}부터 화면 띄우기`}>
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
