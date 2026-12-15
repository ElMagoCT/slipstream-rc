import assert from "node:assert/strict";
import { profiles } from "./measure";
import { step, reset } from "./sim";
import { createWake } from "./wake";
import { Scene } from "three";

function rig(index, opts = {}) {
  const spec = profiles[index],
    p = { x: 0, z: 120 };
  const w = {
    spec,
    boat: spec.boat,
    layout: 0,
    width: 10,
    extent: 12,
    jumps: [],
    road: [{ p: { ...p } }],
    gates: [{ p, a: -Math.PI / 2, r: { x: 0, z: 1 } }],
  };
  const s = reset(w),
    t = { power: 100, lock: 82, grip: 100, brake: 88, chop: 0, ...opts };
  function run(frames, gas, steer = 0) {
    for (let n = 0; n < frames; n++) {
      Object.assign(w.road[0].p, { x: s.x, z: s.z });
      step(s, w, spec.boat, t, [steer, gas, false], 1 / 120, false);
      assert(Number.isFinite(s.v + s.pitch + s.side + s.bite));
      assert(!s.crash, spec.name);
    }
    return s.v;
  }
  return { run, s, spec };
}
for (const i of [0, 1]) {
  let soft = rig(i, { punch: 0 }),
    fast = rig(i, { punch: 100 });
  assert(soft.run(18, 1) < fast.run(18, 1));
  let peakSlip = fast.s.slip;
  fast.run(1440, 1);
  assert(fast.s.slip < peakSlip && fast.s.slip < 0.01);
  let coast = rig(i, { dragBrake: 0 }),
    heavy = rig(i, { dragBrake: 70 });
  coast.s.v = heavy.s.v = 10;
  coast.s.started = heavy.s.started = true;
  assert(coast.run(60, 0) > heavy.run(60, 0));
  const partial = [0.25, 0.5, 0.75, 1].map((g) => rig(i).run(1200, g));
  assert(partial.every((v, j) => !j || v > partial[j - 1]));
  console.log(
    fast.spec.name,
    "quarter steps, m/s",
    partial.map((x) => x.toFixed(2)),
    "coast / strong drag after 0.5s",
    coast.s.v.toFixed(2),
    heavy.s.v.toFixed(2),
  );
}
for (let i = 3; i < profiles.length; i++) {
  let flat = rig(i),
    rough = rig(i, { chop: 100 });
  assert(flat.run(600, 1) > rough.run(600, 1));
  let cruise = flat.s.pitch;
  flat.run(36, 0);
  assert(flat.s.pitch < cruise);
  const scene = new Scene(),
    draw = createWake(scene),
    tape = [];
  for (let j = 0; j < 100; j++) {
    tape.push({ ...flat.s });
    flat.run(3, 0.44, 0.25);
  }
  draw(flat.s, tape, flat.spec);
  let g = scene.children[0].geometry;
  assert(
    g.drawRange.count > 0 && g.attributes.position.array.every(Number.isFinite),
  );
  draw(tape[0], tape, flat.spec);
  assert.equal(g.drawRange.count, 0);
  console.log(
    flat.spec.name,
    "bow before and after lift in degrees",
    ((cruise * 180) / Math.PI).toFixed(1),
    ((tape[0].pitch * 180) / Math.PI).toFixed(1),
  );
}
