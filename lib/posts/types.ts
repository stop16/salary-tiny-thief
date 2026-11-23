// 블로그 글 한 편의 구조.
// 본문 문자열 안에서는 **굵게**와 [링크 글자](/경로)만 씁니다. 렌더링은 app/(site)/blog/prose.tsx가 맡습니다.
export type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  /** 본문 중간에 눈에 띄게 박스로 보여 줄 요약이나 팁 */
  | { type: "note"; title?: string; text: string }
  | { type: "quote"; text: string }
  /** 본문 사진. src는 public 기준 경로(/screens/...), width와 height는 원본 픽셀 크기 */
  | { type: "image"; src: string; alt: string; caption?: string; width: number; height: number };

export type Post = {
  slug: string;
  title: string;
  /** 목록 카드와 메타 설명에 쓰는 한두 문장 */
  description: string;
  category: "직장생활" | "업무 효율" | "건강" | "사이트 이야기";
  /** YYYY-MM-DD */
  published: string;
  updated?: string;
  body: Block[];
};
