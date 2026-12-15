import * as T from "three";
import assert from "node:assert/strict";
import { models, selectModel, setupModel } from "./catalog";
import { showroom } from "./showcase";
import { makeCurbs } from "./curbs";
import { courseData } from "./route";
import { sites } from "./sites";
import { ground } from "./terrain";
const tex = new T.Texture();
let count = 0;
for (const [i, m] of models.entries()) {
  if (m.k === 3) continue;
  const cfg = { layout: 0 };
  selectModel(cfg, m.id);
  const p = setupModel(cfg, m);
  const display = showroom(p, i, 0x0055ee, () => [tex, tex], tex, tex);
  const renderer = {
    render(scene, camera) {
      scene.updateMatrixWorld();
      const car = scene.children.find((c) => c.isGroup);
      const bbox = new T.Box3().setFromObject(car, true);
      assert(Math.abs(bbox.min.y) < 1e-5, m.name);
      for (const pivot of car.children.slice(1)) {
        const y = new T.Box3().setFromObject(pivot, true).min.y;
        assert(Math.abs(y) < 0.001, m.name + " tire " + y);
      }
      camera.updateMatrixWorld();
      for (const x of [bbox.min.x, bbox.max.x])
        for (const y of [bbox.min.y, bbox.max.y])
          for (const z of [bbox.min.z, bbox.max.z]) {
            const ndc = new T.Vector3(x, y, z).project(camera);
            assert(
              Math.abs(ndc.x) < 1.02 && Math.abs(ndc.y) < 1.02,
              m.name + " " + ndc.x + " " + ndc.y,
            );
          }
    },
  };
  for (const aspect of [16 / 9, 4 / 3, 9 / 16, 21 / 9])
    display.render(renderer, aspect, 0, 0, new T.Color());
  display.dispose();
  count++;
}
console.log("Vehicle previews", count);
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
