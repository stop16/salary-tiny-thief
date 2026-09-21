"use client";

import { useEffect, useState } from "react";

const buildOutput = [
  ["[ 12%] Building CXX object src/CMakeFiles/aurora.dir/window.cpp.o", "muted"],
  ["[ 28%] Building CXX object src/CMakeFiles/aurora.dir/renderer.cpp.o", "muted"],
  ["[ 36%] Building CXX object src/CMakeFiles/aurora.dir/platform/linux.cpp.o", "muted"],
  ["In file included from /usr/include/c++/13/bits/stl_algobase.h:64:", "normal"],
  ["                 from /workspace/aurora/src/renderer.cpp:11:", "normal"],
  ["/workspace/aurora/include/gfx/command_buffer.hpp:87:19: error:", "error"],
  ["  87 |     constexpr auto submit(Command&& command)", "error"],
  ["     |                   ^~~~~~", "error"],
  ["error: no matching function for call to 'Device::submit()'", "error"],
  ["note: candidate expects 1 argument, 0 provided", "warning"],
  ["[ 36%] Building CXX object src/CMakeFiles/aurora.dir/scene.cpp.o", "muted"],
  ["gmake[2]: *** [src/CMakeFiles/aurora.dir/build.make:142: ...] Error 1", "error"],
  ["gmake[1]: *** [CMakeFiles/Makefile2:211: ...] Error 2", "error"],
  ["gmake: *** [Makefile:91: all] Error 2", "error"],
] as const;

function formatTime(date: Date) {
  return date.toLocaleTimeString("en-GB", { hour12: false });
}

export default function Home() {
  const [time, setTime] = useState(() => formatTime(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatTime(new Date())), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="terminal-shell" aria-label="Build terminal">
      <section className="terminal-window">
        <header className="terminal-titlebar">
          <div className="traffic-lights" aria-hidden="true">
            <span className="traffic-light close" />
            <span className="traffic-light minimize" />
            <span className="traffic-light maximize" />
          </div>
          <div className="terminal-tab"><span className="terminal-tab-icon">⌘</span><span>build — aurora</span></div>
          <div className="titlebar-action" aria-hidden="true">⌁</div>
        </header>
        <div className="terminal-toolbar">
          <span>aurora</span><span className="toolbar-divider">/</span><span>build</span>
          <span className="toolbar-spacer" /><span className="connected-dot" /><span>local</span>
        </div>
        <div className="terminal-body">
          <div className="session-intro"><span className="prompt-symbol">➜</span><span className="prompt-path">~/workspace/aurora</span><span className="prompt-symbol">$</span></div>
          <div className="command-line">cmake --build build --parallel 8</div>
          <div className="output-block">
            {buildOutput.map(([text, tone], index) => <div className={`terminal-line ${tone}`} key={`${text}-${index}`}>{text}</div>)}
          </div>
          <div className="failure-card">
            <div className="failure-card-header"><span className="failure-icon">×</span><span>BUILD FAILED</span><span className="failure-code">exit code 2</span></div>
            <div className="failure-card-body"><span>Compilation terminated with errors.</span><span className="failure-meta">16.42s · 4 errors · 1 warning</span></div>
          </div>
          <div className="prompt-line"><span className="prompt-symbol">➜</span><span className="prompt-path">~/workspace/aurora</span><span className="prompt-symbol">$</span><span className="cursor" aria-hidden="true" /></div>
        </div>
        <footer className="terminal-statusbar"><span><span className="status-dot" /> BUILD PROCESS</span><span>UTF-8</span><span>{time}</span></footer>
      </section>
      <p className="screen-note">fullscreen terminal session · press ⌘↵ to focus</p>
    </main>
  );
}
