/*
 * Codex 위장 화면 재생기
 *
 * 시나리오는 Claude Code 화면과 같은 데이터(lib/fake-screens/scenarios.ts)를 쓰고, 출력 형식만 Codex 식으로 그립니다.
 * 몇 시간 켜 둘 때를 대비해 로그 영역은 React 상태 대신 DOM을 직접 다룹니다.
 */
import { LAST_ACT } from "@/lib/fake-screens/controls";
import type { ScenarioEvent, Topic } from "@/lib/fake-screens/scenarios";

type Elements = { scroll: HTMLElement; status: HTMLElement; input: HTMLElement; footer: HTMLElement };
type Options = { speed: number; topic: Topic };

const THINK: [number, number][] = [[0, 0], [3, 7], [12, 30], [10, 22]]; // 막별 이벤트 사이 대기(초)
const TURN_OFFSET = [0, 0, 60, 540, 720]; // 막으로 건너뛰었을 때 경과 시간 보정(초)
const CONTEXT_AT = [100, 97, 78, 52, 38]; // 막별 남은 컨텍스트(%)
const MAX_NODES = 400;

const HEADERS: Record<number, string[]> = {
  1: ["Exploring the codebase", "Reading project structure", "Planning the approach"],
  2: ["Inspecting the data flow", "Planning changes", "Applying patch", "Running tests", "Investigating test failure", "Thinking"],
  3: ["Verifying changes", "Running checks", "Thinking"],
  4: ["Waiting for command output", "Waiting for process to finish", "Thinking"],
};
const PLACEHOLDER = "Ask Codex to do anything";
const DISCONNECTED =
  "■ stream disconnected before completion: error sending request for url (https://chatgpt.com/backend-api/codex/responses)";

const CANCEL = Symbol("cancel");
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(arr: readonly T[]) => arr[Math.floor(Math.random() * arr.length)];
const esc = (s: string | number) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function fmtElapsed(s: number) {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, "0");
  return h ? `${h}h ${String(m).padStart(2, "0")}m ${sec}s` : m ? `${m}m ${sec}s` : `${s % 60}s`;
}

export function createTerminal({ scroll, status, input, footer }: Elements, { speed, topic }: Options) {
  let gen = 0;
  let curAct = 0;
  let context = 100;
  let exploring = false; // 연속된 Read/Search를 하나의 "Explored" 묶음으로 쌓는 중인지
  let retriesInAct = 0;
  let turnStart = Date.now();
  let indicator: { header: string; timer: number } | null = null;

  /* ── 기본 도구 */
  async function wait(ms: number) {
    const g = gen;
    await new Promise((r) => setTimeout(r, ms / speed));
    if (g !== gen) throw CANCEL;
  }

  function line(html: string, cls = "") {
    const el = document.createElement("div");
    el.className = "cx-line " + cls;
    el.innerHTML = html;
    scroll.appendChild(el);
    while (scroll.children.length > MAX_NODES) scroll.firstElementChild?.remove();
    return el;
  }
  const blank = () => line(" ");
  const tree = (html: string, cls = "cx-dim") => line(`└ ${html}`, "cx-ind " + cls);
  const cont = (html: string, cls = "cx-dim") => line(html, "cx-ind2 " + cls);

  function setPlaceholder(on: boolean) {
    input.className = on ? "cx-placeholder" : "";
    input.textContent = on ? PLACEHOLDER : "";
  }
  function renderFooter() {
    footer.textContent = `${Math.round(context)}% context left · ? for shortcuts`;
  }

  /* ── 상태줄: "• Working (1m 05s • esc to interrupt)" */
  function startStatus(header: string) {
    stopStatus();
    const draw = () => {
      if (!indicator) return;
      const s = Math.floor((Date.now() - turnStart) / 1000);
      status.innerHTML =
        `<span class="cx-b-run"></span><span class="cx-shimmer cx-bold">${esc(indicator.header)}</span> ` +
        `<span class="cx-dim">(${fmtElapsed(s)} • esc to interrupt)</span>`;
    };
    indicator = { header, timer: window.setInterval(draw, 250) };
    draw();
  }
  function stopStatus() {
    if (indicator) clearInterval(indicator.timer);
    indicator = null;
    status.innerHTML = "";
  }

  /* ── 헤더 박스와 시작 안내 */
  function renderHeader() {
    const el = document.createElement("div");
    el.innerHTML = `
      <div class="cx-header">
        <div><span class="cx-dim">&gt;_</span> <span class="cx-bold">OpenAI Codex</span> <span class="cx-dim">(v0.171.0)</span></div>
        <div class="cx-line"> </div>
        <div><span class="cx-dim">model:    </span> gpt-6.1-sol medium   <span class="cx-cyan">/model</span> <span class="cx-dim">to change</span></div>
        <div><span class="cx-dim">directory:</span> ${esc(topic.cwd)}</div>
      </div>
      <div class="cx-intro">
        <div>  To get started, describe a task or try one of these commands:</div>
        <div class="cx-line"> </div>
        <div>  <span class="cx-fg">/init</span> - create an AGENTS.md file with instructions for Codex</div>
        <div>  <span class="cx-fg">/status</span> - show current session configuration</div>
        <div>  <span class="cx-fg">/approvals</span> - choose what Codex can do without approval</div>
        <div>  <span class="cx-fg">/model</span> - choose what model and reasoning effort to use</div>
        <div>  <span class="cx-fg">/review</span> - review any changes and find issues</div>
      </div>`;
    scroll.appendChild(el);
  }

  function explore(html: string) {
    if (exploring) {
      // 묶음에 이어 붙이기 위해 직전 빈 줄 제거
      const last = scroll.lastElementChild;
      if (last && last.textContent?.trim() === "") last.remove();
      cont(html);
    } else {
      line(`<span class="cx-bold">Explored</span>`, "cx-b-dim");
      tree(html);
      exploring = true;
    }
  }

  function renderDisconnected() {
    line(`<span class="cx-red">${esc(DISCONNECTED)}</span>`);
    blank();
  }
  function renderPrompt(text: string) {
    line(`<span class="cx-chev">›</span> ${esc(text)}`, "cx-user");
    blank();
  }

  /* ── 이벤트별 출력 (Codex 형식) */
  function render(ev: ScenarioEvent) {
    if (ev.t !== "read" && ev.t !== "search") exploring = false;
    switch (ev.t) {
      case "prompt":
        renderPrompt(ev.text);
        return;
      case "say":
        line(esc(ev.text), "cx-b-plain");
        break;
      case "task":
        line(`<span class="cx-bold">Explored</span>`, "cx-b-dim");
        tree("List .");
        cont("Read AGENTS.md, README.md, package.json");
        cont("Search TODO|FIXME in src");
        break;
      case "todo":
        line(`<span class="cx-bold">Updated Plan</span>`, "cx-b-ok");
        topic.todos.forEach((text, i) => {
          const html =
            i < ev.done
              ? `<span class="cx-dim cx-strike">✔ ${esc(text)}</span>`
              : i === ev.done && ev.doing !== false
                ? `<span class="cx-cyan cx-bold">□ ${esc(text)}</span>`
                : `<span class="cx-dim">□ ${esc(text)}</span>`;
          (i === 0 ? tree : cont)(html, "");
        });
        break;
      case "read":
        explore(`<span class="cx-cyan">Read</span> ${esc(ev.file)}`);
        break;
      case "search":
        explore(`<span class="cx-cyan">Search</span> ${esc(ev.pattern)} in ${esc(ev.path)}`);
        break;
      case "write":
        line(
          `<span class="cx-bold">Added</span> ${esc(ev.file)} <span class="cx-dim">(</span><span class="cx-add">+${ev.n}</span> <span class="cx-del">-0</span><span class="cx-dim">)</span>`,
          "cx-b-ok",
        );
        ev.lines.forEach((code, i) => cont(`${String(i + 1).padStart(4)} + ${esc(code)}`, "cx-add"));
        cont(`… +${ev.n - ev.lines.length} lines`, "cx-faint");
        break;
      case "update": {
        const rows = ev.diff.map((s) => {
          const bar = s.indexOf("|");
          return { kind: s[0], num: s.slice(1, bar).trim(), code: s.slice(bar + 1) };
        });
        const add = ev.add ?? rows.filter((r) => r.kind === "+").length;
        const del = ev.del ?? rows.filter((r) => r.kind === "-").length;
        line(
          `<span class="cx-bold">Edited</span> ${esc(ev.file)} <span class="cx-dim">(</span><span class="cx-add">+${add.toLocaleString("en-US")}</span> <span class="cx-del">-${del.toLocaleString("en-US")}</span><span class="cx-dim">)</span>`,
          "cx-b-ok",
        );
        rows.forEach((r) => {
          const cls = r.kind === "+" ? "cx-add" : r.kind === "-" ? "cx-del" : "cx-dim";
          cont(`${r.num.padStart(4)} ${r.kind} ${esc(r.code)}`, cls);
        });
        break;
      }
      case "bash": {
        line(`<span class="cx-bold">Ran</span> <span class="cx-fg">${esc(ev.cmd)}</span>`, ev.fail ? "cx-b-err" : "cx-b-ok");
        const shown = ev.out.slice(0, 4);
        shown.forEach((o, i) => (i === 0 ? tree : cont)(esc(o)));
        if (ev.out.length > shown.length) cont(`… +${ev.out.length - shown.length} lines`, "cx-faint");
        break;
      }
      default:
        return; // idle · retry · stall은 즉시 그릴 내용이 없음
    }
    blank();
    context = Math.max(6, context - rand(1.2, 2.2)); // 처음부터 재생해도 종막쯤 40% 안팎이 되게
    renderFooter();
  }

  /* ── 연출 */
  async function sendPrompt(text: string) {
    await wait(rand(1, 2) * 1000);
    setPlaceholder(false);
    for (let i = 1; i <= text.length; i++) {
      input.textContent = text.slice(0, i);
      await wait(rand(60, 160));
    }
    await wait(600);
    input.textContent = "";
    exploring = false;
    renderPrompt(text);
    turnStart = Date.now();
  }

  // 연결 끊김: Reconnecting... 1/5 ~ k/5. full이면 5번 모두 실패 → 에러 → 사용자가 "계속"을 입력
  async function reconnect(k: number, full: boolean) {
    for (let i = 1; i <= k; i++) {
      startStatus(`Reconnecting... ${i}/5`);
      await wait((Math.min(2 ** i, 30) + rand(1, 4)) * 1000);
    }
    stopStatus();
    if (!full) return;
    exploring = false;
    renderDisconnected();
    await sendPrompt(pick(["계속", "계속해줘", "이어서 해줘"]));
  }

  async function stall(cmd: string, jumped: boolean) {
    exploring = false;
    line(`<span class="cx-bold">Running</span> <span class="cx-fg">${esc(cmd)}</span>`, "cx-b-run");
    if (jumped) turnStart -= rand(4, 11) * 60 * 1000; // 곧장 건너왔으면 이미 한참 기다린 것처럼
    startStatus(pick(HEADERS[4]));
    for (;;) {
      await wait(rand(90, 240) * 1000);
      if (indicator) indicator.header = pick(HEADERS[4]);
    }
  }

  async function play(ev: ScenarioEvent, act: number, jumped: boolean) {
    switch (ev.t) {
      case "idle":
        setPlaceholder(true);
        return wait(rand(8, 12) * 1000);
      case "prompt":
        return sendPrompt(ev.text);
      case "retry":
        // 막에서 첫 끊김은 5번 다 실패한 뒤 "계속"으로 이어가고, 이후 끊김은 몇 번 만에 복구
        retriesInAct++;
        return retriesInAct === 1 ? reconnect(5, true) : reconnect(Math.min(ev.n, 4) - 1, false);
      case "stall":
        return stall(ev.cmd, jumped);
      default: {
        startStatus(pick(HEADERS[act]));
        const [a, b] = THINK[act];
        await wait(rand(a, b) * 1000 * (ev.t === "todo" ? 0.3 : 1));
        stopStatus();
        render(ev);
      }
    }
  }

  /* ── 막 단위 실행: 앞선 막은 즉시 그리고, 고른 막부터 실시간 재생 */
  async function run(startAct: number) {
    const my = ++gen;
    stopStatus();
    scroll.innerHTML = "";
    exploring = false;
    context = 100;
    renderHeader();
    setPlaceholder(startAct === 0);

    for (let a = 0; a < startAct; a++) {
      let firstRetry = true;
      for (const ev of topic.acts[a]) {
        if (ev.t === "retry") {
          // 건너뛴 막의 첫 끊김 흔적(에러 + "계속")도 남긴다
          if (firstRetry) {
            exploring = false;
            renderDisconnected();
            renderPrompt("계속");
          }
          firstRetry = false;
          continue;
        }
        render(ev);
      }
    }
    context = CONTEXT_AT[startAct];
    renderFooter();
    turnStart = Date.now() - TURN_OFFSET[startAct] * 1000;

    try {
      for (let a = startAct; a <= LAST_ACT; a++) {
        if (my !== gen) return;
        curAct = a;
        retriesInAct = 0;
        for (const ev of topic.acts[a]) await play(ev, a, startAct === LAST_ACT);
      }
    } catch (e) {
      if (e !== CANCEL) throw e;
    }
  }

  return {
    start: (act: number) => void run(act),
    /** 다음(+1)·이전(-1) 막으로 이동 */
    step(dir: 1 | -1) {
      const target = Math.min(LAST_ACT, Math.max(0, curAct + dir));
      if (target !== curAct) void run(target);
    },
    dispose() {
      gen++;
      stopStatus();
    },
  };
}
