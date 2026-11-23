import Link from "next/link";
import { posts } from "@/lib/posts";
import { PostCard } from "../blog/post-card";
import { LaunchPad } from "./launch-pad";
import { ToolLinks } from "./tool-links";

// 404 본문. 갈 곳 목록은 lib/site.ts와 lib/posts에서 읽어 새 화면, 도구, 글이 생기면 저절로 따라갑니다.
export function NotFoundBody() {
  const latest = posts.slice(0, 4);

  return (
    <>
      <header className="hero">
        <p className="docno">
          <span>문서번호 404</span>
          <span>처리 상태 퇴근</span>
        </p>
        <h1 className="guide-title">이 페이지는 퇴근했습니다</h1>
        <p className="hero-subtitle">
          찾으시는 페이지는 먼저 퇴근했거나, 애초에 출근한 적이 없습니다. 위장 화면과 달리 이 멈춤은 진짜이니 주소를
          다시 확인하시거나 아래에서 갈 곳을 고르세요.
        </p>
        <Link href="/" className="more-link">
          첫 화면으로 돌아가기 →
        </Link>
      </header>

      <section className="sec" aria-labelledby="nf-screens">
        <div className="sec-head">
          <h2 id="nf-screens">대신 띄울 화면</h2>
          <span>카드를 누르면 사용 안내 페이지로 갑니다</span>
        </div>
        <LaunchPad />
      </section>

      <ToolLinks title="대신 쓸 계산기" />

      {latest.length > 0 && (
        <section className="sec" aria-labelledby="nf-posts">
          <div className="sec-head">
            <h2 id="nf-posts">사내 게시판</h2>
            <span>최근 글</span>
          </div>
          <ul className="post-list">
            {latest.map((post) => (
              <li key={post.slug}>
                <PostCard post={post} compact />
              </li>
            ))}
          </ul>
          <Link href="/blog" className="more-link">
            글 {posts.length}개 전부 보기 →
          </Link>
        </section>
      )}
    </>
  );
}
