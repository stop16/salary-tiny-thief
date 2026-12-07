import type { Metadata } from "next";
import { GuideExtras } from "../_components/guide-extras";
import { StealSummary } from "../_components/steal-summary";
import ScreenLauncher from "../_components/screen-launcher";
import { ScreenPreview } from "../_components/screen-preview";
import { TitleLaunch } from "../_components/title-launch";

export const metadata: Metadata = {
  title: "가짜 Codex 화면 - 재연결만 하다 하루가 가는 AI 터미널 띄워두기",
  description:
    "Codex CLI가 코드를 고치다 연결이 끊겨 재시도만 반복하는 터미널 화면을 브라우저 전체 화면으로 띄웁니다. 방향키로 장면을 넘길 수 있고, 설치 없이 바로 씁니다.",
  alternates: { canonical: "/codex-cli" },
};

const steps = [
  "아래에서 시나리오를 고르고 '화면 띄우기' 버튼을 누릅니다. 고르지 않으면 무작위로 나옵니다.",
  "화면을 한 번 클릭하거나 F11을 누르면 전체 화면이 됩니다. 주소창과 작업 표시줄이 사라집니다.",
  "그대로 두면 Codex가 코드를 살피고, 고치고, 테스트를 돌리다가 연결이 끊겨 재연결만 반복합니다.",
  "기다릴 시간이 없다면 → 키로 다음 장면, ← 키로 이전 장면으로 넘길 수 있습니다. 화면에는 아무 표시도 나지 않습니다.",
];

const acts = [
  { name: "시작", desc: "OpenAI Codex 헤더와 깜빡이는 입력창. 약 10초." },
  { name: "착수", desc: "요청을 타이핑하고, 코드베이스를 훑고, 계획(Plan)을 세웁니다. 약 1분." },
  { name: "작업", desc: "파일 탐색, 코드 diff, 테스트 실패와 수정이 이어지며 화면이 밀려 올라가고 남은 컨텍스트가 줄어듭니다. 약 7분." },
  { name: "끊김", desc: "Reconnecting... 5/5까지 버티다 끝내 연결이 끊기고, '계속해줘'로 겨우 이어 갑니다. 약 4분." },
  { name: "무한 대기", desc: "마지막 명령이 'Running'인 채로 멈춥니다. 경과 시간만 영원히 올라갑니다." },
];

const faqs = [
  {
    q: "진짜 Codex가 실행되나요?",
    a: "아니요. 미리 짜 둔 장면을 브라우저에 그릴 뿐입니다. 컴퓨터의 파일이나 계정에는 아무것도 하지 않고, AI 사용량도 들지 않습니다. OpenAI와는 관계없는 패러디 화면입니다.",
  },
  {
    q: "Claude Code 화면과 뭐가 다른가요?",
    a: "하는 일(시나리오)은 같지만 화면 모양이 Codex CLI 그대로입니다. 그리고 과부하로 기다리는 대신, 연결이 끊겨 재연결을 다섯 번씩 시도하다 실패하는 쪽으로 버벅입니다. 쓰는 도구에 맞춰 고르면 됩니다.",
  },
  {
    q: "어떤 작업을 하는 척하나요?",
    a: "대시보드 버그 수정, 인증 마이그레이션, 레거시 결제 코드 리팩토링, 아키텍처 다이어그램 작성 중에서 고를 수 있습니다. '랜덤'으로 두면 띄울 때마다 무작위로 나옵니다.",
  },
  {
    q: "장면은 어떻게 넘기나요?",
    a: "→ 또는 ↓ 키는 다음 장면, ← 또는 ↑ 키는 이전 장면입니다. 넘긴 장면 앞의 출력은 한꺼번에 채워지고, 대기 시간도 그만큼 기다린 것처럼 맞춰집니다. 위의 막 목록에서 '여기부터'를 누르면 처음부터 그 장면으로 띄울 수도 있습니다.",
  },
  {
    q: "전체 화면은 어떻게 끄나요?",
    a: "화면을 다시 클릭하거나 F11 또는 Esc를 누르면 원래 창으로 돌아옵니다. 맥에서 F11이 안 먹히면 클릭으로 켜고 끄면 됩니다.",
  },
  {
    q: "화면 아래 'context left' 숫자는 뭔가요?",
    a: "AI가 한 번에 기억할 수 있는 대화 분량이 얼마나 남았는지 보여 주는 표시를 흉내 낸 것입니다. 이 화면에서는 출력이 쌓일 때마다 조금씩 줄어들도록 연출했을 뿐, 실제로 무언가를 쓰고 있지는 않습니다.",
  },
  {
    q: "'계속해줘'는 누가 입력한 건가요?",
    a: "화면이 스스로 입력합니다. 연결이 끊기는 장면 뒤에 '계속', '계속해줘', '이어서 해줘' 중 하나를 골라 사람이 치는 속도로 타이핑합니다. 그동안 키보드는 건드리지 않아도 됩니다.",
  },
  {
    q: "개인정보가 저장되나요?",
    a: "화면은 아무것도 입력받지 않습니다. 월급 좀도둑 계산기를 위해 화면을 띄워 둔 시간만 이 브라우저에 기록하며, 서버로 보내지 않습니다. 사이트 전체의 쿠키와 광고에 관한 내용은 개인정보처리방침에 정리해 두었습니다.",
  },
];

export default function CodexGuide() {
  return (
    <>
      <header className="hero reveal" style={{ animationDelay: "40ms" }}>
        <p className="docno">
          <span>솔루션 03</span>
          <span>네트워크 핑계 매뉴얼</span>
        </p>
        <TitleLaunch title="가짜 Codex 화면" href="/codex" />
        <p className="hero-subtitle">
          &ldquo;사내 와이파이가 또 불안정하네요&rdquo; 한마디로 오후를 통째로 방어하세요. 중요한 패치를 적용하다 연결이
          끊겨 재연결만 하염없이 시도하는 비운의 개발자 연출 패키지입니다.
        </p>
      </header>

      <ScreenPreview
        src="/screens/codex-reconnecting.png"
        alt="검은 터미널에 인증 미들웨어 코드 수정 내역이 빨간 삭제 줄과 초록 추가 줄로 보이고, 맨 아래에 'Reconnecting... 4/5'가 뜬 가짜 Codex 화면"
        caption="미리 보기: 실제로 뜨는 화면입니다. 코드를 고치다 연결이 끊겨 다섯 번 중 네 번째 재연결을 기다리는 장면입니다."
      />

      <ScreenLauncher screenPath="/codex" steps={steps} acts={acts} />

      <StealSummary screen="codex" />

      <article className="guide policy doc-sheet reveal" style={{ animationDelay: "190ms" }} aria-label="화면 해설과 제작 노트">
        <section>
          <h2>화면 해설: Codex가 일하다 끊기기까지</h2>
          <p>
            첫 화면은 &lsquo;&gt;_ OpenAI Codex&rsquo; 헤더 상자입니다. 모델 이름과 작업 폴더가 적혀 있고, 그 아래에 /init,
            /status, /approvals, /model, /review 다섯 가지 명령 안내가 나옵니다. 입력창의 흐린 문구는 &lsquo;Ask Codex to do
            anything&rsquo;. 잠시 뒤 요청이 한 글자씩 입력되고 작업이 시작됩니다.
          </p>
          <p>
            화면 아래 상태 줄은 단계마다 문구가 다릅니다. 처음에는 Exploring the codebase, Planning the approach처럼 둘러보는
            말이, 작업 중에는 Applying patch, Running tests, Investigating test failure 같은 말이 빛이 훑고 지나가는 글씨로
            나오고, 옆에서 경과 시간이 올라갑니다. 로그는 Codex 식으로 정리됩니다. 파일 읽기와 검색이 연달아 나오면
            &lsquo;Explored&rsquo; 한 덩어리로 묶여 쌓이고, 명령은 &lsquo;Ran&rsquo;, 수정은 &lsquo;Edited&rsquo;와 함께 더한 줄과
            뺀 줄 수가, 할 일 목록은 &lsquo;Updated Plan&rsquo; 아래 체크 표시와 취소선으로 갱신됩니다. 맨 아래의 &lsquo;context
            left&rsquo; 숫자는 출력이 한 덩어리 늘 때마다 1~2%씩 깎여 내려갑니다.
          </p>
          <p>
            사고는 &lsquo;끊김&rsquo; 막에서 납니다. 상태 줄이 &lsquo;Reconnecting... 1/5&rsquo;로 바뀌고, 처음엔 몇 초, 마지막엔
            30초 넘게 점점 길어지는 간격으로 5/5까지 버티다가 빨간 글씨로 &lsquo;stream disconnected before completion&rsquo;이 찍힙니다. 그러면 사용자가
            &lsquo;계속&rsquo;, &lsquo;계속해줘&rsquo;, &lsquo;이어서 해줘&rsquo; 중 하나를 입력하고 작업이 겨우 이어집니다. 같은 막에서
            다시 끊길 때는 몇 번 만에 복구됩니다. 마지막 막에서는 &lsquo;Running&rsquo; 옆에 명령 하나가 걸린 채, 상태 줄이
            Waiting for command output, Waiting for process to finish, Thinking 사이를 1분 반에서 4분 간격으로 오갑니다.
            경과 시간은 한 시간을 넘기면 시간 단위까지 붙여 계속 셉니다.
          </p>
        </section>

        <section>
          <h2>제작 노트: 같은 일, 다른 고장</h2>
          <p>
            이 화면은 Claude Code 화면과 같은 대본을 씁니다. 대시보드 버그, 인증 마이그레이션, 레거시 결제, 아키텍처 다이어그램
            네 가지 일을 똑같이 하고, 그리는 방식만 Codex 식으로 바꿨습니다. 대신 망가지는 방식은 다르게 했습니다. 저쪽이
            &lsquo;서버가 붐벼서 기다리는&rsquo; 쪽이라면, 이쪽은 &lsquo;연결이 끊겨서 다시 붙는&rsquo; 쪽입니다. 도구마다 사람을
            기다리게 하는 방식이 다르다는 점을 존중했습니다.
          </p>
          <p>
            가장 공들인 부분은 사용자가 치는 &lsquo;계속해줘&rsquo;입니다. 연결이 끊긴 뒤 누군가 이어 가라고 입력하는 장면이
            있어야, 이 자리의 주인이 아직 일에 관여하고 있다는 증거가 됩니다. 줄어드는 &lsquo;context left&rsquo;도 같은
            역할입니다. 거꾸로 가는 진행률처럼, 무언가를 열심히 써 버리고 있다는 인상을 줍니다. 장면을 건너뛰어도 끊김의
            흔적과 &lsquo;계속&rsquo; 입력은 로그에 남게 해 두었습니다. 사고 이력이 없는 작업 로그는 믿음이 덜 가기 때문입니다.
          </p>
        </section>

        <section>
          <h2>어울리는 상황과 안 어울리는 상황</h2>
          <p>
            어울리는 곳은 Codex를 실제로 쓰는 팀, 그리고 &lsquo;연결이 또 끊겼네요&rsquo;라는 한숨이 낯설지 않은 자리입니다.
            재연결 숫자가 오르는 동안에는 한숨을 쉬어도 자연스럽습니다.
          </p>
          <ul>
            <li>
              <strong>팀이 다른 AI 도구를 쓰는 경우.</strong> 모두 Claude Code를 쓰는데 혼자 Codex 화면이면 도구 선정 회의에
              불려 갈 수 있습니다. 그럴 땐 옆 화면을 고르세요.
            </li>
            <li>
              <strong>회사 네트워크가 실제로 자주 끊기는 곳.</strong> 화면이 지나치게 사실적이라 진짜 장애 신고가 들어갈 수
              있습니다.
            </li>
            <li>
              <strong>화면 공유 중인 회의.</strong> 공유 창에 이 탭이 잡히면 설명이 길어집니다.
            </li>
            <li>
              <strong>화면 잠금이 보안 규정인 곳.</strong> 클릭 한 번이면 전체 화면이 풀립니다. 규정이 있다면 잠금이
              우선입니다.
            </li>
          </ul>
        </section>
      </article>

      <section className="guide policy glass reveal" style={{ animationDelay: "200ms" }} aria-labelledby="guide-faq">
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

      <GuideExtras path="/codex-cli" />

      <p className="landing-footer reveal" style={{ animationDelay: "240ms" }}>
        화면을 띄우면 브라우저 탭 제목도 &lsquo;codex&rsquo;로 바뀝니다. 이 화면은 개발자 유머 패러디이며, 실제 AI API나 로컬 파일에 접근하지 않습니다.
      </p>
    </>
  );
}
