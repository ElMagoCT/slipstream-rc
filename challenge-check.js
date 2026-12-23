import assert from "node:assert/strict";
import { challenges, medalFor, markOn } from "./challenges";
import { fly, bareWorld, pilot, fair } from "./pilot";
import { reset, step } from "./sim";
// Same inputs, same lap, every time. This is what makes medals comparable.
const a = fly("car0", 5, 4, { skill: 0.8 }),
  b = fly("car0", 5, 4, { skill: 0.8 });
assert.equal(a.time, b.time);
for (const c of challenges) {
  if (!c.stop) {
    const r = fly(c.vehicle, c.layout, c.track, { skill: 0.8, cells: c.cells, limit: 150 });
    console.log(c.id.padEnd(8), r.time.toFixed(2), "gold", c.medals[0], "rescues", r.rescues);
    assert(r.finish && r.rescues === 0, c.id + " finishes clean");
    assert.equal(medalFor(c, r.time), 0, c.id + " gold is reachable");
    assert(r.time > c.medals[0] * 0.8, c.id + " gold is still a challenge");
    continue;
  }
  // Stop tests: drive the line, then brake or reverse for the mark.
  let best = 9;
  for (let lead = 1; lead < 12; lead += 0.25) {
    const w = bareWorld(c.vehicle, c.layout, c.track, c.cells),
      s = reset(w),
      who = pilot(w, 0.8),
      mark = markOn(w, c.stop).p;
    let armed = false,
      braking = false;
    for (let n = 0; n < 120 * 40; n++) {
      const d = Math.hypot(s.x - mark.x, s.z - mark.z);
      if (s.v * 3.6 >= c.min) armed = true;
      if (armed && d < lead) braking = true;
      const [steer, gas] = who.drive(s).input;
      step(s, w, w.boat, fair, [steer, braking ? (w.boat ? (s.v > 0.15 ? -0.7 : 0) : -0.8) : s.v * 3.6 < c.min + 2 ? Math.max(0.5, gas) : 0.2, false], 1 / 120, false);
      if (braking && Math.abs(s.v) < 0.12) break;
    }
    if (armed && braking) best = Math.min(best, Math.hypot(s.x - mark.x, s.z - mark.z));
  }
  console.log(c.id.padEnd(8), (best * 100).toFixed(0) + " cm", "gold", c.medals[0] * 100);
  assert(best < c.medals[0], c.id + " gold is reachable");
}
