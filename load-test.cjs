// Slow and overloaded computers, in the real app. Loopback only.
//   DOCS=folder runs another build   --report prints without stopping
const { _electron } = require("playwright-core"), assert = require("node:assert/strict"), path = require("path"), fs = require("fs");
const docs = process.env.DOCS || "docs", report = process.argv.includes("--report"), port = 48200 + (process.pid % 600), bad = [];
const must = (ok, what) => { console.log((ok ? "pass  " : "FAIL  ") + what); if (!ok) bad.push(what); };
async function open(name, slow) {
  const dir = path.resolve("dist/load-" + name + process.pid);
  const app = await _electron.launch({ executablePath: process.env.BINARY || require("electron"), env: { ...process.env, SLIP_RACE_LOCAL: "1", SLIP_RACE_PORT: String(port), SLIP_QUERY: "probe&port=" + port }, args: [...(process.env.BINARY ? [] : [docs]), "--mute-audio", "--test-only", "--user-data-dir=" + dir, "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", "--disable-gpu-vsync", "--disable-frame-rate-limit"] });
  const p = await app.firstWindow(), errors = [];
  p.setDefaultTimeout(40000);
  p.on("pageerror", (e) => errors.push(e.message));
  await app.evaluate(({ BrowserWindow }) => { const w = BrowserWindow.getAllWindows()[0]; w.webContents.setBackgroundThrottling(false); w.setContentSize(1280, 720); });
  await p.addInitScript((slow) => {
    localStorage.setItem("onboarded", "yes"); localStorage.setItem("inCarGuide", "yes");
    // A screen that manages one frame every `slow` milliseconds.
    const raf = window.requestAnimationFrame.bind(window);
    window.frameEvery = slow;
    window.requestAnimationFrame = (f) => (window.frameEvery ? setTimeout(() => raf(f), window.frameEvery) : raf(f));
    window.watch = () => { let last = performance.now(); const go = () => { const n = performance.now(); if (probe.s?.started && !window.went) window.went = { clock: probe.race.now() - probe.race.state.room.startAt, t: probe.s.t }; if (probe.race.state.room?.startAt) (window.gaps ??= []).push([Math.round(probe.race.now() - probe.race.state.room.startAt), Math.round(n - last)]); if (probe.s?.started && !probe.s.finish) { const c = (probe.race.now() - probe.race.state.room?.startAt) / 1000; if (c > 2 && c < 8) { const o = c - probe.s.t; if (o < (window.owed ?? 99)) { window.owed = o; window.owedLost = probe.lost?.() ?? 0; } } } last = n; raf(go); }; go(); };
  }, slow);
  await p.reload();
  await p.waitForSelector("#go", { state: "attached" });
  return { app, p, errors, dir, click: (id) => p.evaluate((id) => document.getElementById(id).click(), id) };
}
const shut = async (c) => { await c.app.close(); fs.rmSync(c.dir, { recursive: true, force: true }); };
async function lowFrames() {
  const c = await open("slow", 110), { p, click } = c;
  try {
    await p.selectOption("#vehicle", "car0"); await p.selectOption("#venue", "0"); await click("go");
    await p.waitForFunction(() => document.getElementById("loading").hidden && probe.s);
    // Taps of 30 ms, far shorter than a frame, sent inside the page so timing is exact.
    const taps = await p.evaluate(async () => {
      const key = (type, code) => window.dispatchEvent(new KeyboardEvent(type, { code, bubbles: true })), wait = (ms) => new Promise((r) => setTimeout(r, ms));
      // A short push only: at full throttle the car ends up in a fence, where
      // steering does nothing and a tap looks lost.
      key("keydown", "KeyW"); await wait(400); key("keyup", "KeyW"); await wait(500);
      let felt = 0;
      for (let i = 0; i < 12; i++) {
        let hit = false; const watch = setInterval(() => { if (Math.abs(probe.s.steer) > 0.05) hit = true; }, 4);
        key("keydown", i % 2 ? "KeyA" : "KeyD"); await wait(30); key("keyup", i % 2 ? "KeyA" : "KeyD"); await wait(420); clearInterval(watch);
        if (hit) felt++;
      }
      key("keyup", "KeyW"); await wait(1500);
      return { felt, left: /STR 0%/.test(document.getElementById("channels").textContent) && /THR 0%/.test(document.getElementById("channels").textContent) ? 0 : 1, v: probe.s.v };
    });
    must(taps.felt >= 11, "9 frames a second: " + taps.felt + " of 12 quick steering taps were felt");
    must(taps.left < 0.3, "no key stays stuck afterwards");
    must(Number.isFinite(taps.v), "state stays sound");
    assert.deepEqual(c.errors, []);
  } finally { await shut(c); }
}
async function overloaded() {
  const [a, b] = await Promise.all([open("a", 0), open("b", 60)]);
  try {
    await a.click("Race"); await b.click("Race");
    for (const [id, v] of [["#raceVehicle", "car0"], ["#raceMap", "0"], ["#raceTrack", "2"], ["#raceLaps", "1"]]) await a.p.selectOption(id, v);
    await a.click("raceHost");
    await a.p.waitForSelector(".code strong");
    await b.p.fill("#raceCode", await a.p.innerText(".code strong"));
    await b.click("raceJoin");
    await a.p.waitForFunction(() => document.querySelectorAll(".grid li").length === 2 && [...document.querySelectorAll(".grid em")].every((e) => e.textContent === "Ready"));
    for (const c of [a, b]) await c.p.evaluate(() => { probe.drive(0.8); watch(); });
    const cdp = await b.p.context().newCDPSession(b.p);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 5 });
    // B hangs completely for seven seconds at the moment the host presses Start.
    const hang = b.p.evaluate(() => { const t = performance.now(); while (performance.now() - t < 7000); });
    await a.p.waitForTimeout(150);
    await a.click("raceStart");
    await hang;
    await Promise.all([a, b].map((c) => c.p.waitForFunction(() => window.went)));
    const [x, y] = await Promise.all([a, b].map((c) => c.p.evaluate(() => window.went)));
    console.log("      off the line after the lights: healthy " + x.clock.toFixed(0) + " ms, overloaded " + y.clock.toFixed(0) + " ms");
    console.log("      long frames on the overloaded one: " + (await b.p.evaluate(() => window.gaps.filter((g) => g[1] > 250).map((g) => g[1] + " ms at " + (g[0] / 1000).toFixed(1) + " s").join(", "))));
    // The first picture may come late on a slow screen. What counts is that the
    // drive itself began at the lights: its clock must match the race clock.
    await Promise.all([a, b].map((c) => c.p.waitForFunction(() => probe.s.t > 6)));
    console.log("      clock guesses on the overloaded one: " + (await b.p.evaluate(() => probe.race.debug?.() || "")));
    const [i, j] = await Promise.all([a, b].map((c) => c.p.evaluate(() => ({ owed: window.owed, lost: window.owedLost ?? 0, longest: Math.max(0, ...(window.gaps || []).filter((g) => g[0] > -100 && g[0] < 6000).map((g) => g[1])) }))));
    // Up to one of its own slow frames passes between driving and measuring.
    // A freeze over half a second is counted as lost, and must be counted right.
    const off = (q) => Math.round((q.owed - q.lost) * 1000);
    must(off(i) < 60 && off(j) < 200, "race clock and driving agree: healthy " + off(i) + " ms, overloaded " + off(j) + " ms");
    must(j.longest > 600 || j.lost < 0.05, "no driving time lost at the start (" + Math.round(j.lost * 1000) + " ms, longest freeze " + j.longest + " ms)");
    await Promise.all([a, b].map((c) => c.p.waitForFunction(() => /won|Results/i.test(document.querySelector(".panel h2")?.textContent || ""), null, { timeout: 60000 })));
    const text = (await a.p.innerText(".grid")).replace(/\s+/g, " "), t = (text.match(/\d+\.\d\d(?= s)/g) || []).map(Number);
    console.log("      " + text);
    must(t.length === 2, "both are classified (the slow one's driver sees and reacts later): " + t.join(" and ") + " s");
    assert.deepEqual(a.errors.concat(b.errors), []);
  } finally { await Promise.all([shut(a), shut(b)]); }
}
(async () => {
  // One after the other, or the second would make the first slower than it claims.
  if (!process.argv.includes("--start")) await lowFrames();
  await overloaded();
  if (!report) assert.deepEqual(bad, []);
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
