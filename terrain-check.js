import { selectModel, setupModel } from "./catalog";
import { vehicle } from "./vehicles";
import { spec, trail, ground } from "./terrain";
import { stoneField } from "./courses";
import { reset, step } from "./sim";
import assert from "node:assert/strict";
const tune = { power: 100, lock: 82, grip: 100, brake: 88 };
const stones = stoneField(false, 0, (x, z) => trail(x, z, 0));
function trial(k, gas, jump = false, profile) {
  const z = jump ? 30 : 1.54;
  const w = {
    layout: 0,
    width: 3.5,
    spec: profile ?? vehicle(spec(k, 1, 1), true),
    boat: false,
    stones,
    gates: [
      { p: { x: jump ? 0 : -16, z }, a: -Math.PI / 2, r: { x: 0, z: 1 } },
    ],
    jumps: jump ? [{ x: 4, z, angle: 0, h: 0.55, len: 1.65, width: 1.45 }] : [],
    road: [{ p: { x: 4, z } }],
  };
  const s = reset(w);
  s.height = s.support = ground(w, s.x, z, false);
  s.low = !jump;
  if (jump) s.v = 8;
  let slip = 0,
    airtime = 0,
    peak = 0,
    landed = false;
  for (let j = 0; j < (jump ? 300 : 950); j++) {
    const air = s.air;
    step(
      s,
      w,
      false,
      tune,
      [0, jump ? (air ? gas : 0.42) : gas, false],
      1 / 120,
      false,
    );
    if (air && s.air)
      assert(Math.abs(s.vy + 9.81 / 120 - (s.prevVy ?? 0)) < 0.001);
    s.prevVy = s.vy;
    if (jump && air && !s.air) {
      landed = true;
      break;
    }
    slip = Math.max(slip, s.slip);
    airtime = Math.max(airtime, s.hang);
    peak = Math.max(peak, s.height);
    assert(Number.isFinite(s.v + s.height + s.roll + s.pitch));
    if (s.crash) break;
  }
  return { slip, airtime, peak, landed, pitch: s.pitch };
}
for (let k = 0; k < 3; k++) {
  const run = trial(k, 1);
  console.log("Technical line", k, run.slip);
  assert(run.slip > 0.25);
}
const up = trial(0, 1, true),
  down = trial(0, -1, true);
console.log("Ramp", up, down);
assert(
  up.landed &&
    down.landed &&
    up.airtime > 0.12 &&
    up.peak > 0.55 &&
    up.pitch > down.pitch,
);

for (const id of ["car1", "car2", "car3"]) {
  const cfg = { layout: 0 },
    m = selectModel(cfg, id);
  for (const n of m.options) {
    selectModel(cfg, id, n);
    const p = setupModel(cfg, m);
    const rocks = trial(p.k, 1, false, p);
    console.log(m.name, n, "peak slip", rocks.slip);
    assert(rocks.slip > 0.15);
    if (!p.crawl) {
      const a = trial(p.k, 1, true, p),
        b = trial(p.k, -1, true, p);
      console.log("Jump", a.airtime, "s", a.peak, "m", a.pitch, b.pitch);
      assert(a.landed && b.landed && a.peak > 0.55 && a.pitch > b.pitch);
    }
  }
}
