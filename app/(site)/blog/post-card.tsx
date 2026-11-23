import Link from "next/link";
import { type Post, formatDate, readingMinutes } from "@/lib/posts";

/** 게시판 한 줄. compact면 요약 없이 분류, 제목, 날짜만 보여 줍니다. */
export function PostCard({ post, compact = false }: { post: Post; compact?: boolean }) {
  return (
    <Link href={`/blog/${post.slug}`} className={`post-card${compact ? " post-card-compact" : ""}`}>
      <span className="post-category">{post.category}</span>
      <span className="post-card-main">
        <span className="post-card-title">{post.title}</span>
        {!compact && <span className="post-card-desc">{post.description}</span>}
      </span>
      <span className="post-meta">
        {/* 게시판처럼 2026.11.02 꼴로 줄여 씁니다 */}
        <time dateTime={post.published} title={formatDate(post.published)}>
          {post.published.replaceAll("-", ".")}
        </time>
        {!compact && <span>{readingMinutes(post)}분</span>}
      </span>
    </Link>
  );
}
