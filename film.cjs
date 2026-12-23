// Records the game canvas. node film.cjs <docs> <out.mp4> "vehicle|venue|track|cam|seconds|keys or auto:0.8" ...
const { _electron } = require("playwright-core"), path = require("path"), fs = require("fs");
const [docs, out, ...clips] = process.argv.slice(2);
(async () => {
  const dir = path.resolve("dist/film-" + process.pid);
  const app = await _electron.launch({ executablePath: require("electron"), env: { ...process.env, SLIP_QUERY: "probe" }, args: [docs, "--mute-audio", "--test-only", "--user-data-dir=" + dir, "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", "--disable-gpu-vsync", "--disable-frame-rate-limit"] });
  try {
    const p = await app.firstWindow();
    await app.evaluate(({ BrowserWindow }) => { const w = BrowserWindow.getAllWindows()[0]; w.webContents.setBackgroundThrottling(false); w.setContentSize(1600, 900); });
    await p.addInitScript(() => {
      // Virtual clock: every recorded frame is exactly 1/60 s of game time, so
      // footage is smooth and repeatable whatever the computer is doing.
      const raf = window.requestAnimationFrame.bind(window), real = performance.now.bind(performance);
      let hold = false, now = 0, queue = [];
      performance.now = () => (hold ? now : real());
      window.requestAnimationFrame = (f) => (hold ? queue.push(f) : raf((n) => (hold ? queue.push(f) : f(n))));
      window.shoot = {
        start() { now = real(); hold = true; },
        async frame() { now += 1000 / 60; const q = queue; queue = []; for (const f of q) f(now); const c = document.querySelector("body>canvas"); const b = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.93)); const u = new Uint8Array(await b.arrayBuffer()); let s = ""; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); },
        stop() { hold = false; const q = queue; queue = []; for (const f of q) raf(f); },
      };
    });
    await p.addInitScript(() => { localStorage.setItem("inCarGuide", "yes"); localStorage.setItem("onboarded", "yes"); const s = JSON.parse(localStorage.getItem("slipSettings") || "{}"); s.line = true; localStorage.setItem("slipSettings", JSON.stringify(s)); });
    await p.reload(); await p.waitForSelector("#go");
    const click = (id) => p.evaluate((id) => document.getElementById(id)?.click(), id);
    for (const [n, c] of clips.entries()) {
      const [v, m, t, cam, sec, how] = c.split("|");
      await click("Settings"); await click("cam" + cam); await click("Drive");
      await p.selectOption("#vehicle", v); await p.selectOption("#venue", m); if (t) await p.selectOption("#track", t);
      if (how.startsWith("auto")) await click("timed1"); else await click("timed0");
      await click("go");
      await p.waitForFunction(() => !document.getElementById("loading") || document.getElementById("loading").hidden);
      await p.waitForTimeout(docs.includes("baseline") ? 5000 : 900);
      const file = out.replace(".mp4", clips.length > 1 ? "-" + n + ".mp4" : ".mp4");
      const enc = require("child_process").spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-r", "60", "-i", "-", "-vf", "scale=1600:900", "-c:v", "libx264", "-crf", "17", "-preset", "fast", "-pix_fmt", "yuv420p", file], { stdio: ["pipe", "inherit", "inherit"] });
      const closed = new Promise((r) => enc.on("close", r));
      await p.evaluate(() => shoot.start());
      const take = async (ms) => { for (let i = 0; i < (ms * 60) / 1000; i++) if (!enc.stdin.write(Buffer.from(await p.evaluate(() => shoot.frame()), "base64"))) await new Promise((r) => enc.stdin.once("drain", r)); };
      if (how.startsWith("auto")) { await p.evaluate((k) => probe.drive(k), +how.split(":")[1]); await take(sec * 1000); await p.evaluate(() => probe.drive(0)); }
      else for (const step of how.split(",")) { const [keys, ms] = step.split(":"); for (const k of keys) await p.keyboard.down(k); await take(+ms); for (const k of keys) await p.keyboard.up(k); }
      await p.evaluate(() => shoot.stop());
      enc.stdin.end(); await closed;
      await click("pause"); await click("exit");
    }
  } finally { await app.close(); fs.rmSync(dir, { recursive: true, force: true }); }
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
