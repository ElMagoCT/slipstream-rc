import assert from "node:assert/strict";
import { courseData } from "./route";
import { sites, siteObjects, resolveContact } from "./sites";
import { setupModel, selectModel } from "./catalog";
import { addProps, tables, walkDistance, stone, walk } from "./meeting";
import { reset, step, recover } from "./sim";
import { ground } from "./terrain";
import { planingSpeed } from "./waters";
import { makeCurbs } from "./curbs";
function campus(id) {
  const cfg = { layout: 5 };
  const w = {
    layout: 5,
    extent: 1,
    site: sites[5],
    objects: addProps(siteObjects(5)),
    boat: false,
    jumps: [],
    spec: setupModel(cfg, selectModel(cfg, id)),
    ...courseData(false, 5, 1, false, 4),
  };
  w.curbs = makeCurbs(w);
  return w;
}
const w = campus("car0");
for (let x = -34; x < -13; x += 0.25)
  for (let d = 0; d < 18; d += 0.25)
    assert.equal(walkDistance(x, 2 - d), walkDistance(x, 2 + d));
assert.equal(stone.z, walk.center);
assert.ok(walkDistance(stone.x, stone.z) > 0.9);
for (let i = 0; i <= 180; i++) {
  const t = ((i - 90) * Math.PI) / 180;
  const dx = -walk.reach * Math.cos(t);
  assert.ok(
    Math.abs(
      walkDistance(walk.end + dx, walk.center + walk.reach * Math.sin(t)) -
        Math.max(dx, -walk.half),
    ) < 0.0001,
  );
}
for (const [x, z] of tables) {
  const floor = ground(w, x, z, false);
  for (let i = -1; i <= 1; i += 0.05)
    assert.ok(!resolveContact({ x: x + i, z, height: floor }, w, x, z));
  assert.ok(
    resolveContact({ x: x + 0.71, z: z + 0.41, height: floor }, w, x, z),
  );
  assert.ok(resolveContact({ x, z, height: floor + 0.7 }, w, x, z));
}
for (const l of [4, 5, 7, 8])
  for (let t = 0; t < 3; t++) {
    const c = courseData(true, l, sites[l]?.extent || 1, l === 4, t);
    for (const { p } of c.road) assert.ok(c.basin.bank(p.x, p.z) < -0.45);
  }
function attempt(id, v = 0, gas = 1) {
  const w = campus(id),
    s = reset(w);
  s.x = v ? -69.7 : -31;
  s.z = 2;
  s.yaw = Math.PI / 2;
  s.height = s.support = ground(w, s.x, s.z, false);
  s.v = v;
  s.started = true;
  for (let i = 0; i < 3200 && s.x > -86.25 && !s.sunk && !s.crash; i++) {
    step(
      s,
      w,
      false,
      { power: 100, lock: 82, brake: 88, grip: 100 },
      [0, gas, false],
      1 / 120,
      false,
    );
  }
  console.log(
    id,
    v,
    gas,
    "threshold",
    planingSpeed(w.spec).toFixed(1),
    "peak",
    s.peak,
    "end",
    s.x,
    s.z,
    s.crash,
    s.sunk,
    s.skimMeters,
  );
  if (id === "car2") assert.ok(s.sunk);
  if (s.sunk) {
    recover(s, w);
    assert.ok(!s.sunk && w.basin.bank(s.x, s.z) > 0);
    return false;
  }
  return s.x < -86 && s.skimMeters > 10;
}
const results = [
  attempt("car1"),
  attempt("car2"),
  attempt("car1", 19, 0),
  attempt("car1", 23),
];
assert.deepEqual(results, [true, false, false, true]);
