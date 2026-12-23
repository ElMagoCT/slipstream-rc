import { basinFor, circuit } from "./waters";
import { courseRiver, bank, lagoon, keysRoute } from "./river";
import { meetingPath } from "./meeting";
import { sites } from "./sites";
import * as T from "three";
import { route } from "./courses";
const V = T.Vector3;
export function tracks(layout) {
  if (layout === 10) return ["Island eight", "Reverse", "East keys"];
  if (layout === 9) return ["Three ponds", "Reverse", "East bend"];
  return [
    "Full circuit",
    "Reverse",
    [
      "Club oval",
      "West loop",
      "Quarry sprint",
      "North sprint",
      "Bridge loop",
      "Lawn slalom",
      "Fountain loop",
      "East bowl",
      "Outer loop",
    ][layout],
    ...([5, 6].includes(layout) ? ["Campus link"] : []),
    ...(layout === 5 ? ["Club meeting · Dec 9"] : []),
  ];
}
function shortCourse(layout, coords, boat) {
  // Cars stay clear of the boulder trail in the middle of these two parks. The
  // old lines ran straight over it at racing speed. Boats keep theirs.
  if (!boat && layout === 1)
    return [[0, 10], [3, 6.4], [-2, 3.6], [-7.6, 2.6], [-10.4, -1.6], [-9, -6.6], [-13, -9], [-17, -4.4], [-14.6, 3], [-9, 9]];
  if (!boat && layout === 3)
    return [[0, 10], [11, 9], [15, 5], [12, 1.4], [5, 3.2], [-3, 3], [-9, 2], [-14, 4.5], [-10, 9]];
  switch (layout) {
    case 4:
      return [...route.slice(0, 13), [-7.3, 1.5], [-8.7, 3]];
    case 5:
      return [
        [-46, 2],
        [-30, 2],
        [-26.3, -0.25],
        [-23, -10],
        [-38, -13],
        [-30, -24],
        [-28, -36],
        [-52, -36],
        [-57, -27],
        [-47, -22],
        [-55, -14],
        [-60, -6],
      ];
    case 6:
      return [
        [6, 0],
        [7, -7],
        [12, -9],
        [16, -6],
        [17, 2],
        [16, 8],
        [11, 9],
        [6, 7],
      ];
    case 7:
      return [...coords.slice(0, 6), [18, 25], [-21, 31]];
    case 8:
      return [...coords.slice(0, 10), [-35, 0], [-33, 13]];
    case 1:
      return [
        [0, 10],
        [5, 6],
        [0, -1],
        [-8, -8],
        [-16, -4],
        [-12, 5],
        [-7, 9],
      ];
    case 2:
      return [
        [0, 10],
        [9, 10],
        [15, 6],
        [10, 1],
        [4, 3],
        [-2, 1],
        [-9, 5],
        [-7, 9],
      ];
    case 3:
      return [
        [0, 10],
        [11, 9],
        [15, 5],
        [10, -1],
        [1, 2],
        [-8, -2],
        [-14, 4],
        [-10, 9],
      ];
    default:
      return [
        [0, 10],
        [11, 9],
        [14, 4],
        [9, -2],
        [-8, -2],
        [-14, 4],
        [-10, 9],
      ];
  }
}
export function courseData(
  boat,
  layout,
  extent,
  indoor,
  track = 0,
  summaryOnly = false,
) {
  const site = sites[layout];
  let coords = site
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
  const basin = basinFor(layout);
  if (boat && basin) coords = circuit(basin, track);
  const river = layout === 9 ? bank : layout === 10 ? lagoon : null;
  if (river)
    coords = (layout === 10 ? keysRoute : courseRiver)(boat, track === 2);
  if (track === 1) coords = [coords[0], ...coords.slice(1).reverse()];
  if (track === 2 && !river && !(boat && basin))
    coords = shortCourse(layout, coords, boat);
  if (track === 3) {
    // Out through the opening in the kerb, round the chapel garden, back up the
    // wooden ramp and home between the trees. The kerb is 12 cm high, so those
    // are the only two places where a club truck can change sides cleanly.
    const path = [
      [-50, 2],
      [-40, 2.1],
      [-31.6, 1.4],
      [-27, -0.75],
      [-22, 0.7],
      [-17.4, 2.35],
      [-13.1, 2.4],
      [-9.6, 3.2],
      [-7.2, 6.4],
      [-3.8, 8.7],
      [0, 8.8],
      [3.6, 9],
      [6, 11.6],
      [6.4, 16],
      [11.4, 19],
      [16.4, 15.6],
      [16.2, 8],
      [15.4, 1.5],
      [17, -5.5],
      [16.6, -14.6],
      [12, -18.6],
      [6.8, -15.4],
      [6.9, -8],
      [5.2, -1.4],
      [0.4, 0],
      [-4.6, -0.8],
      [-7.6, -4.4],
      [-8.4, -8.8],
      [-10.2, -11.6],
      [-13.1, -12],
      [-16.6, -12.4],
      [-20.6, -13.6],
      [-25, -15.6],
      [-32, -15],
      [-41, -12],
      [-51, -9.4],
      [-60, -7.4],
      [-63.4, -3],
      [-61, 1],
      [-56, 2],
    ];
    const pivot = layout === 6 ? 16 : 0;
    coords = path.slice(pivot).concat(path.slice(0, pivot));
  }
  const meeting = !boat && layout === 5 && track === 4;
  if (meeting) coords = meetingPath;
  let curve = new T.CatmullRomCurve3(
      coords.map(
        ([x, z]) =>
          new V(
            (indoor || site || river ? 1 : 3 * extent) * x,
            0,
            (indoor || site || river ? 1 : 3 * extent) * z,
          ),
      ),
      true,
    ),
    N = site
      ? site.count
      : indoor
        ? coords.length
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
  if (track === 2 && !indoor) N = Math.max(12, Math.round(N * 0.65));
  if (track === 3) {
    N = 36;
    width = 1.12;
  }
  if (meeting) {
    N = 20;
    width = 0.72;
  }
  if (river) {
    N = track === 2 ? 23 : 38;
    width = boat ? 1.83 : 2.45;
  }
  if (boat && basin) {
    N = layout === 4 ? 12 : 24;
    width = layout === 4 ? 1.55 : 1.75;
  }
  if (summaryOnly) return { count: N, river, basin, meeting };
  function at(t) {
    let p = curve.getPointAt(t),
      d = curve.getTangentAt(t);
    return { p, d, r: new V(-d.z, 0, d.x), a: Math.atan2(-d.x, -d.z) };
  }
  let gates = Array.from({ length: N }, (_, i) => at(i / N)),
    road = Array.from({ length: 360 }, (_, i) => at(i / 360));
  if (indoor && !boat)
    gates = coords.map(([x, z], i) => {
      let last = coords[(i + N - 1) % N],
        next = coords[(i + 1) % N];
      let d = new V(next[0] - last[0], 0, next[1] - last[1]).normalize();
      return {
        p: new V(x, 0, z),
        d,
        r: new V(-d.z, 0, d.x),
        a: Math.atan2(-d.x, -d.z),
      };
    });
  return { curve, gates, road, width, meeting, river, basin, link: !boat && track === 3 && (layout === 5 || layout === 6) };
}
