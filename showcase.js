import * as T from "three";
import { model, batch } from "./models";

// Keep menu framing independent of the live vehicle, ramps and uneven terrain.
export function showroom(spec, index, color, skyFor, grass, gravel) {
  const scene = new T.Scene(),
    car = model(false, color, spec.k, spec);
  const style = spec.crawl ? 2 : (index + 1) % 4;
  const [sky, light] = skyFor(style);
  scene.environment = light;
  scene.environmentIntensity = 0.84;
  const globe = new T.Mesh(
    new T.SphereGeometry(230, 64, 42),
    new T.MeshBasicMaterial({ map: sky, fog: false, depthWrite: false }),
  );
  globe.scale.x = -1;
  globe.rotation.y = index * 1.83;
  globe.renderOrder = -10;
  scene.fog = new T.FogExp2(0xc1c9c5, 0.044);
  const sun = new T.DirectionalLight(0xffedd7, 2.12);
  sun.position.set(2.6, 4, -1.2);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -1.5,
    right: 1.5,
    top: 1.5,
    bottom: -1.5,
    near: 0.1,
    far: 12,
  });
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.0006;
  scene.add(
    globe,
    car.root,
    sun,
    new T.HemisphereLight(0xdceeff, 0x977856, 0.83),
  );
  const texture = style === 0 ? grass : gravel;
  const plane = new T.PlaneGeometry(110, 110);
  const uv = plane.attributes.uv;
  for (let i = 0; i < uv.count; i++)
    uv.setXY(
      i,
      (uv.getX(i) * 65) / texture.repeat.x,
      (uv.getY(i) * 65) / texture.repeat.y,
    );
  const floor = new T.Mesh(
    plane,
    new T.MeshStandardMaterial({
      map: texture,
      color: [0x8caa60, 0xb4aba2, 0xbd9170, 0x656e78][style],
    }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  car.root.scale.setScalar(spec.scale);
  car.root.rotation.y = 0.3 * Math.sin(index * 2.2);
  // Measure the actual meshes including tread blocks and scaled wheel widths.
  const bounds = new T.Box3();
  for (const { pivot, wheel } of car.wheels) {
    pivot.position.y = 0;
    pivot.updateWorldMatrix(true, true);
    pivot.position.y = -bounds.setFromObject(wheel, true).min.y / spec.scale;
  }
  car.root.position.y = -bounds.setFromObject(car.root, true).min.y;
  const size = bounds.getSize(new T.Vector3());
  const props = new T.Group();
  scene.add(props);
  const mats = [0xff591c, 0xf1e7cf, 0x34383d, 0x8b8077, 0x9d9384].map(
    (color) => new T.MeshStandardMaterial({ color }),
  );
  function place(g, m, x, y, z) {
    const o = new T.Mesh(g, mats[m]);
    o.position.set(x, y, z);
    props.add(o);
    return o;
  }
  for (let i = -9; i <= 9; i++) {
    let z = 2.1 - 0.26 * Math.cos(i * 1.87);
    if (style === 2) {
      const r = 0.21 + 0.18 * Math.sin(i * 3.45);
      const o = place(
        new T.DodecahedronGeometry(0.31 + r),
        3 + (i & 1),
        i * 0.63,
        r * 0.38,
        z,
      );
      o.rotation.set(i * 0.48, i * 0.6, 0.15);
      o.scale.y = 0.66;
    } else if (i % 3 === 0) {
      place(new T.BoxGeometry(0.28, 0.024, 0.28), 2, i * 0.77, 0.012, z);
      place(
        new T.CylinderGeometry(0.027, 0.11, 0.33, 16),
        0,
        i * 0.77,
        0.188,
        z,
      );
      place(
        new T.CylinderGeometry(0.05, 0.068, 0.067, 16),
        1,
        i * 0.77,
        0.24,
        z,
      );
    } else if (style === 3)
      place(new T.BoxGeometry(0.42, 0.004, 0.055), 1, i * 0.77, 0.002, z);
  }
  batch(props);
  const camera = new T.PerspectiveCamera(34, 1, 0.01, 350);
  const focus = new T.Vector3(0, size.y * 0.49, 0);
  const radius = 0.5 * Math.hypot(size.x, size.z);
  function render(renderer, aspect, elapsed, angle, tint) {
    car.paint.color.copy(tint);
    const a =
      angle + 2.24 + 0.12 * Math.sin(index) + 0.045 * Math.sin(elapsed * 0.36);
    const dist = Math.max(
      size.y * 3.55,
      radius * 3.42,
      (radius * (aspect < 1.12 ? 4.6 : 6.45)) / aspect,
    );
    camera.position.set(
      Math.sin(a) * dist,
      size.y * 0.56 + dist * 0.31,
      Math.cos(a) * dist,
    );
    camera.lookAt(focus);
    camera.aspect = aspect;
    camera.setViewOffset(
      1000,
      1000,
      aspect < 1.12 ? 0 : -191,
      aspect < 1.12 ? 174 : 0,
      1000,
      1000,
    );
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  function dispose() {
    const mats = new Set();
    scene.traverse((o) => {
      o.geometry?.dispose();
      if (o.material) mats.add(o.material);
      o.shadow?.dispose();
    });
    mats.forEach((m) => m.dispose());
  }
  return { render, dispose };
}
