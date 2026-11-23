import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Block } from "@/lib/posts";

// **굵게**와 [글자](/경로)만 해석하는 아주 작은 인라인 파서
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      out.push(<strong key={m.index}>{m[1]}</strong>);
    } else {
      const href = m[3];
      out.push(
        href.startsWith("/") ? (
          <Link key={m.index} href={href}>
            {m[2]}
          </Link>
        ) : (
          <a key={m.index} href={href} target="_blank" rel="noopener noreferrer">
            {m[2]}
          </a>
        ),
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return <h2 key={i}>{inline(block.text)}</h2>;
          case "h3":
            return <h3 key={i}>{inline(block.text)}</h3>;
          case "p":
            return <p key={i}>{inline(block.text)}</p>;
          case "ul":
          case "ol": {
            const List = block.type;
            return (
              <List key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{inline(item)}</li>
                ))}
              </List>
            );
          }
          case "note":
            return (
              <aside key={i} className="post-note">
                {block.title && <p className="post-note-title">{block.title}</p>}
                <p>{inline(block.text)}</p>
              </aside>
            );
          case "quote":
            return (
              <blockquote key={i}>
                <p>{inline(block.text)}</p>
              </blockquote>
            );
          case "image":
            return (
              <figure key={i} className="screen-shot">
                <Image
                  src={block.src}
                  alt={block.alt}
                  width={block.width}
                  height={block.height}
                  sizes="(max-width: 860px) 100vw, 680px"
                />
                {block.caption && <figcaption>{inline(block.caption)}</figcaption>}
              </figure>
            );
        }
      })}
    </>
  );
}
