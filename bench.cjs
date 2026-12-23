// Frame-time bench. Drives the real desktop build with vsync off and a fixed
// input script, and measures from outside the app so any version can be compared.
//   node bench.cjs <docs folder> <out.json> [only]
const { _electron } = require("playwright-core"),
  fs = require("fs"),
  path = require("path");
const docs = process.argv[2] || "docs",
  out = process.argv[3],
  only = process.argv[4];
const scenes = [
  ["car-campus", "car0", "5"],
  ["car-alpine", "car0", "0"],
  ["car-quarry", "car3", "2"],
  ["car-willow", "car0", "9"],
  ["boat-alpine", "boat1", "0"],
  ["boat-cove", "boat1", "1"],
  ["boat-willow", "boat7", "9"],
  ["boat-campus", "boat7", "5"],
].filter((s) => !only || s[0].includes(only));
(async () => {
  const dir = path.resolve("dist/bench-profile-" + process.pid);
  const app = await _electron.launch({
    executablePath: require("electron"),
    args: [docs, "--mute-audio", "--test-only", "--user-data-dir=" + dir, "--disable-gpu-vsync", "--disable-frame-rate-limit", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"],
  });
  const rows = [];
  try {
    const p = await app.firstWindow();
    p.setDefaultTimeout(60000);
    await app.evaluate(({ BrowserWindow }) => {
      const w = BrowserWindow.getAllWindows()[0];
      w.webContents.setBackgroundThrottling(false);
      w.setContentSize(1600, 900);
    });
    await p.addInitScript(() => {
      localStorage.setItem("inCarGuide", "yes");
      localStorage.setItem("guide28", "seen");
      localStorage.setItem("onboarded", "yes");
      const raf = window.requestAnimationFrame.bind(window),
        B = (window.__b = { t: [], cpu: [], calls: 0, tris: 0, frames: 0 });
      window.requestAnimationFrame = (f) =>
        raf((n) => {
          const a = performance.now();
          B.t.push(a);
          f(n);
          B.cpu.push(performance.now() - a);
          B.frames++;
        });
      const P = WebGL2RenderingContext.prototype;
      for (const k of ["drawElements", "drawArrays", "drawElementsInstanced", "drawArraysInstanced"]) {
        const o = P[k];
        P[k] = function (...a) {
          B.calls++;
          B.tris += ((k.includes("Elements") ? a[1] : a[2]) / 3) * (k.includes("Instanced") ? a.at(-1) : 1);
          return o.apply(this, a);
        };
      }
    });
    await p.reload();
    await p.waitForSelector("#go");
    for (const [name, vehicle, venue] of scenes) {
      await p.selectOption("#vehicle", vehicle);
      await p.selectOption("#venue", venue);
      await p.evaluate(() => document.getElementById("Settings").click());
      await p.evaluate(() => document.getElementById("cam0").click());
      await p.evaluate(() => (document.getElementById("Drive") || document.getElementById("Paused")).click());
      const load = await p.evaluate(async () => {
        const a = performance.now();
        document.getElementById("go").click();
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        while (document.getElementById("loading") && !document.getElementById("loading").hidden) await new Promise((r) => setTimeout(r, 10));
        return performance.now() - a;
      });
      await p.waitForTimeout(2500);
      await p.evaluate(() => Object.assign(window.__b, { t: [], cpu: [], calls: 0, tris: 0, frames: 0 }));
      await p.keyboard.down("w");
      await p.waitForTimeout(1500);
      await p.keyboard.down("a");
      await p.waitForTimeout(1500);
      await p.keyboard.up("a");
      await p.keyboard.up("w");
      await p.waitForTimeout(500);
      const r = await p.evaluate(() => {
        const b = window.__b,
          d = b.t.slice(1).map((x, i) => x - b.t[i]).sort((a, c) => a - c),
          c = b.cpu.slice().sort((a, c) => a - c),
          q = (v, f) => +v[Math.min(v.length - 1, Math.floor(v.length * f))].toFixed(2);
        return { frames: b.frames, ms_p50: q(d, 0.5), ms_p95: q(d, 0.95), ms_p99: q(d, 0.99), ms_max: q(d, 1), cpu_p50: q(c, 0.5), cpu_p95: q(c, 0.95), calls: Math.round(b.calls / b.frames), ktris: Math.round(b.tris / b.frames / 1000) };
      });
      rows.push({ name, load_ms: Math.round(load), ...r });
      await p.evaluate(() => document.getElementById("pause").click());
      await p.evaluate(() => document.getElementById("exit").click());
    }
    console.table(rows);
    if (out) fs.writeFileSync(out, JSON.stringify(rows, null, 1));
  } finally {
    await app.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
