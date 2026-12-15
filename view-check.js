import { Vector3, PerspectiveCamera } from "three";
import { positionDriver, driverView, moveDriver } from "./driver";
import { spec } from "./terrain";
import { vehicle } from "./vehicles";
import { courseData } from "./route";
import { sites, siteObjects } from "./sites";
import { reset } from "./sim";
import assert from "node:assert/strict";
for (let layout = 0; layout < 9; layout++)
  for (let boat of layout < 4 ? [false, true] : [false]) {
    const site = sites[layout],
      extent = site?.extent || [1, 1, 1.75, 2.4, 1][layout],
      indoor = layout === 4;
    let w = {
      layout,
      extent,
      indoor,
      site,
      boat,
      jumps: [],
      objects: siteObjects(layout),
      relief: !boat && layout < 4,
      spec: boat ? spec(3, 1, 1) : vehicle(spec(0, 1, 1), true),
      ...courseData(boat, layout, extent, indoor),
    };
    const s = reset(w),
      op = positionDriver(w, s, false),
      avatar = { root: {}, pose: () => {} };
    const eye = new Vector3(),
      look = new Vector3(s.x, s.height, s.z),
      target = look.clone();
    let fov = driverView(
      op,
      avatar,
      w,
      s,
      eye,
      look,
      1,
      16 / 9,
      { cam: 4, timed: false },
      [0, 0],
    );
    let cam = new PerspectiveCamera(fov, 16 / 9, 0.018, 600);
    cam.position.copy(eye);
    cam.lookAt(look);
    cam.updateMatrixWorld();
    let foot = op.feet.clone().project(cam),
      head = op.feet
        .clone()
        .add(new Vector3(0, 1.77, 0))
        .project(cam),
      car = target.project(cam);
    console.log(
      layout,
      boat ? "water" : "land",
      avatar.root.visible,
      ...[foot.x, foot.y, head.x, head.y, car.x, car.y].map(
        (x) => +x.toFixed(2),
      ),
    );
    assert(
      avatar.root.visible && Math.abs(head.y) < 0.96 && Math.abs(foot.y) < 0.96,
    );
    assert(Math.abs(car.x) < 0.95 && Math.abs(car.y) < 0.95);
    let from = op.feet.clone();
    for (let i = 0; i < 60; i++) moveDriver(op, w, s, 1, 0, 1 / 60, false);
    assert(from.distanceTo(op.feet) > 0.08);
  }
