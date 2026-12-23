import { meetingSurface } from "./meeting";
const clamp = (n) => Math.max(0, Math.min(1, n));
const smooth = (n) => {
  let a = clamp(n);
  return a * a * (3 - 2 * a);
};
export const sites = {
  5: {
    name: "Brophy · Front Lawn",
    label: "Campus grass",
    width: 2.45,
    count: 26,
    extent: 1,
    stand: [-13, 1.7, 3],
    bounds: [-70, 20, -52, 71],
    sky: 2,
    path: [
      [-46, 2],
      [-31, 2],
      [-27.3, 0.1],
      [-23.3, -0.2],
      [-18, -4],
      [-20, -27],
      [-28, -42],
      [-50, -42],
      [-62, -33],
      [-55, -18],
      [-34, -17],
      [-32, -7],
      [-54, -6],
      [-63, 4],
      [-63, 27],
      [-49, 39],
      [-28, 35],
      [-22, 24],
      [-31, 15],
      [-53, 20],
      [-58, 9],
    ],
  },
  6: {
    name: "Brophy · Chapel Garden",
    label: "Arcade sprint",
    width: 1.15,
    count: 20,
    extent: 1,
    stand: [3.6, 1.7, -3],
    bounds: [-70, 20, -52, 71],
    sky: 2,
    path: [
      [-8, 0.5],
      [-1, 0.6],
      [4.4, 0],
      [7.3, -3.4],
      [7.2, -9],
      [6.6, -15],
      [12, -19],
      [17, -15],
      [17, -5],
      [15, 3],
      [17, 15],
      [12, 19],
      [6, 16],
      [6, 10],
      [3, 8.8],
      [0, 8.8],
      [-5, 8.8],
      [-10, 6],
    ],
  },
  7: {
    name: "Saguaro Ridge",
    label: "Hill climb",
    width: 4.15,
    count: 42,
    extent: 1.75,
    stand: [-18, 2, 46],
    bounds: [-120, 120, -107, 107],
    sky: 2,
    path: [
      [-30, 57],
      [17, 65],
      [66, 66],
      [96, 42],
      [84, 15],
      [52, 10],
      [15, 23],
      [-3, 7],
      [18, -9],
      [73, -26],
      [86, -62],
      [48, -83],
      [7, -80],
      [-32, -58],
      [-69, -68],
      [-98, -42],
      [-71, -21],
      [-38, -16],
      [-43, 8],
      [-90, 30],
      [-86, 65],
      [-57, 72],
    ],
  },
  8: {
    name: "Night Shift",
    label: "Indoor parking",
    width: 1.9,
    count: 28,
    extent: 1,
    stand: [-14, 1.85, 6],
    bounds: [-39, 39, -23, 23],
    sky: 1,
    path: [
      [-25, 16],
      [-6, 16],
      [12, 16],
      [27, 16],
      [34, 8],
      [33, -11],
      [24, -17],
      [5, -17],
      [-18, -17],
      [-31, -16],
      [-34, -6],
      [-25, 0],
      [-13, -4],
      [-7, 1],
      [-13, 7],
      [-29, 6],
      [-35, 11],
    ],
  },
};
export function elevation(l, x, z, m = 1) {
  if (l === 5 || l === 6) {
    // Low garden beds between the level paved paths.
    if (x > 2.8) {
      const verge = Math.min(
        x - 3,
        18 - x,
        20 - Math.abs(z),
        Math.abs(z) - 1.28,
        Math.abs(x - 11.5) - 1.16,
        Math.hypot(x - 11.5, z - 2) - 5.25,
        x < 9 ? Math.abs(z - 8.8) - 1.2 : 10,
      );
      return (
        smooth(verge / 0.65) *
        (-0.065 + 0.023 * Math.cos(x * 1.5) * Math.sin(z * 0.8))
      );
    }
    const lawn =
      smooth((-x - 13) / 4) *
      smooth((x + 71) / 5) *
      smooth((52 - Math.abs(z)) / 6);
    return (
      lawn *
      (-0.39 +
        0.105 * Math.cos(x * 0.21 + z * 0.09) +
        0.055 * Math.cos(z * 0.34) -
        0.14 * Math.exp(-(((x + 40) / 7) ** 2))) *
      (0.055 + 0.945 * smooth((Math.abs(z - 2) - 1.1) / 3.3))
    );
  }
  if (l === 7)
    return (
      smooth(Math.max(Math.abs(x) - 72, Math.abs(z - 93) - 10) / 10) *
      (8 +
        6 * Math.sin(0.033 * x + 0.018 * z) +
        4.8 * Math.cos(0.055 * z - 0.012 * x) +
        2.2 * Math.cos(0.082 * x - 0.064 * z) +
        0.56 * Math.sin(0.17 * x + 0.11 * z) +
        0.15 * Math.cos(0.52 * z + 0.18 * x))
    );
  if (l === 8) return 3.85 * smooth((x + 5) / 22);
  if (l === 4 || l == null) return 0;
  x /= m;
  z /= m;
  // Keep the rock section and waterside level.
  return (
    m *
    smooth((Math.abs(z) - 5) / 16) *
    smooth((65 - Math.abs(x)) / 14) *
    smooth((65 - Math.abs(z)) / 14) *
    (0.76 * Math.sin(0.115 * x + l) +
      0.43 * Math.cos(0.15 * z + 0.04 * x) +
      0.65)
  );
}
export function campusSurface(x, z) {
  if (z > 49 || (x > -13 && x < -4) || x < -70 || z < -51) return 2;
  if (x < -13)
    return Math.abs(z - 2) < 1.24 || Math.abs(x + 15) < 1.5 || Math.abs(z) > 47
      ? 1
      : 0;
  if (
    x < 3 ||
    x > 18 ||
    Math.abs(z) > 20 ||
    Math.abs(z) < 1.28 ||
    (Math.abs(z - 8.8) < 1.2 && x < 9) ||
    Math.abs(x - 11.5) < 1.16 ||
    Math.hypot(x - 11.5, z - 2) < 5.25
  )
    return 1;
  return 0;
}
export function siteSurface(w, x, z) {
  if (w.layout === 5 || w.layout === 6)
    return meetingSurface(x, z, campusSurface(x, z));
  return w.layout === 8
    ? 2
    : w.layout === 7
      ? w.off
        ? 3
        : 4
      : campusSurface(x, z);
}
export function siteObjects(l) {
  let objects = [];
  const rect = (x, z, a, b) => objects.push({ x, z, a: a / 2, b: b / 2 });
  const round = (x, z, r) => objects.push({ x, z, r });
  if (l === 5 || l === 6) {
    for (let n = -5; n <= 6; n++)
      for (let d of [-1, 1]) rect(d * 1.48, (n - 0.5) * 4.4, 0.62, 0.66);
    round(11.5, 2, 2.22);
    for (let d of [-1, 1]) {
      rect(28, d * 35, 57, 21.6);
      for (let x of [4, 18.8]) for (let z of [5.4, 20.65]) round(x, d * z, 0.5);
    }
    for (let z of [-2, 6])
      for (let i = 0; i < 5; i++) round(-66 + i * 7.25, z, 0.31);
    for (let z of [-39, -26, -18.7, 22, 28, 40]) round(-15, z, 0.68);
    for (let x of [-64, -57, -50, -43, -36, -29, -22]) round(x, 45, 0.33);
    for (let x of [-58, -39, -20]) rect(x, 64, 0.42, 0.42);
    for (let d of [-1, 1])
      for (let z of [-11, 12]) rect(11.5 + d * 7.86, z, 0.64, 2.6);
    rect(28, 0, 16, 49);
  }
  if (l === 8) {
    for (let x of [-38, -23, -12, 0, 12, 23, 38])
      for (let z of [-10, 10])
        if (!(x === -34 && z === 10)) rect(x, z, 0.68, 0.68);
    for (let x of [-29, -21, -15, 20, 27]) rect(x, -21, 1.92, 4.1);
    for (let x of [22, 28, -18, -24]) rect(x, 21, 2, 4.15);
  }
  return objects;
}
export function resolveContact(s, w, x, z) {
  let hit = false,
    r = w.spec.track * 0.54;
  for (let o of w.objects || []) {
    const base = s.height ?? 0;
    if (
      o.top != null &&
      (base > o.top ||
        base +
          (s.height == null
            ? 1.8
            : Math.max(0.09, w.spec.cg * 2.6, w.spec.track * 0.72)) <
          (o.bottom ?? -Infinity))
    )
      continue;
    if (
      Math.abs(s.x - o.x) > (o.r || o.a) + r ||
      Math.abs(s.z - o.z) > (o.r || o.b) + r
    )
      continue;
    let dx = s.x - o.x,
      dz = s.z - o.z;
    if (o.r) {
      let n = Math.hypot(dx, dz);
      if (n >= o.r + r) continue;
      s.x = o.x + (dx / Math.max(0.0001, n)) * (o.r + r);
      s.z = o.z + (dz / Math.max(0.0001, n)) * (o.r + r);
    } else {
      let ax = o.a + r - Math.abs(dx),
        az = o.b + r - Math.abs(dz);
      if (ax <= 0 || az <= 0) continue;
      if (ax < az) s.x = o.x + Math.sign(x - o.x || 1) * (o.a + r);
      else s.z = o.z + Math.sign(z - o.z || 1) * (o.b + r);
    }
    hit = true;
  }
  return hit;
}
