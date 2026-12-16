import * as T from "three";
// Relative positions estimated from the Dec 9 handheld recording.
// +z points into the lawn when leaving the path toward the tree.
export const meetingPath = [
  [-18.7, -8.4],
  [-22.7, -8.4],
  [-25.1, -8.04],
  [-26, -6.5],
  [-26, -3],
  [-26, 1.6],
  [-25.35, 3.5],
  [-24.2, 4.35],
  [-24.5, 6.5],
  [-23.5, 8],
  [-21.6, 8.4],
  [-20.4, 7.1],
  [-20, 5],
  [-19.6, 3.85],
  [-18.3, 3.45],
  [-17, 3.94],
  [-16.85, 5.4],
  [-17.6, 7.8],
  [-18.35, 10.45],
  [-17.7, 11.92],
  [-15.65, 12.1],
  [-13.4, 11.25],
  [-11.5, 11.1],
  [-9.3, 10.85],
  [-8.15, 9.24],
  [-8.12, 6.6],
  [-8.1, -3.8],
  [-8.8, -7.1],
  [-10.2, -8.15],
  [-11.65, -8.4],
  [-13.55, -8.4],
  [-15.1, -8.4],
];
export const meetingViews = [
  ["Club loop", [-31, 30, 2], [-21, 0, 2]],
  ["Tree turn", [-26, 1.3, 8.75], [-21.9, 0, 6.6]],
  ["Picnic bend", [-16.1, 1.35, 12.85], [-18.5, 0, 5.8]],
  ["Curb jump", [-9.95, 0.55, -6.65], [-13.6, 0, -8.4]],
];
// The west walk ends at the midpoint of the crosswalk. Its two
// perpendicular branches turn toward the chapel at equal distances.
export const walk = {
  split: -26,
  center: 2,
  reach: 10.4,
  end: -13,
  half: 1.65,
  stem: 1.24,
};
export const tables = [
  [-22, -9.22],
  [-16, -9.22],
  [-26.55, 8.3],
  [-21.7, 13.22],
  [-17, 13.22],
];
export function walkDistance(x, z) {
  const { split, center, reach, end, half, stem } = walk;
  const dz = Math.abs(z - center),
    dx = x - split;
  return Math.min(
    Math.max(dx, dz - stem),
    Math.max(Math.abs(dx) - half, dz - reach - half),
    Math.max(-dx, x - end, Math.abs(dz - reach) - half),
  );
}
export function drawWalk(c) {
  const { split, center, reach, end, half, stem } = walk;
  c.fillStyle = "#cdb793";
  c.fillRect(-70, center - stem, split + 70, stem * 2);
  c.fillRect(split - half, center - reach - half, half * 2, (reach + half) * 2);
  for (const side of [-1, 1])
    c.fillRect(split, center + side * reach - half, end - split, half * 2);
}
export function addProps(objects) {
  for (const [x, z] of tables) {
    for (const dx of [-0.69, 0.69])
      for (const dz of [-0.54, 0.54])
        objects.push({ x: x + dx, z: z + dz, r: 0.047, top: 0.76 });
    for (const dz of [-0.6, 0.6])
      objects.push({
        x,
        z: z + dz,
        a: 0.94,
        b: 0.14,
        bottom: 0.418,
        top: 0.47,
      });
    objects.push({ x, z, a: 0.94, b: 0.35, bottom: 0.74, top: 0.813 });
  }
  objects.push(
    { x: -22.5, z: 6, r: 0.34 },
    { x: -18.35, z: 4.99, a: 0.62, b: 0.46 },

    { x: -14.42, z: 9.45, r: 0.28 },
    { x: -14.41, z: 8.82, a: 0.36, b: 0.29 },
  );
  return objects;
}
const smooth = (v) => {
  v = Math.max(0, Math.min(v, 1));
  return v * v * (3 - 2 * v);
};
export function baseHeight(x, z, h) {
  const mix = smooth(
    Math.min((x + 34) / 3, (-x - 4) / 2, (z + 16) / 3, (18 - z) / 3),
  );
  const drop =
    smooth((x + 13.05) / 0.25) *
    0.119 *
    smooth((Math.abs(z - 11.22) - 0.62) / 0.36);
  const turf = smooth((-x - 13) / 2) * smooth(walkDistance(x, z) / 0.55);
  return (
    h * (1 - mix) +
    mix *
      (turf *
        (-0.135 +
          0.044 * Math.sin(x * 1.4 + z * 0.6) +
          0.045 * Math.cos(z * 1.08)) -
        drop)
  );
}
export function ridingHeight(x, z, h) {
  const y = baseHeight(x, z, h);
  if (x >= -13.18 && x <= -12.34 && Math.abs(z + 8.4) < 0.74)
    return Math.max(y, 0.042 - (x + 13.18) * 0.185);
  if (
    Math.abs(x + 13) < 0.093 &&
    z >= -12 &&
    z <= 16 &&
    Math.abs(z - 11.22) > 0.79
  )
    return Math.max(0.02, y);
  return y;
}
export function meetingSurface(x, z, kind) {
  if (z > -13 && z < 16 && x > -32 && x < -6)
    return x > -13 ? 2 : walkDistance(x, z) < 0 ? 1 : 0;
  return kind;
}
export function dressMeeting({ y, box, cyl, line, mesh, gates, width, rand }) {
  const green = 0x39ed36,
    orange = 0xff7313,
    pink = 0xff4d94,
    steel = 0x222a30;
  function cone(x, z, color) {
    const h = y(x, z);
    mesh(
      new T.CylinderGeometry(0.035, 0.095, 0.047, 18, 1, true),
      color,
      x,
      h + 0.025,
      z,
    );
    const rim = mesh(
      new T.TorusGeometry(0.035, 0.005, 6, 18),
      color,
      x,
      h + 0.049,
      z,
    );
    rim.rotation.x = Math.PI / 2;
  }
  for (const [x, z] of [
    [-25.1, -5.1],
    [-24.85, 3.1],
    [-20.02, 4.17],
  ])
    cone(x, z, green);
  for (const [x, z] of [
    [-17.6, 4.3],
    [-16.2, 6.8],
    [-14, 11.87],
  ])
    cone(x, z, orange);
  function foam(color, pts) {
    const path = new T.CatmullRomCurve3(
      pts.map(([x, z]) => new T.Vector3(x, y(x, z) + 0.048, z)),
    );
    mesh(new T.TubeGeometry(path, 22, 0.041, 9, false), color, 0, 0, 0);
  }
  foam(green, [
    [-23.3, 3.2],
    [-22.8, 3.45],
    [-22.55, 4.38],
  ]);
  foam(0x28bfe9, [
    [-24.7, 8.7],
    [-23.1, 9.18],
    [-21.4, 9.29],
    [-20.35, 8.96],
  ]);
  foam(green, [
    [-19.2, 4.86],
    [-19.4, 5.5],
    [-19.8, 6.04],
  ]);
  foam(pink, [
    [-17.23, 13.1],
    [-15.65, 13.03],
    [-14.45, 12.4],
  ]);
  foam(pink, [
    [-14.84, 9.95],
    [-13.92, 10.1],
    [-13.02, 10.04],
  ]);
  // Concrete pedestal, table and benches, lamp base and equipment cart.
  const hx = -18.35,
    hz = 4.99;
  box(0x9e8e78, hx, 0.01, hz, 1.35, 0.27, 1);
  box(0xd3c6a9, hx, 0.46, hz, 1.19, 0.71, 0.85);
  box(0xe2dcca, hx, 0.84, hz, 1.29, 0.085, 0.95);
  for (const [x, z] of tables) {
    for (let j = -4; j <= 4; j++)
      box(steel, x, 0.78, z + j * 0.077, 1.88, 0.055, 0.069);
    for (let d of [-1, 1]) {
      box(steel, x, 0.445, z + d * 0.58, 1.88, 0.048, 0.26);
      for (let k of [-1, 1]) {
        line(
          steel,
          [x + k * 0.69, 0.75, z + d * 0.36],
          [x + k * 0.69, 0.035, z + d * 0.54],
          0.031,
        );
        line(
          steel,
          [x + k * 0.69, 0.035, z + d * 0.54],
          [x + k * 0.69, 0.42, z + d * 0.62],
          0.026,
        );
      }
    }
  }
  // Pit tables, toolboxes, soda cups and curbside practice gates.
  for (const [i, [x, z]] of tables.entries()) {
    box(i % 2 ? 0x244e65 : 0xa12b34, x - 0.43, 0.9, z, 0.48, 0.18, 0.31);
    box(steel, x - 0.43, 1, z, 0.5, 0.04, 0.33);
    cyl(0xeee8cb, x + 0.46, 0.872, z + 0.09, 0.046, 0.032, 0.13);
    box(steel, x + 0.13, 0.823, z - 0.11, 0.22, 0.045, 0.1);
    for (const d of [-1, 1])
      line(
        steel,
        [x + d * 0.69, 0.74, z - 0.38],
        [x + d * 0.69, 0.74, z + 0.38],
        0.034,
      );
  }
  for (const side of [-1, 1]) {
    for (let j = 1; j <= 7; j++)
      box(
        0xa89b86,
        walk.end - j * 1.6,
        0.002,
        walk.center + side * walk.reach,
        0.012,
        0.005,
        3.16,
      );
    for (let j = 1; j <= 6; j++)
      box(
        0xa89b86,
        walk.split,
        0.002,
        walk.center + side * j * 1.65,
        3.16,
        0.005,
        0.012,
      );
  }
  cyl(0xada590, -14.42, 0.02, 9.45, 0.29, 0.31, 0.36);
  cyl(steel, -14.42, 2.43, 9.45, 0.07, 0.089, 4.55);
  box(steel, -14.42, 4.7, 9.45, 0.6, 0.16, 0.29);
  for (const h of [0.07, 0.47, 0.84])
    box(steel, -14.41, h, 8.82, 0.68, 0.045, 0.5);
  for (const dx of [-0.29, 0.29])
    for (const dz of [-0.2, 0.2]) {
      cyl(0xc6cbd1, -14.41 + dx, 0.423, 8.82 + dz, 0.016, 0.016, 0.91);
      cyl(
        steel,
        -14.41 + dx,
        -0.043,
        8.82 + dz,
        0.058,
        0.058,
        0.038,
      ).rotation.z = Math.PI / 2;
    }
  box(0x315c62, -14.42, 0.565, 8.82, 0.47, 0.14, 0.34);
  for (const [a, b] of [
    [-12, 10.43],
    [12.01, 16],
  ])
    box(0xc92b34, -13, -0.052, (a + b) * 0.5, 0.185, 0.145, b - a);
  const board = box(0xc3aa80, -12.76, -0.052, -8.4, 0.855, 0.034, 1.48);
  board.rotation.z = -0.183;
  for (let j = 0; j < 5; j++) {
    let x = -12.48 - j * 0.145;
    box(
      0x97795a,
      x,
      0.043 - (x + 13.18) * 0.185,
      -8.4,
      0.005,
      0.002,
      1.44,
    ).rotation.z = -0.183;
  }
  // Expansion seams and scattered leaves around the turn.
  for (let i = 0; i < 2; i++)
    box(0x968a76, -28 - i * 1.65, 0.003, 2, 0.011, 0.006, 2.34);
  for (let i = 0; i < 380; i++) {
    const x = -25.8 + rand() * 12.4,
      z = 0.93 + rand() * 11.9;
    const leaf = box(
      [0xb68b39, 0x94704c, 0xe1b64f, 0x81773b][i % 4],
      x,
      y(x, z) + 0.009,
      z,
      0.026 + rand() * 0.034,
      0.005,
      0.054 + rand() * 0.046,
    );
    leaf.rotation.y = rand() * 6.28;
  }
}
