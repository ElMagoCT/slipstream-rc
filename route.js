import { sites } from "./sites";
import * as T from "three";
import { route } from "./courses";
const V = T.Vector3;
export function courseData(boat, layout, extent, indoor) {
  const site = sites[layout];
  const coords = site
    ? site.path
    : indoor
      ? route
      : layout === 2
        ? [
            [0, 10],
            [9, 11],
            [16, 6],
            [13, 1],
            [17, -5],
            [12, -10],
            [2, -9],
            [-5, -4],
            [-13, -9],
            [-17, -2],
            [-12, 5],
            [-7, 10],
          ]
        : layout === 3
          ? [
              [0, 10],
              [10, 10],
              [16, 4],
              [15, -5],
              [5, -11],
              [-8, -11],
              [-17, -4],
              [-16, 5],
              [-8, 9],
            ]
          : layout
            ? [
                [0, 10],
                [14, 9],
                [17, 2],
                [10, -2],
                [11, -9],
                [-1, -9],
                [-13, -11],
                [-17, -4],
                [-10, 2],
                [-13, 8],
              ]
            : [
                [0, 10],
                [13, 9],
                [17, 1],
                [12, -8],
                [1, -6],
                [-10, -10],
                [-17, -4],
                [-14, 6],
              ];
  let curve = new T.CatmullRomCurve3(
      coords.map(
        ([x, z]) =>
          new V(
            (indoor || site ? 1 : 3 * extent) * x,
            0,
            (indoor || site ? 1 : 3 * extent) * z,
          ),
      ),
      true,
    ),
    N = site
      ? site.count
      : indoor
        ? route.length
        : layout === 2
          ? 36
          : layout === 3
            ? 40
            : layout
              ? 28
              : 24,
    width = site
      ? site.width
      : indoor
        ? 0.46
        : (boat ? 5.2 : 3.5) * Math.sqrt(extent);
  function at(t) {
    let p = curve.getPointAt(t),
      d = curve.getTangentAt(t);
    return { p, d, r: new V(-d.z, 0, d.x), a: Math.atan2(-d.x, -d.z) };
  }
  let gates = Array.from({ length: N }, (_, i) => at(i / N)),
    road = Array.from({ length: 360 }, (_, i) => at(i / 360));
  if (indoor)
    gates = route.map(([x, z], i) => {
      let last = route[(i + N - 1) % N],
        next = route[(i + 1) % N];
      let d = new V(next[0] - last[0], 0, next[1] - last[1]).normalize();
      return {
        p: new V(x, 0, z),
        d,
        r: new V(-d.z, 0, d.x),
        a: Math.atan2(-d.x, -d.z),
      };
    });
  return { curve, gates, road, width };
}
