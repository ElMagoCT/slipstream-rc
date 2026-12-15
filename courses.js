export const route = [
  [-6.9, 4.5],
  [-4.7, 4.5],
  [-2.5, 4.5],
  [0, 4.5],
  [2.6, 4.5],
  [5.2, 4.5],
  [7.5, 4.5],
  [9, 3],
  [7.5, 1.5],
  [5, 1.5],
  [2.5, 1.5],
  [0, 1.5],
  [-2.5, 1.5],
  [-5, 1.5],
  [-6.7, 0],
  [-5, -1.5],
  [-2.5, -1.5],
  [0, -1.5],
  [2.5, -1.5],
  [5, -1.5],
  [7.5, -1.5],
  [9, -3],
  [7.5, -4.5],
  [5, -4.5],
  [2.5, -4.5],
  [0, -4.5],
  [-2.5, -4.5],
  [-5, -4.5],
  [-7.8, -4.5],
  [-9.5, -3],
  [-9.5, 0],
  [-9.5, 3],
  [-8.4, 4.4],
];
// The render mesh and tire solver sample the same obstacles.
const sat = (x) => Math.max(0, Math.min(1, x));
export function indoorFloor(x, z) {
  if (Math.abs(z - 4.5) < 0.59 && Math.abs(x) < 5.7)
    return (
      Math.min(0.54, (5.7 - Math.abs(x)) * 0.32) + 0.007 * Math.cos(36 * x)
    );
  if (Math.abs(z - 1.5) < 0.79 && Math.abs(x) < 4.8)
    return (
      0.085 *
      (1 + Math.cos((Math.PI * x) / 0.41)) *
      0.5 *
      sat((4.8 - Math.abs(x)) * 3)
    );
  if (Math.abs(z + 1.5) < 0.91 && Math.abs(x) < 5.3)
    return (
      (0.37 + 0.34 * (z + 1.5) * Math.sin(x * 1.42)) *
      sat((5.3 - Math.abs(x)) * 0.9) *
      sat((0.91 - Math.abs(z + 1.5)) * 4)
    );
  if (Math.abs(z + 4.5) < 1.06 && Math.abs(x) < 5.8)
    return (
      (0.12 + 0.095 * Math.cos(x * 2.4) + 0.04 * Math.sin(3 * x + 5 * z)) *
      sat((5.8 - Math.abs(x)) * 2) *
      sat((1.06 - Math.abs(z + 4.5)) * 4)
    );
  return 0;
}
export function stones(indoor, layout) {
  let seed = 475 + layout * 31,
    rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
    items = [];
  for (let j = 0; j < (indoor ? 28 : 62); j++)
    for (let row = -2; row <= 2; row++) {
      let x =
          (j - (indoor ? 13.5 : 30.5)) * (indoor ? 0.365 : 0.63) +
          rand() * 0.12,
        z =
          (indoor ? -4.5 : 0) +
          row * (indoor ? 0.36 : 0.52) +
          (rand() - 0.5) * 0.2;
      if (!row && j % 3 === 0) continue;
      let r = (0.115 + 0.118 * rand()) * (indoor ? 0.85 : 1),
        h = r * (0.24 + rand() * (row === 0 ? 0.14 : 0.61));
      items.push({
        x,
        z,
        r,
        h: indoor && !row ? h * 0.58 : h,
        t: rand() * 6.28,
      });
    }
  // Optional technical lines above and below the forgiving central lane.
  for (let side of [-1, 1])
    for (let cx of indoor ? [-3.5, 0.1, 3.4] : [-11, -4, 3, 12]) {
      for (let j = -3; j <= 3; j++)
        for (let row = 0; row < 3; row++) {
          const size = indoor ? 0.52 : 1;
          const x = cx + size * (j * 0.39 + rand() * 0.14);
          const z =
            (indoor ? -4.5 : 0) +
            side * size * (1.08 + row * 0.38 + rand() * 0.1);
          const r = size * (0.25 + 0.19 * rand()),
            h = r * (0.58 + rand() * 0.51) * (1.1 - 0.12 * Math.abs(j));
          items.push({ x, z, r, h, t: rand() * 6.28, hard: true });
        }
    }
  return items;
}
// Piecewise planar faces with an offset seam and a flattened crown.
export function rockTop(o, x, z) {
  let u = (x - o.x) / o.r,
    v = (z - o.z) / o.r;
  const a = u * o.c - v * o.s,
    b = u * o.s + v * o.c;
  u = a;
  v = b;
  return (
    o.y +
    o.h *
      (1 -
        Math.max(
          0,
          (Math.max(
            Math.abs(u),
            Math.abs(v) * 1.16,
            (Math.abs(u) + Math.abs(v) * 1.16) * 0.715,
          ) -
            o.crown) /
            (1 - o.crown),
        ))
  );
}
export function stoneField(indoor, layout, base) {
  let items = stones(indoor, layout),
    grid = new Map();
  for (let o of items) {
    o.c = Math.cos(o.t);
    o.s = Math.sin(o.t);
    o.crown = 0.19 + 0.21 * Math.abs(o.s);
    o.y = base(o.x, o.z);
    if (o.hard) o.y += o.r * 0.16;
    for (
      let j = Math.floor(o.x - 1.12 * o.r);
      j <= Math.floor(o.x + 1.12 * o.r);
      j++
    )
      for (
        let k = Math.floor(o.z - 1.12 * o.r);
        k <= Math.floor(o.z + 1.12 * o.r);
        k++
      ) {
        let id = j * 100 + k;
        if (!grid.has(id)) grid.set(id, []);
        grid.get(id).push(o);
      }
  }
  function surface(x, z, floor) {
    let list = grid.get(Math.floor(x) * 100 + Math.floor(z));
    if (!list) return floor;
    for (let o of list)
      if (Math.abs(x - o.x) < 1.12 * o.r && Math.abs(z - o.z) < 1.12 * o.r) {
        const y = rockTop(o, x, z);
        if (y >= o.y) floor = Math.max(floor, y);
      }
    return floor;
  }
  return { items, surface };
}
