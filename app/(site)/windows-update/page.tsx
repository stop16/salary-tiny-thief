import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { GuideExtras } from "../_components/guide-extras";
import { StealSummary } from "../_components/steal-summary";
import { ScreenPreview } from "../_components/screen-preview";
import { TitleLaunch } from "../_components/title-launch";

export const metadata: Metadata = {
  title: "가짜 윈도우 업데이트 화면 - 일하는 척 모니터에 띄워두기",
  description:
    "37%에서 멈춘 Windows 11 업데이트 화면을 브라우저 전체 화면으로 띄웁니다. 일하기 싫을 때, 자리를 비울 때 설치 없이 바로 쓰는 가짜 업데이트 화면.",
  alternates: { canonical: "/windows-update" },
};

const steps = [
  "아래 '화면 띄우기' 버튼을 누릅니다.",
  "화면을 한 번 클릭하거나 F11을 누르면 전체 화면이 됩니다. 주소창과 작업 표시줄이 사라집니다.",
  "마우스를 화면 밖으로 치워 두면 끝입니다. 다시 클릭하거나 F11을 누르면 원래대로 돌아옵니다.",
];

const faqs = [
  {
    q: "진짜 업데이트가 설치되나요?",
    a: "아니요. 브라우저에 그린 그림일 뿐이라 컴퓨터에는 아무것도 설치되거나 바뀌지 않습니다. 탭을 닫으면 그대로 사라집니다. Microsoft와는 관계없는 패러디 화면입니다.",
  },
  {
    q: "전체 화면은 어떻게 끄나요?",
    a: "화면을 다시 클릭하거나 F11 또는 Esc를 누르면 원래 창으로 돌아옵니다. 그다음 탭을 닫으면 됩니다.",
  },
  {
    q: "맥에서도 쓸 수 있나요?",
    a: "네. 맥에서는 화면을 클릭하면 전체 화면이 켜지고 꺼집니다. 화면 모양은 Windows 11 그대로라, 맥 사용자라면 오히려 수상해 보일 수 있습니다.",
  },
  {
    q: "띄워 두면 모니터가 꺼지지 않나요?",
    a: "이 화면은 절전을 막지 않습니다. 오래 띄워 두려면 운영체제의 화면 끄기와 절전 시간을 늘려 두세요. 업데이트 중인데 모니터가 꺼지면 꽤 어색합니다.",
  },
  {
    q: "오른쪽 클릭이 안 되는데 고장인가요?",
    a: "일부러 막아 두었습니다. 진짜 업데이트 화면에는 오른쪽 클릭 메뉴가 뜨지 않기 때문입니다. 탭을 닫으면 원래대로 쓸 수 있습니다.",
  },
  {
    q: "기다리면 37%가 언젠가 오르나요?",
    a: "오르지 않습니다. 몇 시간을 띄워 두어도 37%이고, 움직이는 것은 가운데의 흰 점 여섯 개뿐입니다. 100%가 되어 재부팅하는 장면은 일부러 만들지 않았습니다.",
  },
  {
    q: "개인정보가 저장되나요?",
    a: "화면은 아무것도 입력받지 않습니다. 월급 좀도둑 계산기를 위해 화면을 띄워 둔 시간만 이 브라우저에 기록하며, 서버로 보내지 않습니다. 사이트 전체의 쿠키와 광고에 관한 내용은 개인정보처리방침에 정리해 두었습니다.",
  },
];

export default function WindowsUpdateGuide() {
  return (
    <>
      <header className="hero reveal" style={{ animationDelay: "40ms" }}>
        <p className="docno">
          <span>솔루션 01</span>
          <span>무응답 위장 매뉴얼</span>
        </p>
        <TitleLaunch title="가짜 윈도우 업데이트 화면" href="/win11update" />
        <p className="hero-subtitle">
          최고의 작업은 아무것도 하지 않는 작업입니다. 37%에서 한 치의 오차도 없이 영원히 멈춰 있는 프리미엄 Windows 11
          업데이트 디스플레이를 무설치로 배포합니다.
        </p>
      </header>

      <ScreenPreview
        src="/screens/windows-update-37.png"
        alt="검은 바탕 가운데에 흰 점 여섯 개가 돌고, 그 아래 '업데이트 작업 중 37%', 'PC를 끄지 마세요. 이 작업은 시간이 걸립니다.', 화면 맨 아래 'PC가 여러 번 다시 시작됩니다.'가 적힌 가짜 Windows 11 업데이트 화면"
        caption="미리 보기: 실제로 뜨는 화면입니다. 진행률은 37%에서 움직이지 않습니다."
      />

      <section className="guide glass reveal" style={{ animationDelay: "120ms" }} aria-labelledby="guide-steps">
        <h2 id="guide-steps" className="queue-title">사용 방법</h2>
        <ol className="guide-steps">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <Link href="/win11update" className="feature-cta guide-launch">
          화면 띄우기
          <ArrowUpRight size={16} weight="bold" />
        </Link>
      </section>

      <StealSummary screen="win11update" />

      <article className="guide policy doc-sheet reveal" style={{ animationDelay: "180ms" }} aria-label="화면 해설과 제작 노트">
        <section>
          <h2>화면 해설: 무엇이 보이나</h2>
          <p>
            화면을 띄우면 Windows 11 업데이트 특유의 검은 바탕이 모니터를 가득 채웁니다. 한가운데에는 흰 점 여섯 개가 원을
            그리며 돌고, 그 아래 두 줄(&lsquo;업데이트 작업 중 37%&rsquo;, &lsquo;PC를 끄지 마세요. 이 작업은 시간이
            걸립니다.&rsquo;)과 화면 맨 아래 한 줄(&lsquo;PC가 여러 번 다시 시작됩니다.&rsquo;)이 적혀 있습니다. 한국어 외
            브라우저 언어로 접속하면 영문 Windows 11 화면(&ldquo;You&apos;re 37% there.&rdquo;, &ldquo;Please keep your
            computer on.&rdquo;)으로 자동 전환됩니다.
          </p>
          <p>
            점 여섯 개는 0.17초 간격으로 차례로 출발해 빨라졌다 느려졌다 하며 두 바퀴를 돌고, 4초마다 같은 동작을
            되풀이합니다. 숫자는 처음부터 끝까지 37%입니다. 마우스 포인터는 화면 위에서 보이지 않고, 글자와 스피너 크기는
            모니터 높이에 비례해 노트북에서 띄우든 큰 모니터에서 띄우든 비율이 같습니다. Windows에서는 맑은 고딕과 Segoe UI로
            그리고, 그 글꼴이 없는 컴퓨터에서는 비슷한 글꼴로 대신합니다.
          </p>
        </section>

        <section>
          <h2>왜 하필 37%에서 멈추나 (제작 뒷이야기)</h2>
          <p>
            진행률이 움직이면 언젠가 100%가 됩니다. 100%가 되면 재부팅을 해야 하는데, 이 화면은 재부팅하는 법을 모릅니다.
            그래서 숫자를 움직이지 않기로 했습니다.
          </p>
          <p>
            숫자 고르기에는 나름의 회의가 있었습니다. 0%는 &lsquo;이제 막 시작했네&rsquo;라는 말을 듣고, 99%는 &lsquo;곧
            끝나겠네&rsquo;라며 옆에서 같이 기다려 주는 친절한 동료를 부릅니다. 37%는 끝이 언제인지 아무도 짐작하지 못하는
            숫자라, 질문이 따라오지 않습니다. 대신 점 여섯 개는 쉬지 않고 돌게 했습니다. 숫자가 멈춰 있어도 무언가 돌고 있으면
            사람들은 &lsquo;멈춘 게 아니라 일하는 중&rsquo;이라고 받아들입니다.
          </p>
          <p>
            그 밖의 장치는 들키지 않기 위한 것들입니다. 진짜 업데이트 화면에서 커서가 돌아다니면 이상하니 숨겼고, 오른쪽
            클릭 메뉴는 막았고, 브라우저 탭 제목도 &lsquo;Windows 업데이트&rsquo;로 바꿨습니다. 덧붙여 화면 낭독기에도 이
            화면은 진행률 37%라고 정직하게 알려 줍니다. 거짓말은 한 군데에서만 하는 것이 원칙입니다.
          </p>
        </section>

        <section>
          <h2>어울리는 상황과 안 어울리는 상황</h2>
          <p>
            어울리는 곳은 Windows 컴퓨터를 쓰는 사무실, 점심 직후 소화가 덜 된 오후, 그리고 &lsquo;업데이트 때문에 컴퓨터를
            못 써요&rsquo;가 아직 통하는 평화로운 부서입니다. 동료에게 장난으로 띄워 주거나, 사내 행사에서 IT 농담 소품으로
            쓰기에도 좋습니다.
          </p>
          <ul>
            <li>
              <strong>맥에서 띄우는 경우.</strong> 모양이 Windows 11 그대로라, 사과 로고가 붙은 노트북에 이 화면이 뜨면 해명할
              거리가 하나 늘어납니다.
            </li>
            <li>
              <strong>IT 팀이 업데이트를 직접 관리하는 회사.</strong> &lsquo;그 업데이트, 저희가 보낸 적 없는데요&rsquo;라는
              말을 듣게 됩니다.
            </li>
            <li>
              <strong>반나절 넘게 띄워 두는 경우.</strong> 진짜 업데이트는 언젠가 끝납니다. 오후 내내 37%면 걱정해 주는 사람이
              생기고, 걱정은 대개 IT 팀 호출로 이어집니다.
            </li>
            <li>
              <strong>자리를 비울 때 화면 잠금이 규정인 곳.</strong> 이 화면은 잠금이 아닙니다. 누가 마우스를 한 번 누르면
              전체 화면이 풀리고 열려 있던 창이 그대로 드러납니다. 보안 규정이 있다면 규정대로 잠그는 것이 맞습니다.
            </li>
          </ul>
        </section>
      </article>

      <section className="guide policy glass reveal" style={{ animationDelay: "160ms" }} aria-labelledby="guide-faq">
        <h2 id="guide-faq" className="queue-title">자주 묻는 질문</h2>
        <dl className="faq">
          {faqs.map(({ q, a }) => (
            <div key={q}>
              <dt>{q}</dt>
              <dd>{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <GuideExtras path="/windows-update" />

      <p className="landing-footer reveal" style={{ animationDelay: "200ms" }}>
        화면을 띄우면 브라우저 탭 제목도 &lsquo;Windows 업데이트&rsquo;로 바뀝니다. 이 화면은 직장인 유머 패러디이며, 잠시 숨 돌릴 때나 동료와 가볍게 웃는 용도로 즐겨 주세요.
      </p>
    </>
  );
}
