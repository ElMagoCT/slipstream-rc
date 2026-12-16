import { land } from "./river";
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { ground, shore } from "./terrain";
import { resolveContact } from "./sites";
const V = T.Vector3,
  up = new V(0, 1, 0);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export function makeDriver(scene) {
  const root = new T.Group(),
    chest = new T.Group(),
    head = new T.Group(),
    radio = new T.Group();
  root.add(chest);
  chest.add(head, radio);
  scene.add(root);
  root.visible = false;
  const cloth = (color) =>
    new T.MeshStandardMaterial({ color, roughness: 0.87 });
  const jersey = cloth(0x96172e),
    seam = cloth(0x59112a),
    white = cloth(0xf3ebdb),
    skin = cloth(0xac6847),
    black = cloth(0x161b23),
    pants = cloth(0x233246),
    shoe = cloth(0x151822),
    hair = cloth(0x271917),
    metal = cloth(0x677582);
  function part(parent, geo, m, x, y, z) {
    let o = new T.Mesh(geo, m);
    parent.add(o);
    o.position.set(x, y, z);
    o.castShadow = true;
    o.receiveShadow = true;
    return o;
  }
  function block(par, m, x, y, z, w, h, d, r = 0.012) {
    return part(par, new RoundedBoxGeometry(w, h, d, 2, r), m, x, y, z);
  }
  function oval(par, m, x, y, z, a, b, c) {
    let o = part(par, new T.SphereGeometry(1, 18, 13), m, x, y, z);
    o.scale.set(a, b, c);
    return o;
  }
  function segment(par, m, a, b, r1, r2) {
    let p = new V(...a),
      q = new V(...b);
    let mesh = part(par, new T.CylinderGeometry(r2, r1, 1, 14), m, 0, 0, 0);
    orient(mesh, p, q);
    return mesh;
  }
  function orient(obj, p, q) {
    let dv = q.clone().sub(p);
    obj.position.lerpVectors(p, q, 0.5);
    obj.scale.y = dv.length();
    obj.quaternion.setFromUnitVectors(up, dv.normalize());
  }
  // Tapered athletic shirt with separate neck, shoulder and waist sections.
  const rings = [
    [0.859, 0.18, 0.129],
    [0.88, 0.185, 0.13],
    [0.94, 0.178, 0.125],
    [1.04, 0.165, 0.12],
    [1.26, 0.193, 0.132],
    [1.385, 0.216, 0.12],
    [1.42, 0.187, 0.108],
    [1.457, 0.094, 0.078],
  ];
  const vertices = [],
    ix = [];
  for (let [j, [y, a, b]] of rings.entries())
    for (let i = 0; i < 32; i++) {
      let t = (i * Math.PI) / 16;
      vertices.push(a * Math.sin(t), y, b * Math.cos(t));
      if (j) {
        let m = j * 32 + i,
          n = j * 32 + ((i + 1) % 32);
        ix.push(m - 32, n - 32, m, m, n - 32, n);
      }
    }
  let geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  geo.setIndex(ix);
  geo.computeVertexNormals();
  part(chest, geo, jersey, 0, 0, 0);
  block(chest, pants, 0, 0.865, 0, 0.345, 0.166, 0.24, 0.071);
  segment(chest, skin, [0, 1.405, 0], [0, 1.546, -0.017], 0.07, 0.061);
  segment(chest, seam, [0, 1.431, 0], [0, 1.465, 0], 0.104, 0.087);
  segment(chest, white, [0, 1.46, 0], [0, 1.468, 0], 0.09, 0.087);
  // Original club lettering on a curved back print.
  let cc = document.createElement("canvas");
  cc.width = 512;
  cc.height = 512;
  let ctx = cc.getContext("2d");
  ctx.textAlign = "center";
  ctx.fillStyle = "#fff6e7";
  ctx.font = "900 92px Arial";
  ctx.fillText("BROPHY", 256, 108, 490);
  ctx.font = "italic 900 232px Arial";
  ctx.fillText("RC", 243, 322, 440);
  ctx.font = "700 64px Arial";
  ctx.fillText("C L U B", 256, 419);
  ctx.fillStyle = "#ffb277";
  ctx.fillRect(45, 449, 422, 9);
  let tex = new T.CanvasTexture(cc);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 8;
  let patch = new T.PlaneGeometry(0.281, 0.285, 20, 8),
    points = patch.attributes.position;
  for (let i = 0; i < points.count; i++) {
    let x = points.getX(i),
      y = points.getY(i);
    points.setZ(i, 0.136 * Math.sqrt(1 - (x / (0.194 + y * 0.12)) ** 2));
  }
  let print = part(
    chest,
    patch,
    new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }),
    0,
    1.245,
    0.004,
  );
  print.castShadow = false;
  head.position.set(0, 1.61, -0.022);
  oval(head, skin, 0, -0.016, -0.016, 0.107, 0.135, 0.113);
  oval(head, hair, 0, 0.026, 0.02, 0.117, 0.123, 0.117);
  oval(head, hair, 0, -0.035, 0.063, 0.095, 0.084, 0.068);
  for (let d of [-1, 1]) {
    oval(head, skin, 0.105 * d, -0.015, -0.008, 0.019, 0.033, 0.019);
    oval(head, black, 0.045 * d, -0.012, -0.12, 0.054, 0.028, 0.015);
  }
  oval(head, jersey, 0, 0.075, 0, 0.127, 0.092, 0.14);
  oval(head, seam, 0, 0.039, 0, 0.13, 0.024, 0.142);
  oval(head, jersey, 0, 0.049, -0.136, 0.127, 0.014, 0.109);
  oval(head, white, 0, 0.166, 0, 0.013, 0.009, 0.013);
  block(head, white, 0, 0.066, 0.137, 0.078, 0.013, 0.009, 0.004);
  for (let d of [-1, 1]) {
    let shoulder = [d * 0.21, 1.357, 0],
      elbow = [d * 0.256, 1.099, -0.112],
      wrist = [d * 0.095, 1.175, -0.343];
    oval(chest, jersey, ...shoulder, 0.083, 0.082, 0.086);
    segment(chest, skin, shoulder, elbow, 0.066, 0.055);
    segment(chest, jersey, shoulder, [d * 0.241, 1.183, -0.078], 0.084, 0.079);
    segment(
      chest,
      white,
      [d * 0.241, 1.19, -0.074],
      [d * 0.243, 1.178, -0.08],
      0.08,
      0.081,
    );
    oval(chest, skin, ...elbow, 0.055, 0.053, 0.055);
    segment(chest, skin, elbow, wrist, 0.056, 0.035);
    oval(chest, skin, ...wrist, 0.051, 0.054, 0.062);
    segment(
      chest,
      black,
      [d * 0.071, 1.45, -0.071],
      [d * 0.04, 1.227, -0.36],
      0.009,
      0.009,
    );
  }
  radio.position.set(0, 1.19, -0.37);
  radio.rotation.x = -0.18;
  block(radio, black, 0, 0.038, 0, 0.13, 0.097, 0.093);
  block(radio, black, 0, -0.046, 0, 0.061, 0.116, 0.059);
  block(radio, metal, 0, 0.093, 0, 0.102, 0.014, 0.071);
  block(radio, black, 0, 0.107, 0, 0.05, 0.015, 0.041);
  segment(
    radio,
    black,
    [-0.044, 0.06, -0.01],
    [-0.059, 0.218, -0.044],
    0.008,
    0.005,
  );
  let wheel = part(
    radio,
    new T.TorusGeometry(0.044, 0.012, 8, 26),
    black,
    0.074,
    0.033,
    0,
  );
  wheel.rotation.y = Math.PI / 2;
  for (let a = 0; a < 3; a++)
    segment(
      wheel,
      metal,
      [0, 0, 0],
      [0.042 * Math.cos(a * 2.094), 0.042 * Math.sin(a * 2.094), 0],
      0.004,
      0.004,
    );
  let legs = [-1, 1].map((d) => {
    let thigh = segment(root, pants, [0, 0, 0], [0, 1, 0], 0.093, 0.067),
      shin = segment(root, pants, [0, 0, 0], [0, 1, 0], 0.067, 0.055);
    let knee = oval(root, pants, 0, 0, 0, 0.068, 0.071, 0.071),
      foot = new T.Group();
    root.add(foot);
    block(foot, shoe, 0, 0.068, -0.042, 0.126, 0.108, 0.262, 0.045);
    block(foot, white, 0, 0.022, -0.049, 0.134, 0.042, 0.268, 0.019);
    block(
      foot,
      jersey,
      d * 0.062,
      0.071,
      -0.024,
      0.012,
      0.016,
      0.145,
      0.005,
    ).rotation.x = -0.25;
    block(foot, white, 0, 0.106, -0.085, 0.09, 0.016, 0.05);
    return { d, thigh, shin, knee, foot };
  });
  function pose(p, dir, steer, gas, vertical) {
    root.position.copy(p.feet);
    root.rotation.y = Math.atan2(-dir.x, -dir.z);
    let bob = (0.015 * Math.cos(p.phase * 2) - 0.018) * p.amount;
    chest.position.y = bob;
    chest.rotation.y = 0.045 * Math.sin(p.phase) * p.amount;
    head.rotation.x = clamp(vertical, -0.49, 0.34);
    wheel.rotation.z = -steer * 1.15;
    radio.rotation.z = 0.035 * gas;
    for (let { d, thigh, shin, knee, foot } of legs) {
      const t = p.phase + (d === 1 ? 0 : Math.PI),
        q = Math.cos(t) * p.amount,
        step = Math.max(0, Math.sin(t)) * p.amount;
      let hip = new V(0.093 * d, 0.873 + bob, 0),
        ankle = new V(
          0.122 * d + q * 0.18 * p.right,
          0.093 + step * 0.124,
          d * 0.056 - q * 0.278 * p.forward,
        );
      let mid = hip.clone().lerp(ankle, 0.51);
      let along = ankle.clone().sub(hip),
        limb = along.length();
      along.normalize();
      let bend = new V(0, 0, -1);
      bend.addScaledVector(along, -bend.dot(along)).normalize();
      mid.addScaledVector(
        bend,
        Math.sqrt(Math.max(0, 0.411 ** 2 - limb ** 2 * 0.25)),
      );
      orient(thigh, hip, mid);
      orient(shin, mid, ankle);
      knee.position.copy(mid);
      foot.position.copy(ankle);
      foot.position.y -= 0.093;
      foot.rotation.set(0.22 * step, -d * 0.09, 0);
    }
  }
  return { root, pose };
}
function surface(w, x, z, timed) {
  if (w.basin) return ground({ ...w, boat: false }, x, z, timed);
  return w.river
    ? Math.max(0, land(x, z, w.river(x, z)))
    : w.boat
      ? 0.22
      : ground(w, x, z, timed);
}
export function positionDriver(w, s, timed, near = false) {
  let feet = new V();
  let home = w.gates[0].p;
  if (w.boat && w.basin) {
    let [x, z] = w.basin.stand;
    feet.set(x, surface(w, x, z, timed), z);
  } else if (w.meeting && !near) {
    feet.set(-6.2, surface(w, -6.2, 1.9, timed), 1.9);
  } else if (w.boat && w.river) {
    const z = w.layout === 10 ? 38 : 16.9;
    feet.set(0, land(0, z, w.river(0, z)), z);
  } else if (w.boat) feet.set(home.x, 0.22, home.z + 4.1);
  else {
    let len = w.indoor ? 2.1 : w.layout === 6 ? 2.75 : 4.25;
    for (let i = 0; i < 16; i++) {
      let angle = s.yaw + Math.PI * (i * 0.125 - 0.125),
        x = s.x + len * Math.sin(angle),
        z = s.z + len * Math.cos(angle);
      let p = { x, z };
      if (!allowed(w, p, s) || resolveContact(p, w, 0.01 + x, z)) continue;
      feet.set(x, surface(w, x, z, timed), z);
      break;
    }
  }
  const rise = near
    ? 0
    : w.indoor
      ? 0.68
      : w.layout === 7
        ? 3.35
        : w.layout === 6
          ? 1.2
          : w.boat
            ? 1.6
            : 2.15;
  const base = feet.clone();
  const yaw = Math.atan2(feet.x - s.x, feet.z - s.z);
  feet.y += rise;
  return {
    base,
    rise,
    yaw,
    feet,
    phase: 0,
    amount: 0,
    forward: 0,
    right: 0,
    heading: null,
    walking: false,
    follow: near,
  };
}
function allowed(w, p, s) {
  let m = w.extent || 1;
  if (w.river && w.river(p.x, p.z) < 0.03) return false;
  if (w.basin && w.basin.bank(p.x, p.z) < 0.25) return false;
  if (
    w.layout < 4 &&
    !w.boat &&
    p.x > 69 * m &&
    shore(p.x / m - 160, p.z / m, w.layout) < 0.2
  )
    return false;
  if (w.boat && !w.river && !w.basin)
    return (
      Math.abs(p.x - w.gates[0].p.x) < 4.65 &&
      Math.abs(p.z - w.gates[0].p.z - 4.1) < 0.91
    );
  let [x0, x1, z0, z1] =
    w.basin?.bounds ||
    w.site?.bounds ||
    (w.indoor ? [-12, 12, -6.8, 6.8] : [-71 * m, 249 * m, -69 * m, 69 * m]);
  return (
    p.x > x0 + 0.4 &&
    p.x < x1 - 0.4 &&
    p.z > z0 + 0.4 &&
    p.z < z1 - 0.4 &&
    Math.hypot(p.x - s.x, p.z - s.z) > 0.63
  );
}
// Walk off either side of the stand without teleporting the camera.
export function platformHeight(p, x, z) {
  if (!p.rise) return 0;
  const dx = x - p.base.x,
    dz = z - p.base.z,
    c = Math.cos(p.yaw),
    s = Math.sin(p.yaw);
  const u = Math.abs(dx * c - dz * s),
    v = Math.abs(dx * s + dz * c);
  const edge = Math.max(0, u - 1.42, v - 0.66);
  const q = clamp(edge / Math.max(1, p.rise * 0.88), 0, 1);
  return p.rise * (1 - q * q * (3 - 2 * q));
}
export function moveDriver(p, w, s, forward, right, dt, timed) {
  let norm = Math.max(1, Math.hypot(forward, right));
  forward /= norm;
  right /= norm;
  const moving = !!(forward || right);
  if (moving && !p.walking)
    p.heading = Math.atan2(s.x - p.feet.x, s.z - p.feet.z);
  p.walking = moving;
  let x = p.feet.x,
    z = p.feet.z;
  let dx = Math.sin(p.heading),
    dz = Math.cos(p.heading);
  let vx = dx * forward - dz * right,
    vz = dz * forward + dx * right;
  const distance = Math.min(dt, 0.16) * 3.85;
  let n = Math.ceil(distance / 0.055);
  if (moving)
    for (let i = 0; i < n; i++) {
      let q = {
        x: p.feet.x + (vx * distance) / n,
        z: p.feet.z + (vz * distance) / n,
      };
      resolveContact(q, w, p.feet.x, p.feet.z);
      if (!allowed(w, q, s)) break;
      let h = surface(w, q.x, q.z, timed);
      if (Math.abs(h - surface(w, p.feet.x, p.feet.z, timed)) > 0.2) break;
      const lift = platformHeight(p, q.x, q.z);
      p.feet.set(
        q.x,
        h + (p.base.y - h) * (p.rise ? lift / p.rise : 0) + lift,
        q.z,
      );
    }
  let travel = Math.hypot(x - p.feet.x, z - p.feet.z);
  p.phase += travel * 4.85;
  p.amount += (Number(travel > 0.00001) - p.amount) * (1 - Math.exp(-dt * 15));
  if (moving) {
    p.forward = forward;
    p.right = right;
  }
}
export function driverView(p, avatar, w, s, eye, look, z, aspect, cfg, input) {
  let dir = new V(s.x - p.feet.x, 0, s.z - p.feet.z),
    d = dir.length();
  if (d < 0.01) dir.set(0, 0, -1);
  else dir.normalize();
  let right = new V(-dir.z, 0, dir.x);
  let shoulder = cfg.cam === 4;
  avatar.root.visible = shoulder;
  avatar.pose(
    p,
    dir,
    input[0],
    input[1],
    Math.atan2(s.height - p.feet.y - 1.6, d),
  );
  let lens = cfg.fixedStand ? 1 : clamp(10 / Math.max(d, 1), 0.04, 1);
  let fov = clamp(
    ((shoulder ? 52 + Math.min(24, 7 * (p.rise || 0)) : cfg.fov) * lens) / z,
    1.2,
    100,
  );
  let width = Math.tan((fov * Math.PI) / 360) * aspect;
  if (shoulder) {
    let back = 2.68,
      side = clamp(2.05 * Math.min(1, aspect / 1.68), 0.97, 2.05);
    eye.copy(p.feet).addScaledVector(dir, -back).addScaledVector(right, side);
    eye.y += 1.68 + 0.014 * p.amount * Math.cos(p.phase * 2);
    if (!w.boat)
      eye.y = Math.max(eye.y, surface(w, eye.x, eye.z, cfg.timed) + 0.51);
    const distance = eye.distanceTo(look);
    look.addScaledVector(right, -distance * width * 0.065);
    look.y +=
      w.spec.scale * 0.11 +
      (Math.min(0.19, d * 0.065) -
        clamp(eye.y - p.feet.y - 1.68, 0, 1.8) * 1.45) *
        Math.min(1, fov / 35);
    if (d < 6 && z <= 1.1)
      look.y = Math.min(
        look.y,
        p.feet.y + 0.24 + Math.max(0, eye.y - p.feet.y - 1.68) * 0.12,
      ); // Shorten the camera boom near architecture.
    for (let o of w.objects || []) {
      let x = eye.x - p.feet.x,
        zz = eye.z - p.feet.z;
      let t = clamp(
        ((o.x - p.feet.x) * x + (o.z - p.feet.z) * zz) /
          (x * x + zz * zz + 0.001),
        0,
        1,
      );
      if (
        t > 0 &&
        Math.hypot(p.feet.x + x * t - o.x, p.feet.z + zz * t - o.z) <
          (o.r || Math.min(o.a, o.b)) + 0.18
      ) {
        eye.copy(p.feet).addScaledVector(right, 0.29);
        eye.y += 1.68;
        avatar.root.visible = false;
        look.set(s.x, s.height + 0.1 * w.spec.scale, s.z);
        break;
      }
    }
  } else {
    eye.copy(p.feet);
    eye.y += 1.625 + p.amount * 0.013 * Math.cos(p.phase * 2);
    look.y += 0.11 * w.spec.scale;
    // Frame in metres at the vehicle. A slowly widening window keeps context
    // as the car recedes. Use slant range on slopes and a wider lens up close.
    const range = Math.max(0.1, eye.distanceTo(look));
    if (!cfg.fixedStand) {
      const half =
        (w.boat ? 1.94 : w.indoor ? 1.04 : 1.52) +
        0.32 * w.spec.scale +
        0.32 * Math.log1p(range / 6);
      const framing =
        (half *
          Math.max(1, 1.25 / aspect) *
          Math.tan((cfg.fov * Math.PI) / 360)) /
        Math.tan((59 * Math.PI) / 360);
      fov = clamp((360 / Math.PI) * Math.atan(framing / (range * z)), 0.32, 86);
    }
    // Short velocity lead gives room ahead without losing the car on reversals.
    const span = range * Math.tan((fov * Math.PI) / 360);
    const vx = -Math.sin(s.yaw) * s.v + Math.cos(s.yaw) * s.side;
    const vz = -Math.cos(s.yaw) * s.v - Math.sin(s.yaw) * s.side;
    const lead = Math.min(
      0.055,
      (span * 0.18 * Math.min(1, aspect)) / Math.max(0.01, Math.hypot(vx, vz)),
    );
    look.x += vx * lead;
    look.z += vz * lead;
    look.y += Math.min(0.38, span * 0.12);
  }
  return fov;
}
export function placeStand(w, p) {
  if (!w.scene) return;
  if (!w.platform) {
    const group = new T.Group();
    const metal = new T.MeshStandardMaterial({
      color: 0x354150,
      roughness: 0.58,
    });
    const trim = new T.MeshStandardMaterial({ color: 0xd34c25 });
    const boards = new T.MeshStandardMaterial({ color: 0xbd9464 });
    function bar(m, x, y, z, a, b, c) {
      const mesh = new T.Mesh(new T.BoxGeometry(a, b, c), m);
      mesh.position.set(x, y, z);
      mesh.receiveShadow = true;
      group.add(mesh);
      return mesh;
    }
    for (let i = -4; i <= 4; i++)
      bar(boards, 0, -0.048, i * 0.15, 2.9, 0.096, 0.145);
    for (let k of [-1, 1]) {
      bar(metal, 0, -0.14, k * 0.59, 2.98, 0.145, 0.12);
      bar(trim, 0, -0.064, k * 0.69, 2.98, 0.118, 0.035);
      for (let j of [-1, 1]) {
        bar(metal, k * 1.33, -0.5, j * 0.56, 0.097, 1, 0.097);
        bar(metal, k * 1.33, 0.36, j * 0.56, 0.055, 0.72, 0.055);
      }
      bar(trim, k * 1.33, 0.73, 0, 0.065, 0.07, 1.2);
    }
    w.platform = group;
    w.scene.add(group);
  }
  const g = w.platform;
  g.position.copy(p.base);
  g.position.y += p.rise;
  g.rotation.y = p.yaw;
  for (const obj of g.children)
    if (obj.geometry.parameters.height === 1) {
      obj.scale.y = p.rise + 0.18;
      obj.position.y = -obj.scale.y * 0.5;
    }
  g.visible = !!p.rise;
}
export function dock(scene, origin) {
  const deck = new T.Group();
  scene.add(deck);
  const slab = new T.BoxGeometry(0.235, 0.14, 2.4);
  const timber = new T.MeshStandardMaterial({ color: 0x976342 }),
    edge = new T.MeshStandardMaterial({ color: 0x272e35 });
  for (let i = 0; i < 40; i++) {
    let o = new T.Mesh(slab, i % 10 === 0 ? edge : timber);
    o.position.set((i - 19.5) * 0.246, 0.15, 0);
    o.receiveShadow = true;
    deck.add(o);
  }
  deck.position.set(origin.x, 0, origin.z + 4.1);
  return deck;
}
