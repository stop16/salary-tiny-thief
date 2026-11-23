import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: `${SITE_NAME}이 수집하는 정보와 쿠키, Google AdSense 광고, Google Analytics 방문 통계에 관한 개인정보처리방침입니다.`,
  alternates: { canonical: "/privacy" },
};

const EFFECTIVE_DATE = "2026년 11월 23일";

export default function PrivacyPolicy() {
  return (
    <>
      <header className="hero reveal" style={{ animationDelay: "40ms" }}>
        <p className="docno">
          <span>사내 규정 제1호</span>
          <span>개인정보 처리 기준</span>
        </p>
        <h1 className="guide-title">개인정보처리방침</h1>
        <p className="hero-subtitle">
          {SITE_NAME}(이하 &lsquo;사이트&rsquo;)은 회원가입이나 로그인 없이 쓰는 사이트이며, 이용자가 직접 입력하는
          개인정보를 받지 않습니다. 다만 광고 게재와 사이트 운영 과정에서 아래와 같은 정보가 자동으로 처리될 수
          있습니다.
        </p>
      </header>

      <article className="guide policy doc-sheet" style={{ animationDelay: "120ms" }}>
        <section>
          <h2>1. 수집하는 정보</h2>
          <p>사이트는 이름, 이메일, 전화번호 등 이용자를 식별할 수 있는 정보를 직접 수집하지 않습니다.</p>
          <p>
            <Link href="/salary-calculator">월급 좀도둑 계산기</Link>에 입력한 월급과 근무시간, 가짜 화면을 띄워 둔 시간
            기록은 이용자의 브라우저 저장소(localStorage)에만 저장되며 사이트 서버로 전송되지 않습니다. 계산기의 &lsquo;기록
            지우기&rsquo; 버튼이나 브라우저의 사이트 데이터 삭제로 언제든 지울 수 있습니다.
          </p>
          <p>
            사이트에 접속하면 호스팅 서비스 제공업체인 Vercel의 서버에 IP 주소, 브라우저 종류, 접속 시각, 방문한 페이지 같은
            접속 기록이 남을 수 있습니다. 이 기록은 서비스 안정성 확보와 보안을 위해서만 쓰입니다.
          </p>
          <p>
            사이트는 방문 통계를 내기 위해 Google Analytics를 사용합니다. Google Analytics는 쿠키를 이용해 방문한 페이지,
            머문 시간, 유입 경로, 기기와 브라우저 종류, 대략적인 접속 지역을 수집하며, 이름이나 연락처처럼 이용자를 직접
            식별하는 정보는 수집하지 않습니다. 이 통계는 어떤 페이지가 읽히는지 파악해 사이트를 고치는 데에만 씁니다.
            가짜 화면에는 측정 코드를 넣지 않았습니다. 수집을 원하지 않으면{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
              Google Analytics 차단 브라우저 부가 기능
            </a>
            을 설치하거나 브라우저에서 쿠키 저장을 막으면 됩니다.
          </p>
        </section>

        <section>
          <h2>2. 쿠키와 Google AdSense 광고</h2>
          <p>
            사이트는 Google AdSense를 통해 광고를 게재합니다. Google을 포함한 제3자 광고 업체는 쿠키를 사용해 이용자가
            이 사이트나 다른 사이트를 방문한 기록을 바탕으로 광고를 보여 줄 수 있습니다.
          </p>
          <ul>
            <li>
              Google은 광고 쿠키를 사용해 이용자의 방문 기록에 따라 이 사이트와 다른 웹사이트에 광고를 게재합니다.
            </li>
            <li>
              맞춤 광고를 원하지 않으면{" "}
              <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">
                Google 내 광고 센터
              </a>
              에서 끌 수 있습니다.
            </li>
            <li>
              제3자 광고 업체의 쿠키는{" "}
              <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">
                www.aboutads.info
              </a>
              에서 거부할 수 있습니다.
            </li>
            <li>
              Google이 광고에서 정보를 사용하는 방식은{" "}
              <a href="https://policies.google.com/technologies/ads?hl=ko" target="_blank" rel="noopener noreferrer">
                Google 광고 정책
              </a>
              에서 확인할 수 있습니다.
            </li>
          </ul>
          <p>
            브라우저 설정에서 쿠키 저장을 막을 수도 있습니다. 쿠키를 막아도 사이트의 화면은 그대로 쓸 수 있으며, 광고가
            덜 관련 있게 표시될 수 있습니다.
          </p>
        </section>

        <section>
          <h2>3. 정보의 보관과 제3자 제공</h2>
          <p>
            사이트는 이용자의 개인정보를 따로 저장하거나 판매하지 않으며, 법령에 따른 요청이 있는 경우를 빼고는 제3자에게
            제공하지 않습니다. 광고와 방문 통계 쿠키로 처리되는 정보는 Google 등 해당 업체의 정책에 따라 관리됩니다.
          </p>
        </section>

        <section>
          <h2>4. 문의</h2>
          <p>
            개인정보 처리에 관한 문의는 아래 이메일로 보내 주세요.
            <br />
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </section>

        <section>
          <h2>5. 방침의 변경</h2>
          <p>
            이 방침은 {EFFECTIVE_DATE}부터 적용됩니다. 내용이 바뀌면 이 페이지에 바로 반영하고 적용일을 고쳐 적습니다.
            서비스 이용과 면책에 관한 사항은 <Link href="/terms">이용약관</Link>에서 함께 확인할 수 있습니다.
          </p>
        </section>
      </article>
    </>
  );
}
