// Two real copies of the desktop app race each other on this computer.
// Loopback only. node race-test.cjs [car|boat] [laps] [shots]
const { _electron } = require("playwright-core"), assert = require("node:assert/strict"), path = require("path"), fs = require("fs");
const kind = process.argv[2] || "car", laps = process.argv[3] || "1", shots = process.argv[4];
const port = 47000 + (process.pid % 700);
async function open(name) {
  const dir = path.resolve("dist/race-" + name + process.pid);
  const app = await _electron.launch({ executablePath: process.env.BINARY || require("electron"), env: { ...process.env, SLIP_RACE_LOCAL: "1", SLIP_RACE_PORT: String(port), SLIP_QUERY: "probe&port=" + port }, args: [...(process.env.BINARY ? [] : ["docs"]), "--mute-audio", "--test-only", "--user-data-dir=" + dir, "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", "--disable-gpu-vsync", "--disable-frame-rate-limit"] });
  const p = await app.firstWindow(), errors = [];
  p.setDefaultTimeout(40000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => ["error", "warning"].includes(m.type()) && errors.push(m.text().slice(0, 300)));
  await p.addInitScript(() => {
    const Real = window.WebSocket;
    window.lines = [];
    window.WebSocket = class extends Real { constructor(u) { super(u); lines.push(this); } };
  });
  await p.reload();
  await app.evaluate(({ BrowserWindow }) => { const w = BrowserWindow.getAllWindows()[0]; w.webContents.setBackgroundThrottling(false); w.setContentSize(1280, 720); });
  const grab = async (f) => fs.writeFileSync(f, Buffer.from(await app.evaluate(async ({ BrowserWindow }) => (await BrowserWindow.getAllWindows()[0].webContents.capturePage(undefined, { stayHidden: true, stayAwake: true })).toPNG().toString("base64")), "base64"));
  return { app, p, errors, dir, grab, click: (id) => p.evaluate((id) => document.getElementById(id).click(), id) };
}
(async () => {
  const [a, b] = await Promise.all([open("a"), open("b")]);
  try {
    for (const c of [a, b]) {
      await c.p.waitForSelector("#startRace");
      await c.click("startRace");
    }
    await a.p.selectOption("#raceVehicle", kind === "car" ? "car0" : "boat1");
    await a.p.selectOption("#raceMap", "0");
    await a.p.selectOption("#raceTrack", "2");
    await a.p.selectOption("#raceLaps", laps);
    await a.click("raceHost");
    await a.p.waitForSelector(".code strong");
    const code = await a.p.innerText(".code strong");
    assert.match(code, /^[A-Z0-9]{7}$/);
    // A wrong code explains itself.
    await b.p.fill("#raceCode", "ABC");
    await b.click("raceJoin");
    await b.p.waitForSelector(".warn");
    await b.p.fill("#raceCode", code);
    await b.click("raceJoin");
    await a.p.waitForFunction(() => document.querySelectorAll(".grid li").length === 2 && [...document.querySelectorAll(".grid em")].every((e) => e.textContent === "Ready"));
    if (shots) await a.grab(shots + "-lobby.png");
    await a.p.evaluate(() => probe.drive(0.8));
    await b.p.evaluate(() => probe.drive(0.72));
    // Watch every frame inside the page, so a busy computer can't fool this.
    const held = a.p.evaluate(() => new Promise((done) => {
      let most = 0, frames = 0;
      const look = () => {
        const r = probe.race.state.room;
        if (r.phase === "race" && r.startAt && probe.race.now() >= r.startAt) return done({ most, frames });
        if (r.phase === "race" && probe.w.laps) { most = Math.max(most, Math.abs(probe.s.v)); frames++; }
        requestAnimationFrame(look);
      };
      look();
    }));
    await a.click("raceStart");
    const grid = await held;
    assert(grid.most < 0.01 && grid.frames > 20, "held on the grid " + JSON.stringify(grid));
    if (process.env.FILM) await b.p.evaluate(() => { const c = document.querySelector("body>canvas"), r = new MediaRecorder(c.captureStream(60), { mimeType: "video/webm;codecs=vp9", videoBitsPerSecond: 2e7 }); window.bits = []; r.ondataavailable = (e) => bits.push(e.data); r.start(250); window.rec = r; });
    // Compare where each computer thinks car A is, at the same race time.
    // Two cars must not drive inside each other for longer than a brush.
    const insideJob = b.p.evaluate(() => new Promise((done) => {
      const long = probe.w.boat ? probe.w.spec.length / 1000 : probe.w.spec.wb * 1.6, wide = probe.w.boat ? probe.w.spec.track : probe.w.spec.track * 1.1;
      const log = []; let run = 0, worst = 0, last = performance.now();
      const t0 = performance.now();
      const look = () => {
        const o = [...probe.race.state.others.values()][0]?.live, n = performance.now(), s = probe.s;
        if (o && s.started && s.t > 0) {
          const dx = o.x - s.x, dz = o.z - s.z, f = Math.abs(-Math.sin(s.yaw) * dx - Math.cos(s.yaw) * dz), r = Math.abs(Math.cos(s.yaw) * dx - Math.sin(s.yaw) * dz);
          if (f < long * 0.6 && r < wide * 0.6) run += n - last; else run = 0;
          worst = Math.max(worst, run); if (log.length < 400) log.push([+s.t.toFixed(2), +f.toFixed(2), +r.toFixed(2)]);
        }
        last = n;
        if (n - t0 > 5000) done({ worst, log: log.filter((_, i) => i % 40 === 0) }); else requestAnimationFrame(look);
      };
      look();
    }));
    await b.p.waitForFunction(() => [...probe.race.state.others.values()][0]?.live);
    const seen = [];
    await a.p.waitForFunction(() => probe.s.started && probe.s.t > 2.5);
    for (let i = 0; i < 12; i++) {
      const [x, y] = await Promise.all([
        a.p.evaluate(() => ({ t: probe.race.now(), x: probe.s.x, z: probe.s.z, v: probe.s.v })),
        b.p.evaluate(() => { const o = [...probe.race.state.others.values()][0]; return { t: probe.race.now(), x: o.live.x, z: o.live.z, shown: o.car.root.visible }; }),
      ]);
      seen.push({ gap: Math.hypot(x.x - y.x, x.z - y.z), v: x.v, lag: y.t - x.t, shown: y.shown });
      if (i === 3 && shots) await Promise.all([a.grab(shots + "-a.png"), b.grab(shots + "-b.png")]);
      await a.p.waitForTimeout(120);
    }
    // The other car is drawn about 0.11 s in the past, so allow that distance.
    const late = seen.map((o) => o.gap / Math.max(1, o.v));
    console.log("Remote car drawn behind real by", (late.reduce((x, y) => x + y) / late.length).toFixed(3), "s on average, worst", Math.max(...late).toFixed(3), "s");
    assert(seen.every((o) => o.shown) && Math.max(...late) < 0.45);
    const inside = await insideJob;
    console.log("Longest overlap " + inside.worst.toFixed(0) + " ms", process.env.VERBOSE ? JSON.stringify(inside.log) : "");
    assert(inside.worst < 250, "cars overlap");
    // Pull the plug on B in the middle of the lap. It must say so, keep driving,
    // come back by itself and still be classified.
    await b.p.waitForFunction(() => probe.s.t > 6);
    const gate = await b.p.evaluate(() => { lines.at(-1).close(); return probe.s.next; });
    await b.p.waitForFunction(() => document.getElementById("hint").textContent.includes("Reconnecting"), null, { polling: 5 });
    await b.p.waitForFunction(() => probe.race.state.status === "room");
    assert((await b.p.evaluate(() => probe.s.next)) >= gate, "kept driving");
    console.log("Dropped out and came back in the race");
    await Promise.all([a, b].map((c) => c.p.waitForFunction(() => /won|Results/i.test(document.querySelector(".panel h2")?.textContent || ""), null, { timeout: 40000 + 40000 * laps })));
    if (process.env.FILM) fs.writeFileSync(process.env.FILM, Buffer.from(await b.p.evaluate(() => new Promise((ok) => { rec.onstop = () => { const f = new FileReader(); f.onload = () => ok(f.result.split(",")[1]); f.readAsDataURL(new Blob(bits)); }; rec.stop(); })), "base64"));
    const [ra, rb] = await Promise.all([a.p.innerText(".grid"), b.p.innerText(".grid")]);
    console.log(ra.replace(/\s+/g, " "));
    assert.equal(ra.replace(/ ?you/gi, "").replace(/\s+/g, ""), rb.replace(/ ?you/gi, "").replace(/\s+/g, ""));
    assert.equal((ra.match(/\d+\.\d\d s/g) || []).length, 2, "both finished");
    if (shots) await a.grab(shots + "-results.png");
    // Host closes: the other copy recovers to the menu and offline play still works.
    await a.click("raceLeave");
    await b.p.waitForFunction(() => document.querySelector("#raceCode"), null, { timeout: 30000 });
    await b.click("Drive");
    await b.click("go");
    await b.p.waitForFunction(() => probe.s?.started === false && document.getElementById("loading").hidden);
    assert.deepEqual(a.errors.concat(b.errors).filter((e) => !/WebSocket connection/.test(e)), []);
    console.log(kind + " race passed");
  } catch (e) {
    console.log("A:", a.errors, "B:", b.errors);
    await Promise.all([a.grab("dist/fail-a.png"), b.grab("dist/fail-b.png")]).catch(() => {});
    throw e;
  } finally {
    await Promise.all([a.app.close(), b.app.close()]);
    for (const c of [a, b]) fs.rmSync(c.dir, { recursive: true, force: true });
  }
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
