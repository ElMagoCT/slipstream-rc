import { models, selectModel, setupModel } from "./catalog";
import { reset, step } from "./sim";
import assert from "node:assert/strict";
const setup = { power: 100, lock: 82, grip: 100, brake: 88 };
function turn(p, gas, steer, loose) {
  const w = {
    spec: p,
    layout: 0,
    width: 16,
    extent: 10,
    road: loose ? [] : [{ p: { x: 0, z: 130 } }],
    jumps: [],
    gates: [{ p: { x: 0, z: 130 }, a: 0, r: { x: 1, z: 0 } }],
  };
  const s = reset(w);
  s.v = Math.min(p.top * 0.45, 6);
  s.motor = gas;
  s.started = true;
  for (let f = 0; f < 60; f++)
    step(s, w, false, setup, [steer, gas, false], 1 / 120, false);
  return [(-s.yaw * 180) / Math.PI, s.x, s.v, s.crash];
}
for (const m of models.filter((o) => o.k !== 3)) {
  const cfg = { layout: 0 };
  for (const cells of m.options) {
    selectModel(cfg, m.id, cells);
    const p = setupModel(cfg, m);
    const a = [0, 0.5, 1].map((g) => turn(p, g, 0.6, false));
    const b = turn(p, 1, 0.6, true),
      c = turn(p, 1, -0.6, true);
    console.log(
      m.name,
      cells,
      ...[...a, b].map((r) => r[0].toFixed(1)),
      b[1].toFixed(2),
      b[3] || "",
    );
    assert(
      !a[2][3] && !b[3] && a[2][0] > 10 && b[0] > 10 && b[1] > 0.08,
      m.name + " drive under power",
    );
    assert(Math.abs(b[0] + c[0]) < 0.01);
  }
}
