<div align="center">

<a href="https://www.salarytinythief.com">
  <img src="app/icon.png" alt="월급 좀도둑 로고" width="96" />
</a>

# 월급 좀도둑

**비동기적 휴식 최적화 선도 기업, (주)월급 좀도둑 홀딩스**

멈춘 업데이트, 끝나지 않는 엑셀 계산, 응답 없는 AI 터미널.<br>
컴퓨터가 알아서 멈춰 주던 그 고마운 순간을 브라우저에 온디맨드로 띄워 드립니다.

[![Website](https://img.shields.io/badge/website-salarytinythief.com-111111?style=flat-square)](https://www.salarytinythief.com)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[웹사이트](https://www.salarytinythief.com) | [월급 계산기](https://www.salarytinythief.com/salary-calculator) | [블로그](https://www.salarytinythief.com/blog) | [소개](https://www.salarytinythief.com/about)

**한국어** | [English](README.en.md)

<br>

<img src="app/(site)/opengraph-image.png" alt="월급 좀도둑 미리보기" width="720" />

</div>

## 소개

월급 좀도둑은 직장인에게 익숙한 "기다리는 화면"을 브라우저 전체 화면으로 띄워 주는 패러디 사이트입니다. 모든 화면은 HTML과 CSS로 그린 그림일 뿐이라 컴퓨터에 아무것도 설치하거나 바꾸지 않습니다. 여기에 초당 월급 계산기, 연봉별 실수령액 단가표, 회의 비용 계산기를 더했습니다.

## 가짜 화면

| | |
|:---:|:---:|
| <img src="public/screens/windows-update-37.png" alt="Windows 업데이트" width="400" /><br>**[Windows 업데이트](https://www.salarytinythief.com/windows-update)**<br>37%에서 영원히 숙성 중 | <img src="public/screens/macos-update.png" alt="macOS 업데이트" width="400" /><br>**[macOS 업데이트](https://www.salarytinythief.com/macos-update)**<br>거의 다 됨 (영원히) |
| <img src="public/screens/claude-code-running.png" alt="Claude Code" width="400" /><br>**[Claude Code](https://www.salarytinythief.com/claude-code)**<br>529 과부하 명상 중 | <img src="public/screens/codex-reconnecting.png" alt="Codex" width="400" /><br>**[Codex](https://www.salarytinythief.com/codex-cli)**<br>재연결 4/5 (희망 고문) |
| <img src="public/screens/excel-busy.png" alt="Excel" width="400" /><br>**[Excel](https://www.salarytinythief.com/excel)**<br>계산 중 61% (#BUSY!) | <img src="public/screens/claude-code-retry.png" alt="Claude Code 재시도" width="400" /><br>**[Claude Code 재시도](https://www.salarytinythief.com/claude-code)**<br>방향키로 장면을 넘길 수 있음 |

각 화면은 소개 페이지(`/windows-update`)와 실제 전체 화면(`/win11update`)으로 나뉩니다. 전체 화면은 검색에 노출되지 않고 방문 통계도 수집하지 않습니다.

## 도구

| 도구 | 설명 |
|---|---|
| [월급 좀도둑 계산기](https://www.salarytinythief.com/salary-calculator) | 월급과 근무시간으로 초당 단가를 구하고, 가짜 화면을 띄워 둔 시간을 4대 보험과 세금까지 뗀 명세서로 정산합니다. |
| [연봉별 좀도둑 단가표](https://www.salarytinythief.com/salary-table) | 2026년 요율로 연봉 2,400만 원부터 1억 원까지의 월 실수령액과 초당 단가를 정리합니다. |
| [회의 비용 계산기](https://www.salarytinythief.com/meeting-cost) | 참석 인원, 시간, 평균 월급으로 회의 인건비를 실시간 미터기와 영수증으로 보여 줍니다. |

계산은 모두 브라우저 안에서만 이루어지며 입력값은 서버로 보내지 않습니다.

## 시작하기

| 로컬에서 실행 | 배포 후 색인 요청 |
|---|---|
| `npm install`<br>`npm run dev`<br>http://localhost:3000 에서 확인 | `npm run build`<br>`npm run indexnow`<br>사이트맵 주소를 Bing, 네이버 등에 제출 |

## 저장소 구조

```text
app/
├── (site)/          사이트 셸: 홈, 소개 페이지, 계산기, 블로그, 약관
├── win11update/     가짜 Windows 11 업데이트 화면
├── macosupdate/     가짜 macOS 업데이트 화면
├── claude/          가짜 Claude Code 터미널
├── codex/           가짜 Codex 터미널
└── xlsx/            가짜 Excel 계산 중 화면
lib/                 사이트 정보, 급여 계산, 블로그 글, 가짜 화면 시나리오
public/screens/      소개 페이지와 README에 쓰는 스크린샷
scripts/indexnow.mjs IndexNow 제출 스크립트
```

> [!NOTE]
> 이 프로젝트는 유머 패러디이며 Microsoft, Apple, Anthropic, OpenAI와 관련이 없습니다. 각 상표는 해당 회사의 것입니다. 들켜도 웃으며 넘길 수 있는 선에서 즐겨 주세요.
