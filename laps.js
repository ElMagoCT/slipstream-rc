import { sites, siteObjects, elevation } from "./sites";
import { spec, trail } from "./terrain";
import { vehicle } from "./vehicles";
import { step, reset } from "./sim";
import { courseData } from "./route";
import { stoneField, indoorFloor } from "./courses";
function test(layout, k, real) {
  let boat = k === 3,
    indoor = layout === 4,
    extent = sites[layout]?.extent || [1, 1, 1.75, 2.4, 1][layout],
    w = {
      ...courseData(boat, layout, extent, indoor),
      site: sites[layout],
      objects: siteObjects(layout),
      relief: !sites[layout] && !boat && !indoor,
      layout,
      boat,
      extent,
      indoor,
      jumps: [],
      spec: boat ? spec(k, 1, 1) : vehicle(spec(k, 1, 1), real),
    };
  if (indoor) w.stones = stoneField(true, 4, indoorFloor);
  if (!boat) {
    const levels = w.road.map((a) => elevation(layout, a.p.x, a.p.z, extent));
    const range = Math.max(...levels) - Math.min(...levels);
    if (!indoor && layout !== 6 && range < 0.25)
      throw Error("Course missing grade");
    if (!indoor) console.log("Elevation span", layout, range.toFixed(2), "m");
  }
  let s = reset(w),
    idx = 0;
  for (let frame = 0; frame < 120 * 230 && !s.crash && !s.finish; frame++) {
    let best = 1e6,
      start = idx;
    for (let j = -4; j < 14; j++) {
      let m = (start + j + 360) % 360,
        p = w.road[m].p,
        d = Math.hypot(s.x - p.x, s.z - p.z);
      if (d < best) {
        best = d;
        idx = m;
      }
    }
    let p =
      w.road[(idx + (indoor ? 3 : layout === 6 ? 5 : boat ? 6 : 5)) % 360].p;
    let angle = Math.atan2(p.x - s.x, s.z - p.z) + s.yaw;
    let a =
      Math.atan2(Math.sin(angle), Math.cos(angle)) * (indoor ? 1.18 : 1.65) +
      s.rate * (boat ? 0.17 : 0.05);
    let gas = indoor
      ? 0.57
      : Math.min(
          1,
          Math.max(
            0,
            ((layout === 6 ? 3.4 : layout >= 7 ? 5 : boat ? 6 : 7) - s.v) * 1.4,
          ),
        );
    step(
      s,
      w,
      boat,
      { grip: 100, brake: 88, power: 100, lock: 82 },
      [
        Math.min(1, Math.max(-1, a)),
        layout === 7 && s.v > 5.2 ? -Math.min(0.45, (s.v - 5.2) * 0.4) : gas,
        false,
      ],
      1 / 120,
      true,
    );
  }
  if (!s.finish || s.penalty > 0)
    throw Error("Lap failed on course " + layout + " at gate " + s.next);
  console.log(
    layout,
    k,
    real,
    s.finish,
    s.t.toFixed(2),
    s.penalty,
    s.next,
    s.crash,
    s.x.toFixed(1),
    s.z.toFixed(1),
  );
}
for (let l = 0; l < 4; l++) {
  test(l, 0, true);
  test(l, 3, false);
}
for (let k = 0; k <= 2; k++) for (let r of [true, false]) test(4, k, r);

for (let n = 5; n <= 8; n++) test(n, 0, true);
