import { Vector3, PerspectiveCamera } from "three";
import { positionDriver, driverView, moveDriver } from "./driver";
import { ground, spec } from "./terrain";
import { vehicle } from "./vehicles";
import { courseData } from "./route";
import { resolveContact, sites, siteObjects } from "./sites";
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
    const fp = { cam: 5, fov: 59, timed: false };
    assert(op.rise > 0);
    for (const aspect of [9 / 16, 16 / 9, 21 / 9]) {
      function frame(distance, zoom = 1, settings = fp) {
        const state = { ...s, x: s.x + distance, v: distance ? 18 : 0 };
        const target = new Vector3(state.x, state.height, state.z);
        look.copy(target);
        const lens = driverView(
          op,
          avatar,
          w,
          state,
          eye,
          look,
          zoom,
          aspect,
          settings,
          [0, 0],
        );
        assert(!avatar.root.visible);
        assert(Math.abs(eye.y - op.base.y - op.rise - 1.625) < 1e-6);
        const camera = new PerspectiveCamera(lens, aspect, 0.018, 600);
        camera.position.copy(eye);
        camera.lookAt(look);
        camera.updateMatrixWorld();
        target.project(camera);
        assert(
          Math.abs(target.x) < 0.5 && Math.abs(target.y) < 0.5 && target.z < 1,
        );
        return lens;
      }
      const start = frame(0);
      assert(frame(20) < start && frame(90) < frame(20));
      assert(frame(20, 1.4) < frame(20));
      assert.equal(frame(90, 1, { ...fp, fixedStand: true }), 59);
    }
    if (!boat)
      for (let j = 1; j < 25; j++) {
        let q = eye
          .clone()
          .lerp(new Vector3(s.x, s.height + 0.06, s.z), j / 25);
        assert(
          ground(w, q.x, q.z, false) < q.y,
          "blocked by terrain " + layout,
        );
        assert(
          !resolveContact(q, w, q.x + 0.01, q.z),
          "blocked by scenery " + layout,
        );
      }
    let from = op.feet.clone();
    for (let i = 0; i < 60; i++) moveDriver(op, w, s, 1, 0, 1 / 60, false);
    assert(from.distanceTo(op.feet) > 0.08);
  }
