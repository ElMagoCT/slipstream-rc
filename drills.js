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
  let n = test === "crawl" ? 3500 : test === "shore" ? 1500 : 240;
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
assert.equal(run(0, 3, "turn")[3], "Rolled over");
assert.equal(run(3, 3, "turn")[3], "Capsized");
assert(run(2, 0, "crawl")[7] > 20);
assert(run(3, 1, "shore")[10] > 0 && run(3, 1, "shore")[7] < 65);
assert(run(3, 2, "ramp")[6] > 0.6);
