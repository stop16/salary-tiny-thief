// 리본, 타이틀바 아이콘 스프라이트. 한글판 Microsoft 365 실제 화면 캡처를 보고 다시 그렸습니다.
// 페이지에 <IconSprite />를 한 번 두고, <Icon name="이름" />으로 가져다 씁니다.
import type { SVGProps } from "react";

export function Icon({ name, ...props }: { name: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden {...props}>
      <use href={`#xl-${name}`} />
    </svg>
  );
}

export function IconSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
      <defs>
        <symbol id="xl-car" viewBox="0 0 8 8">
          <path d="M1.5 2.8 4 5.3l2.5-2.5" fill="none" stroke="#424242" strokeWidth="1" />
        </symbol>
        <symbol id="xl-launch" viewBox="0 0 10 10">
          <path d="M1.5 1.5h7v7" fill="none" stroke="#616161" />
          <path d="M3.5 3.5 8 8M8 5v3H5" fill="none" stroke="#616161" />
        </symbol>

        {/* 타이틀바 */}
        <symbol id="xl-save" viewBox="0 0 20 20">
          <path d="M3.5 3.5h10l3 3v6" fill="none" stroke="#3b3b39" />
          <path d="M3.5 3.5v13h7" fill="none" stroke="#3b3b39" />
          <path d="M6.5 3.5v4h6v-4M6.5 16.5v-5h4" fill="none" stroke="#3b3b39" />
          <path
            d="M12.5 14a2.6 2.6 0 0 1 4.5-1.4M17.5 15a2.6 2.6 0 0 1-4.5 1.4"
            fill="none"
            stroke="#13a10e"
            strokeWidth="1.1"
          />
          <path d="M17.3 11v1.8h-1.8M12.7 18.4v-1.8h1.8" fill="none" stroke="#13a10e" strokeWidth="1.1" />
        </symbol>
        <symbol id="xl-undo" viewBox="0 0 20 20">
          <path d="M7 4 3.5 7.5 7 11" fill="none" stroke="#9e9e9e" strokeWidth="1.1" />
          <path d="M4 7.5h7.5a4.5 4.5 0 0 1 0 9H9" fill="none" stroke="#9e9e9e" strokeWidth="1.1" />
        </symbol>
        <symbol id="xl-redo" viewBox="0 0 20 20">
          <path d="M13 4l3.5 3.5L13 11" fill="none" stroke="#9e9e9e" strokeWidth="1.1" />
          <path d="M16 7.5H8.5a4.5 4.5 0 0 0 0 9H11" fill="none" stroke="#9e9e9e" strokeWidth="1.1" />
        </symbol>
        <symbol id="xl-qatmore" viewBox="0 0 20 20">
          <path d="M6 7.5h8M6.5 10.5 10 13.5l3.5-3" fill="none" stroke="#424242" />
        </symbol>
        <symbol id="xl-mag" viewBox="0 0 16 16">
          <circle cx="9.5" cy="6.5" r="4.5" fill="none" stroke="#424242" />
          <path d="M6.2 9.8 1.5 14.5" stroke="#424242" strokeWidth="1.2" />
        </symbol>
        <symbol id="xl-gem" viewBox="0 0 20 20">
          <path
            d="M6 3.5h8l3.5 4.5L10 17 2.5 8z M2.5 8h15M7.5 8 10 17l2.5-9M6 3.5 7.5 8 10 3.5l2.5 4.5L14 3.5"
            fill="none"
            stroke="#424242"
            strokeLinejoin="round"
          />
        </symbol>
        <symbol id="xl-comment" viewBox="0 0 16 16">
          <path
            d="M2.5 3a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v6.5a1 1 0 0 1-1 1H7.2L4.5 13v-2.5h-1a1 1 0 0 1-1-1z"
            fill="none"
            stroke="#424242"
          />
        </symbol>
        <symbol id="xl-share" viewBox="0 0 16 16">
          <path d="M7 3H3.5a1 1 0 0 0-1 1v8.5a1 1 0 0 0 1 1H12a1 1 0 0 0 1-1V10" fill="none" stroke="#fff" />
          <path
            d="M10.5 2 14 5.2 10.5 8.5V6.6C8 6.6 6.4 7.5 5.4 9.6c.2-3.2 2-5 5.1-5.3z"
            fill="none"
            stroke="#fff"
            strokeLinejoin="round"
          />
        </symbol>
        <symbol id="xl-person" viewBox="0 0 20 20">
          <circle cx="8" cy="6.5" r="3" fill="none" stroke="#424242" />
          <path d="M2.5 16.5c0-3 2.5-5 5.5-5 1.2 0 2.3.3 3.2.9" fill="none" stroke="#424242" />
          <path d="M12.5 13.5h5M15 11v5" stroke="#424242" />
        </symbol>

        {/* 클립보드 */}
        <symbol id="xl-paste" viewBox="0 0 32 32">
          <path d="M8.5 5.5h-2a1 1 0 0 0-1 1v20a1 1 0 0 0 1 1h5" fill="#fde7c9" stroke="#de6c00" />
          <path d="M6 6h15.5v8H12v13H6z" fill="#fde7c9" />
          <path
            d="M8.5 5.5h-2a1 1 0 0 0-1 1v20a1 1 0 0 0 1 1h5M17.5 5.5h2a1 1 0 0 1 1 1v6.5"
            fill="none"
            stroke="#de6c00"
          />
          <path d="M10 7.5h6V5a1 1 0 0 0-1-1h-.8a1.2 1.2 0 0 0-2.4 0H11a1 1 0 0 0-1 1z" fill="#fff" stroke="#3b3b39" />
          <rect x="13.5" y="13.5" width="13" height="15" rx=".5" fill="#fff" stroke="#3b3b39" />
        </symbol>
        <symbol id="xl-cut" viewBox="0 0 20 20">
          <path d="M7.5 2.5l4.5 9M12.5 2.5 8 11.5" stroke="#3b3b39" />
          <circle cx="7" cy="14.5" r="2.2" fill="none" stroke="#0f6cbd" strokeWidth="1.2" />
          <circle cx="13" cy="14.5" r="2.2" fill="none" stroke="#0f6cbd" strokeWidth="1.2" />
        </symbol>
        <symbol id="xl-copy" viewBox="0 0 20 20">
          <path d="M4.5 13.5v-10h6" fill="none" stroke="#3b3b39" />
          <path d="M7.5 6.5h6l3 3v8h-9z" fill="#fff" stroke="#3b3b39" strokeLinejoin="round" />
          <path d="M13.5 6.5v3h3M9.5 12.5h5M9.5 14.5h5" fill="none" stroke="#3b3b39" />
        </symbol>
        <symbol id="xl-painter" viewBox="0 0 20 20">
          <path d="M13.5 2.5l4 4-3.5 3.5-4-4z" fill="#fff" stroke="#3b3b39" />
          <path d="M10 6l4 4-1.5 1.5-4-4z" fill="#c8c6c4" stroke="#3b3b39" />
          <path
            d="M8.5 7.5l4 4c-1.5 2-3.5 4-6.5 5-1 .3-2 .3-3 .3.7-.8 1.6-1.6 1.8-2.8C5.2 11.5 6.5 9.4 8.5 7.5z"
            fill="#fde7c9"
            stroke="#de6c00"
          />
          <path d="M5 15.5l2.5-2.5M7 16.3l2-2" stroke="#de6c00" />
        </symbol>

        {/* 글꼴 */}
        <symbol id="xl-border" viewBox="0 0 20 20">
          <path d="M3.5 2.5v13M16.5 2.5v13M3.5 2.5h13M10 2.5v13M3.5 9h13" stroke="#3b3b39" strokeDasharray="1 1" />
          <path d="M2.5 16.5h15" stroke="#242424" strokeWidth="1.3" />
        </symbol>
        <symbol id="xl-fill" viewBox="0 0 20 20">
          <path
            d="M3.5 9.5 9 4l5.5 5.5L10 14a1.4 1.4 0 0 1-2 0l-4.5-4.5z"
            fill="#fff"
            stroke="#3b3b39"
            strokeLinejoin="round"
          />
          <path d="M3.5 9.5h11M8 2.5 9.5 4" stroke="#3b3b39" />
          <path d="M15.5 10s1.4 1.6 1.4 2.5a1.4 1.4 0 0 1-2.8 0c0-.9 1.4-2.5 1.4-2.5z" fill="#0f6cbd" />
          <rect x="2" y="16" width="16" height="3" fill="#ffff00" />
        </symbol>

        {/* 맞춤 */}
        <symbol id="xl-atop" viewBox="0 0 20 20">
          <path d="M4 4.5h12M6 7.5h8M6 10.5h8" stroke="#3b3b39" />
        </symbol>
        <symbol id="xl-amid" viewBox="0 0 20 20">
          <path d="M6 7h8M4 10h12M6 13h8" stroke="#3b3b39" />
        </symbol>
        <symbol id="xl-abot" viewBox="0 0 20 20">
          <path d="M6 9.5h8M6 12.5h8M4 15.5h12" stroke="#3b3b39" />
        </symbol>
        <symbol id="xl-aleft" viewBox="0 0 20 20">
          <path d="M3 5h14M3 8h10M3 11h14M3 14h10" stroke="#3b3b39" />
        </symbol>
        <symbol id="xl-acenter" viewBox="0 0 20 20">
          <path d="M3 5h14M5 8h10M3 11h14M5 14h10" stroke="#3b3b39" />
        </symbol>
        <symbol id="xl-aright" viewBox="0 0 20 20">
          <path d="M3 5h14M7 8h10M3 11h14M7 14h10" stroke="#3b3b39" />
        </symbol>
        <symbol id="xl-indl" viewBox="0 0 20 20">
          <path d="M3 5h12M3 8h5M3 11h5M3 14h12" stroke="#3b3b39" />
          <path d="M16.5 9.5h-6M12.5 7.5l-2 2 2 2" fill="none" stroke="#0f6cbd" />
        </symbol>
        <symbol id="xl-indr" viewBox="0 0 20 20">
          <path d="M3 5h12M3 8h5M3 11h5M3 14h12" stroke="#3b3b39" />
          <path d="M10 9.5h6.5M14.5 7.5l2 2-2 2" fill="none" stroke="#0f6cbd" />
        </symbol>

        {/* 표시 형식 */}
        <symbol id="xl-pct" viewBox="0 0 20 20">
          <circle cx="6" cy="6" r="2.3" fill="none" stroke="#3b3b39" strokeWidth="1.1" />
          <circle cx="14" cy="14" r="2.3" fill="none" stroke="#3b3b39" strokeWidth="1.1" />
          <path d="M15 4 5 16" stroke="#3b3b39" strokeWidth="1.1" />
        </symbol>
        <symbol id="xl-comma" viewBox="0 0 20 20">
          <circle cx="10.5" cy="9" r="2.2" fill="#242424" />
          <path d="M12.5 9.5c0 3-1.5 5-4 6" fill="none" stroke="#242424" strokeWidth="1.6" />
        </symbol>
        <symbol id="xl-incd" viewBox="0 0 20 20">
          <text x="10" y="8" fontSize="7.5" fontFamily="Segoe UI,sans-serif" fill="#3b3b39">
            0
          </text>
          <text x="6.5" y="16.5" fontSize="7.5" fontFamily="Segoe UI,sans-serif" fill="#3b3b39">
            .00
          </text>
          <path d="M9.5 5.2H2.5M4.6 3 2.5 5.2l2.1 2.2" fill="none" stroke="#0f6cbd" />
        </symbol>
        <symbol id="xl-decd" viewBox="0 0 20 20">
          <text x="6" y="8" fontSize="7.5" fontFamily="Segoe UI,sans-serif" fill="#3b3b39">
            .00
          </text>
          <text x="10.5" y="16.5" fontSize="7.5" fontFamily="Segoe UI,sans-serif" fill="#3b3b39">
            .0
          </text>
          <path d="M2.5 14h7M7.4 11.8l2.1 2.2-2.1 2.2" fill="none" stroke="#0f6cbd" />
        </symbol>

        <symbol id="xl-acct" viewBox="0 0 20 20">
          <rect x="1.5" y="5.5" width="12" height="8" rx="1" fill="#fff" stroke="#3b3b39" />
          <circle cx="7.5" cy="9.5" r="2" fill="none" stroke="#3b3b39" />
          <ellipse cx="15" cy="12" rx="3.5" ry="1.5" fill="#ffd335" stroke="#c19c00" />
          <path d="M11.5 12v3c0 .8 1.6 1.5 3.5 1.5s3.5-.7 3.5-1.5v-3" fill="#ffd335" stroke="#c19c00" />
        </symbol>

        {/* 스타일 */}
        <symbol id="xl-cf" viewBox="0 0 32 32">
          <rect x="3.5" y="5.5" width="25" height="21" fill="#fafafa" />
          <path d="M3.5 12.5h25M3.5 19.5h25M10.5 5.5v21M21.5 5.5v21" stroke="#797774" />
          <rect x="10.5" y="5.5" width="9" height="7" fill="#ff9198" stroke="#d42314" />
          <rect x="10.5" y="12.5" width="5" height="7" fill="#83beec" stroke="#0f6cbd" />
          <rect x="10.5" y="19.5" width="11" height="7" fill="#ff9198" stroke="#d42314" />
          <rect x="3.5" y="5.5" width="25" height="21" fill="none" stroke="#3b3b39" />
        </symbol>
        <symbol id="xl-ft" viewBox="0 0 32 32">
          <rect x="2.5" y="4.5" width="24" height="19" fill="#fafafa" />
          <path d="M2.5 9.5h24M2.5 18.5h24M7.5 4.5v19M21.5 4.5v19" stroke="#797774" />
          <rect x="7.5" y="9.5" width="14" height="9" fill="#83beec" stroke="#0f6cbd" />
          <rect x="2.5" y="4.5" width="24" height="19" fill="none" stroke="#3b3b39" />
          <g transform="rotate(45 22 21)">
            <rect x="20.3" y="9" width="3.4" height="10" rx="1.7" fill="#fff" stroke="#605e5c" />
            <path d="M19.6 19h4.8l.4 3.5c.3 2.5-1 5-2.8 6.5-1.8-1.5-3.1-4-2.8-6.5z" fill="#83beec" stroke="#0f6cbd" />
          </g>
        </symbol>
        <symbol id="xl-cs" viewBox="0 0 32 32">
          <rect x="3.5" y="4.5" width="24" height="19" fill="#fafafa" />
          <rect x="11.5" y="10.8" width="16" height="12.7" fill="#83beec" />
          <path d="M3.5 10.8h24M3.5 17.2h24M11.5 4.5v19M19.5 4.5v19" stroke="#797774" />
          <path d="M11.5 10.8h16v12.7h-16z M11.5 17.2h16M19.5 10.8v12.7" fill="none" stroke="#0f6cbd" />
          <rect x="3.5" y="4.5" width="24" height="19" fill="none" stroke="#3b3b39" />
          <g transform="rotate(45 22 21)">
            <rect x="20.3" y="9" width="3.4" height="10" rx="1.7" fill="#fff" stroke="#605e5c" />
            <path d="M19.6 19h4.8l.4 3.5c.3 2.5-1 5-2.8 6.5-1.8-1.5-3.1-4-2.8-6.5z" fill="#83beec" stroke="#0f6cbd" />
          </g>
        </symbol>

        {/* 셀 */}
        <symbol id="xl-ins" viewBox="0 0 20 20">
          <rect x="2.5" y="4.5" width="15" height="11" fill="#fff" stroke="#3b3b39" />
          <path d="M2.5 8.2h15M2.5 11.8h15M10 4.5v11" stroke="#797774" />
          <rect x="10" y="8.2" width="4" height="3.6" fill="#83beec" stroke="#0f6cbd" />
          <path d="M9 10H3.5M5.5 8 3.5 10l2 2" fill="none" stroke="#0f6cbd" strokeWidth="1.1" />
        </symbol>
        <symbol id="xl-del" viewBox="0 0 20 20">
          <rect x="6.5" y="4.5" width="11" height="11" fill="#fff" stroke="#3b3b39" />
          <path d="M6.5 8.2h11M6.5 11.8h11M12 4.5v11" stroke="#797774" />
          <rect x="9" y="8.2" width="4.5" height="3.6" fill="#83beec" stroke="#0f6cbd" />
          <path d="M1.8 7.8 6 12.2M6 7.8 1.8 12.2" stroke="#ef5553" strokeWidth="1.2" />
        </symbol>
        <symbol id="xl-fmt" viewBox="0 0 20 20">
          <rect x="2.5" y="6.5" width="15" height="11" fill="#dceefb" stroke="#3b3b39" />
          <path d="M2.5 10.2h15M2.5 13.8h15M7.5 6.5v11M12.5 6.5v11" stroke="#797774" />
          <path d="M2.5 3h15M2.5 1.8v2.4M17.5 1.8v2.4" stroke="#0f6cbd" />
        </symbol>

        {/* 편집 */}
        <symbol id="xl-sigma" viewBox="0 0 20 20">
          <path
            d="M15.5 5V3.5h-11L10 10l-5.5 6.5h11V15"
            fill="none"
            stroke="#3b3b39"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </symbol>
        <symbol id="xl-filldown" viewBox="0 0 20 20">
          <rect x="2.5" y="3.5" width="15" height="13" fill="#fff" stroke="#3b3b39" />
          <path d="M2.5 6.5h15" stroke="#3b3b39" />
          <path d="M10 8.5v6M7.5 12 10 14.5l2.5-2.5" fill="none" stroke="#0f6cbd" strokeWidth="1.1" />
        </symbol>
        <symbol id="xl-eraser" viewBox="0 0 20 20">
          <path d="M10.5 3.5l6 6-4.5 4.5-6-6z" fill="#fff" stroke="#9c42a5" />
          <path d="M6 8l6 6-2.5 2.5a1.5 1.5 0 0 1-2 0l-4-4a1.5 1.5 0 0 1 0-2z" fill="#d59dde" stroke="#9c42a5" />
        </symbol>
        <symbol id="xl-sort" viewBox="0 0 32 32">
          <path d="M2.5 15 6.6 3.5h.8L11.5 15M4 11h6" fill="none" stroke="#0f6cbd" strokeWidth="1.2" />
          <path d="M3 17.5h8l-8 11h8.5" fill="none" stroke="#3b3b39" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M13.5 8.5h16l-6 7.5v8l-4 2.5V16z" fill="#fff" stroke="#3b3b39" strokeLinejoin="round" />
        </symbol>
        <symbol id="xl-find" viewBox="0 0 32 32">
          <circle cx="19" cy="12" r="8.5" fill="#fff" stroke="#3b3b39" strokeWidth="1.1" />
          <path d="M13 18 3.5 27.5" stroke="#3b3b39" strokeWidth="1.2" strokeLinecap="round" />
        </symbol>
        <symbol id="xl-addins" viewBox="0 0 32 32">
          <rect x="3.5" y="3.5" width="25" height="25" fill="#fff" stroke="#d83c02" strokeWidth="1.2" />
          <path d="M16 3.5v25M3.5 16h25" stroke="#d83c02" strokeWidth="1.2" />
          <rect x="6.5" y="6.5" width="6.5" height="6.5" fill="none" stroke="#d83c02" />
          <rect x="19" y="6.5" width="6.5" height="6.5" fill="none" stroke="#d83c02" />
          <rect x="6.5" y="19" width="6.5" height="6.5" fill="none" stroke="#d83c02" />
          <rect x="19" y="19" width="6.5" height="6.5" fill="none" stroke="#d83c02" />
        </symbol>
        <symbol id="xl-analyze" viewBox="0 0 32 32">
          <rect x="2.5" y="2.5" width="27" height="27" fill="#f3f2f1" stroke="#605e5c" />
          <rect x="2.5" y="2.5" width="27" height="4" fill="#c8c6c4" />
          <path d="M2.5 11.5h27M2.5 17.5h27M2.5 23.5h27M9.5 6.5v23M16 6.5v23M22.5 6.5v23" stroke="#c8c6c4" />
          <circle cx="15" cy="15" r="7.5" fill="#fff" stroke="#3b3b39" strokeWidth="1.2" />
          <rect x="11.5" y="14" width="2" height="4" fill="#83beec" stroke="#0f6cbd" strokeWidth=".6" />
          <rect x="14" y="11" width="2" height="7" fill="#0f6cbd" />
          <rect x="16.5" y="12.5" width="2" height="5.5" fill="#83beec" stroke="#0f6cbd" strokeWidth=".6" />
          <path d="M20.5 20.5 27 27" stroke="#3b3b39" strokeWidth="1.6" strokeLinecap="round" />
        </symbol>

        {/* 수식줄, 하단 */}
        <symbol id="xl-kebab" viewBox="0 0 4 14">
          <circle cx="2" cy="3" r="1" fill="#424242" />
          <circle cx="2" cy="7" r="1" fill="#424242" />
          <circle cx="2" cy="11" r="1" fill="#424242" />
        </symbol>
        <symbol id="xl-xmark" viewBox="0 0 16 16">
          <path d="m3 3 10 10M13 3 3 13" stroke="#b3b3b3" strokeWidth="1.1" />
        </symbol>
        <symbol id="xl-check" viewBox="0 0 16 16">
          <path d="m2 8.5 4 4L14.5 4" fill="none" stroke="#b3b3b3" strokeWidth="1.1" />
        </symbol>
        <symbol id="xl-chev" viewBox="0 0 10 10">
          <path d="m1.5 3.5 3.5 3.5 3.5-3.5" fill="none" stroke="#424242" />
        </symbol>
        <symbol id="xl-chevup" viewBox="0 0 12 12">
          <path d="m2 4 4 4 4-4" fill="none" stroke="#616161" />
        </symbol>
        <symbol id="xl-left" viewBox="0 0 12 12">
          <path d="M7.5 2.5 4 6l3.5 3.5" fill="none" stroke="#9e9e9e" strokeWidth="1.2" />
        </symbol>
        <symbol id="xl-right" viewBox="0 0 12 12">
          <path d="M4.5 2.5 8 6 4.5 9.5" fill="none" stroke="#9e9e9e" strokeWidth="1.2" />
        </symbol>
        <symbol id="xl-plus" viewBox="0 0 16 16">
          <circle cx="8" cy="8" r="6.5" fill="none" stroke="#424242" />
          <path d="M8 5v6M5 8h6" stroke="#424242" />
        </symbol>
        <symbol id="xl-a11y" viewBox="0 0 14 14">
          <circle cx="7" cy="2.8" r="1.3" fill="none" stroke="#424242" />
          <path d="M2.5 5.5h9M7 5.5v3.5l-2 3.5M7 9l2 3.5" fill="none" stroke="#424242" />
        </symbol>
        <symbol id="xl-vnormal" viewBox="0 0 14 14">
          <rect x="1.5" y="2.5" width="11" height="9" fill="none" stroke="#424242" />
          <path d="M1.5 5.5h11M1.5 8.5h11M5.5 2.5v9M9.5 2.5v9" stroke="#424242" />
        </symbol>
        <symbol id="xl-vpage" viewBox="0 0 14 14">
          <rect x="3.5" y="1.5" width="7" height="11" fill="none" stroke="#424242" />
          <path d="M5 4h4M5 6h4M5 8h4" stroke="#424242" />
        </symbol>
        <symbol id="xl-vbreak" viewBox="0 0 14 14">
          <rect x="1.5" y="2.5" width="11" height="9" fill="none" stroke="#424242" />
          <path d="M7 2.5v9" stroke="#424242" strokeDasharray="1.5 1" />
        </symbol>

        {/* 한글판 전용 */}
        <symbol id="xl-shield" viewBox="0 0 16 16">
          <path
            d="M8 1.8 13.5 4v4c0 3.2-2.4 5.4-5.5 6.4C4.9 13.4 2.5 11.2 2.5 8V4z"
            fill="none"
            stroke="#fff"
            strokeWidth="1.1"
          />
        </symbol>
        <symbol id="xl-kgrow" viewBox="0 0 20 20">
          <text x="1" y="16" fontSize="14" fontFamily="Malgun Gothic,Noto Sans KR,sans-serif" fill="#3b3b39">
            가
          </text>
          <path d="M15 6.5l2-2.5 2 2.5" fill="none" stroke="#3b3b39" />
        </symbol>
        <symbol id="xl-kshrink" viewBox="0 0 20 20">
          <text x="2" y="16" fontSize="11" fontFamily="Malgun Gothic,Noto Sans KR,sans-serif" fill="#3b3b39">
            가
          </text>
          <path d="M14.5 4l2 2.5 2-2.5" fill="none" stroke="#0f6cbd" />
        </symbol>
        <symbol id="xl-kbold" viewBox="0 0 20 20">
          <text
            x="3"
            y="15.5"
            fontSize="13"
            fontWeight="700"
            fontFamily="Malgun Gothic,Noto Sans KR,sans-serif"
            fill="#242424"
          >
            가
          </text>
        </symbol>
        <symbol id="xl-kitalic" viewBox="0 0 20 20">
          <text
            x="4"
            y="15.5"
            fontSize="13"
            fontFamily="Malgun Gothic,Noto Sans KR,sans-serif"
            fill="#616161"
            transform="skewX(-14) translate(3 0)"
          >
            가
          </text>
        </symbol>
        <symbol id="xl-kunder" viewBox="0 0 20 20">
          <text x="3" y="14.5" fontSize="13" fontFamily="Malgun Gothic,Noto Sans KR,sans-serif" fill="#616161">
            가
          </text>
          <path d="M3 17.5h13" stroke="#616161" />
        </symbol>
        <symbol id="xl-kcolor" viewBox="0 0 20 20">
          <text
            x="3"
            y="13.5"
            fontSize="13"
            fontWeight="700"
            fontFamily="Malgun Gothic,Noto Sans KR,sans-serif"
            fill="#242424"
          >
            가
          </text>
          <rect x="2" y="16" width="16" height="3" fill="#ff000e" />
        </symbol>
        <symbol id="xl-phonetic" viewBox="0 0 20 20">
          <text x="2" y="7.5" fontSize="6.5" fontFamily="Malgun Gothic,Noto Sans KR,sans-serif" fill="#616161">
            내천
          </text>
          <text x="5" y="17.5" fontSize="9" fontFamily="Malgun Gothic,Noto Sans KR,sans-serif" fill="#0f6cbd">
            川
          </text>
        </symbol>
        <symbol id="xl-korient" viewBox="0 0 20 20">
          <text
            x="0"
            y="0"
            fontSize="6.5"
            fontFamily="Malgun Gothic,Noto Sans KR,sans-serif"
            fill="#3b3b39"
            transform="translate(3 12) rotate(-45)"
          >
            가나
          </text>
          <path d="M7 16.5 16 7.5M12.5 7.5H16v3.5" fill="none" stroke="#0f6cbd" strokeWidth="1.1" />
        </symbol>
        <symbol id="xl-kwrap" viewBox="0 0 20 20">
          <text x="2" y="8" fontSize="7" fontFamily="Malgun Gothic,Noto Sans KR,sans-serif" fill="#3b3b39">
            가나
          </text>
          <text x="2" y="17" fontSize="7" fontFamily="Malgun Gothic,Noto Sans KR,sans-serif" fill="#3b3b39">
            다
          </text>
          <path
            d="M16 5.5v3a2.5 2.5 0 0 1-2.5 2.5H10M11.8 9.2 10 11l1.8 1.8"
            fill="none"
            stroke="#0f6cbd"
            strokeWidth="1.1"
          />
        </symbol>
        <symbol id="xl-kmerge" viewBox="0 0 20 20">
          <rect x="2.5" y="3.5" width="15" height="13" fill="#fff" stroke="#3b3b39" />
          <path d="M2.5 6.5h15M2.5 13.5h15" stroke="#797774" />
          <rect x="2.5" y="6.5" width="15" height="7" fill="#dceefb" />
          <path d="M5 10h10M7 8l-2 2 2 2M13 8l2 2-2 2" fill="none" stroke="#0f6cbd" strokeWidth="1.1" />
        </symbol>
        <symbol id="xl-sens" viewBox="0 0 32 32">
          <rect
            x="6.5"
            y="4.5"
            width="17"
            height="23"
            rx="1.5"
            fill="#fff"
            stroke="#3b3b39"
            transform="rotate(-20 15 16)"
          />
          <path d="M10 11l8-3M10.5 15l8-3M11 19l5-2" stroke="#9e9e9e" transform="rotate(-20 15 16)" />
          <path d="m18 6 6-3 2.5 3-3.5 5.5z" fill="#0f6cbd" />
          <path d="M20 22.5 24 20l5 4-4 3z" fill="#83beec" stroke="#0f6cbd" />
        </symbol>
      </defs>
    </svg>
  );
}
