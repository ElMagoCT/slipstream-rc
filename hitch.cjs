// How long from pressing Drive until frames run smoothly? node hitch.cjs <docs>
const { _electron } = require("playwright-core"), path = require("path"), fs = require("fs");
(async () => {
  const dir = path.resolve("dist/hitch-" + process.pid);
  const app = await _electron.launch({ executablePath: require("electron"), args: [process.argv[2] || "docs", "--mute-audio", "--test-only", "--user-data-dir=" + dir, "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", "--disable-gpu-vsync", "--disable-frame-rate-limit"] });
  try {
    const p = await app.firstWindow();
    await app.evaluate(({ BrowserWindow }) => { const w = BrowserWindow.getAllWindows()[0]; w.webContents.setBackgroundThrottling(false); w.setContentSize(1600, 900); });
    await p.addInitScript(() => { localStorage.setItem("inCarGuide", "yes"); localStorage.setItem("onboarded", "yes"); });
    await p.reload(); await p.waitForSelector("#go");
    const rows = [];
    for (const [v, m] of [["car0", "5"], ["boat1", "1"], ["car0", "7"], ["boat7", "9"]]) {
      await p.selectOption("#vehicle", v); await p.selectOption("#venue", m); await p.waitForTimeout(400);
      const r = await p.evaluate(async () => {
        const a = performance.now(), t = [];
        document.getElementById("go").click();
        const built = performance.now() - a;
        while (performance.now() - a < 7000) { await new Promise((r) => requestAnimationFrame(r)); t.push(performance.now() - a); if (t.length > 40 && t.at(-1) - t.at(-31) < 700) break; }
        const gaps = t.map((x, i) => x - (t[i - 1] ?? built));
        const last = gaps.findLastIndex((g) => g > 60);
        return { click_ms: Math.round(built), smooth_after_ms: Math.round(last < 0 ? built : t[last]), worst_gap_ms: Math.round(Math.max(...gaps)), long_frames: gaps.filter((g) => g > 60).length };
      });
      rows.push({ v, m, ...r });
      await p.evaluate(() => { document.getElementById("pause").click(); document.getElementById("exit").click(); });
    }
    console.table(rows);
  } finally { await app.close(); fs.rmSync(dir, { recursive: true, force: true }); }
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
