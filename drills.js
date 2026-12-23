import { spec, shore } from "./terrain";
import { reset, step, recover } from "./sim";
import assert from "node:assert";
function run(k, p, test, size = 1) {
  let w = {
    spec: spec(k, size, p),
    boat: k === 3,
    layout: 0,
    width: 3.5,
    gates: [{ p: { x: 0, z: 30 }, a: -Math.PI / 2, r: { x: 0, z: 1 } }],
    jumps: [],
    road: Array.from({ length: 200 }, (_, i) => ({ p: { x: i - 80, z: 30 } })),
  };
  let s = reset(w),
    roll = 0,
    lift = 0,
    peak = 0,
    shoreMax = -100;
  if (test === "crawl") {
    s.x = -22;
    s.z = 0;
  }
  if (test === "ramp")
    w.jumps = [{ x: 13, z: 30, angle: 0, width: 2, len: 2.25, h: 0.51 }];
  if (test === "turn") {
    s.v = k === 3 ? 17 : 14;
    s.x = 10;
  }
  let n = test === "crawl" ? 3500 : test === "shore" ? 1500 : test === "ramp" ? 420 : 240;
  for (let j = 0; j < n; j++) {
    step(
      s,
      w,
      w.boat,
      { power: 100, grip: 100, lock: 82, brake: 88 },
      [
        test === "turn" ? 1 : 0,
        test === "shore" && j > 1020 ? -0.6 : test === "turn" ? 0.2 : 1,
        false,
      ],
      1 / 120,
      false,
    );
    assert(Number.isFinite(s.x + s.z + s.v + s.roll + s.pitch + s.height));
    roll = Math.max(roll, Math.abs(s.roll));
    lift = Math.max(lift, s.pitch);
    peak = Math.max(peak, s.height);
    shoreMax = Math.max(shoreMax, shore(s.x, s.z, 0));
    if (s.crash) break;
  }
  let result = [
    k,
    p,
    test,
    s.crash,
    roll,
    lift,
    peak,
    s.x,
    s.z,
    s.peak,
    shoreMax,
  ].map((x) => (typeof x === "number" ? +x.toFixed(2) : x));
  if (s.crash) {
    recover(s, w);
    assert(!s.crash && s.roll === 0 && s.pitch === 0);
  }
  return result;
}
for (let k = 0; k < 4; k++)
  for (let p = 0; p < 4; p++)
    for (let i = 0; i < 3; i++) {
      let r = run(k, p, "launch", i);
      if (i === 1) console.log(r.join(" "));
    }
for (let t of [
  [0, 3, "turn"],
  [3, 3, "turn"],
  [2, 0, "crawl"],
  [3, 1, "shore"],
  [3, 2, "ramp"],
])
  console.log(run(...t).join(" "));
assert(run(0, 0, "launch")[5] < 0.1);
assert(run(0, 3, "launch")[5] > 0.5);
// Full lock at 50 km/h lifts the inside wheels of the tall truck.
assert(run(0, 3, "turn")[4] > 0.2);
// The wheelie bar must hold a full-throttle launch.
assert(!run(0, 3, "launch")[3]);
assert(!run(3, 3, "turn")[3]);
assert(run(2, 0, "crawl")[7] > 20);
assert(run(3, 1, "shore")[10] > 0 && run(3, 1, "shore")[7] < 72);
assert(run(3, 2, "ramp")[6] > 0.6);

import { fleet, marine } from "./fleet";
const power = { power: 100, grip: 100, lock: 82, brake: 88 };
function setup(hull, k = 3) {
  let spec0 = spec(k, 1, k === 3 ? 3 : 1);
  let w = {
    boat: k === 3,
    spec: k === 3 ? marine(spec0, hull) : spec0,
    layout: 0,
    gates: [
      { p: { x: k === 3 ? 0 : -22, z: 0 }, r: { x: 0, z: 1 }, a: -Math.PI / 2 },
    ],
    road: [],
    jumps: [],
    width: 4,
  };
  return [w, reset(w)];
}
for (let i = 0; i < fleet.length; i++) {
  const [w, s] = setup(i);
  s.v = w.spec.top * 0.82;
  for (let j = 0; j < 360; j++)
    step(s, w, true, power, [1, 0.6, false], 1 / 120, false);
  assert(!s.crash, w.spec.name);
  Object.assign(s, {
    v: 0,
    side: 0,
    roll: 1.6,
    tip: "roll",
    sign: 1,
    crash: "Capsized",
  });
  for (let j = 0; j < 370; j++)
    step(s, w, true, power, [0, 0, false], 1 / 120, false);
  assert(s.crash && Math.abs(s.roll) > 3);
  for (let j = 0; j < 370; j++)
    step(s, w, true, { ...power, auto: true }, [0, 0, false], 1 / 120, false);
  assert(!s.crash && Math.abs(s.roll) < 0.1);
  console.log("Stable turn and recovery passed", w.spec.name);
}
{
  const [w, s] = setup(6);
  s.v = 22;
  for (let j = 0; j < 360; j++)
    step(
      s,
      w,
      true,
      { ...power, lock: 125, grip: 140 },
      [1, 0.45, false],
      1 / 120,
      false,
    );
  assert.equal(s.crash, "Capsized");
}
for (let k of [0, 2]) {
  const [w, s] = setup(0, k);
  let air = 0,
    peak = 0;
  for (let j = 0; j < 5000 && s.x < 21; j++) {
    step(s, w, false, power, [0, 0.65, false], 1 / 120, false);
    if (s.air) air++;
    peak = Math.max(s.height, peak);
  }
  assert(!s.crash && s.x >= 21 && peak > 1.6);
  assert(k === 2 ? air === 0 : air > 0);
  console.log("Dirt traversal", k, peak, air);
}
import { vehicle, transmission } from "./vehicles";
for (let k = 0; k < 3; k++) {
  let [w, s] = setup(0, k);
  w.spec = vehicle(w.spec, true);
  const tick = (gas, n, immediate = false) => {
    for (let i = 0; i < n; i++)
      step(
        s,
        w,
        false,
        { ...power, immediate },
        [0, gas, false],
        1 / 120,
        false,
      );
  };
  tick(-1, 240);
  assert.equal(s.v, 0);
  tick(0, 10);
  tick(-1, 30);
  assert(s.v < 0);
  s = reset(w);
  tick(-1, 10);
  tick(0, 125);
  tick(-1, 20);
  assert.equal(s.v, 0);
  s = reset(w);
  tick(-1, 30, true);
  assert(s.v < 0);
}
for (let speed of [6, 19]) {
  const [w, s] = setup(0, 1);
  w.spec = vehicle(w.spec, false);
  s.z = 5;
  w.width = 10;
  w.road = [{ p: { x: 2, z: 5 } }];
  s.v = speed;
  let flipped = false,
    peak = 0;
  for (let i = 0; i < 200; i++) {
    step(s, w, false, power, [0, -1, false], 1 / 120, false);
    flipped ||= s.crash === "Flipped";
    peak = Math.max(peak, Math.abs(s.pitch));
  }
  console.log("Brake test", speed, peak, s.crash, s.tumble);
  assert(
    // A low buggy brakes hard and dives. It cannot flip over on flat ground:
    // that needs more grip than wb * (1 - front) / cg, about 2.8 g here.
    !flipped && peak < 0.35 && s.v < speed * 0.25,
  );
}
console.log("Brake, reverse, timeout and pitch tests passed");
