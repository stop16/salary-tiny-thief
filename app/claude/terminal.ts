/*
 * Claude Code 위장 화면 재생기
 *
 * 매 줄마다 React 상태를 바꾸면 몇 시간 켜 둘 때 낭비가 커서, 로그 영역은 DOM을 직접 다룹니다.
 * React는 빈 틀만 그리고, 이 모듈이 그 안을 채웁니다.
 */
import { TOPICS, type ScenarioEvent, type Topic } from "./scenarios";

type Elements = { scroll: HTMLElement; spinner: HTMLElement; input: HTMLElement };
type Options = { speed: number; topic: Topic };

const LAST_ACT = 4;
const THINK: [number, number][] = [[0, 0], [3, 7], [12, 30], [10, 22]]; // 막별 이벤트 사이 스피너 시간(초)
const TURN_OFFSET = [0, 0, 60, 540, 720]; // 막으로 건너뛰었을 때 경과 시간 보정(초)
const TURN_TOKENS = [0, 0, 4200, 21800, 29400];
const MAX_NODES = 400; // 몇 시간을 켜 둬도 DOM이 불어나지 않게

const FRAMES = ["·", "✢", "✳", "✶", "✻", "✽", "✻", "✶", "✳", "✢"];
const VERBS = [
  "Pondering", "Clauding", "Percolating", "Ruminating", "Noodling", "Synthesizing", "Cogitating",
  "Brewing", "Mulling", "Simmering", "Schlepping", "Moseying", "Marinating", "Spelunking",
];
const TIPS = [
  "Use /compact to free up context when conversations get long",
  "Press ctrl+b to run long commands in the background",
  "Use /resume to pick up a previous conversation",
  "Press esc twice to rewind to an earlier message",
  "Run /init to generate a CLAUDE.md for this project",
];
const PLACEHOLDER = 'Try "fix lint errors in src/"';
const OUT_RED = /^\s*(FAIL|×|●|Error|Expect|Received|AssertionError|-{5,}|\.\.\.)|failed/;
const OUT_GREEN = /^\s*(PASS|✓|✔)|passed/;

const CANCEL = Symbol("cancel");
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(arr: readonly T[]) => arr[Math.floor(Math.random() * arr.length)];
const esc = (s: string | number) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function pickTopic(param: string | null): Topic {
  const n = Number(param);
  return n >= 1 && n <= TOPICS.length ? TOPICS[n - 1] : pick(TOPICS);
}

export function createTerminal({ scroll, spinner, input }: Elements, { speed, topic }: Options) {
  let gen = 0;
  let curAct = 0;
  const turn = { start: Date.now(), tokens: 0, frozen: false };
  let spin: { verb: string; timer: number } | null = null;

  /* ── 기본 도구 */
  async function wait(ms: number) {
    const g = gen;
    await new Promise((r) => setTimeout(r, ms / speed));
    if (g !== gen) throw CANCEL;
  }

  function line(html: string, cls = "") {
    const el = document.createElement("div");
    el.className = "cc-line " + cls;
    el.innerHTML = html;
    scroll.appendChild(el);
    while (scroll.children.length > MAX_NODES) scroll.firstElementChild?.remove();
    return el;
  }
  const blank = () => line(" ");
  const sub = (html: string, cls = "cc-dim") => line(`<span class="cc-faint">⎿</span>  ${html}`, "cc-indent " + cls);
  const cont = (html: string, cls = "cc-dim") => line(`   ${html}`, "cc-indent " + cls);
  const tool = (name: string, arg: string) => `<span class="cc-bold">${name}</span>(${esc(arg)})`;

  function setPlaceholder(on: boolean) {
    input.className = on ? "cc-placeholder" : "";
    input.textContent = on ? PLACEHOLDER : "";
  }

  /* ── 스피너: 경과 시간과 토큰은 턴(프롬프트 하나) 단위로 누적 */
  function startSpinner() {
    stopSpinner();
    let f = 0;
    const tip = pick(TIPS);
    const state = {
      verb: pick(VERBS),
      timer: window.setInterval(() => {
        f = (f + 1) % FRAMES.length;
        if (!turn.frozen && Math.random() < 0.5) turn.tokens += Math.floor(rand(3, 40));
        const s = Math.floor((Date.now() - turn.start) / 1000);
        const h = Math.floor(s / 3600);
        const m = Math.floor((s % 3600) / 60);
        const time = h ? `${h}h ${m}m ${s % 60}s` : m ? `${m}m ${s % 60}s` : `${s}s`;
        const tk = turn.tokens >= 1000 ? (turn.tokens / 1000).toFixed(1) + "k" : turn.tokens;
        spinner.innerHTML =
          `<div><span class="cc-accent">${FRAMES[f]} ${state.verb}…</span> ` +
          `<span class="cc-faint">(esc to interrupt · ${time} · ↓ ${tk} tokens)</span></div>` +
          `<div class="cc-faint">  ⎿  Tip: ${tip}</div>`;
      }, 120),
    };
    spin = state;
  }
  function stopSpinner() {
    if (spin) clearInterval(spin.timer);
    spin = null;
    spinner.innerHTML = "";
  }

  /* ── 시작 화면 박스 */
  function renderWelcome() {
    const el = document.createElement("div");
    el.className = "cc-welcome";
    el.innerHTML = `
      <div class="cc-welcome-title">Claude Code <span class="cc-dim">v2.1.247</span></div>
      <div class="cc-welcome-left">
        <div>Welcome back!</div>
        <svg class="cc-clawd" viewBox="0 0 11 6" shape-rendering="crispEdges" aria-hidden="true">
          <g fill="currentColor">
            <rect x="1" y="0" width="9" height="4"/><rect x="0" y="2" width="11" height="1"/>
            <rect x="2" y="4" width="1" height="2"/><rect x="4" y="4" width="1" height="2"/>
            <rect x="6" y="4" width="1" height="2"/><rect x="8" y="4" width="1" height="2"/>
          </g>
          <g class="cc-clawd-eye"><rect x="3" y="1" width="1" height="1"/><rect x="7" y="1" width="1" height="1"/></g>
        </svg>
        <div class="cc-dim">Opus 5.5 · Claude Max<br>${esc(topic.cwd)}</div>
      </div>
      <div class="cc-welcome-right">
        <section>
          <h3>Recent activity</h3>
          ${topic.recent.map(([a, b]) => `<div class="cc-row"><span>${esc(a)}</span><span>${esc(b)}</span></div>`).join("")}
          <div class="cc-dim">… /resume for more</div>
        </section>
        <section>
          <h3>What's new</h3>
          <div>/agents to manage subagents</div>
          <div>/review for pull request review</div>
          <div>ctrl+b to background long tasks</div>
          <div class="cc-dim">… /help for more</div>
        </section>
      </div>`;
    scroll.appendChild(el);
  }

  /* ── 이벤트별 출력 */
  function render(ev: ScenarioEvent) {
    switch (ev.t) {
      case "prompt":
        line(`&gt; <b>${esc(ev.text)}</b>`, "cc-user");
        break;
      case "say":
        line(esc(ev.text), "cc-bullet");
        break;
      case "task":
        line(`<span class="cc-bold">Explore</span>(${esc(ev.desc)})`, "cc-bullet cc-ok");
        sub(`Done (${ev.uses} tool uses · ${ev.tokens} tokens · ${ev.time})`);
        break;
      case "todo":
        line(`<span class="cc-bold">Update Todos</span>`, "cc-bullet cc-ok");
        topic.todos.forEach((text, i) => {
          const html =
            i < ev.done
              ? `<span class="cc-done">☒ ${esc(text)}</span>`
              : i === ev.done && ev.doing !== false
                ? `<span class="cc-fg cc-bold">◼ ${esc(text)}</span>`
                : `<span class="cc-fg">☐ ${esc(text)}</span>`;
          (i === 0 ? sub : cont)(html);
        });
        break;
      case "read":
        line(tool("Read", ev.file), "cc-bullet cc-ok");
        sub(`Read <span class="cc-bold">${ev.n.toLocaleString("en-US")}</span> lines`);
        break;
      case "search":
        line(`<span class="cc-bold">Search</span>(pattern: "${esc(ev.pattern)}", path: "${esc(ev.path)}")`, "cc-bullet cc-ok");
        sub(`Found <span class="cc-bold">${ev.n}</span> files`);
        break;
      case "write":
        line(tool("Write", ev.file), "cc-bullet cc-ok");
        sub(`Wrote <span class="cc-bold">${ev.n}</span> lines to ${esc(ev.file)}`);
        ev.lines.forEach((code, i) => cont(`${String(i + 1).padStart(4)} ${esc(code)}`, ""));
        cont(`… +${ev.n - ev.lines.length} lines <span class="cc-faint">(ctrl+o to expand)</span>`);
        break;
      case "update": {
        const rows = ev.diff.map((s) => {
          const bar = s.indexOf("|");
          return { kind: s[0], num: s.slice(1, bar).trim(), code: s.slice(bar + 1) };
        });
        const add = ev.add ?? rows.filter((r) => r.kind === "+").length;
        const del = ev.del ?? rows.filter((r) => r.kind === "-").length;
        const plural = (n: number, w: string) => `<span class="cc-bold">${n.toLocaleString("en-US")}</span> ${w}${n === 1 ? "" : "s"}`;
        line(tool("Update", ev.file), "cc-bullet cc-ok");
        sub(`Updated ${esc(ev.file)} with ${plural(add, "addition")} and ${plural(del, "removal")}`);
        rows.forEach((r) => {
          const cls = r.kind === "+" ? "cc-add" : r.kind === "-" ? "cc-del" : "";
          cont(`${r.num.padStart(4)} ${r.kind} ${esc(r.code)}`, cls);
        });
        break;
      }
      case "bash":
        line(tool("Bash", ev.cmd), ev.fail ? "cc-bullet cc-err" : "cc-bullet cc-ok");
        ev.out.forEach((o, i) => {
          const cls = ev.fail && OUT_RED.test(o) ? "cc-red" : OUT_GREEN.test(o) ? "cc-green" : "cc-dim";
          (i === 0 ? sub : cont)(esc(o), cls);
        });
        break;
      default:
        return; // idle · retry · stall은 즉시 그릴 내용이 없음
    }
    blank();
  }

  /* ── 연출 */
  async function typePrompt(text: string) {
    setPlaceholder(false);
    for (let i = 1; i <= text.length; i++) {
      input.textContent = text.slice(0, i);
      await wait(rand(60, 160));
    }
    await wait(600);
    input.textContent = "";
  }

  async function retryLoop(n: number) {
    startSpinner();
    let el: HTMLElement | null = null;
    for (let attempt = 1; attempt <= n; attempt++) {
      if (spin) spin.verb = pick(VERBS);
      const total = Math.min(2 ** attempt, 40) + Math.floor(rand(0, 3));
      for (let s = total; s > 0; s--) {
        const html =
          `<span class="cc-faint">⎿</span>  <span class="cc-red">API Error (529 {"type":"error","error":{"type":"overloaded_error","message":"Overloaded"}})</span>` +
          ` · Retrying in ${s} second${s > 1 ? "s" : ""}… (attempt ${attempt}/10)`;
        if (el) el.innerHTML = html;
        else el = line(html, "cc-indent cc-dim");
        await wait(1000);
      }
    }
    el?.remove(); // 재시도 성공 → 메시지가 사라지고 작업 재개
  }

  async function stall(cmd: string, jumped: boolean) {
    line(tool("Bash", cmd), "cc-bullet cc-run");
    sub("Running…");
    if (jumped) turn.start -= rand(4, 11) * 60 * 1000; // 곧장 건너왔으면 이미 한참 기다린 것처럼
    startSpinner();
    await wait(rand(8, 15) * 1000);
    turn.frozen = true; // 토큰은 멈추고 시간만 흐른다
    for (;;) {
      await wait(rand(90, 240) * 1000);
      if (spin) spin.verb = pick(VERBS);
    }
  }

  async function play(ev: ScenarioEvent, act: number, jumped: boolean) {
    switch (ev.t) {
      case "idle":
        setPlaceholder(true);
        return wait(rand(8, 12) * 1000);
      case "prompt":
        await wait(rand(1, 2) * 1000);
        await typePrompt(ev.text);
        render(ev);
        turn.start = Date.now();
        turn.tokens = 0;
        turn.frozen = false;
        return;
      case "retry":
        return retryLoop(ev.n);
      case "stall":
        return stall(ev.cmd, jumped);
      default: {
        startSpinner();
        const [a, b] = THINK[act];
        await wait(rand(a, b) * 1000 * (ev.t === "todo" ? 0.3 : 1));
        stopSpinner();
        render(ev);
      }
    }
  }

  /* ── 막 단위 실행: 앞선 막은 즉시 그리고, 고른 막부터 실시간 재생 */
  async function run(startAct: number) {
    const my = ++gen;
    stopSpinner();
    scroll.innerHTML = "";
    renderWelcome();
    setPlaceholder(startAct === 0);

    for (let a = 0; a < startAct; a++) topic.acts[a].forEach(render);
    turn.start = Date.now() - TURN_OFFSET[startAct] * 1000;
    turn.tokens = TURN_TOKENS[startAct] + Math.floor(rand(0, 900));
    turn.frozen = false;

    try {
      for (let a = startAct; a <= LAST_ACT; a++) {
        if (my !== gen) return;
        curAct = a;
        for (const ev of topic.acts[a]) await play(ev, a, startAct === LAST_ACT);
      }
    } catch (e) {
      if (e !== CANCEL) throw e;
    }
  }

  return {
    /** 지정한 막(0~4)부터 재생. 범위를 벗어나면 처음부터 */
    start(act = 0) {
      void run(Number.isInteger(act) && act >= 0 && act <= LAST_ACT ? act : 0);
    },
    /** 다음(+1)·이전(-1) 막으로 이동 */
    step(dir: 1 | -1) {
      const target = Math.min(LAST_ACT, Math.max(0, curAct + dir));
      if (target !== curAct) void run(target);
    },
    dispose() {
      gen++;
      stopSpinner();
    },
  };
}
