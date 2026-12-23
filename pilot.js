// A scripted driver. It reads the same state a person sees and only moves the
// two sticks, so its laps are a fair, repeatable yardstick for any build.
import { makeCurbs } from "./curbs";
import { addProps } from "./meeting";
import { sites, siteObjects } from "./sites";
import { courseData } from "./route";
import { stoneField, indoorFloor } from "./courses";
import { surfaces } from "./chassis";
import { selectModel, setupModel } from "./catalog";
import { reset, step, rejoin } from "./sim";
const clamp = (n, a = -1, b = 1) => Math.max(a, Math.min(b, n)),
  G = 9.81;
// The driving world without any graphics.
export function bareWorld(vehicle, layout, track = 0, cells) {
  const cfg = {},
    m = selectModel(cfg, vehicle, cells),
    spec = setupModel(cfg, m),
    boat = !!spec.boat,
    indoor = layout === 4,
    extent = layout >= 9 ? 1.28 : sites[layout]?.extent || [1, 1, 1.75, 2.4, 1][layout];
  const w = {
    ...courseData(boat, layout, extent, indoor, track),
    site: sites[layout],
    objects: siteObjects(layout),
    relief: layout < 9 && !sites[layout] && !boat && !indoor,
    layout,
    boat,
    extent,
    indoor,
    jumps: [],
    spec,
  };
  w.curbs = makeCurbs(w);
  if (layout === 5 || layout === 6) addProps(w.objects);
  if (indoor && !boat) w.stones = stoneField(true, 4, indoorFloor);
  return w;
}
export function speedPlan(w, skill = 1) {
  const N = w.road.length,
    length = w.curve.getLength(),
    gap = length / N,
    p = w.spec;
  // Corner speed from track curvature, then a backwards pass for braking room.
  const grip = w.boat
      ? p.jet ? 4.2 : 6.2
      : G * (w.site ? 0.8 : w.river ? 0.62 : 0.88) * (p.crawl ? 0.6 : 1),
    slow = w.boat ? 2.1 : p.rwd ? 3.4 : 5.2;
  const limit = w.road.map((_, i) => {
    let turn = 0;
    const reach = Math.max(2, Math.round((w.boat ? 1.4 : 0.8) / gap));
    const a = w.road[(i + N - reach) % N].d,
      b = w.road[(i + reach) % N].d;
    turn = Math.abs(a.x * b.z - a.z * b.x) / (2 * reach * gap);
    return Math.min(p.top * 0.9, Math.sqrt((grip * skill * skill) / Math.max(0.004, turn)));
  });
  for (let k = 0; k < 2 * N; k++) {
    const i = (2 * N - 1 - k) % N,
      n = limit[(i + 1) % N];
    limit[i] = Math.min(limit[i], Math.sqrt(n * n + 2 * slow * skill * gap));
  }
  return { limit, gap, slow };
}
export function pilot(w, skill = 1) {
  const { limit, gap } = speedPlan(w, skill), N = w.road.length, p = w.spec;
  let at = 0,
    stuck = 0;
  return {
    limit,
    get at() {
      return at;
    },
    drive(s) {
      let best = 1e9,
        from = at;
      for (let j = -5; j < 16; j++) {
        const i = (from + j + N) % N,
          d = Math.hypot(s.x - w.road[i].p.x, s.z - w.road[i].p.z);
        if (d < best) {
          best = d;
          at = i;
        }
      }
      const v = Math.max(0, s.v),
        ahead = clamp((w.boat ? 1 : 0.55) + v * (w.boat ? 0.42 : 0.24), 0.6, 7) * (w.width < 1 ? 0.62 : 1),
        t = w.road[(at + Math.max(1, Math.round(ahead / gap))) % N].p;
      const off = Math.atan2(t.x - s.x, s.z - t.z) + s.yaw,
        e = Math.atan2(Math.sin(off), Math.cos(off)),
        steer = clamp(e * (w.boat ? 2 : 1.9) + s.rate * (w.boat ? 0.16 : 0.045));
      const soon = limit[(at + Math.round((v * 0.12) / gap)) % N] * (Math.abs(e) > 0.7 ? 0.6 : 1);
      let gas = (soon - v) * (w.boat ? 0.9 : 0.8) + (w.boat ? (soon / p.top) * 0.8 : 0.08);
      gas = w.boat ? clamp(gas, soon < v * 0.7 ? -0.5 : 0, 1) : clamp(gas, -0.75, 1);
      if (p.jet) gas = Math.max(gas, Math.abs(e) * 0.8);
      // Brake is one pull. Never let it turn into reverse.
      if (!w.boat && gas < 0 && v < 0.6) gas = 0.1;
      stuck = Math.abs(s.v) < 0.25 ? stuck + 1 : 0;
      return { input: [steer, gas, false], stuck: stuck > 200 };
    },
    // After a rescue the vehicle sits at the last gate it passed.
    seek(next) {
      stuck = 0;
      at = Math.round(((next - 1) / w.gates.length) * N) % N;
    },
  };
}
export const fair = { power: 100, lock: 82, grip: 100, brake: 88, chop: 20, trim: 50, punch: 70 };
export function fly(vehicle, layout, track, { skill = 1, cells, limit = 240, tune = fair, each } = {}) {
  const w = bareWorld(vehicle, layout, track, cells),
    s = reset(w),
    who = pilot(w, skill);
  let rescues = 0,
    speed = 0,
    n = 0;
  for (; n < 120 * limit && !s.finish; n++) {
    const { input, stuck } = who.drive(s);
    step(s, w, w.boat, tune, input, 1 / 120, true);
    speed += Math.abs(s.v);
    each?.(s, input, w);
    if (s.crash || stuck || s.sunk) {
      if (++rescues > 6) break;
      const next = s.next;
      rejoin(s, w, true);
      s.penalty += 3;
      who.seek(next);
    }
  }
  return { time: (s.finishT ?? s.t) + s.penalty, finish: !!s.finish, rescues, penalty: s.penalty, trace: s.trace, splits: s.splits, mean: (speed / Math.max(1, n)) * 3.6, peak: s.peak * 3.6, length: w.curve.getLength() };
}
