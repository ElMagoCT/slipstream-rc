import * as T from "three";
import assert from "node:assert/strict";
import { models, selectModel, setupModel } from "./catalog";
import { studio, stockPaint, photo } from "./studio";
import { existsSync } from "node:fs";
import { makeCurbs } from "./curbs";
import { courseData } from "./route";
import { sites } from "./sites";
import { ground } from "./terrain";
let name;
const viewer = studio(896, {
  setSize() {},
  dispose() {},
  render(scene, camera) {
    scene.updateMatrixWorld(true);
    camera.updateMatrixWorld(true);
    const point = new T.Vector3();
    scene.traverse((o) => {
      if (!o.geometry) return;
      const vertices = o.geometry.attributes.position;
      for (let i = 0; i < vertices.count; i++) {
        point
          .fromBufferAttribute(vertices, i)
          .applyMatrix4(o.matrixWorld)
          .project(camera);
        assert(
          Math.abs(point.x) < 1 &&
            Math.abs(point.y) < 1 &&
            Math.abs(point.z) < 1,
          name + " clipped",
        );
      }
    });
    const car = scene.children.find((o) => o.isGroup);
    const floor = new T.Box3().setFromObject(car, true).min.y;
    for (const wheel of car.children.slice(1))
      assert(
        Math.abs(new T.Box3().setFromObject(wheel, true).min.y - floor) < 0.001,
        name + " wheel clearance",
      );
  },
});
for (const m of models) {
  name = m.name;
  const cfg = { layout: 5 };
  selectModel(cfg, m.id);
  assert(existsSync("docs/" + photo(m, stockPaint(m))), m.id);
  viewer.render(m, setupModel(cfg, m), stockPaint(m));
}
viewer.dispose();
console.log("Vehicle previews", models.length);
for (const layout of [0, 1, 2, 3, 5, 6, 8]) {
  const extent = [1, 1, 1.75, 2.4][layout] || 1;
  const w = {
    layout,
    extent,
    site: sites[layout],
    relief: layout < 4,
    jumps: [],
    ...courseData(false, layout, extent, false),
  };
  const curbs = makeCurbs(w);
  assert(curbs.items.length);
  const o = curbs.items[0],
    x = o.x + o.dx * o.len * 0.5,
    z = o.z + o.dz * o.len * 0.5;
  const dh = ground({ ...w, curbs }, x, z, true) - ground(w, x, z, true);
  assert(Math.abs(dh - o.height) < 0.0001);
  console.log("Curb", layout, curbs.items.length, dh.toFixed(3));
}
