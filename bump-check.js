// Following another car closely must feel the same on a slow screen. The other
// car is only known once per frame, so it has to be carried along in between.
import assert from "node:assert/strict";
import { bareWorld, fair } from "./pilot";
import { reset, step } from "./sim";
function follow(fps, id, v) {
  const w = bareWorld(id, 0, 0), s = reset(w), a = w.road[0];
  Object.assign(s, { started: true, v, ws: v, wf: v });
  const dx = -Math.sin(s.yaw), dz = -Math.cos(s.yaw), start = { x: s.x, z: s.z }, gap = 0.75;
  // The same drive with nobody ahead, to see how far contact pushes us back.
  const alone = (() => { const q = reset(w); Object.assign(q, { started: true, v, ws: v, wf: v }); w.others = null; for (let k = 0; k < Math.round(120 * 1.2); k++) step(q, w, w.boat, fair, [0, 0.35, false], 1 / 120, true); return q.meters; })();
  let hits = 0;
  for (let f = 0; f < Math.round(fps * 1.2); f++) {
    // The car ahead keeps exactly our speed.
    const d = (s.x - start.x) * dx + (s.z - start.z) * dz + gap;
    w.others = [{ t: s.t, x: s.x + dx * gap, z: s.z + dz * gap, y: s.height, yaw: s.yaw, vx: dx * s.v, vz: dz * s.v }];
    for (let k = 0; k < Math.round(120 / fps); k++) { step(s, w, w.boat, fair, [0, 0.35, false], 1 / 120, true); if (s.knock > 0.2) hits++; s.knock = 0; }
  }
  const lost = alone - ((s.x - start.x) * dx + (s.z - start.z) * dz);
  return { hits, lost: Math.max(0, lost) };
}
for (const [id, v] of [["car0", 10], ["boat1", 10]]) for (const fps of [120, 60, 30, 15, 10, 6]) { const n = follow(fps, id, v); console.log(id, fps + " fps", n.hits + " false bumps, held back " + (n.lost * 100).toFixed(0) + " cm"); if (!process.argv.includes("--report")) assert(n.hits === 0 && n.lost < (fps > 8 ? 0.1 : 0.4)); }
// And a real one still counts.
{ const w = bareWorld("car0", 0, 0), s = reset(w); Object.assign(s, { started: true, v: 6, ws: 6, wf: 6 }); w.others = [{ t: s.t, x: s.x - Math.sin(s.yaw) * 1, z: s.z - Math.cos(s.yaw) * 1, y: s.height, yaw: s.yaw, vx: 0, vz: 0 }]; let hit = 0; for (let k = 0; k < 60; k++) { step(s, w, false, fair, [0, 0.3, false], 1 / 120, true); hit = Math.max(hit, s.knock || 0); } assert(hit > 1, "real contact is felt"); }
console.log("Close following is clean from 6 to 120 frames a second");
