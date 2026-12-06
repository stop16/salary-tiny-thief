<div align="center">

<a href="https://www.salarytinythief.com">
  <img src="app/icon.png" alt="Salary Tiny Thief logo" width="96" />
</a>

# Salary Tiny Thief

**Salary Tiny Thief Holdings, the industry leader in asynchronous rest optimization**

Frozen updates, Excel sheets that never finish calculating, AI terminals that never answer.<br>
Those blessed moments when your computer stalls on its own, now on demand in your browser.

[![Website](https://img.shields.io/badge/website-salarytinythief.com-111111?style=flat-square)](https://www.salarytinythief.com)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[Website](https://www.salarytinythief.com) | [Salary calculator](https://www.salarytinythief.com/salary-calculator) | [Blog](https://www.salarytinythief.com/blog) | [About](https://www.salarytinythief.com/about)

[한국어](README.md) | **English**

<br>

<img src="app/(site)/opengraph-image.png" alt="Salary Tiny Thief preview" width="720" />

</div>

## About

Salary Tiny Thief is a parody site that puts the "waiting screens" every office worker knows into a full-screen browser tab. Every screen is just a picture drawn in HTML and CSS: nothing is installed and nothing on your computer changes. Alongside the screens are a per-second salary calculator, a take-home pay table by annual salary and a meeting cost calculator.

The site itself is in Korean. The Windows update screen switches to English for non-Korean browsers.

## Fake screens

| | |
|:---:|:---:|
| <img src="public/screens/windows-update-37.png" alt="Windows update" width="400" /><br>**[Windows update](https://www.salarytinythief.com/windows-update)**<br>Aging forever at 37% | <img src="public/screens/macos-update.png" alt="macOS update" width="400" /><br>**[macOS update](https://www.salarytinythief.com/macos-update)**<br>Almost done (forever) |
| <img src="public/screens/claude-code-running.png" alt="Claude Code" width="400" /><br>**[Claude Code](https://www.salarytinythief.com/claude-code)**<br>Meditating on a 529 overload | <img src="public/screens/codex-reconnecting.png" alt="Codex" width="400" /><br>**[Codex](https://www.salarytinythief.com/codex-cli)**<br>Reconnecting 4/5 (false hope) |
| <img src="public/screens/excel-busy.png" alt="Excel" width="400" /><br>**[Excel](https://www.salarytinythief.com/excel)**<br>Calculating 61% (#BUSY!) | <img src="public/screens/claude-code-retry.png" alt="Claude Code retry" width="400" /><br>**[Claude Code retry](https://www.salarytinythief.com/claude-code)**<br>Arrow keys step through the scenes |

Each screen has a guide page (`/windows-update`) and the full-screen page itself (`/win11update`). Full-screen pages are kept out of search results and send no visit statistics.

## Tools

| Tool | What it does |
|---|---|
| [Salary calculator](https://www.salarytinythief.com/salary-calculator) | Turns your monthly pay and hours into a per-second rate, then settles the time a fake screen was open as a payslip after Korean social insurance and tax. |
| [Salary table](https://www.salarytinythief.com/salary-table) | Monthly take-home pay and per-second rate for annual salaries from 24 to 100 million won, at 2026 rates. |
| [Meeting cost calculator](https://www.salarytinythief.com/meeting-cost) | Shows what a meeting costs in wages from attendees, length and average pay, as a live meter and a receipt. |

All calculations run in the browser. Nothing you type is sent to a server.

## Getting started

| Run locally | Request indexing after a deploy |
|---|---|
| `npm install`<br>`npm run dev`<br>Open http://localhost:3000 | `npm run build`<br>`npm run indexnow`<br>Submits the sitemap URLs to Bing, Naver and others |

## Repository layout

```text
app/
├── (site)/          Site shell: home, guide pages, calculators, blog, policies
├── win11update/     Fake Windows 11 update screen
├── macosupdate/     Fake macOS update screen
├── claude/          Fake Claude Code terminal
├── codex/           Fake Codex terminal
└── xlsx/            Fake Excel "calculating" screen
lib/                 Site info, salary math, blog posts, fake screen scenarios
public/screens/      Screenshots used by guide pages and this README
scripts/indexnow.mjs IndexNow submission script
```

> [!NOTE]
> This project is a humorous parody and is not affiliated with Microsoft, Apple, Anthropic or OpenAI. All trademarks belong to their owners. Enjoy it only as far as you could laugh it off if you got caught.
