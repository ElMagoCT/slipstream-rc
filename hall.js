import * as T from "three";
import { batch } from "./models";
import { indoorFloor } from "./courses";
const surface = (c) =>
  new T.MeshStandardMaterial({ color: c, roughness: 0.76 });
export function boulders(scene, field) {
  let colors = [0x7d776c, 0x5e6063, 0x958779, 0x686158].map(surface);
  let group = new T.Group();
  scene.add(group);
  for (let r of field.items) {
    let vertices = [],
      indices = [];
    for (let [a, h] of [
      [1, -0.002],
      [1, 0],
      [r.crown, 1],
    ]) {
      for (let [x, z] of [
        [1, 0.399],
        [0.399, 1],
        [-0.399, 1],
        [-1, 0.399],
        [-1, -0.399],
        [-0.399, -1],
        [0.399, -1],
        [1, -0.399],
      ]) {
        vertices.push(
          x * r.r * a,
          h < 0 ? -0.7 : r.h * h,
          (z * r.r * a) / 1.16,
        );
      }
    }
    for (let i = 0; i < 8; i++) {
      for (let k of [0, 8]) {
        let a = k + i,
          b = k + ((i + 1) % 8);
        indices.push(a, a + 8, b, b, a + 8, b + 8);
      }
      if (i > 0 && i < 7) indices.push(16, 17 + i, 16 + i);
    }
    let geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    geo.setIndex(indices);
    geo = geo.toNonIndexed();
    geo.computeVertexNormals();
    let rock = new T.Mesh(geo, colors[Math.floor(r.t * 3) % 4]);
    rock.position.set(r.x, r.y, r.z);
    rock.rotation.y = r.t;
    group.add(rock);
  }
  batch(group);
}
export function hall(scene, road, gates, width, gravel) {
  scene.background = new T.Color(0x27303a);
  scene.fog = new T.FogExp2(0x40434a, 0.013);
  let g = new T.Group();
  scene.add(g);
  const steel = surface(0x21303c),
    white = surface(0xe0e1dc),
    timber = surface(0xad7748),
    orange = surface(0xf96521),
    wall = surface(0x66737d),
    concrete = surface(0x686a6b),
    lit = new T.MeshBasicMaterial({ color: 0xfff9e5 });
  function box(m, x, y, z, a, b, c) {
    let o = new T.Mesh(new T.BoxGeometry(a, b, c), m);
    o.position.set(x, y, z);
    g.add(o);
    return o;
  }
  function label(txt, x, y, z, w, h, rot = 0) {
    let c = document.createElement("canvas");
    c.width = 512;
    c.height = 128;
    let ctx = c.getContext("2d");
    ctx.fillStyle = "#182634";
    ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = "#ff7329";
    ctx.fillRect(0, 115, 512, 13);
    ctx.fillStyle = "white";
    ctx.font = "italic 900 76px Arial";
    ctx.textAlign = "center";
    ctx.fillText(txt, 256, 87, 472);
    let map = new T.CanvasTexture(c);
    map.colorSpace = T.SRGBColorSpace;
    let o = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map, side: T.DoubleSide }),
    );
    o.position.set(x, y, z);
    o.rotation.y = rot;
    scene.add(o);
  }
  const floor = box(concrete, 0, -0.06, 0, 31, 0.12, 21);
  for (let k of [-1, 1]) {
    box(wall, 8, 3, k * 10, 47, 6, 0.25);
    box(wall, k > 0 ? 31 : -15, 3, 0, 0.25, 6, 20);
    box(orange, 0, 1.14, k * 9.85, 30, 0.22, 0.08);
    box(orange, k > 0 ? 30.85 : -14.85, 1.14, 0, 0.08, 0.22, 20);
    box(steel, 0, 0.16, k * 7.1, 25, 0.32, 0.16);
    if (k < 0) box(steel, k * 12.5, 0.16, 0, 0.16, 0.32, 14.2);
    for (let i = -14; i <= 14; i += 2) {
      box(steel, i, 3, k * 9.8, 0.15, 6, 0.18);
      box(lit, i + 1, 3.87, k * 9.84, 1.7, 1.45, 0.08);
    }
    for (let i = -9; i <= 9; i += 2)
      box(steel, k > 0 ? 30.78 : -14.78, 3, i, 0.14, 6, 0.14);
  }
  // Roof panels face down to keep the overhead camera clear.
  let roof = new T.Mesh(new T.PlaneGeometry(47, 21), steel);
  roof.rotation.x = Math.PI / 2;
  roof.position.set(8, 6, 0);
  box(concrete, 23, -0.06, 0, 16, 0.12, 21);
  for (let i = 16; i < 31; i += 3) box(lit, i, 5.9, 0, 0.34, 0.1, 10);
  scene.add(roof);
  for (let i = -12; i <= 12; i += 4) {
    box(steel, i, 5.75, 0, 0.18, 0.33, 20);
    for (let j = -6; j <= 6; j += 4) box(lit, i, 5.55, j, 0.33, 0.09, 2.8);
  }
  for (let i = -12; i <= 12; i += 2) {
    box(wall, i, 0.001, 0, 0.012, 0.002, 20);
  }
  for (let z = -6; z <= 6; z += 2) box(wall, 0, 0.001, z, 30, 0.002, 0.012);
  label("SLIPSTREAM   /   RC", 0, 2.36, -9.6, 7, 1.38);
  label("CRAWL HALL   02", 14.6, 2.6, 0, 7, 1.5, -Math.PI / 2);
  label("PRECISION   /   02", -14.6, 2.6, 0, 7, 1.5, Math.PI / 2);
  for (let [n, z, span, half] of [
    [0, 4.5, 5.7, 0.59],
    [1, 1.5, 4.8, 0.79],
    [2, -1.5, 5.3, 0.91],
    [3, -4.5, 5.8, 1.06],
  ]) {
    let geo = new T.PlaneGeometry(2 * span, 2 * half, 500, 64);
    geo.rotateX(-Math.PI / 2);
    let p = geo.attributes.position,
      uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i) * 0.9999,
        v = p.getZ(i) * 0.9999 + z;
      p.setXYZ(i, x, indoorFloor(x, v) + 0.004, v);
      uv.setXY(i, x, v);
    }
    geo.computeVertexNormals();
    let o = new T.Mesh(
      geo,
      n === 0
        ? timber
        : n === 1
          ? wall
          : new T.MeshStandardMaterial({
              map: gravel,
              color: n === 2 ? 0xd7af7d : 0xb8b1a9,
            }),
    );
    o.receiveShadow = true;
    scene.add(o);
    for (let k of [-1, 1])
      for (let x = -span + 0.03; x < span; x += 0.15) {
        let v = z + k * (half - 0.026),
          h = indoorFloor(x, v);
        box(n === 0 ? orange : white, x, h + 0.009, v, 0.078, 0.012, 0.036);
      }
    if (n === 0)
      for (let x = -5.6; x < 5.65; x += 0.175) {
        let h = indoorFloor(x, z);
        box(steel, x, h + 0.004, z, 0.012, 0.006, 1.18);
        for (let k of [-1, 1])
          box(timber, x, h / 2, z + k * 0.575, 0.176, h, 0.027);
      }
  }
  for (let i = 0; i < road.length; i += 2) {
    let a = road[i];
    for (let k of [-1, 1]) {
      let p = a.p.clone().addScaledVector(a.r, width * k);
      let o = box(
        i % 8 < 4 ? white : orange,
        p.x,
        indoorFloor(p.x, p.z) + 0.013,
        p.z,
        0.027,
        0.012,
        0.125,
      );
      o.rotation.y = a.a;
    }
  }
  for (let [i, a] of gates.entries()) {
    for (let k of [-1, 1]) {
      let p = a.p.clone().addScaledVector(a.r, k * width),
        h = indoorFloor(p.x, p.z);
      box(i ? orange : white, p.x, h + 0.111, p.z, 0.046, 0.222, 0.046);
      box(steel, p.x, h + 0.15, p.z, 0.049, 0.045, 0.049);
      if (k === 1)
        label(
          i ? String(i).padStart(2, "0") : "FINISH",
          p.x,
          h + 0.29,
          p.z,
          0.236,
          0.101,
          a.a,
        );
    }
  }
  batch(g);
}
