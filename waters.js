import * as T from "three";
// Waterline rectangles, in metres. The same edges drive route generation,
// bank contact, the operator's footing and the minimap.
const hall = [21, 0, 8, 6.6, [-12.22, 30, -6.86, 6.86], "Test tank"];
const campus = [-78, 9, 8, 60, [-112, 20, -52, 71], "Chapel river"];
const ridge = [0, 93, 72, 10, [-120, 120, -107, 107], "Mesa reservoir"];
const depot = [-50, 0, 11, 21, [-62, 39, -23, 23], "Flooded bay"];
// Rock islands in the reservoir: x, z, radius. They are what the weave goes round.
const rocks = { 7: [[-36, 88.6, 1.5], [-12, 88.6, 1.5], [12, 88.6, 1.5], [36, 88.6, 1.5]] };
// Fast run along the far bank, then weave back between the islands.
const weave = [
  [-20, 100], [5, 100.2], [30, 99.6], [48, 100], [57, 98.4], [61, 94.2], [57.5, 89.6], [49, 86.4],
  [42.5, 87.6], [36, 92.6], [30, 91.6], [24, 88.6], [18, 85.8], [12, 84.8], [6, 85.8], [0, 88.6], [-6, 91.6], [-12, 92.6], [-18, 91.6], [-24, 88.6], [-30, 85.8], [-36, 84.8], [-42, 86.2],
  [-49, 89.2], [-56, 90], [-60.5, 93.6], [-57.5, 98], [-48, 100],
];
const weaveShort = [...weave.slice(1, 16), [-5, 93.4], [-3, 98.4]];
export function basinFor(layout) {
  const data = [hall, campus, campus, ridge, depot][layout - 4];
  if (!data) return null;
  const [x, z, a, b, bounds, name] = data;
  const islands = rocks[layout] || [];
  const bank = (X, Z) => {
    let d = Math.max(Math.abs(X - x) - a, Math.abs(Z - z) - b);
    for (const [i, j, r] of islands) d = Math.max(d, r - Math.hypot(X - i, Z - j));
    return d;
  };
  const stand =
    layout === 4 ? [11.6, 0] : layout === 7 ? [0, 81] : [x + a + 1.4, z];
  return { x, z, a, b, bounds, bank, stand, name, islands, path: layout === 7 ? weave : null };
}
export function circuit({ x, z, a, b, path }, track) {
  if (path) return track === 2 ? weaveShort : path;
  const wide = a > b,
    r = Math.min(a, b) * 0.56,
    run =
      Math.max(a, b) *
        (track === 2 ? (a === 8 && b < 10 ? 0.68 : 0.44) : 0.85) -
      r;
  const pts = [];
  for (const d of [1, -1]) {
    for (let i = 0; i <= 8; i++) {
      const t = (i * Math.PI) / 8,
        u = d * (run + r * Math.sin(t)),
        v = d * r * Math.cos(t);
      pts.push(wide ? [x + u, z + v] : [x + v, z + u]);
    }
  }
  pts.unshift(wide ? [x, z + r] : [x + r, z]);
  return pts;
}
export function waterDetails(scene, pool, boat, gates) {
  const { x, z, a, b } = pool;
  const edge = new T.MeshStandardMaterial({ color: 0xb9ad95 });
  for (const d of [-1, 1]) {
    for (const [X, Z, W, D] of [
      [x + d * (a + 0.51), z, 1, b * 2 + 2],
      [x, z + d * (b + 0.51), a * 2, 1],
    ]) {
      const bank = new T.Mesh(new T.BoxGeometry(W, 0.34, D), edge);
      bank.position.set(X, -0.17, Z);
      bank.receiveShadow = true;
      scene.add(bank);
    }
  }
  if (x === -78) {
    const apron = new T.Mesh(new T.BoxGeometry(26, 0.45, 124), edge);
    apron.position.set(-100, -0.226, 9);
    apron.receiveShadow = true;
    scene.add(apron);
    for (const side of [-1, 1]) {
      const end = new T.Mesh(new T.BoxGeometry(18, 0.4, 1), edge);
      end.position.set(-78, -0.2, side < 0 ? -51.5 : 70);
      scene.add(end);
    }
  }
  const boulder = new T.MeshStandardMaterial({ color: 0x9a6a50, roughness: 0.95, flatShading: true });
  for (const [i, [X, Z, r]] of pool.islands.entries()) {
    for (let k = 0; k < 6; k++) {
      const rock = new T.Mesh(new T.IcosahedronGeometry(1, 0), boulder),
        a = k * 1.05 + i;
      rock.position.set(X + (k ? Math.cos(a) * r * 0.6 : 0), 0, Z + (k ? Math.sin(a) * r * 0.6 : 0));
      rock.scale.set(r * (k ? 0.42 : 0.72), r * (k ? 0.2 + 0.05 * (k % 3) : 0.46), r * (k ? 0.4 : 0.68));
      rock.rotation.y = a * 2.3;
      rock.castShadow = rock.receiveShadow = true;
      scene.add(rock);
    }
  }
  if (!boat) return;
  const buoy = new T.CylinderGeometry(0.066, 0.13, 0.21, 10);
  for (const [i, g] of gates.entries()) {
    let m = new T.MeshStandardMaterial({ color: i ? 0xff6821 : 0xf9ffcb });
    for (const side of [-1, 1]) {
      const o = new T.Mesh(buoy, m);
      o.position
        .copy(g.p)
        .addScaledVector(g.r, side * (a === 8 && b < 10 ? 1.55 : 1.75));
      o.position.y = 0.077;
      scene.add(o);
    }
  }
}
export function planingSpeed(p, ballast = 0) {
  const radius = p.radius || 0.079 * p.scale;
  const tread = p.track * (p.k === 1 ? 0.122 : 0.22);
  return (
    14 *
    Math.sqrt((p.mass * (1 + ballast / 100) * 0.00165) / (radius * tread)) *
    (p.rwd ? 1.14 : 1)
  );
}
export function wetDistance(w, x, z, shore) {
  if (w.river) return w.river(x, z);
  if (w.basin) return w.basin.bank(x, z);
  const m = w.extent || 1;
  return w.layout < 4 && (w.boat || x > 69 * m)
    ? m * shore(x / m - (w.boat ? 0 : 160), z / m, w.layout)
    : Infinity;
}
