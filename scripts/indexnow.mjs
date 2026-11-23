// IndexNow: 배포한 뒤 `npm run indexnow`를 실행하면 사이트맵의 주소를 Bing, 네이버 등에 한 번에 알립니다.
// Google은 IndexNow를 받지 않으므로 Search Console 색인 요청은 따로 해야 합니다.
//
//   npm run indexnow                     사이트맵 전체를 제출
//   npm run indexnow -- /salary-table    적은 주소만 제출 (여러 개 가능)
//   npm run indexnow -- --dry            보내지 않고 목록만 확인
//
// 키는 public/<키>.txt로 공개되는 값이라 비밀이 아닙니다. 키를 바꾸면 그 파일 이름과 내용도 같이 바꿉니다.

const SITE = "https://www.salarytinythief.com";
const KEY = "11a08c6be296ee709ad4fc74834f57f6";
const KEY_LOCATION = `${SITE}/${KEY}.txt`;

// 참여 검색엔진끼리 서로 공유하지만, 네이버에는 직접 한 번 더 보냅니다.
const ENDPOINTS = ["https://api.indexnow.org/indexnow", "https://searchadvisor.naver.com/indexnow"];

const args = process.argv.slice(2);
const dry = args.includes("--dry");
const paths = args.filter((arg) => !arg.startsWith("--"));

async function sitemapUrls() {
  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) throw new Error(`사이트맵을 읽지 못했습니다 (${res.status})`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const urlList = paths.length > 0 ? paths.map((p) => new URL(p, SITE).href) : await sitemapUrls();
if (urlList.length === 0) throw new Error("제출할 주소가 없습니다");

console.log(`주소 ${urlList.length}개`);
for (const url of urlList) console.log(`  ${url}`);
if (dry) process.exit(0);

// 키 파일이 배포되어 있지 않으면 검색엔진이 제출을 받아 주지 않습니다.
const keyFile = await fetch(KEY_LOCATION);
if (!keyFile.ok || (await keyFile.text()).trim() !== KEY) {
  throw new Error(`키 파일이 아직 배포되지 않았습니다: ${KEY_LOCATION}`);
}

let failed = false;
for (const endpoint of ENDPOINTS) {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: KEY_LOCATION, urlList }),
  });
  // 200은 접수, 202는 접수했고 키 확인 중이라는 뜻입니다.
  const ok = res.status === 200 || res.status === 202;
  if (!ok) failed = true;
  console.log(`${ok ? "접수" : "실패"} ${res.status} ${new URL(endpoint).host}`);
}
if (failed) process.exit(1);
