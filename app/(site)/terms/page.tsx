import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "이용약관",
  description: `${SITE_NAME}의 서비스 이용약관과 패러디 화면, 월급 계산기 관련 면책 고지입니다.`,
  alternates: { canonical: "/terms" },
};

const EFFECTIVE_DATE = "2026년 11월 23일";

export default function TermsOfService() {
  return (
    <>
      <header className="hero reveal" style={{ animationDelay: "40ms" }}>
        <p className="docno">
          <span>사내 규정 제2호</span>
          <span>서비스 이용 및 면책 기준</span>
        </p>
        <h1 className="guide-title">이용약관</h1>
        <p className="hero-subtitle">
          {SITE_NAME}(이하 &lsquo;사이트&rsquo;)은 직장인을 위한 유머 패러디 화면과 어림 월급 계산기, 직장생활 정보를
          무료로 제공합니다. 사이트를 이용하기 전에 아래 안내와 면책 사항을 확인해 주세요.
        </p>
      </header>

      <article className="guide policy doc-sheet" style={{ animationDelay: "120ms" }}>
        <section>
          <h2>1. 목적 및 서비스 성격</h2>
          <p>
            사이트는 가짜 화면 시뮬레이션, <Link href="/salary-calculator">월급 좀도둑 계산기</Link>,{" "}
            <Link href="/salary-table">연봉별 좀도둑 단가표</Link>,{" "}
            <Link href="/meeting-cost">회의 비용 계산기</Link>, <Link href="/blog">사내 게시판(블로그)</Link> 콘텐츠를
            통해 잠깐의 유머와 참고 정보를 제공하는 무료 웹 서비스입니다.
          </p>
          <p>
            모든 화면과 문구는 직장 내 공감을 바탕으로 한 가벼운 유머일 뿐, 실제 업무 방해나 근무 태만, 부정행위를
            권장하거나 조장할 목적이 아닙니다.
          </p>
        </section>

        <section>
          <h2>2. 패러디 화면 및 상표권과 저작권 고지</h2>
          <p>
            사이트가 제공하는 Windows 업데이트, Excel 계산 중, Claude Code, Codex 화면 등은 브라우저에서 HTML, CSS, 스크립트로
            구현한 패러디 화면입니다. 이용자의 컴퓨터에 어떤 프로그램도 설치하거나 로컬 파일을 수정하지 않으며, 실제 AI
            API나 외부 계정에도 접근하지 않습니다.
          </p>
          <p>
            각 화면에 언급되거나 참고한 운영체제와 소프트웨어 명칭은 패러디 표현을 위한 것이며, 사이트는 Microsoft,
            Anthropic, OpenAI 등 각 제작사와 제휴, 후원, 승인 관계가 없습니다.
          </p>
        </section>

        <section>
          <h2>3. 계산기 및 정보 콘텐츠 면책</h2>
          <p>
            <Link href="/salary-calculator">월급 좀도둑 계산기</Link>,{" "}
            <Link href="/salary-table">연봉별 좀도둑 단가표</Link>,{" "}
            <Link href="/meeting-cost">회의 비용 계산기</Link>에서 제공하는 초당 급여 환산, 세전 및 실수령액, 2026년 4대
            보험과 근로소득세 명세서, 회의 인건비 및 물가 환산 항목은 재미와 참고용으로 만든 단순 어림값입니다. 부양가족,
            비과세 수당, 상한액 등 개인별 공제 요소나 회사별 간접 비용이 반영되지 않아 실제 원천징수액이나 인건비와
            다릅니다.
          </p>
          <p>
            블로그에 실린 연차 계산, 근로기준, 세금, 건강 및 업무 효율 글 역시 일반적인 참고 정보이며 법률, 세무, 노무, 의학적
            자문을 대신하지 않습니다. 정확한 급여, 세금, 연차 기준은 회사 인사팀, 국세청, 고용노동부
            상담센터(국번 없이 1350) 등 공식 기관을 통해 확인하시기 바랍니다.
          </p>
        </section>

        <section>
          <h2>4. 이용자의 책임 및 금지 행위</h2>
          <p>
            사이트의 패러디 화면과 계산기를 사용하는 과정에서 발생하는 직장 내 상황이나 제3자와의 문제는 이용자 본인의
            판단과 책임 아래 있습니다. 타인의 업무를 방해하거나 사이트를 기만적 용도로 악용하지 말아 주세요.
          </p>
          <ul>
            <li>사이트의 글과 코드, 디자인을 무단으로 복제 및 배포하거나 상업적으로 재판매하는 행위</li>
            <li>자동화된 크롤링이나 과도한 요청으로 서비스 운영을 방해하는 행위</li>
            <li>광고 클릭 유도 등 Google AdSense 정책이나 관련 법령에 어긋나는 행위</li>
          </ul>
        </section>

        <section>
          <h2>5. 서비스 변경 및 광고 게재</h2>
          <p>
            사이트는 개인이 운영하는 무료 서비스로, 필요에 따라 화면이나 계산기, 글의 내용을 사전 공지 없이 수정, 추가, 중단할
            수 있습니다.
          </p>
          <p>
            사이트 운영비 충당을 위해 Google AdSense 등 광고가 게재될 수 있으며, 광고 쿠키와 데이터 처리에 관한 자세한
            기준은 <Link href="/privacy">개인정보처리방침</Link>을 따릅니다.
          </p>
        </section>

        <section>
          <h2>6. 문의 및 시행일</h2>
          <p>
            약관이나 콘텐츠 오류에 대한 문의는 <Link href="/contact">연락처</Link> 페이지 또는 아래 이메일로 보내 주세요.
            <br />
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
          <p>이 이용약관은 {EFFECTIVE_DATE}부터 적용됩니다.</p>
        </section>
      </article>
    </>
  );
}
