// The desktop build with the network cut: every map, both modes, no request
// leaves the computer, nothing errors. Also maps a pretend radio hands-free.
const { _electron } = require("playwright-core"), assert = require("node:assert/strict"), path = require("path"), fs = require("fs");
(async () => {
  const dir = path.resolve("dist/offline-" + process.pid);
  const app = await _electron.launch({ executablePath: process.env.BINARY || require("electron"), env: { ...process.env, SLIP_QUERY: "probe" }, args: [...(process.env.BINARY ? [] : ["docs"]), "--mute-audio", "--test-only", "--user-data-dir=" + dir, "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", "--disable-gpu-vsync", "--disable-frame-rate-limit"] });
  try {
    const p = await app.firstWindow(), errors = [];
    p.setDefaultTimeout(30000);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 300)));
    await app.evaluate(({ BrowserWindow, session }) => {
      BrowserWindow.getAllWindows()[0].webContents.setBackgroundThrottling(false);
      globalThis.asked = [];
      session.defaultSession.enableNetworkEmulation({ offline: true });
      session.defaultSession.webRequest.onBeforeRequest((d, go) => {
        const outside = !/^(file|data|blob|devtools):/.test(d.url);
        if (outside) globalThis.asked.push(d.url);
        go({ cancel: outside });
      });
    });
    await p.reload();
    await p.waitForSelector("#startCar");
    const click = (id) => p.evaluate((id) => document.getElementById(id).click(), id);
    await click("startMenu");
    for (const [v, m] of [["car0", 0], ["boat1", 1], ["car3", 2], ["boat3", 3], ["car0", 4], ["car0", 5], ["boat7", 5], ["car1", 7], ["car0", 8], ["boat8", 9], ["car0", 10]]) {
      await p.selectOption("#vehicle", v);
      await p.selectOption("#venue", String(m));
      await click("go");
      await p.waitForFunction(() => document.getElementById("loading").hidden);
      await p.keyboard.down("w");
      await p.waitForFunction(() => probe.s.meters > 0.6);
      await p.keyboard.up("w");
      await click("pause");
      await click("exit");
    }
    // Hands-free radio mapping, with a jittery stick and no clicks after the first.
    await p.evaluate(() => {
      const pad = { index: 0, mapping: "", id: "Pretend FS-GT5", axes: [0, 0, 0, 0], buttons: [] };
      window.aim = [0, 0, 0, 0];
      navigator.getGamepads = () => ((pad.axes = window.aim.map((x) => x + (Math.random() - 0.5) * 0.02)), [pad]);
      window.dispatchEvent(Object.assign(new Event("gamepadconnected"), { gamepad: pad }));
    });
    await click("Radio");
    await p.selectOption("#dev", "0");
    await click("capture");
    for (const [text, axes] of [["full right", [0, 0, 0, 0.9]], ["full left", [0, 0, 0, -1]], ["throttle", [0.95, 0, 0, 0]], ["brake", [-0.8, 0, 0, 0]], ["save", [0, 0, 0, 0]]]) {
      await p.waitForFunction((t) => document.querySelector(".step")?.textContent.toLowerCase().includes(t), text);
      await p.evaluate((a) => (window.aim = a), axes);
    }
    await p.waitForFunction(() => !document.querySelector(".step"));
    await p.evaluate(() => (window.aim = [0.95, 0, 0, 0.9]));
    await p.waitForFunction(() => parseInt(document.getElementById("out0").textContent) > 96 && parseInt(document.getElementById("out1").textContent) > 96);
    await p.evaluate(() => (window.aim = [0, 0, 0, 0]));
    await p.waitForFunction(() => document.getElementById("out0").textContent === "0%" && document.getElementById("out1").textContent === "0%");
    console.log("Hands-free mapping passed");
    // Racing stays out of the way without a network.
    await click("Race");
    await p.fill("#raceCode", "WXYZ");
    await click("raceJoin");
    await p.waitForSelector(".warn");
    const asked = await app.evaluate(() => globalThis.asked);
    assert.deepEqual(asked, []);
    assert.deepEqual(errors, []);
    console.log("Offline: 11 starts on 10 maps, no outside requests");
  } finally {
    await app.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
