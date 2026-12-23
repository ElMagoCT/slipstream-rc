// Runs every check in parallel. node check.cjs [--app] [--tracks]
const { spawn, spawnSync } = require("child_process"),
  fs = require("fs"),
  esbuild = require("esbuild");
const units = ["coaching-check", "bump-check", "drills", "steering", "terrain-check", "handling", "laps", "report", "view-check", "display-check", "hill-check", "challenge-check", "race-check", "race-fuzz-check", "tips-check", "fairness-check"].filter((n) => fs.existsSync(n + ".js"));
for (const n of units) esbuild.buildSync({ entryPoints: [n + ".js"], bundle: true, platform: "node", outfile: "dist/" + n + ".cjs", logLevel: "error" });
for (const n of ["recovery-check", "replay-check", "net-check"]) esbuild.buildSync({ entryPoints: [n + ".js"], bundle: true, platform: "node", outfile: "dist/" + n + ".cjs", logLevel: "error" });
esbuild.buildSync({ entryPoints: ["thumbs.js"], bundle: true, platform: "node", outfile: "dist/thumbs.cjs", logLevel: "error" });
const jobs = units.map((n) => [n, ["dist/" + n + ".cjs"]]);
if (process.argv.includes("--tracks")) for (let i = 0; i < 3; i++) jobs.push(["tracks-" + i, ["dist/laps.cjs", "--tracks=" + i + "/3"]]);
if (process.argv.includes("--app")) for (const n of ["test", "controller-test", "browse-test", "season-test", "offline-test", "race-test", "guide-test", "coaching-test", "audio-check", "load-test"]) if (fs.existsSync(n + ".cjs")) for (const mode of n === "race-test" ? ["car", "boat"] : [""]) jobs.push([n + (mode && "-" + mode), [n + ".cjs", ...(mode ? [mode] : [])]]);
for (let i = 0; i < 3; i++) jobs.push(["thumbs-" + i, ["dist/thumbs.cjs", i + "/3"]]);
for (let i = 0; i < 4; i++) jobs.push(["recovery-" + i, ["dist/recovery-check.cjs", i + "/4"]]);
for (let i = 0; i < 4; i++) jobs.push(["net-" + i, ["dist/net-check.cjs", i + "/4"]]);
jobs.push(["replays", ["dist/replay-check.cjs"]]);
// App tests share the graphics card, so they start first and overlap the least.
jobs.sort((a, b) => /test/.test(b[0]) - /test/.test(a[0]));
const width = 4;
let i = 0, failed = 0;
function next() {
  const job = jobs[i++];
  if (!job) return;
  const t = Date.now(), p = spawn(process.execPath, job[1], { env: process.env });
  let log = "";
  p.stdout.on("data", (d) => (log += d));
  p.stderr.on("data", (d) => (log += d));
  p.on("exit", (code) => {
    fs.writeFileSync("dist/" + job[0] + ".log", log);
    console.log(code ? "FAIL" : "pass", job[0].padEnd(16), ((Date.now() - t) / 1000).toFixed(1) + " s");
    if (code) { failed++; console.log(log.slice(-900)); }
    next();
  });
}
for (let k = 0; k < width; k++) next();
process.on("exit", () => (process.exitCode = failed ? 1 : 0));
