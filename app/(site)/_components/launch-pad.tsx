import Link from "next/link";
import { screenPages } from "@/lib/site";

/**
 * 위장 화면 번호표 묶음.
 * - 카드는 항상 색인되는 소개 페이지(path)로 연결해 검색엔진과 심사에서도 맥락과 안내 글이 먼저 보이도록 합니다.
 * - 홈(quickLaunch=true)에서는 카드 아래에 바로 위장 화면(/win11update, /claude, /codex, /xlsx, /macosupdate)을 띄우는
 *   큰 '즉시 배포' 버튼(rel="nofollow")을 둡니다. 급할 때는 안내서를 거치지 않고 한 번에 띄우는 쪽이 먼저입니다.
 * 번호는 전체 목록에서의 순서라, 어느 페이지에서 봐도 같은 화면은 같은 번호입니다.
 */
export function LaunchPad({ quickLaunch = false, exclude }: { quickLaunch?: boolean; exclude?: string }) {
  return (
    <ul className="launch-pad">
      {screenPages.map(({ path, screen }, i) =>
        path === exclude ? null : (
          <li key={screen.id} className="launch-item">
            <Link href={path} className="launch">
              <span className="launch-no">
                모듈
                <b>{String(i + 1).padStart(2, "0")}</b>
              </span>
              <span className="launch-name">{screen.name}</span>
              <span className="launch-desc">{screen.tagline}</span>
              <span className="launch-foot">
                <span className="launch-state">{screen.status}</span>
                <span className="launch-go">{quickLaunch ? "도입 안내" : "매뉴얼 열람"}</span>
              </span>
            </Link>
            {quickLaunch && (
              <Link href={`/${screen.id}`} className="launch-now" rel="nofollow" aria-label={`${screen.name} 화면 즉시 띄우기`}>
                즉시 배포 →
              </Link>
            )}
          </li>
        ),
      )}
    </ul>
  );
}
