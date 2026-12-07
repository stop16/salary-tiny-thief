import type { Metadata } from "next";
import { GuideExtras } from "../_components/guide-extras";
import { StealSummary } from "../_components/steal-summary";
import ScreenLauncher from "../_components/screen-launcher";
import { ScreenPreview } from "../_components/screen-preview";
import { TitleLaunch } from "../_components/title-launch";

export const metadata: Metadata = {
  title: "가짜 Claude Code 화면 - AI한테 일 시키는 척 모니터에 띄워두기",
  description:
    "Claude Code가 열심히 코드를 고치다 과부하로 끝없이 대기하는 터미널 화면을 브라우저 전체 화면으로 띄웁니다. 방향키로 장면을 넘길 수 있고, 설치 없이 바로 씁니다.",
  alternates: { canonical: "/claude-code" },
};

const steps = [
  "아래에서 시나리오를 고르고 '화면 띄우기' 버튼을 누릅니다. 고르지 않으면 무작위로 나옵니다.",
  "화면을 한 번 클릭하거나 F11을 누르면 전체 화면이 됩니다. 주소창과 작업 표시줄이 사라집니다.",
  "그대로 두면 Claude Code가 파일을 읽고, 코드를 고치고, 테스트를 돌리다가 과부하에 걸려 하염없이 기다립니다.",
  "기다릴 시간이 없다면 → 키로 다음 장면, ← 키로 이전 장면으로 넘길 수 있습니다. 화면에는 아무 표시도 나지 않습니다.",
];

const acts = [
  { name: "시작", desc: "시작 화면과 깜빡이는 입력창. 약 10초." },
  { name: "착수", desc: "요청을 타이핑하고, 코드베이스를 조사하고, 할 일 목록을 세웁니다. 약 1분." },
  { name: "작업", desc: "파일 읽기, 검색, 코드 diff, 테스트 실패와 수정이 이어지며 화면이 계속 밀려 올라갑니다. 약 7분." },
  { name: "버벅임", desc: "과부하(529) 재시도가 몇 번 끼었다가 회복하고, 마지막 검증 단계에 들어갑니다. 약 3분." },
  { name: "무한 대기", desc: "마지막 명령이 '실행 중'인 채로 멈춥니다. 경과 시간만 영원히 올라갑니다." },
];

const faqs = [
  {
    q: "진짜 Claude Code가 실행되나요?",
    a: "아니요. 미리 짜 둔 장면을 브라우저에 그릴 뿐입니다. 컴퓨터의 파일이나 계정에는 아무것도 하지 않고, AI 사용량도 들지 않습니다. Anthropic과는 관계없는 패러디 화면입니다.",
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
    q: "띄워 두면 모니터가 꺼지지 않나요?",
    a: "이 화면은 절전을 막지 않습니다. 오래 띄워 두려면 운영체제의 화면 끄기와 절전 시간을 늘려 두세요. AI가 일하는 중인데 모니터가 꺼지면 꽤 어색합니다.",
  },
  {
    q: "화면에 'esc to interrupt'라고 나오는데, Esc를 누르면 멈추나요?",
    a: "멈추지 않습니다. 그 문구는 진짜 터미널처럼 보이기 위한 장식이고, Esc를 누르면 전체 화면이었던 경우 그것만 풀립니다. 장면은 그대로 계속 재생됩니다.",
  },
  {
    q: "529 Overloaded 오류는 진짜 오류인가요?",
    a: "아니요. 서비스가 붐빌 때 나오는 오류 문구의 모양을 흉내 내 미리 짜 둔 장면에 넣은 것입니다. 이 화면이 실제 서비스에 접속하는 일은 없으니, 화면에 뜬다고 해서 지금 서비스에 문제가 있다는 뜻은 아닙니다.",
  },
  {
    q: "개인정보가 저장되나요?",
    a: "화면은 아무것도 입력받지 않습니다. 월급 좀도둑 계산기를 위해 화면을 띄워 둔 시간만 이 브라우저에 기록하며, 서버로 보내지 않습니다. 사이트 전체의 쿠키와 광고에 관한 내용은 개인정보처리방침에 정리해 두었습니다.",
  },
];

export default function ClaudeCodeGuide() {
  return (
    <>
      <header className="hero reveal" style={{ animationDelay: "40ms" }}>
        <p className="docno">
          <span>솔루션 02</span>
          <span>AI 책임 전가 매뉴얼</span>
        </p>
        <TitleLaunch title="가짜 Claude Code 화면" href="/claude" />
        <p className="hero-subtitle">
          현대인의 최첨단 면죄부. AI에게 거창한 리팩토링을 지시해 둔 뒤, 서버 과부하를 핑계로 합법적 커피 타임을 즐길 수
          있는 엔터프라이즈 터미널 시뮬레이터입니다.
        </p>
      </header>

      <ScreenPreview
        src="/screens/claude-code-retry.png"
        alt="어두운 터미널에 차트 컴포넌트 코드 수정 내역과 할 일 목록이 있고, 그 아래 빨간 'API Error (529 ... Overloaded)'와 'Retrying in 2 seconds… (attempt 3/10)' 줄이 뜬 가짜 Claude Code 화면"
        caption="미리 보기: 실제로 뜨는 화면입니다. 버벅임 막에서 과부하 오류가 나고, 재시도까지 남은 초를 세는 장면입니다."
      />

      <ScreenLauncher screenPath="/claude" steps={steps} acts={acts} />

      <StealSummary screen="claude" />

      <article className="guide policy doc-sheet reveal" style={{ animationDelay: "190ms" }} aria-label="화면 해설과 제작 노트">
        <section>
          <h2>화면 해설: 터미널에서 벌어지는 일</h2>
          <p>
            처음에는 테두리 상자 안에 환영 인사, 작은 픽셀 마스코트, 작업 폴더 경로, 최근 작업 네 줄과 새 기능 안내가 뜹니다.
            입력창에는 &lsquo;Try &quot;fix lint errors in src/&quot;&rsquo;라는 흐린 예시 문구가 깔려 있고, 8~12초쯤 지나면
            누군가 요청을 한 글자씩 치기 시작합니다. 타자 속도는 글자마다 0.06~0.16초 사이에서 들쭉날쭉합니다. 사람이
            치는 것처럼 보이게 하려는 것입니다.
          </p>
          <p>
            요청이 들어가면 화면 아래에 회전하는 별 모양 기호와 함께 Pondering, Marinating, Spelunking 같은 동사가 붙은
            대기 줄이 나타납니다. 동사는 열네 개 중에서 무작위로 고르고, 옆에는 경과 시간과 토큰 수가 올라가며, 그 아래로
            단축키 팁이 한 줄 붙습니다. 위쪽 로그에는 파일 읽기(Read), 검색(Search), 새 파일 작성(Write), 수정(Update)이
            차례로 쌓입니다. 수정은 빨간 줄과 초록 줄의 diff로, 명령 실행(Bash)은 결과 출력과 함께 보입니다.
          </p>
          <p>
            시나리오는 네 가지이고, 어느 것을 골라도 테스트가 한 번은 실패합니다. 대시보드는 늦게 도착한 이전 요청이 화면을
            덮어쓰는 버그, 인증은 재사용된 리프레시 토큰을 못 막는 구멍, 레거시 결제는 수수료 1원 차이, 다이어그램은 Mermaid
            문법 오류에서 한 번씩 넘어지고 고쳐집니다. 그다음 막에서는 &lsquo;API Error (529 … Overloaded)&rsquo;와 함께
            &lsquo;Retrying in N seconds&rsquo;가 뜨고, 기다리는 시간이 2초, 4초, 8초 남짓으로 늘어나다가 메시지가 사라지고 작업이
            이어집니다. 마지막 막에서는 E2E 테스트, 스테이징 마이그레이션 드라이런, 9월 정산 비교, 다이어그램 렌더링 같은
            오래 걸릴 법한 명령이 &lsquo;Running…&rsquo; 상태로 멈춥니다. 10초 남짓 지나면 토큰 수는 멈추고 경과 시간만
            계속 올라가며, 1분 반에서 4분에 한 번씩 동사만 바뀝니다.
          </p>
        </section>

        <section>
          <h2>제작 노트: 왜 이렇게 만들었나</h2>
          <p>
            AI에게 일을 맡긴 사람은 합법적으로 기다릴 수 있습니다. 이 화면은 그 기다림을 최대한 길게 늘린 것입니다. 다만
            처음부터 멈춰 있으면 수상하니, 앞부분에서는 실제로 일을 아주 많이 하게 했습니다. 멀리서 보면 글자가 쉬지 않고
            밀려 올라가는 것만으로 충분히 바빠 보입니다.
          </p>
          <p>
            테스트가 꼭 한 번 실패하는 것도 같은 이유입니다. 한 번에 모든 게 통과하는 작업 로그는 오히려 지어낸 것처럼 보입니다.
            끝에서 토큰 수만 멈추고 시간은 흐르게 한 것은, 명령이 정말로 붙잡혀 있을 때 터미널이 딱 그렇게 보이기 때문입니다.
            방향키로 장면을 건너뛰면 앞 장면의 출력이 한꺼번에 채워지고, 마지막 장면으로 곧장 가면 이미 20분 안팎을 기다린
            것처럼 시간이 맞춰집니다. 몇 시간을 켜 두어도 브라우저가 무거워지지 않도록, 로그는 오래된 줄부터 지우며 400줄
            안쪽으로 유지합니다.
          </p>
        </section>

        <section>
          <h2>어울리는 상황과 안 어울리는 상황</h2>
          <p>
            어울리는 곳은 개발팀, 그리고 옆자리 사람이 터미널 화면을 보면 일단 말을 아끼는 사무실입니다. &lsquo;지금 AI가
            마이그레이션 돌리는 중이라서요&rsquo;는 꽤 설득력 있는 문장입니다.
          </p>
          <ul>
            <li>
              <strong>개발과 거리가 먼 직무.</strong> 회계팀 모니터에 결제 모듈 리팩토링 로그가 흘러가면 그것대로 새로운
              걱정거리가 됩니다.
            </li>
            <li>
              <strong>회사에서 AI 코딩 도구를 쓰지 않는 경우.</strong> 화면이 그럴듯할수록 &lsquo;그거 누가 결제했어요?&rsquo;라는
              질문이 빨리 옵니다.
            </li>
            <li>
              <strong>코드를 아는 사람이 오래 들여다보는 경우.</strong> 화면 속 폴더 이름과 파일은 모두 지어낸 것이라, 우리
              회사 저장소가 아니라는 사실이 금방 드러납니다.
            </li>
            <li>
              <strong>화면 잠금이 보안 규정인 곳.</strong> 클릭 한 번이면 전체 화면이 풀립니다. 자리를 비울 때는 규정대로
              잠그세요.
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

      <GuideExtras path="/claude-code" />

      <p className="landing-footer reveal" style={{ animationDelay: "240ms" }}>
        화면을 띄우면 브라우저 탭 제목도 &lsquo;claude&rsquo;로 바뀝니다. 이 화면은 개발자 유머 패러디이며, 실제 AI API나 로컬 파일에 접근하지 않습니다.
      </p>
    </>
  );
}
