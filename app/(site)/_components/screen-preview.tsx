import Image from "next/image";

// 소개 페이지의 '사용 방법' 안에 넣는 위장 화면 미리 보기 (public/screens의 실제 캡처, 1280x720)
export function ScreenPreview({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="screen-shot guide-preview">
      <Image src={src} alt={alt} width={1280} height={720} sizes="(max-width: 760px) 100vw, 672px" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
