// Checkpoints and lap clock. Clean laps must not raise false alarms, a rescue
// must never pay, gates cannot be skipped or run backwards, and the clock must
// be right to well under a millisecond of the true line crossing.
import assert from "node:assert/strict";
import { bareWorld, fair, pilot } from "./pilot";
import { reset, step, rejoin } from "./sim";
const report = process.argv.includes("--report"), bad = [];
const say = (m) => bad.push(m);
const list = [];
for (const l of [0, 1, 2, 3, 5, 6, 7, 8, 9, 10]) for (const t of [0, 1, 2]) list.push(["car0", l, t]);
list.push(["car0", 5, 3], ["car0", 5, 4]);
for (const l of [0, 1, 2, 3, 4, 5, 7, 8, 9, 10]) for (const t of [0, 1, 2]) list.push([["boat3", "boat7"][+(l > 3)], l, t]);
let clockWorst = 0, falseMiss = 0, clean = 0, gain = Infinity, gainAt = "";
for (const [id, l, t] of list) {
  const w = bareWorld(id, l, t), s = reset(w), who = pilot(w, 0.62), n = w.gates.length, tag = [id, l + "/" + t].join(" ");
  w.laps = 2;
  const marks = [];
  let prev = null, missed = 0, truth = null;
  for (let k = 0; k < 120 * 420 && !s.finish && !s.crash; k++) {
    const before = { x: s.x, z: s.z, t: s.t, next: s.next, laps: s.laps || 0 };
    const { input, stuck } = who.drive(s);
    if (stuck) break;
    step(s, w, w.boat, fair, input, 1 / 120, true);
    if (s.missed && s.missed !== prev) missed++;
    prev = s.missed;
    if (s.next !== before.next || (s.laps || 0) !== before.laps || s.finish) {
      const g = w.gates[before.next % n], a = (before.x - g.p.x) * g.d.x + (before.z - g.p.z) * g.d.z, b = (s.x - g.p.x) * g.d.x + (s.z - g.p.z) * g.d.z;
      const real = before.t + (1 / 120) * (-a / (b - a));
      marks.push([before.laps * n + before.next, real]);
      if (s.finish) truth = real;
    }
  }
  if (!s.finish) { say(tag + " did not finish: " + (s.crash || "lost at gate " + s.next) + (s.missed ? ", missed" : "")); continue; }
  clean++;
  falseMiss += missed;
  if (missed) { say(tag + ": missed a gate on a gentle lap"); continue; }
  clockWorst = Math.max(clockWorst, Math.abs((s.finishT ?? s.t) - truth));
  // A rescue right after a gate, at the slowest and fastest points, must cost time.
  const at = marks.filter((_, i) => i % 3 === 1);
  for (const [gate, when] of at.slice(0, 8)) {
    const q = reset(w), him = pilot(w, 0.62);
    let done = false;
    for (let k = 0; k < 120 * 200 && !q.finish; k++) {
      if (!done && (q.laps || 0) * n + q.next > gate + 0) {
        done = true;
        for (let j = 0; j < 30; j++) step(q, w, w.boat, fair, him.drive(q).input, 1 / 120, true);
        rejoin(q, w, true); q.penalty += 3; him.seek(q.next);
      }
      if (done && (q.laps || 0) * n + q.next > gate + 3) break;
      step(q, w, w.boat, fair, him.drive(q).input, 1 / 120, true);
      if (q.crash) break;
    }
    const base = marks.find((m) => m[0] === gate + 3);
    if (!base || q.crash || !done) continue;
    const cost = q.t + q.penalty - base[1];
    if (cost < gain) { gain = cost; gainAt = tag + " gate " + gate; }
  }
  // Backwards through a gate, or a jump past one, counts for nothing.
  const r = reset(w), g1 = w.gates[1], g2 = w.gates[2];
  for (const [g, dir] of [[g1, -1], [g2, 1]]) {
    Object.assign(r, { x: g.p.x - g.d.x * 0.4 * dir, z: g.p.z - g.d.z * 0.4 * dir, yaw: Math.atan2(-g.d.x * dir, -g.d.z * dir), started: true, v: 3, height: 0.1 });
    for (let k = 0; k < 40; k++) step(r, w, w.boat, fair, [0, 0.4, false], 1 / 120, true);
    if (r.next !== 1) say(tag + (dir < 0 ? ": counted backwards" : ": counted out of order"));
  }
}
console.log(`${clean}/${list.length} courses lapped twice · clock error up to ${(clockWorst * 1000).toFixed(2)} ms · gates missed ${falseMiss} · cheapest rescue costs ${gain.toFixed(2)} s (${gainAt})`);
if (bad.length) console.log("   " + bad.join("\n   "));
if (!report) { assert.deepEqual(bad, []); assert(clockWorst < 0.0005); assert(gain > 2); }
