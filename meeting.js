import * as T from "three";
// Approximate control points in metres, registered to the curb. The winter
// county aerial shows the full arc. The Dec 9 clip supplies the racing line.
export const walk = {
  end: -13,
  center: 2,
  reach: 16.55,
  half: 1.18,
  stem: 1.15,
};
export const stone = { x: -26.8, z: walk.center, a: 0.38, b: 0.84 };
export const lawnTrees = [
  [-21, -3.6, 9.6],
  [-19.3, 11.1, 8.1],
];
export const palms = [
  [-32.25, -1.5],
  [-32.25, 5.5],
  [-31, -5.6],
  [-26.5, -12.3],
  [-20.65, -16.5],
  [-30.75, 9.3],
  [-26.7, 15.2],
  [-20.6, 20.8],
];
function arc(t, offset = 0) {
  const r = walk.reach + offset;
  return [walk.end - r * Math.cos(t), walk.center + r * Math.sin(t)];
}
// First table on the turf opposite the start stripe. The others follow
// the curve, leaving the central approach open. Positions are estimates.
export const tables = [
  [-17.35, -16.35],
  ...[-0.955, -0.55, -0.205, 0.235, 0.79, 1.12].map((t) => arc(t)),
];
export const meetingPath = [
  arc(-1.336),
  arc(-1.21),
  arc(-1.115, -0.15),
  [-20.35, -11.15],
  [-20.2, -8.25],
  [-18.98, -5.45],
  [-18.72, -3.56],
  [-19.38, -2.11],
  [-21.25, -1.55],
  [-23.42, -2.05],
  [-25.62, -2.18],
  [-27.21, -1.05],
  [-27.76, 0.45],
  [-27.8, 2],
  [-27.59, 3.54],
  [-26.34, 4.71],
  [-24.3, 4.91],
  [-22.8, 6.31],
  [-20.32, 7.65],
  [-17.2, 7.58],
  [-15.39, 6.9],
  [-14.96, 5.37],
  [-15.96, 3.63],
  [-15.85, 2.64],
  [-14.66, 2.28],
  [-13.28, 2.35],
  [-11.32, 2.38],
  [-9.35, 1.48],
  [-8.5, -0.79],
  [-8.58, -8.6],
  [-9.38, -10.97],
  [-11.46, -11.98],
  [-13.5, -12.02],
  [-15.33, -12.71],
];
export const meetingViews = [
  ["Club loop", [-35, 39, 2], [-21, 0, 2]],
  ["Stone passage", [-30.8, 1.8, 2], [-25, 0.44, 2]],
  ["Tree turn", [-17.8, 1.38, -6.6], [-21, 0, -2.9]],
  ["Picnic bend", [-16, 1.44, -14], [-24, 0.1, -11.8]],
  ["Curb jump", [-10, 0.65, -9.9], [-13.6, 0, -12]],
];
export function walkDistance(x, z) {
  const { end, center, reach, half, stem } = walk;
  const dz = Math.abs(z - center),
    dx = x - end;
  return Math.min(
    Math.max(dx + reach, dz - stem),
    Math.max(dx, Math.abs(Math.hypot(dx, dz) - reach) - half),
  );
}
export function drawWalk(c) {
  const { end, center, reach, half, stem } = walk;
  c.fillStyle = c.strokeStyle = "#cdb793";
  c.fillRect(-70, center - stem, end - reach + 70, stem * 2);
  c.beginPath();
  c.arc(end, center, reach, Math.PI / 2, Math.PI * 1.5);
  c.lineWidth = half * 2;
  c.stroke();
  c.fillStyle = "#233e25";
  for (const [x, z] of [...lawnTrees, ...palms]) {
    c.beginPath();
    c.arc(x, z, 0.54, 0, 2 * Math.PI);
    c.fill();
  }
  c.fillStyle = "#282e31";
  for (const [x, z] of tables) {
    c.beginPath();
    c.arc(x, z, 0.93, 0, 2 * Math.PI);
    c.fill();
  }
  c.fillStyle = "#db473b";
  c.fillRect(-13.1, -16, 0.18, 17.56);
  c.fillRect(-13.1, 3.14, 0.18, 16.86);
  c.fillStyle = "#ffdd9c";
  c.fillRect(-13.18, -12.74, 0.84, 1.48);
  c.fillRect(stone.x - stone.a, stone.z - stone.b, stone.a * 2, stone.b * 2);
}
export function addProps(objects) {
  for (const [x, z] of tables) {
    const floor = baseHeight(x, z, 0);
    objects.push({ x, z, r: 0.65, bottom: floor + 0.74, top: floor + 0.805 });
    for (const d of [-1, 1]) {
      for (const q of [-1, 1]) {
        objects.push(
          { x: x + d * 0.71, z: z + q * 0.41, r: 0.035, top: floor + 0.45 },
          { x: x + d * 0.41, z: z + q * 0.71, r: 0.035, top: floor + 0.45 },
        );
      }
      objects.push(
        {
          x: x + d * 0.88,
          z,
          a: 0.145,
          b: 0.49,
          bottom: floor + 0.4,
          top: floor + 0.46,
        },
        {
          x,
          z: z + d * 0.88,
          a: 0.49,
          b: 0.145,
          bottom: floor + 0.4,
          top: floor + 0.46,
        },
      );
    }
  }
  for (const [x, z] of lawnTrees) objects.push({ x, z, r: 0.51 });
  for (const [x, z] of palms) objects.push({ x, z, r: 0.31 });
  objects.push(
    stone,
    { x: -14.42, z: 0.36, r: 0.31 },
    { x: -14.41, z: 0.99, a: 0.36, b: 0.29 },
  );
  return objects;
}
const smooth = (v) => {
  v = Math.max(0, Math.min(v, 1));
  return v * v * (3 - 2 * v);
};
export function baseHeight(x, z, h) {
  const mix = smooth(
    Math.min((x + 38) / 4, (-x - 4) / 2, (z + 21) / 3, (25 - z) / 3),
  );
  const drop =
    smooth((x + 13.05) / 0.25) *
    0.119 *
    smooth((Math.abs(z - 2.35) - 0.62) / 0.36);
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
// Campus link lays two more boards beside the club's one. The Dec 9 course and
// free drive keep the single board, as it was on the day.
export const boards = (link) => (link ? [-13.52, -12, -10.48] : [-12]);
export function ridingHeight(x, z, h, link) {
  const y = baseHeight(x, z, h);
  if (x >= -13.18 && x <= -12.34 && Math.abs(z + 12) < (link ? 2.26 : 0.74))
    return Math.max(y, 0.042 - (x + 13.18) * 0.185);
  if (
    Math.abs(x + 13) < 0.093 &&
    z >= -16 &&
    z <= 20 &&
    Math.abs(z - 2.35) > 0.79
  )
    return Math.max(0.02, y);
  return y;
}
export function meetingSurface(x, z, kind) {
  if (z > -18 && z < 22 && x > -35 && x < -6)
    return x > -13 ? 2 : walkDistance(x, z) < 0 ? 1 : 0;
  return kind;
}
export function dressMeeting({ y, box, cyl, line, mesh, gates, width, rand, link }) {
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
    [-21.54, -12.46],
    [-21.9, -11.67],
    [-19.31, -7.15],
    [-26.1, -2.98],
  ])
    cone(x, z, green);
  for (const [x, z] of [
    [-26.48, 3.17],
    [-24.7, 4.28],
    [-17.74, 8.67],
    [-15.36, 8.22],
    [-14.14, 6.45],
  ])
    cone(x, z, orange);
  function foam(color, pts) {
    const path = new T.CatmullRomCurve3(
      pts.map(([x, z]) => new T.Vector3(x, y(x, z) + 0.048, z)),
    );
    mesh(new T.TubeGeometry(path, 22, 0.041, 9, false), color, 0, 0, 0);
  }
  foam(green, [
    [-18.47, -12.24],
    [-19.13, -12.14],
    [-19.55, -11.4],
  ]);
  foam(0x28bfe9, [
    [-18.08, -5.35],
    [-17.74, -3.45],
    [-18.43, -1.59],
    [-19.82, -0.75],
  ]);
  foam(green, [
    [-26.43, 1.22],
    [-25.92, 0.8],
    [-25.6, 0.3],
  ]);
  foam(green, [
    [-28.21, 3.84],
    [-27.45, 4.04],
    [-27, 4.42],
  ]);
  foam(pink, [
    [-22, 5.6],
    [-20.4, 6.25],
    [-18.63, 6.34],
  ]);
  foam(pink, [
    [-15.07, 1.43],
    [-14.11, 1.58],
    [-13.22, 1.55],
  ]);
  // Stepped stone on the walkway axis, with room for a small car behind it.
  const { x: hx, z: hz } = stone;
  box(0x897968, hx, -0.033, hz, 0.76, 0.32, 1.68);
  box(0xcaba9a, hx, 0.21, hz, 0.67, 0.214, 1.54);
  box(0xdbc9a7, hx, 0.79, hz, 0.53, 0.97, 1.39);
  box(0xbda985, hx, 1.275, hz, 0.61, 0.08, 1.48);
  box(0xe0cfac, hx, 1.37, hz, 0.67, 0.13, 1.55);
  for (const d of [-1, 1])
    box(0x776d58, hx + d * 0.269, 0.8, hz, 0.014, 0.55, 1.02);
  for (const [x, z] of tables) {
    const floor = y(x, z);
    cyl(steel, x, floor + 0.775, z, 0.65, 0.65, 0.055, 32);
    for (let j = -6; j <= 6; j++)
      box(
        0x37454a,
        x,
        floor + 0.805,
        z + j * 0.085,
        2 * Math.sqrt(0.39 - (j * 0.085) ** 2),
        0.008,
        0.05,
      );
    for (let k = 0; k < 4; k++) {
      const angle = (k * Math.PI) / 2,
        dx = Math.cos(angle),
        dz = Math.sin(angle);
      const at = (r, t, h) => [
        x + dx * r - dz * t,
        floor + h,
        z + dz * r + dx * t,
      ];
      for (let j = -1; j <= 1; j++)
        box(
          steel,
          ...at(0.88 + j * 0.092, 0, 0.435),
          0.088,
          0.047,
          0.98,
        ).rotation.y = -angle;
      for (const d of [-0.41, 0.41]) {
        const pts = [
          at(0.32, d, 0.75),
          at(0.46, d, 0.105),
          at(0.54, d, 0.045),
          at(0.71, d, 0.045),
          at(0.85, d, 0.11),
          at(0.87, d, 0.425),
        ];
        for (let j = 1; j < pts.length; j++)
          line(steel, pts[j - 1], pts[j], 0.025);
      }
    }
  }
  // A continuous concrete lip and radial control joints.
  for (let i = 0; i < 128; i++) {
    const t = -Math.PI / 2 + (Math.PI * i) / 128,
      next = t + Math.PI / 128;
    for (const d of [-1, 1]) {
      if (d === 1 && Math.abs(t + Math.PI / 256) < 0.068) continue;
      const [x, z] = arc(t, d * walk.half),
        [X, Z] = arc(next, d * walk.half);
      box(
        0xc5ae8c,
        (x + X) / 2,
        -0.065,
        (z + Z) / 2,
        0.026,
        0.135,
        Math.hypot(x - X, z - Z) + 0.005,
      ).rotation.y = t + Math.PI / 256;
    }
    const [x, z] = arc(t),
      [X, Z] = arc(next);
    line(0xa4907a, [x, 0.003, z], [X, 0.003, Z], 0.006);
    if (i % 4 === 0)
      box(0xa4907a, x, 0.003, z, 2.29, 0.006, 0.012).rotation.y = t;
  }
  cyl(0xada590, -14.42, 0.02, 0.36, 0.29, 0.31, 0.36);
  cyl(steel, -14.42, 2.43, 0.36, 0.07, 0.089, 4.55);
  box(steel, -14.42, 4.7, 0.36, 0.6, 0.16, 0.29);
  for (const h of [0.07, 0.47, 0.84])
    box(steel, -14.41, h, 0.99, 0.68, 0.045, 0.5);
  for (const dx of [-0.29, 0.29])
    for (const dz of [-0.2, 0.2]) {
      cyl(0xc6cbd1, -14.41 + dx, 0.423, 0.99 + dz, 0.016, 0.016, 0.91);
      cyl(
        steel,
        -14.41 + dx,
        -0.043,
        0.99 + dz,
        0.058,
        0.058,
        0.038,
      ).rotation.z = Math.PI / 2;
    }
  box(0x315c62, -14.42, 0.565, 0.99, 0.47, 0.14, 0.34);
  for (const [a, b] of [
    [-16, 1.56],
    [3.14, 20],
  ])
    box(0xc92b34, -13, -0.052, (a + b) * 0.5, 0.185, 0.145, b - a);
  for (const at of boards(link)) {
  const board = box(0xc3aa80, -12.76, -0.052, at, 0.855, 0.034, 1.48);
  board.rotation.z = -0.183;
  for (let j = 0; j < 5; j++) {
    let x = -12.48 - j * 0.145;
    box(
      0x97795a,
      x,
      0.043 - (x + 13.18) * 0.185,
      at,
      0.005,
      0.002,
      1.44,
    ).rotation.z = -0.183;
  }
  }
  // Expansion seams and scattered leaves around the turn.
  for (let i = 0; i < 2; i++)
    box(0x968a76, -31.1 - i * 1.65, 0.003, 2, 0.011, 0.006, 2.34);
  for (let i = 0; i < 720; i++) {
    const x = -30 + rand() * 17,
      z = -15 + rand() * 32;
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
