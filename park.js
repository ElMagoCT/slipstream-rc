import * as T from "three";
import { shore, trail } from "./terrain";
import { batch } from "./models";
export function park(scene, boat, l, ramps, jumps, gravel, grass, style = {}) {
  let origin = boat ? -160 : 0,
    basin = 160 + origin;
  const mat = (color) => new T.MeshStandardMaterial({ color }),
    wood = mat(0x845937),
    steel = mat(0x263441),
    white = mat(0xfffaf2),
    orange = mat(0xff641e);
  let group = new T.Group();
  scene.add(group);
  function box(m, x, y, z, a, b, c, g = group) {
    let o = new T.Mesh(new T.BoxGeometry(a, b, c), m);
    o.position.set(x, y, z);
    g.add(o);
    return o;
  }
  function field(nx, nz, x0, z0, x1, z1, height, map, tint, repeat) {
    let geo = new T.PlaneGeometry(x1 - x0, z1 - z0, nx, nz);
    geo.rotateX(-Math.PI / 2);
    let p = geo.attributes.position,
      uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i) + (x0 + x1) / 2,
        z = p.getZ(i) + (z0 + z1) / 2;
      p.setXYZ(i, x, height(x, z), z);
      uv.setXY(i, x / repeat, z / repeat);
    }
    geo.computeVertexNormals();
    let o = new T.Mesh(geo, new T.MeshStandardMaterial({ color: tint, map }));
    o.receiveShadow = true;
    scene.add(o);
  }
  field(
    400,
    400,
    basin - 88,
    -100,
    basin + 100,
    100,
    (x, z) => Math.min(1.7, shore(x - basin, z, l) * 0.22),
    gravel,
    style.snow ? 0xdde9ee : 0xe7c69f,
    2.7,
  );
  if (!boat)
    field(
      700,
      100,
      -21,
      -3,
      21,
      3,
      (x, z) => trail(x, z, l) + 0.002,
      gravel,
      l ? 0xbc9674 : 0x999798,
      1.5,
    );
  else field(2, 2, -245, -94, -90, 94, () => 0.1, grass, 0xb2b36d, 180);
  // Docks, mooring posts and a boathouse on the bank.
  for (let i of [-1, 1]) {
    let z = i * 28,
      x = basin - Math.sqrt(80 ** 2 - z * z);
    for (let j = 0; j < 32; j++)
      box(wood, x - 8 + j * 0.25, 1.52, z, 0.239, 0.12, 2.6);
    for (let j = 0; j < 5; j++)
      for (let side of [-1, 1]) {
        box(steel, x - 8 + j * 1.88, 0.97, z + side * 1.23, 0.16, 2.16, 0.16);
        box(white, x - 8 + j * 1.88, 2.04, z + side * 1.23, 0.18, 0.14, 0.18);
      }
  }
  for (let j = 0; j < 3; j++) {
    let x = origin + 75,
      z = -13 + j * 13;
    box(j === 1 ? orange : white, x, 2.1, z, 6, 4.2, 10);
    box(steel, x - 3.02, 1.7, z, 0.1, 3.4, 7);
    for (let n = -3; n <= 3; n++)
      box(wood, x - 3.09, 1.7, z + n, 0.09, 3.4, 0.07);
    for (let d of [-1, 1])
      box(steel, x + d * 1.65, 4.55, z, 3.7, 0.2, 11).rotation.z = -d * 0.23;
  }
  // Instanced evergreen stands and boulders, outside the driving area.
  let seed = 991 + l * 101,
    random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function instances(geo, m, items) {
    let inst = new T.InstancedMesh(geo, m, items.length),
      q = new T.Object3D(),
      color = new T.Color();
    items.forEach(([x, y, z, a, b, c, t], i) => {
      q.position.set(x, y, z);
      q.scale.set(a, b, c);
      q.rotation.y = i * 2.39;
      q.updateMatrix();
      inst.setMatrixAt(i, q.matrix);
      if (style.snow && items === leaves) {
        color
          .setHex([0x365652, 0x4a7168, 0x99b8b7, 0xedf6ff][i % 4])
          .multiplyScalar(0.63 + t * 0.38);
      } else color.setScalar(t);
      inst.setColorAt(i, color);
    });
    scene.add(inst);
  }
  let trunks = [],
    leaves = [],
    rocks = [];
  for (let i = 0; i < 600; i++) {
    let theta = random() * 6.283,
      r = 94 + random() * 23,
      x = Math.cos(theta) * r,
      z = Math.sin(theta) * r;
    if (i % 2) {
      x += basin;
      if (x < basin - 81 && Math.abs(z) < 68) continue;
    } else {
      x += origin;
      if (x > origin + 70 || (Math.abs(x - origin) < 74 && Math.abs(z) < 73))
        continue;
    }
    let h = 2 + random() * 9,
      t = 0.5 + random() * 0.7;
    trunks.push([x, h * 0.33, z, 0.15, h * 0.72, 0.15, t]);
    for (let n = 0; n < 4; n++) {
      let a = h * (0.22 - n * 0.034);
      leaves.push([
        x,
        h * (0.4 + n * 0.16),
        z,
        a,
        h * 0.51,
        a,
        t * (0.7 + n * 0.13),
      ]);
    }
  }
  for (let i = 0; i < 420; i++) {
    let a = random() * 6.283,
      r = 84 + random() * 11,
      x = Math.cos(a) * r,
      z = Math.sin(a) * r;
    if (shore(x, z, l) < 2) continue;
    let h = 0.28 + random() * 2;
    rocks.push([
      x + basin,
      1.03,
      z,
      h * 1.7,
      h,
      h * 0.86,
      0.5 + random() * 0.7,
    ]);
  }
  instances(new T.CylinderGeometry(0.7, 1, 1, 6), wood, trunks);
  instances(
    new T.ConeGeometry(1, 1, 9),
    mat(style.snow ? 0xffffff : style.leaf?.[0] || (l ? 0x354827 : 0x214437)),
    leaves,
  );
  instances(new T.DodecahedronGeometry(1), mat(0x928779), rocks);
  if (!boat) {
    for (let x of [-19, -13, -7, 0, 7, 13, 19])
      for (let s of [-1, 1]) {
        box(wood, x, 0.41, s * 2.62, 0.046, 0.82, 0.046);
        box(orange, x, 0.74, s * 2.62, 0.29, 0.145, 0.03);
      }
    for (let side of [-1, 1])
      for (let i = -70; i <= 70; i += 5) {
        box(wood, i, 0.53, side * 69.5, 0.16, 1.12, 0.16);
        if (side < 0 || Math.abs(i) > 25)
          box(wood, side * 71.5, 0.53, i, 0.16, 1.12, 0.16);
        for (let y of [0.28, 0.83]) {
          box(wood, i, y, side * 69.5, 5, 0.13, 0.1);
          if (side < 0 || Math.abs(i) > 25)
            box(wood, side * 71.5, y, i, 0.1, 0.13, 5);
        }
      }
  }
  batch(group);
  const spots = boat
    ? [
        [13, 30, 0, 0.51],
        [-14, 0, 0, 0.84],
        [14, -12, 1.57, 0.4],
        [32, 6, 0.65, 1.23],
      ]
    : [
        [8, 30, 0, 0.43],
        [20, 12, 1.57, 0.74],
        [-30, -9, 0, 1.25],
        [-15, 28, 0, 0.29],
      ];
  scene.add(ramps);
  for (let [x, z, angle, h] of spots) {
    let len = boat ? 2.25 : 1.65,
      width = boat ? 1.9 : 1.45;
    jumps.push({ x, z, angle, h, len, width });
    let ramp = new T.Group();
    ramp.position.set(x, 0.006, z);
    ramp.rotation.y = angle;
    ramps.add(ramp);
    for (let side of [-1, 1]) {
      let a = -side * Math.atan(h / len),
        d = Math.hypot(len, h);
      box(
        steel,
        (side * len) / 2,
        h / 2 - 0.018,
        0,
        d,
        0.036,
        width * 2,
        ramp,
      ).rotation.z = a;
      for (let k of [-1, 1])
        box(
          orange,
          (side * len) / 2,
          h / 2 + 0.004,
          k * (width - 0.08),
          d,
          0.012,
          0.16,
          ramp,
        ).rotation.z = a;
      for (let j = 1; j <= 4; j++)
        box(
          white,
          (side * len * j) / 6,
          h * (1 - j / 6) + 0.006,
          0,
          0.08,
          0.01,
          width * 1.22,
          ramp,
        ).rotation.z = a;
    }
    batch(ramp);
  }
}
