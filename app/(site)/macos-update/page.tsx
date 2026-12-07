import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { GuideExtras } from "../_components/guide-extras";
import { StealSummary } from "../_components/steal-summary";
import { ScreenPreview } from "../_components/screen-preview";
import { TitleLaunch } from "../_components/title-launch";

export const metadata: Metadata = {
  title: "가짜 맥 업데이트 화면 - 일하는 척 맥북에 띄워두기",
  description:
    "검은 화면에 로고와 진행 막대만 있는 macOS 업데이트 설치 화면을 브라우저 전체 화면으로 띄웁니다. 막대는 천천히 차오르다 끝 바로 앞에서 멈춥니다. 설치 없이 바로 씁니다.",
  alternates: { canonical: "/macos-update" },
};

const steps = [
  "아래 '화면 띄우기' 버튼을 누릅니다.",
  "화면을 한 번 클릭하면 전체 화면이 됩니다. 주소창과 메뉴 막대가 사라집니다.",
  "마우스를 화면 밖으로 치워 두면 끝입니다. 다시 클릭하거나 Esc를 누르면 원래대로 돌아옵니다.",
];

const faqs = [
  {
    q: "진짜 업데이트가 설치되나요?",
    a: "아니요. 브라우저에 그린 그림일 뿐이라 맥에는 아무것도 설치되거나 바뀌지 않습니다. 탭을 닫으면 그대로 사라집니다. Apple과는 관계없는 패러디 화면입니다.",
  },
  {
    q: "기다리면 막대가 끝까지 차나요?",
    a: "차지 않습니다. 처음 5분 동안 절반쯤 차고, 30분쯤 지나면 88% 근처에서 사실상 멈춥니다. 그 뒤로는 몇 시간을 두어도 그대로입니다.",
  },
  {
    q: "남은 시간은 왜 안 나오나요?",
    a: "macOS 27의 재시동 후 화면에는 로고와 진행 막대만 있고 글자가 없어서, 그 모습 그대로 만들었습니다.",
  },
  {
    q: "전체 화면은 어떻게 끄나요?",
    a: "화면을 다시 클릭하거나 Esc를 누르면 원래 창으로 돌아옵니다. 그다음 탭을 닫으면 됩니다.",
  },
  {
    q: "윈도우 컴퓨터에서도 쓸 수 있나요?",
    a: "띄울 수는 있습니다. 다만 윈도우 노트북에 사과 로고가 뜨면 설명할 일이 생기니, 윈도우에서는 가짜 윈도우 업데이트 화면을 쓰는 편이 낫습니다.",
  },
  {
    q: "개인정보가 저장되나요?",
    a: "화면은 아무것도 입력받지 않습니다. 월급 좀도둑 계산기를 위해 화면을 띄워 둔 시간만 이 브라우저에 기록하며, 서버로 보내지 않습니다. 사이트 전체의 쿠키와 광고에 관한 내용은 개인정보처리방침에 정리해 두었습니다.",
  },
];

export default function MacosUpdateGuide() {
  return (
    <>
      <header className="hero reveal" style={{ animationDelay: "40ms" }}>
        <p className="docno">
          <span>솔루션 05</span>
          <span>감성적 지연 매뉴얼</span>
        </p>
        <TitleLaunch title="가짜 맥 업데이트 화면" href="/macosupdate" />
        <p className="hero-subtitle">
          텍스트 한 줄 없이 우아하게 일을 미루는 미니멀리즘의 정점. 진행 막대가 88% 부근에서 품격 있게 멈춰 서는
          macOS 업데이트 설치 화면을 무설치로 배포합니다.
        </p>
      </header>

      <ScreenPreview
        src="/screens/macos-update.png"
        alt="검은 바탕 한가운데에 밝은 회색 사과 모양 로고가 있고, 화면 아래쪽에 절반쯤 찬 얇은 진행 막대가 있는 가짜 macOS 업데이트 화면"
        caption="미리 보기: 실제로 뜨는 화면입니다. 글자는 한 줄도 없습니다."
      />

      <section className="guide glass reveal" style={{ animationDelay: "120ms" }} aria-labelledby="guide-steps">
        <h2 id="guide-steps" className="queue-title">사용 방법</h2>
        <ol className="guide-steps">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <Link href="/macosupdate" className="feature-cta guide-launch">
          화면 띄우기
          <ArrowUpRight size={16} weight="bold" />
        </Link>
      </section>

      <StealSummary screen="macosupdate" />

      <article className="guide policy doc-sheet reveal" style={{ animationDelay: "180ms" }} aria-label="화면 해설과 제작 노트">
        <section>
          <h2>화면 해설: 무엇이 보이나</h2>
          <p>
            화면을 띄우면 모니터 전체가 검은색이 됩니다. 한가운데에 밝은 회색 로고가 하나 있고, 화면 아래쪽에 얇은 진행
            막대가 하나 있습니다. 글자도, 숫자도, 남은 시간도 없습니다. 화면에 있는 것은 이 두 가지가 전부입니다.
          </p>
          <p>
            진행 막대는 6%에서 시작해 처음에는 눈에 보일 만큼 차오릅니다. 5분이 지나면 절반을 조금 넘고, 15분이면 80%를
            넘깁니다. 그다음부터는 점점 느려져 88% 앞에서 멈춘 것처럼 보입니다. 로고와 막대의 크기는 모니터 높이에 맞춰
            정해지므로 맥북 화면에서도, 외장 모니터에서도 비율이 같습니다. 마우스 포인터는 화면 위에서 보이지 않습니다.
          </p>
        </section>

        <section>
          <h2>제작 뒷이야기: 실제 화면을 어떻게 옮겼나</h2>
          <p>
            macOS 27 맥북을 촬영한 영상을 프레임 단위로 멈춰 놓고 비율을 쟀습니다. 로고는 화면 정중앙에 있고 순백이 아닌
            밝은 회색입니다. 진행 막대는 로고 바로 밑이 아니라 화면 높이의 87%쯤 되는 아래쪽에 따로 떨어져 있고, 길이는
            화면 너비의 6분의 1 정도입니다.
          </p>
          <p>
            윈도우 화면은 37%라는 숫자가 멈춰 있지만, 맥 화면에는 숫자가 없어서 막대를 움직이게 했습니다. 실제 업데이트도
            막대가 느리게 차다가 한참 멈추기를 되풀이하므로, 차오르는 속도가 계속 줄어드는 곡선 하나로 그 느낌을 냈습니다.
            끝까지 차지 않는 이유는 윈도우 화면과 같습니다. 다 차면 재시동을 해야 하는데, 이 화면은 재시동하는 법을
            모릅니다.
          </p>
        </section>

        <section>
          <h2>어울리는 상황과 안 어울리는 상황</h2>
          <ul>
            <li>
              <strong>어울리는 곳.</strong> 맥을 쓰는 사무실, 그리고 업데이트 알림을 며칠째 미뤄 온 사람의 자리입니다.
            </li>
            <li>
              <strong>윈도우 컴퓨터.</strong> 사과 로고가 뜨는 순간 화면보다 컴퓨터가 더 주목받습니다.
            </li>
            <li>
              <strong>반나절 넘게 띄워 두는 경우.</strong> 실제 업데이트는 길어야 한두 시간입니다. 오후 내내 같은 자리에
              멈춘 막대는 IT 담당자를 부릅니다.
            </li>
            <li>
              <strong>자리를 비울 때 화면 잠금이 규정인 곳.</strong> 이 화면은 잠금이 아닙니다. 누가 클릭 한 번만 하면
              전체 화면이 풀리고 열려 있던 창이 그대로 드러납니다.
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

      <GuideExtras path="/macos-update" />

      <p className="landing-footer reveal" style={{ animationDelay: "200ms" }}>
        화면을 띄우면 브라우저 탭 제목도 &lsquo;소프트웨어 업데이트&rsquo;로 바뀝니다. 이 화면은 직장인 유머 패러디이며, Apple과는
        관계가 없습니다.
      </p>
    </>
  );
}
