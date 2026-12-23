import { makeCurbs } from "./curbs";
import { addProps } from "./meeting";
import { ground } from "./terrain";
import { sites, siteObjects, elevation } from "./sites";
import { spec, trail } from "./terrain";
import { vehicle } from "./vehicles";
import { step, reset } from "./sim";
import { courseData } from "./route";
import { stoneField, indoorFloor } from "./courses";
function test(layout, k, real, track = 0) {
  let boat = k === 3,
    indoor = layout === 4,
    extent =
      layout >= 9
        ? 1.28
        : sites[layout]?.extent || [1, 1, 1.75, 2.4, 1][layout],
    w = {
      ...courseData(boat, layout, extent, indoor, track),
      site: sites[layout],
      objects: siteObjects(layout),
      relief: layout < 9 && !sites[layout] && !boat && !indoor,
      layout,
      boat,
      extent,
      indoor,
      jumps: [],
      spec: boat ? spec(k, 1, 1) : vehicle(spec(k, 1, 1), real),
    };
  w.curbs = makeCurbs(w);
  if (layout === 5 || layout === 6) addProps(w.objects);
  if (indoor && !boat) w.stones = stoneField(true, 4, indoorFloor);
  if (!boat) {
    const levels = w.road.map((a) =>
      w.river || w.meeting
        ? ground(w, a.p.x, a.p.z, true)
        : elevation(layout, a.p.x, a.p.z, extent),
    );
    const range = Math.max(...levels) - Math.min(...levels);
    if (!indoor && layout !== 6 && range < (w.meeting ? 0.1 : 0.25))
      throw Error("Course missing grade");
    if (!indoor) console.log("Elevation span", layout, range.toFixed(2), "m");
  }
  const trail_ = [];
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
      w.road[
        (idx +
          (w.basin && boat
            ? Math.max(
                2,
                Math.round(((indoor ? 1.6 : 2.1) * 360) / w.curve.getLength()),
              )
            : indoor || (track && layout === 7)
              ? 3
              : layout === 6
                ? 5
                : boat
                  ? 6
                  : 5)) %
          360
      ].p;
    let angle = Math.atan2(p.x - s.x, s.z - p.z) + s.yaw;
    let a =
      Math.atan2(Math.sin(angle), Math.cos(angle)) * (indoor ? (boat ? 1.6 : 1.18) : 1.65) +
      s.rate * (boat ? 0.17 : 0.05);
    // Brake before the steep downhill hairpin on the reverse ridge.
    const downhill = layout === 7 && track === 1 && idx >= 288 && idx < 320;
    let gas =
      w.basin && boat
        ? Math.min(1, Math.max(0, ((indoor ? 1.95 : 3.5) - s.v) * 1.4))
        : indoor
          ? 0.57
          : Math.min(
              1,
              Math.max(
                0,
                ((w.river
                  ? boat
                    ? 3.8
                    : 4.5
                  : w.meeting
                    ? 2.3
                    : downhill
                      ? 2.8
                      : layout === 5 && track === 2
                        ? 4
                        : layout === 6 || (layout === 5 && track === 3)
                          ? 3.4
                          : layout >= 7
                            ? 5
                            : boat
                              ? 6
                              : 7) -
                  s.v) *
                  1.4,
              ),
            );
    step(
      s,
      w,
      boat,
      { grip: 100, brake: 88, power: 100, lock: 82 },
      [
        Math.min(1, Math.max(-1, a)),
        downhill && s.v > 3
          ? -Math.min(0.82, (s.v - 3) * 0.9)
          : layout === 7 && s.v > 5.2
            ? -Math.min(0.45, (s.v - 5.2) * 0.4)
            : gas,
        false,
      ],
      1 / 120,
      true,
    );
    if (process.env.TRACE) trail_.push([s.x, s.z, s.v, s.side, s.height, s.support, s.pitch, s.roll, s.grade, s.bank, +s.air].map((q) => q.toFixed(2)).join(" "));
  }
  if (process.env.TRACE && s.crash) console.log(trail_.slice(-40).join("\n"));
  if (!s.finish || s.penalty > 0)
    throw Error(
      [track, s.x, s.z, s.crash, s.penalty, s.v, s.beach] +
        " Lap failed on course " +
        layout +
        " at gate " +
        s.next,
    );
  console.log(
    track,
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
// --tracks=i/n runs one slice of the full matrix so slices can run in parallel.
const slice = process.argv.find((a) => a.startsWith("--tracks"));
if (slice) {
  const [part, parts] = (slice.split("=")[1] || "0/1").split("/").map(Number),
    all = [];
  all.push([5, 0, true, 4]);
  for (let l of [4, 5, 7, 8]) for (let j = 0; j < 3; j++) all.push([l, 3, false, j]);
  for (let layout of [9, 10])
    for (let j = 0; j < 3; j++) all.push([layout, 0, true, j], [layout, 3, false, j]);
  for (const track of [1, 2])
    for (let i = 0; i < 9; i++) {
      all.push([i, 0, true, track]);
      if (i < 4) all.push([i, 3, false, track]);
    }
  for (const i of [5, 6]) all.push([i, 0, true, 3]);
  all.forEach((a, i) => i % parts === part && test(...a));
} else {
  for (let l = 0; l < 4; l++) {
    test(l, 0, true);
    test(l, 3, false);
  }
  for (let k = 0; k <= 2; k++) for (let r of [true, false]) test(4, k, r);
  for (let n = 5; n <= 8; n++) test(n, 0, true);
}
