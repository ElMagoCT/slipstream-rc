import { models, selectModel, setupModel } from "./catalog";
import { measurements, profiles } from "./measure";
console.table(
  profiles.map((p) =>
    Object.fromEntries(
      Object.entries(measurements(p))
        .filter(([k]) => k !== "samples")
        .map(([key, v]) => [key, typeof v === "number" ? +v.toFixed(2) : v]),
    ),
  ),
);
import assert from "node:assert/strict";
const stock = { power: 100, lock: 82, grip: 100, brake: 88 };
const all = [];
const cfg = { layout: 5 };
for (const m of models)
  for (const cells of m.options) {
    const selected = selectModel(cfg, m.id, cells);
    const p = setupModel(cfg, selected);
    assert.equal(p.cells, cells);
    assert(p.mass > 0 && p.track > 0 && p.wb > 0);
    all.push(p);
  }
assert.equal(all.length, 65);
let errors = [];
for (const profile of all) {
  const r = measurements(profile);
  const mild = measurements(profile, { ...stock, power: 55 });
  const brake = measurements(profile, { ...stock, brake: 38 });
  const steering = measurements(profile, { ...stock, lock: 40 });
  const name =
    profile.name || [profile.k, profile.size, profile.pack].join("/");
  for (const row of [r, mild, brake, steering])
    assert(row.samples.every(Number.isFinite));
  if (
    r.launchCrash ||
    r.stopCrash ||
    r.turnCrash ||
    mild.kmh > r.kmh + 0.01 ||
    brake.stopping < r.stopping - 0.01 ||
    steering.yaw > r.yaw + 1
  )
    errors.push([
      name,
      r.launchCrash,
      r.stopCrash,
      r.turnCrash,
      mild.kmh,
      r.kmh,
      brake.stopping,
      r.stopping,
      steering.yaw,
      r.yaw,
    ]);
}
console.log("Measured", all.length, "setups. Flagged", errors.length);
console.log(errors);
assert.equal(errors.length, 0);
