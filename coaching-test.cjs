// The driving line can be switched off without leaving any HUD cues.
const { _electron } = require("playwright-core"), assert = require("node:assert/strict"), path = require("path"), fs = require("fs");
(async () => {
  const dir = path.resolve("dist/coach-" + process.pid);
  const app = await _electron.launch({ executablePath: process.env.BINARY || require("electron"), env: { ...process.env, SLIP_RACE_LOCAL: "1", SLIP_QUERY: "probe" }, args: [...(process.env.BINARY ? [] : ["docs"]), "--mute-audio", "--test-only", "--user-data-dir=" + dir, "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", "--disable-gpu-vsync", "--disable-frame-rate-limit"] });
  try {
    const p = await app.firstWindow(), errors = [];
    p.setDefaultTimeout(20000);
    p.on("pageerror", (e) => errors.push(e.message));
    await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].webContents.setBackgroundThrottling(false));

    await p.addInitScript(() => {
      localStorage.setItem('inCarGuide','yes');
      localStorage.setItem('onboarded','yes');
    });
    await p.reload();
    await p.waitForSelector('#go');
    for(const [vehicle,venue,track] of [['car0','5','3'],['boat7','9','1']]){
      await p.selectOption('#vehicle',vehicle);
      await p.selectOption('#venue',venue);
      await p.selectOption('#track',track);
      await p.evaluate(()=>document.getElementById('timed1').click());
      await p.click('#go');
      await p.waitForFunction(()=>probe.w?.guide.visible && !!document.getElementById('paceCue').textContent);
      assert.equal(await p.locator('#paceCue').textContent(),'» Throttle');
      await p.evaluate(()=>probe.set({line:false}));
      await p.waitForFunction(()=>!probe.w.guide.visible && !document.getElementById('paceCue').textContent);
      await p.evaluate(()=>probe.set({line:true}));
      await p.waitForFunction(()=>probe.w.guide.visible);
      await p.evaluate(()=>document.getElementById('pause').click());
      await p.evaluate(()=>document.getElementById('exit').click());
      console.log(vehicle,'toggle OK');
    }
    assert.deepEqual(errors,[]);
  } finally { await app.close(); fs.rmSync(dir, {recursive:true,force:true}); }
})().catch(e=>{ console.error(e); process.exitCode=1 });
