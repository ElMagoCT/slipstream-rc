// A new driver goes through boat school with the keyboard, start to finish.
const { _electron } = require("playwright-core"), assert = require("node:assert/strict"), path = require("path"), fs = require("fs");
(async () => {
  const dir = path.resolve("dist/guide-" + process.pid);
  const app = await _electron.launch({ executablePath: process.env.BINARY || require("electron"), env: { ...process.env, SLIP_RACE_LOCAL: "1", SLIP_QUERY: "probe" }, args: [...(process.env.BINARY ? [] : ["docs"]), "--mute-audio", "--test-only", "--user-data-dir=" + dir, "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", "--disable-gpu-vsync", "--disable-frame-rate-limit"] });
  try {
    const p = await app.firstWindow(), errors = [];
    p.setDefaultTimeout(20000);
    p.on("pageerror", (e) => errors.push(e.message));
    await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].webContents.setBackgroundThrottling(false));
    await p.waitForSelector("#startBoatSchool");
    await p.evaluate(() => document.getElementById("startBoatSchool").click());
    await p.waitForFunction(() => document.getElementById("loading").hidden && probe.w?.boat);
    const at = (t) => p.waitForFunction((t) => document.getElementById("lesson").innerText.toLowerCase().includes(t), t);
    const press = async (keys, next) => { for (const k of keys) await p.keyboard.down(k); await at(next); for (const k of keys) await p.keyboard.up(k); };
    const t0 = Date.now();
    await press(["w"], "turn with the power on");
    await press(["w", "a"], "let go and glide");
    await at("back up");
    await press(["s"], "come about");
    await press(["w", "d"], "chase view");
    await p.keyboard.press("c");
    await at("flips or runs aground");
    await p.keyboard.press("f");
    await p.waitForSelector("#go", { state: "attached" });
    assert.deepEqual(errors, []);
    console.log("Boat school finished in " + ((Date.now() - t0) / 1000).toFixed(0) + " s of driving");
  } finally { await app.close(); fs.rmSync(dir, { recursive: true, force: true }); }
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
