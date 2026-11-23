import type { Metadata } from "next";
import Link from "next/link";
import { EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "연락처",
  description: `${SITE_NAME}에 화면 제안, 오류 신고, 개인정보 관련 문의를 보내는 방법입니다.`,
  alternates: { canonical: "/contact" },
};

const topics = [
  { name: "화면 제안", desc: "이런 화면이 있으면 좋겠다 싶은 프로그램이나 상황" },
  { name: "오류 신고", desc: "화면이 깨지거나 전체 화면이 안 되는 브라우저와 기기" },
  { name: "개인정보와 광고 문의", desc: "쿠키, 광고, 개인정보처리방침에 관한 질문" },
];

export default function Contact() {
  return (
    <>
      <header className="hero reveal" style={{ animationDelay: "40ms" }}>
        <p className="docno">
          <span>VIP 고객지원 및 IR 센터</span>
          <span>상근 인력 1명 (자주 자리 비움)</span>
        </p>
        <h1 className="guide-title">연락처</h1>
        <p className="hero-subtitle">
          {SITE_NAME} 홀딩스에 제휴, 신규 위장 솔루션 제안, 혹은 감사팀 적발 후기를 보내실 분은 아래 창구로 연락해 주세요.
          답장은 본사의 비동기적 휴식 철학에 따라 다소 지연될 수 있습니다.
        </p>
      </header>

      <section className="guide policy doc-sheet" style={{ animationDelay: "120ms" }} aria-labelledby="contact-mail">
        <h2 id="contact-mail">이메일</h2>
        <p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="contact-mail">
            <EnvelopeSimple size={18} weight="bold" />
            {CONTACT_EMAIL}
          </a>
        </p>

        <h2 className="contact-topics">이런 내용을 받습니다</h2>
        <ul>
          {topics.map(({ name, desc }) => (
            <li key={name}>
              <strong>{name}</strong>: {desc}
            </li>
          ))}
        </ul>
        <p>
          오류를 알려 주실 때는 쓰신 브라우저와 운영체제(예: Windows 11, Chrome)를 함께 적어 주시면 빨리 고칠 수
          있습니다. 개인정보 처리 방식은 <Link href="/privacy">개인정보처리방침</Link>, 서비스 이용 및 면책 기준은{" "}
          <Link href="/terms">이용약관</Link>에서 확인할 수 있습니다.
        </p>
      </section>
    </>
  );
}
