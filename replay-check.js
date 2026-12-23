// Repeatable car and boat races.
//  1. Golden replays: recorded stick movements played back tick by tick. Any
//     change in handling shows up as the first moment the paths part.
//  2. The same driver on screens from 24 to 240 frames a second, with uneven
//     frames and stalls. Lap time and path must not depend on the screen.
//   --record writes replays.json   --report prints without stopping
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { bareWorld, fair, pilot } from "./pilot";
import { reset, step } from "./sim";
import { stepper, TICK, poseOf, blend } from "./clock";
const FILE = "replays.json",
  record = process.argv.includes("--record"),
  report = process.argv.includes("--report");
const runs = [
  ["club truck, campus link", "car0", 6, 3, 0.8], ["truck, dirt oval", "car1", 0, 2, 0.95], ["buggy, ridge", "car3", 7, 2, 0.9], ["rear drive, cove", "car4", 1, 0, 0.85], ["club truck, willow", "car0", 9, 2, 0.9], ["crawler, hall", "car2", 4, 0, 0.8],
  ["V hull, cove", "boat3", 1, 2, 0.95], ["catamaran, lake oval", "boat1", 0, 2, 1], ["jet, willow", "boat7", 9, 2, 0.95], ["V hull, reservoir", "boat3", 7, 0, 0.9], ["jet, island eight", "boat8", 10, 0, 0.9],
];
const q = (x) => Math.round(x * 127);
const mark = (s) => [s.x, s.z, s.yaw, s.v, s.height].map((x) => +x.toFixed(4));
function drive([, id, l, t, skill], sticks) {
  const w = bareWorld(id, l, t), s = reset(w), who = pilot(w, skill), used = [], marks = [];
  s.low = id === "car2";
  for (let n = 0; n < 120 * 200 && !s.finish && !(sticks && n >= sticks.length); n++) {
    let i;
    if (sticks) i = sticks[n];
    else { const d = who.drive(s); i = [q(d.input[0]), q(d.input[1])]; if (d.stuck || s.crash) break; }
    used.push(i);
    step(s, w, w.boat, fair, [i[0] / 127, i[1] / 127, false], TICK, true);
    if (n % 60 === 0) marks.push(mark(s));
  }
  return { s, used, marks, time: s.finishT ?? null };
}
// Runs of equal values, so the file stays small and readable by git.
const pack = (a) => { const o = []; for (const [x, y] of a) { const l = o.at(-1); if (l && l[0] === x && l[1] === y) l[2]++; else o.push([x, y, 1]); } return o.flat(); };
const unpack = (f) => { const o = []; for (let i = 0; i < f.length; i += 3) for (let k = 0; k < f[i + 2]; k++) o.push([f[i], f[i + 1]]); return o; };
if (record) {
  const out = runs.map((r) => { const d = drive(r); assert(d.time, r[0] + " finishes"); console.log(r[0].padEnd(26), d.time.toFixed(4)); return { name: r[0], time: d.time, sticks: pack(d.used), marks: d.marks }; });
  writeFileSync(FILE, JSON.stringify(out));
  process.exit(0);
}
let bad = [];
if (existsSync(FILE)) {
  for (const g of JSON.parse(readFileSync(FILE))) {
    const r = runs.find((x) => x[0] === g.name);
    if (!r) continue;
    const d = drive(r, unpack(g.sticks)), i = g.marks.findIndex((m, k) => !d.marks[k] || Math.hypot(m[0] - d.marks[k][0], m[1] - d.marks[k][1]) > 0.001);
    if (i >= 0 || Math.abs((d.time ?? 0) - g.time) > 1e-4) bad.push(`${g.name}: handling changed ${i < 0 ? "at the line" : "from " + (i / 2).toFixed(1) + " s"} (${g.time.toFixed(3)} s before, ${d.time ? d.time.toFixed(3) : "no finish"} now)`);
  }
  console.log(bad.length ? "Replays differ:\n   " + bad.join("\n   ") : "All golden replays match");
}
// ---- frame rates
function onScreen([, id, l, t, skill], frames, react = 0.05) {
  const w = bareWorld(id, l, t), s = reset(w), who = pilot(w, skill), clock = stepper();
  s.low = id === "car2";
  let now = 0, hands = [], input = [0, 0, false], path = [], prev = null, view = {}, drawn = [];
  for (let f = 0; f < 60000 && !s.finish; f++) {
    const dt = frames(f);
    now += dt;
    // The driver decides at a human pace, the same on every screen. The game
    // sees the stick once per frame.
    while (hands.length && hands[0][0] <= now) input = hands.shift()[1];
    clock.run(dt, () => {
      prev = poseOf(s);
      step(s, w, w.boat, fair, input, TICK, true);
      const k = Math.round(s.t / TICK);
      if (k % 6 === 0) { const d = who.drive(s); hands.push([s.t + react, d.input]); }
      if (k % 12 === 0) path.push([s.x, s.z]);
      return !s.finish && !s.crash;
    });
    if (s.crash) return { time: null, crash: s.crash };
    blend(view, prev, s, clock.between);
    drawn.push([dt, view.x, view.z, s.x, s.z]);
  }
  // Judder: how unevenly the picture moves compared with the time that passed.
  const uneven = (a, b) => { let sum = 0, n = 0; for (let i = 60; i < drawn.length; i++) { const u = (k) => Math.hypot(drawn[k][a] - drawn[k - 1][a], drawn[k][b] - drawn[k - 1][b]) / drawn[k][0]; const v = u(i), p = u(i - 1); if (v + p > 2) { sum += Math.abs(v - p) / ((v + p) / 2); n++; } } return (sum / n) * 100; };
  return { time: s.finishT ?? null, path, judder: uneven(1, 2), raw: uneven(3, 4) };
}
let seed = 7;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
const screens = { 240: () => 1 / 240, 144: () => 1 / 144, 120: () => 1 / 120, 75: () => 1 / 75, 60: () => 1 / 60, 30: () => 1 / 30, 24: () => 1 / 24, uneven: () => 1 / 90 + rnd() * 0.03, stalls: (f) => (f % 200 === 199 ? 0.3 : 1 / 60) };
console.log("\n" + "lap time by screen".padEnd(26) + Object.keys(screens).map((k) => k.padStart(9)).join("") + "   spread");
for (const r of runs) {
  const row = {};
  for (const k in screens) { seed = 7; row[k] = onScreen(r, screens[k]); }
  const times = Object.entries(row).filter(([k]) => k !== "stalls").map(([, v]) => v.time), spread = Math.max(...times) - Math.min(...times);
  console.log(r[0].padEnd(26) + Object.values(row).map((v) => (v.time ? v.time.toFixed(3) : v.crash || "lost").padStart(9)).join("") + "   " + spread.toFixed(3) + "   judder at 144: " + row[144].raw?.toFixed(0) + "% -> " + row[144].judder?.toFixed(1) + "%");
  if (times.some((t) => !t)) bad.push(r[0] + " does not finish on every screen");
  else if (spread > Math.max(0.25, times[0] * 0.02)) bad.push(r[0] + " lap time depends on the screen: " + spread.toFixed(3) + " s");
  if (row[144].judder > 6) bad.push(r[0] + " judders at 144 Hz");
}
if (!report) assert.deepEqual(bad, []);
else console.log(bad.join("\n"));
