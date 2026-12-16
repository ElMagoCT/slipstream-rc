import * as T from "three";
import { model } from "./models";
import { fleet } from "./fleet";

export function stockPaint(m) {
  return (
    m.car?.color ||
    (m.k === 3 && fleet[m.hull]?.length
      ? fleet[m.hull].color
      : ["#ff5117", "#b5e522", "#d7a45e", "#00bcea"][m.k])
  );
}
export function photo(m, color) {
  const family = m.id.startsWith("sim") ? "sim" + m.k : m.id;
  if (m.id === "car0" && color === "#1548df") return "preview-club.webp";
  return color === stockPaint(m) ? "preview-" + family + ".webp" : null;
}

// Shared by the offline thumbnail generator and the interactive paint viewer.
// This scene contains just one chassis and lights. It has no dependency on a map.
export function studio(
  width = 720,
  renderer = new T.WebGLRenderer({ antialias: true, alpha: true }),
) {
  renderer.setSize(width, (width * 9) / 16);
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 0.5625, -0.5625, 0.01, 15);
  const light = (c, i, x, y, z) => {
    const l = new T.DirectionalLight(c, i);
    l.position.set(x, y, z);
    scene.add(l);
  };
  scene.add(new T.HemisphereLight(0xf0f7ff, 0x897f77, 1.66));
  light(0xfff3d8, 2.6, -3, 5, -4);
  light(0xb4d9ff, 3.1, 2, 2, 4);
  light(0xffffff, 0.88, 3, 0.3, -3);
  let current,
    car,
    bounds = new T.Box3();
  const drop = () => {
    if (!car) return;
    scene.remove(car.root);
    const materials = new Set();
    car.root.traverse((o) => {
      o.geometry?.dispose();
      if (o.material) materials.add(o.material);
    });
    for (const m of materials) m.dispose();
  };
  function render(m, p, color, angle = 0) {
    if (current !== m) {
      drop();
      current = m;
      car = model(p.boat, color, p.k, p);
      for (const { pivot, wheel } of car.wheels) {
        pivot.position.y = 0;
        pivot.position.y = -bounds.setFromObject(wheel, true).min.y;
      }
      bounds.setFromObject(car.root, true);
      const center = bounds.getCenter(new T.Vector3());
      car.root.position.copy(center).negate();
      scene.add(car.root);
    }
    car.paint.color.set(color);
    const a = angle + 1.04;
    camera.position.set(
      -4 * Math.sin(a),
      p.boat ? 1.98 : 1.32,
      -4 * Math.cos(a),
    );
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
    if (angle === 0) {
      // Fit the projected mesh itself so spoilers and antennas remain visible.
      let rect = new T.Box3(),
        v = new T.Vector3();
      car.root.updateMatrixWorld(true);
      car.root.traverse((o) => {
        if (!o.geometry) return;
        const points = o.geometry.attributes.position;
        for (let i = 0; i < points.count; i++)
          rect.expandByPoint(
            v
              .fromBufferAttribute(points, i)
              .applyMatrix4(o.matrixWorld)
              .applyMatrix4(camera.matrixWorldInverse),
          );
      });
      const size = rect.getSize(new T.Vector3());
      camera.zoom = Math.min(1.9 / size.x, 1.05 / size.y);
      const mid = rect.getCenter(new T.Vector3());
      camera.translateX(mid.x);
      camera.translateY(mid.y);
    } else {
      const size = bounds.getSize(new T.Vector3());
      camera.zoom = Math.min(
        1.88 / Math.hypot(size.x, size.z),
        1.04 / (size.y + 0.29 * size.z),
      );
    }
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    return renderer.domElement;
  }
  return {
    render,
    dispose() {
      drop();
      renderer.dispose();
    },
  };
}
