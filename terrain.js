import { land } from "./river";
import { ridingHeight } from "./meeting";
import { elevation } from "./sites";
import { indoorFloor } from "./courses";
export const sizes = ["1/16", "1/10", "1/8"],
  packs = [2, 3, 4, 6],
  types = ["Rift", "Vela", "Canyon", "Vector"];
export function spec(k, size, pack) {
  let boat = k === 3,
    crawl = k === 2,
    scale = [0.51, 0.82, 1.08][size],
    cells = packs[pack];
  let mass = [3, 2.4, 3.7, 2.8][k] * scale ** 2.55 * (0.91 + 0.03 * cells);
  let top =
    [11, 14, 1.85, 9][k] * [1, 1.34, 1.68, 2.14][pack] * (0.72 + 0.32 * scale);
  let thrust =
    [13, 12, 9, 7][k] *
    [1, 1.42, 1.86, 2.48][pack] *
    scale ** 2.25 *
    [3, 2.4, 3.7, 2.8][k];
  return {
    k,
    size,
    pack,
    boat,
    crawl,
    scale,
    cells,
    mass,
    top,
    drive: thrust / mass,
    cg: [0.126, 0.077, 0.163, 0.08][k] * scale,
    wb: 0.394 * scale,
    track: [0.302, 0.332, 0.285, 0.3][k] * scale,
  };
}
export function shore(x, z, l) {
  let t = Math.atan2(z, x);
  return (
    Math.hypot(x, z * 1.08) -
    (80 +
      5 * Math.sin(3 * t + l) +
      3 * Math.cos(7 * t - 2 * l) +
      1.6 * Math.sin(12 * t))
  );
}
export function trail(x, z, l) {
  let a = Math.abs(z),
    edge = Math.max(0, Math.min(1, (3 - a) * 0.48, (21 - Math.abs(x)) * 0.6));
  if (!edge) return 0;
  let u = x + 18;
  edge = edge * edge * (3 - 2 * edge);
  return (
    edge *
    (0.13 +
      0.11 * Math.sin(u * 2.3) +
      0.033 * Math.sin(u * 6 + z * 3) +
      0.014 * Math.cos(u * 9 - z * 5) +
      0.6 * Math.exp(-((x + 11) ** 2) / 3) +
      1.5 * Math.exp(-((x + 4) ** 2) / 5) +
      (0.6 + 0.35 * Math.sin(z * 1.5 + l)) * Math.exp(-((x - 3) ** 2) / 9) +
      1.8 * Math.exp(-(((x - 12) / 2.65) ** 2)) +
      0.022 * Math.sin(z * 10 + x))
  );
}
export function rampHeight(w, x, z) {
  let floor = 0;
  for (let j of w.jumps) {
    let dx = x - j.x,
      dz = z - j.z;
    if (Math.abs(dx) > 6 || Math.abs(dz) > 6) continue;
    let u = dx * Math.cos(j.angle) - dz * Math.sin(j.angle),
      v = dz * Math.cos(j.angle) + dx * Math.sin(j.angle);
    if (Math.abs(v) < j.width && Math.abs(u) < j.len)
      floor = Math.max(floor, j.h * (1 - Math.abs(u) / j.len));
  }
  return floor;
}
export function ground(w, x, z, timed) {
  return base(w, x, z, timed) + (w.curbs?.sample(x, z) || 0);
}
function base(w, x, z, timed) {
  let m = w.extent || 1;
  if (w.basin && w.basin.bank(x, z) <= 0) return 0.006;
  if (w.basin && w.boat)
    return Math.max(0.006, Math.min(0.6, w.basin.bank(x, z) * 0.27));
  // The drawn shore is flat up to the lake. The old 1.7 to 4 m plateau here was
  // invisible and threw cars into the air at the edge of the course.
  if (!w.boat && w.layout < 4 && x >= 72 * m) return 0;
  if (w.river) return Math.max(0, land(x, z, w.river(x, z)));
  if (w.layout === 5 || w.layout === 6)
    return ridingHeight(x, z, elevation(5, x, z), w.link);
  if (w.site) return elevation(w.layout, x, z);
  let h = w.indoor
    ? indoorFloor(x, z)
    : w.boat
      ? Math.max(0, shore(x / m, z / m, w.layout) * m * 0.22)
      : trail(x / m, z / m, w.layout);
  if (w.stones) h = w.stones.surface(x, z, h);
  return (
    (timed ? h : Math.max(h, rampHeight(w, x, z))) +
    (!w.boat && w.relief ? elevation(w.layout, x, z, m) : 0)
  );
}
