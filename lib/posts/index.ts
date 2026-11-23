import type { Post } from "./types";
import { post as aiSavedTime } from "./ai-saved-time";
import { post as aiSubscription } from "./ai-at-work-reality";
import { post as salaryLupin } from "./salary-lupin";
import { post as pomodoro } from "./pomodoro";
import { post as deskStretching } from "./desk-stretching";
import { post as afterLunch } from "./after-lunch";
import { post as windowsShortcuts } from "./windows-shortcuts";
import { post as excelTips } from "./excel-tips";
import { post as annualLeave } from "./annual-leave";
import { post as burnout } from "./burnout";
import { post as meetings } from "./meetings";
import { post as fakeScreenMakingOf } from "./fake-screen-making-of";
import { post as stolenPayslip } from "./stolen-payslip-explained";
import { post as notALupin } from "./not-a-lupin";

export type { Post, Block } from "./types";

// 새 글을 쓰면 파일을 만들고 여기에 추가하세요. 목록은 날짜 내림차순, 같은 날이면 이 배열 순서대로 보입니다.
const all: Post[] = [
  fakeScreenMakingOf,
  stolenPayslip,
  notALupin,
  salaryLupin,
  aiSavedTime,
  aiSubscription,
  pomodoro,
  burnout,
  windowsShortcuts,
  excelTips,
  meetings,
  afterLunch,
  deskStretching,
  annualLeave,
];

export const posts: Post[] = all
  .map((post, i) => ({ post, i }))
  .sort((a, b) => b.post.published.localeCompare(a.post.published) || a.i - b.i)
  .map(({ post }) => post);

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

/** 같은 분류 글을 먼저, 모자라면 최신 글로 채웁니다 */
export function getRelated(post: Post, count = 3): Post[] {
  const others = posts.filter((p) => p.slug !== post.slug);
  const same = others.filter((p) => p.category === post.category);
  const rest = others.filter((p) => p.category !== post.category);
  return [...same, ...rest].slice(0, count);
}

/** 본문 글자 수로 대략적인 읽는 시간(분)을 계산합니다. 한국어 기준 분당 약 500자 */
export function readingMinutes(post: Post): number {
  const chars = post.body
    .map((b) => ("text" in b ? b.text : "items" in b ? b.items.join("") : (b.caption ?? "")))
    .join("").length;
  return Math.max(1, Math.round(chars / 500));
}

export function formatDate(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return `${y}년 ${m}월 ${d}일`;
}
