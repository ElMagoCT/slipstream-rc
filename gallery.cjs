// Many screenshots in one app session. node gallery.cjs sheet.jpg "name|vehicle|venue|script|cam|track" ...
// Script steps: keys:ms, click:#id, menu shots use vehicle "menu".
const { _electron } = require("playwright-core"), path = require("path"), fs = require("fs"), { spawnSync } = require("child_process");
const [sheet, ...specs] = process.argv.slice(2);
(async () => {
  const dir = path.resolve("dist/shoot-" + process.pid), t0 = Date.now();
  const app = await _electron.launch({ executablePath: require("electron"), args: [process.env.DOCS || "docs", "--mute-audio", "--test-only", "--user-data-dir=" + dir, "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", "--disable-gpu-vsync", "--disable-frame-rate-limit"] });
  const made = [];
  try {
    const p = await app.firstWindow();
    p.setDefaultTimeout(12000);
    p.on("pageerror", (e) => console.log("ERR", e.message));
    p.on("console", (m) => m.type() === "error" && console.log("CONSOLE", m.text().slice(0, 700)));
    await app.evaluate(({ BrowserWindow }, s) => { const w = BrowserWindow.getAllWindows()[0]; w.webContents.setBackgroundThrottling(false); w.setContentSize(...s); }, (process.env.SIZE || "1280x720").split("x").map(Number));
    if (!process.env.FRESH) await p.addInitScript(() => { localStorage.setItem("inCarGuide", "yes"); localStorage.setItem("onboarded", "yes"); });
    await p.addInitScript(() => addEventListener("load", () => { const e = document.createElement("i"); e.style.cssText = "position:fixed;width:1px;height:1px;top:0;left:0"; document.body.append(e); e.animate([{ opacity: 0.01 }, { opacity: 0.02 }], { duration: 300, iterations: Infinity }); }));
    await p.reload();
    await p.waitForTimeout(600);
    const click = (id) => p.evaluate((id) => document.getElementById(id)?.click(), id);
    for (const spec of specs) {
      const [name, vehicle, venue, script = "", cam = "0", track] = spec.split("|");
      if (vehicle !== "menu") {
        await click("Settings"); await click("cam" + cam); await click("Drive");
        await p.selectOption("#vehicle", vehicle);
        await p.selectOption("#venue", venue);
        if (track) await p.selectOption("#track", track);
        await click("go");
        await p.waitForTimeout(700);
      }
      const steps = script.split(",").filter(Boolean);
      for (const [i, step] of steps.entries()) {
        const [keys, ms] = step.split(":");
        if (keys === "click") { await click(ms); await p.waitForTimeout(500); continue; }
        if (keys === "wait") { await p.waitForTimeout(+ms); continue; }
        for (const k of keys) await p.keyboard.down(k === "_" ? " " : k);
        await p.waitForTimeout(+ms);
        if (i < steps.length - 1) for (const k of keys) await p.keyboard.up(k === "_" ? " " : k);
      }
      const f = "dist/shots/" + name + ".png";
      fs.writeFileSync(f, Buffer.from(await app.evaluate(async ({ BrowserWindow }) => (await BrowserWindow.getAllWindows()[0].webContents.capturePage(undefined, { stayHidden: true, stayAwake: true })).toPNG().toString('base64')), 'base64'));
      made.push(f);
      for (const k of "wasd") await p.keyboard.up(k);
      if (vehicle !== "menu") { await click("pause"); await click("exit"); }
    }
    if (made.length > 1 && sheet !== "none") spawnSync("python", ["-c", `import sys
from PIL import Image
n=sys.argv[2:];im=[Image.open(f).convert('RGB') for f in n];W=880;H=int(W*im[0].height/im[0].width)
o=Image.new('RGB',(W*2,H*((len(n)+1)//2)))
for i,k in enumerate(im): o.paste(k.resize((W,H)),((i%2)*W,(i//2)*H))
o.save(sys.argv[1],quality=86)`, sheet, ...made], { stdio: "inherit" });
    console.log(made.length, "shots", ((Date.now() - t0) / 1000).toFixed(0) + " s");
  } finally { await app.close(); fs.rmSync(dir, { recursive: true, force: true }); }
  process.exit(0);
})().catch((e) => { console.error(e.message); process.exit(1); });
