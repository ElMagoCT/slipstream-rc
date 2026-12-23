// The car must stay on top of the ground: full throttle in every direction on
// every map with hills, including off the course.
import assert from "node:assert/strict";
import { bareWorld, fair } from "./pilot";
import { reset, step, recover } from "./sim";
import { ground } from "./terrain";
let deepest = 0, high = 0, where = "", top = "";
for (const layout of [0, 1, 2, 3, 5, 7, 9, 10])
  for (const id of ["car0", "car3", "car4"]) {
    const w = bareWorld(id, layout, 0);
    for (let a = 0; a < 8; a++) {
      const s = reset(w);
      s.yaw = (a * Math.PI) / 4;
      for (let n = 0; n < 120 * 7; n++) {
        step(s, w, false, fair, [Math.sin(n / 90 + a) * 0.25, 1, false], 1 / 120, true);
        assert(Number.isFinite(s.x + s.height + s.v + s.roll + s.pitch), "finite");
        if (s.sunk) break;
        if (s.crash) { recover(s, w); continue; }
        const under = ground(w, s.x, s.z, true) - s.height;
        if (under > deepest) { deepest = under; where = [id, layout, s.x.toFixed(1), s.z.toFixed(1), (s.v * 3.6).toFixed(0) + " km/h"].join(" "); }
        if (s.vy > high) { high = s.vy; top = [id, layout, s.x.toFixed(1), s.z.toFixed(1), (s.v * 3.6).toFixed(0)].join(" "); }
      }
    }
  }
console.log("Deepest below ground", (deepest * 1000).toFixed(0) + " mm", where, "· fastest climb", high.toFixed(1) + " m/s", top);
// Boulders can press the chassis a few centimetres in for a moment.
assert(deepest < 0.17);
assert(high < 14);
