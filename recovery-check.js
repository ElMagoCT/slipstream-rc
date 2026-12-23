// Water entry, running aground, capsizing and rescue on every map. After any
// rescue the vehicle must be upright, in the right element, clear of obstacles
// and able to drive off.   --report prints failures instead of stopping.
import assert from "node:assert/strict";
import { bareWorld, fair, pilot } from "./pilot";
import { reset, step, recover, rescue } from "./sim";
import { ground, shore } from "./terrain";
import { wetDistance } from "./waters";
const report = process.argv.includes("--report");
const [part, parts] = (process.argv.find((a) => /^\d+\/\d+$/.test(a)) || "0/1").split("/").map(Number);
let job = -1;
const fails = {},
  tally = {};
const note = (kind, what) => (fails[kind] ??= []).push(what);
const count = (k) => (tally[k] = (tally[k] || 0) + 1);
function rng(seed) {
  return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
}
function healthy(s, w, how, timed) {
  const tag = [w.spec.name, "map " + w.layout, how, s.x.toFixed(1) + "," + s.z.toFixed(1)].join(" · ");
  count("rescues checked");
  for (const k of ["x", "z", "yaw", "height", "v", "side", "roll", "pitch", "rate"]) if (!Number.isFinite(s[k])) return note("not a number", tag + " " + k);
  if (s.crash || s.sunk || s.beach || Math.abs(s.roll) > 0.7) return note("still stuck after rescue", tag);
  const wet = wetDistance(w, s.x, s.z, shore);
  if (w.boat ? wet > 0.05 : wet < 0) return note(w.boat ? "boat rescued onto land" : "car rescued into water", tag + " " + wet.toFixed(2));
  if (!w.boat && Math.abs(s.height - ground(w, s.x, s.z, timed)) > 0.12) note("rescued off the ground", tag + " " + (s.height - ground(w, s.x, s.z, timed)).toFixed(2));
  // Drive away: three seconds of gentle throttle along the course.
  const x = s.x, z = s.z, who = pilot(w, 0.6);
  let far = 0;
  who.seek(s.next);
  for (let n = 0; n < 120 * 4; n++) {
    step(s, w, w.boat, fair, how.includes("course") ? who.drive(s).input : [0, 0.5, false], 1 / 120, timed);
    far = Math.max(far, Math.hypot(s.x - x, s.z - z));
    if (s.crash && far < 0.4) return note("crashes straight after rescue", tag);
  }
  if (far < (w.indoor ? 0.35 : 0.8)) note("cannot drive off", tag + " moved " + far.toFixed(2) + " m");
}
const clone = (s) => ({ ...s, trace: [], splits: [...s.splits], travel: [...s.travel] });
for (const [id, layouts] of [["car0", [0, 1, 2, 3, 4, 5, 7, 8, 9, 10]], ["car4", [0, 5, 7, 9, 10]], ["car2", [0, 4, 9]], ["boat1", [0, 1, 2, 3, 5, 7]], ["boat3", [0, 1, 7, 8, 9]], ["boat7", [4, 5, 8, 9, 10]]])
  for (const layout of layouts) {
    if (++job % parts !== part) continue;
    const w = bareWorld(id, layout, 0),
      r = rng(layout * 97 + id.length + id.charCodeAt(3));
    // Drive like nobody should, from random gates, and rescue whatever happens.
    for (let run = 0; run < 14; run++) {
      const s = reset(w);
      s.started = true;
      const g = w.gates[Math.floor(r() * w.gates.length)];
      s.next = 1 + Math.floor(r() * (w.gates.length - 1));
      Object.assign(s, { x: g.p.x, z: g.p.z, yaw: r() * 6.28 });
      recover(s, w);
      let steer = r() * 2 - 1, gas = 1;
      const seconds = 3 + r() * 6;
      for (let n = 0; n < 120 * seconds; n++) {
        if (n % 60 === 0) { steer = (r() * 2 - 1) * 0.6; gas = r() < 0.12 ? -1 : 1; }
        step(s, w, w.boat, fair, [steer, gas, false], 1 / 120, true);
        if (!Number.isFinite(s.x + s.v + s.height)) { note("not a number", id + " " + layout); break; }
        if (s.sunk) { count("sank"); break; }
        if (s.beach) { count("ran aground"); if (n % 7 === 0) break; }
        if (s.crash && !s.tumble) { count("crashed"); break; }
      }
      if (!w.boat && !s.sunk && !s.skimming && !s.air && wetDistance(w, s.x, s.z, shore) < -0.3) note("car standing on water", [id, layout, s.x.toFixed(1), s.z.toFixed(1)].join(" "));
      for (const timed of [true, false]) {
        const a = clone(s); rescue(a, w, timed, fair, true); healthy(a, w, timed ? "timed, back on course" : "free, back on course", timed);
      }
      const b = clone(s); const went = rescue(b, w, false, fair, false); count("first press: " + went); healthy(b, w, went === "course" ? "first press, course" : "upright on the spot", false);
    }
  }
console.log(tally);
for (const k in fails) console.log(k + ": " + fails[k].length + "\n   " + fails[k].slice(0, 6).join("\n   "));
if (!report) assert.deepEqual(Object.keys(fails), []);
