// node audio-check.cjs [--report]   Measures the real mix in Chromium, muted.
const { _electron } = require("playwright-core"), esbuild = require("esbuild"), fs = require("fs"), path = require("path"), assert = require("node:assert/strict");
const report = process.argv.includes("--report");
(async () => {
  const js = esbuild.buildSync({ entryPoints: [process.env.LAB || "audio-lab.js"], bundle: true, format: "iife", globalName: "lab", write: false, logLevel: "error" }).outputFiles[0].text;
  const dir = path.resolve("dist/audio-" + process.pid), app = await _electron.launch({ executablePath: require("electron"), args: ["docs", "--mute-audio", "--test-only", "--user-data-dir=" + dir] });
  try {
    const p = await app.firstWindow();
    const rows = await p.evaluate(js + "\nwindow.lab = lab; lab.run()");
    console.log("".padEnd(34) + "  vol   peak    rms  quiet   loud  clipped  step  (dBFS)");
    const bad = [];
    for (const r of rows) {
      console.log(r.name.padEnd(34) + [r.volume, r.peak, r.rms, r.quiet, r.loud, r.clipped, r.jump].map((x) => String(x).padStart(7)).join(""));
      if (r.clipped || r.peak > -1) bad.push(r.name + " at " + r.volume + " peaks at " + r.peak);
      if (r.volume === 0 && r.peak > -80) bad.push(r.name + " is heard at volume 0");
      if (r.bad || Math.abs(r.dc) > 0.01) bad.push(r.name + " bad samples or offset");
    }
    const parts = await p.evaluate("lab.parts()").catch(() => null);
    if (parts) console.table(parts);
    const tail = rows.filter((r) => r.name.startsWith("frames stop"));
    for (const r of tail) if (r.peak > -60) bad.push("engine drones on when frames stop: " + r.peak + " dB");
    const at = (n, v) => rows.find((r) => r.name === n && r.volume === v);
    const gap = at("car, lap", 24).loud - at("boat, lap", 24).loud;
    console.log("Car against boat at the default volume: " + gap.toFixed(1) + " dB");
    if (Math.abs(gap) > 3) bad.push("car and boat differ by " + gap.toFixed(1) + " dB");
    if (at("car, idle", 24).rms > -70) bad.push("a parked car is not silent");
    if (bad.length) console.log("   " + bad.join("\n   "));
    if (!report) assert.deepEqual(bad, []);
  } finally { await app.close(); fs.rmSync(dir, { recursive: true, force: true }); }
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
