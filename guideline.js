import * as T from "three";
import { ground } from "./terrain";
// Suggested gate-to-gate route. Each strip samples both edges independently.
export function guidance(w, curve) {
  const group = new T.Group(),
    n = Math.max(360, Math.ceil(curve.getLength() / 0.19));
  const points = curve.getSpacedPoints(n);
  const size = w.meeting
    ? 0.038
    : w.indoor && !w.boat
      ? 0.029
      : Math.min(0.14, w.width * 0.077);
  for (const [span, alpha] of [
    [3.7, 0.14],
    [1.85, 0.26],
    [1, 0.85],
  ]) {
    let pos = [],
      idx = [];
    for (let i = 0; i <= n; i++) {
      const p = points[i],
        v = points[(i + 1) % n]
          .clone()
          .sub(points[(i + n - 1) % n])
          .normalize();
      for (const d of [-span, span]) {
        let x = p.x - d * v.z * size,
          z = p.z + d * v.x * size;
        pos.push(
          x,
          (w.boat ? 0 : ground(w, x, z, true)) + (w.meeting ? 0.019 : 0.032),
          z,
        );
      }
      let k = 2 * i;
      if (i < n) idx.push(k, k + 1, k + 2, k + 2, k + 1, k + 3);
    }
    let geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    const o = new T.Mesh(
      geo,
      new T.MeshBasicMaterial({
        color: span === 1 ? 0xa5ffeb : 0x00eaca,
        transparent: true,
        opacity: alpha,
        depthWrite: false,
        side: T.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      }),
    );
    o.renderOrder = 3 + group.children.length;
    group.add(o);
  }
  w.scene.add(group);
  return group;
}
