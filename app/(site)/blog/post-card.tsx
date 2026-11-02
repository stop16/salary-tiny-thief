import Link from "next/link";
import { type Post, formatDate, readingMinutes } from "@/lib/posts";

export function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="post-card glass">
      <span className="post-meta">
        <span className="post-category">{post.category}</span>
        <time dateTime={post.published}>{formatDate(post.published)}</time>
        <span>{readingMinutes(post)}분</span>
      </span>
      <h2 className="post-card-title">{post.title}</h2>
      <p className="post-card-desc">{post.description}</p>
    </Link>
  );
}
