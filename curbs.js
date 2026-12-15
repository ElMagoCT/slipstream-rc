import * as T from "three";
import { ground } from "./terrain";

// Shared bevel profile for collision and rendering. Bins keep contact queries
// local even on long circuits. Heights are relative to the underlying grade.
export function makeCurbs(w) {
  const items = [],
    grid = new Map();
  function add(x, z, u, v, width, height, color) {
    const len = Math.hypot(u - x, v - z);
    if (len < 0.05) return;
    const o = {
      x,
      z,
      dx: (u - x) / len,
      dz: (v - z) / len,
      len,
      width,
      height,
      color,
    };
    items.push(o);
    for (
      let i = Math.floor(Math.min(x, u) - width - 0.12);
      i <= Math.floor(Math.max(x, u) + width + 0.12);
      i++
    )
      for (
        let j = Math.floor(Math.min(z, v) - width - 0.12);
        j <= Math.floor(Math.max(z, v) + width + 0.12);
        j++
      ) {
        const key = i * 2048 + j;
        if (!grid.has(key)) grid.set(key, []);
        grid.get(key).push(o);
      }
  }
  function run(x, z, u, v, width, height, paint) {
    const count = Math.ceil(Math.hypot(u - x, v - z) / 1.15);
    for (let i = 0; i < count; i++) {
      const a = (i + 0.004) / count,
        b = (i + 0.996) / count;
      add(
        x + (u - x) * a,
        z + (v - z) * a,
        x + (u - x) * b,
        z + (v - z) * b,
        width,
        height,
        paint[i % paint.length],
      );
    }
  }
  const concrete = [0xc4b8a8, 0xb9ac9a, 0xd0c5b6],
    red = [0xbc3228, 0xcc382e],
    yellow = [0xe2a628, 0x292b2d];
  const { layout } = w;
  if (!w.boat && !w.indoor && !w.river) {
    if (layout === 5 || layout === 6) {
      // Leave dropped crossings at both arcade openings and ramp access.
      for (const [a, b] of [
        [-47, -28],
        [-25, -3],
        [4, 7],
        [13, 25],
        [31, 46],
      ]) {
        if (w.meeting && a < 16 && b > 0) continue;
        run(-13.12, a, -13.12, b, 0.125, 0.078, red);
      }
      for (const x of [-60, -53, -46, -39, -32, -25, -18]) {
        run(x, 48.7, x + 5.7, 48.7, 0.135, 0.087, concrete);
        run(x, 56, x + 1.84, 56, 0.093, 0.09, yellow);
      }
      for (const z of [-1.48, 5.48])
        for (const x of [-61, -53, -45, -37, -29])
          run(x, z, x + 4.4, z, 0.081, 0.042, concrete);
      for (const z of [-22, 22]) run(3.5, z, 17.6, z, 0.12, 0.084, concrete);
    } else if (layout === 8) {
      for (const side of [-1, 1]) {
        for (const x of [-34, -26, -18, -10, -2, 6, 14, 22, 30]) {
          run(x, side * 22.5, x + 6.4, side * 22.5, 0.13, 0.11, concrete);
          run(x + 1.5, side * 19, x + 3.25, side * 19, 0.097, 0.086, yellow);
        }
        for (const z of [-20, -6, 8])
          run(side * 38.8, z, side * 38.8, z + 11, 0.14, 0.084, yellow);
      }
    } else if (layout < 4) {
      for (let i = 0; i < 360; i++) {
        const a = w.road[i],
          b = w.road[(i + 1) % 360],
          p = w.road[(i + 355) % 360],
          n = w.road[(i + 5) % 360];
        const bend = p.d.x * n.d.z - p.d.z * n.d.x;
        if (Math.abs(bend) < 0.24) continue;
        const d = Math.sign(bend) * (w.width - 0.47);
        const l = a.p.clone().addScaledVector(a.r, d),
          r = b.p.clone().addScaledVector(b.r, d);
        if (Math.abs(l.z) < 4 * w.extent) continue;
        add(l.x, l.z, r.x, r.z, 0.185, 0.044, i % 2 ? 0xf5eee2 : 0xcb342a);
      }
    }
  }
  function sample(x, z) {
    const near = grid.get(Math.floor(x) * 2048 + Math.floor(z));
    let h = 0;
    if (near)
      for (const o of near) {
        const u = x - o.x,
          v = z - o.z,
          t = u * o.dx + v * o.dz;
        if (t < 0 || t > o.len) continue;
        const f = Math.abs(u * o.dz - v * o.dx) / o.width;
        h = Math.max(h, o.height * Math.min(1, (1 - f) / 0.38));
      }
    return h;
  }
  return {
    items,
    sample,
    near: (x, z) => grid.has(Math.floor(x) * 2048 + Math.floor(z)),
  };
}
export function drawCurbs(w, scene) {
  const raw = { ...w, curbs: null },
    pos = [],
    colors = [];
  for (const o of w.curbs.items) {
    const tint = new T.Color(o.color);
    const cross = [
      [-1, 0],
      [-0.62, 1],
      [0.62, 1],
      [1, 0],
    ];
    function point(t, [f, h]) {
      const x = o.x + o.dx * t - o.dz * f * o.width,
        z = o.z + o.dz * t + o.dx * f * o.width;
      return [x, ground(raw, x, z, true) + h * o.height + 0.002, z];
    }
    for (let i = 0; i < 3; i++) {
      const a = point(0, cross[i]),
        b = point(0, cross[i + 1]),
        c = point(o.len, cross[i]),
        d = point(o.len, cross[i + 1]);
      for (const p of [a, b, c, c, b, d]) {
        pos.push(...p);
        colors.push(tint.r, tint.g, tint.b);
      }
    }
  }
  if (!pos.length) return;
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geometry.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  const edges = new T.Mesh(
    geometry,
    new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.91,
      side: T.DoubleSide,
    }),
  );
  edges.castShadow = edges.receiveShadow = true;
  scene.add(edges);
}
