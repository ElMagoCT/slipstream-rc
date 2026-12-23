import { addSeason, seasonStyle } from "./seasons";
import { guidance } from "./guideline";
import { waterDetails } from "./waters";
import { shore as lakeBank } from "./terrain";
import { makeCurbs, drawCurbs } from "./curbs";
import { riverScene } from "./river";

import { makeDriver, dock } from "./driver";
import { sites, elevation } from "./sites";
import { buildScenery } from "./scenery";
import { courseData } from "./route";
import { hall, boulders } from "./hall";
import { indoorFloor, stoneField } from "./courses";
import { trail } from "./terrain";
import { water } from "./water";
import { effects } from "./effects";
import * as T from "three";
import { model, batch } from "./models";
// Photos decode off the main thread. ready() waits for them, compiles every
// shader and uploads every texture, so driving never starts inside a stall.
const pending = new Set();
const tex = (n) => {
  const t = new T.Texture(),
    img = new Image();
  img.src = n + ".jpg";
  const job = img
    .decode()
    .catch(() => {})
    .then(() => {
      if (img.width) {
        t.image = img;
        t.needsUpdate = true;
      }
      pending.delete(job);
    });
  pending.add(job);
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 8;
  return t;
};

import { park } from "./park";
let skies = [],
  envs = [];
function skyFor(layout) {
  let n = [
    "alps_field",
    "lakeside_sunrise",
    "drackenstein_quarry",
    "radkow_lake",
  ][layout];
  if (!skies[layout]) {
    skies[layout] = tex(n + "8");
    envs[layout] = tex(n + "Env");
    envs[layout].mapping = T.EquirectangularReflectionMapping;
  }
  return [skies[layout], envs[layout]];
}
let gravel,
  grass,
  resolution = 1;
const V = T.Vector3;
export const camera = new T.PerspectiveCamera(55, 1, 0.018, 600);
export let renderer;
function initRenderer() {
  if (renderer) return;
  renderer = new T.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance",
  });
  document.body.prepend(renderer.domElement);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.toneMapping = T.NeutralToneMapping;
  renderer.toneMappingExposure = 1.12;
  gravel = tex("gravel");
  grass = tex("grass");
  grass.repeat.set(36, 36);
  resize(resolution);
}
export async function ready(world) {
  await Promise.all([...pending]);
  const hidden = [];
  // Compile things that only appear later, such as the ghost and target.
  world.scene.traverse((o) => {
    if (!o.visible) {
      hidden.push(o);
      o.visible = true;
    }
  });
  try {
    await Promise.race([
      renderer.compileAsync(world.scene, camera),
      new Promise((r) => setTimeout(r, 6000)),
    ]);
  } finally {
    for (const o of hidden) o.visible = false;
  }
}
// Start decoding the sky for a map while the person is still in the menu.
export function preload(layout) {
  if (layout < 0) return;
  skyFor(
    layout === 10 ? 1 : layout === 9 ? 3 : sites[layout] ? sites[layout].sky : layout === 4 ? 0 : layout,
  );
}
export function resize(res) {
  resolution = res;
  if (!renderer) return;
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75) * res);
  renderer.setSize(innerWidth, innerHeight);
}
// Crossfade rotated texture samples using slow, non-aligned phase changes.
function weathered(params) {
  const mat = new T.MeshStandardMaterial(params);
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_fragment>",
      `
    vec2 coordA=vMapUv;
    vec2 coordB=mat2(.74,.67,-.67,.74)*coordA*1.37;
    float weight=.49+.25*sin(coordB.x*2.9)+.23*cos(coordA.y*3.14+sin(coordA.x));
    diffuseColor*=mix(texture2D(map,coordA+.073*sin(coordB)),texture2D(map,coordB+.11*cos(coordA)),weight);
  `,
    );
  };
  return mat;
}
export function build(
  boat,
  layout,
  color,
  spec,
  track = 0,
  season = "original",
) {
  initRenderer();
  const style = seasonStyle(layout, season);
  const site = sites[layout],
    indoor = layout === 4,
    extent = layout >= 9 ? 1.28 : site?.extent || [1, 1, 1.75, 2.4, 1][layout];
  const relief = !indoor && !site && !boat && layout < 9;
  let ramps = new T.Group(),
    jumps = [];
  let scene = new T.Scene(),
    [sky, light] = skyFor(
      layout === 10
        ? 1
        : layout === 9
          ? 3
          : site
            ? site.sky
            : indoor
              ? 0
              : layout,
    );
  scene.environment = light;
  let globe = new T.Mesh(
    new T.SphereGeometry(450, 128, 64),
    new T.MeshBasicMaterial({
      map: sky,
      side: T.BackSide,
      fog: false,
      toneMapped: false,
      depthWrite: false,
    }),
  );
  globe.scale.x = -1;
  globe.renderOrder = -10;
  if (!indoor && layout !== 8 && layout !== 5 && layout !== 6) scene.add(globe);
  scene.environmentIntensity = 0.72;
  scene.fog = new T.FogExp2(boat ? 0x9aafba : 0xc0cddd, 0.0055 / extent);
  let sun = new T.DirectionalLight(boat && layout ? 0xffcf92 : 0xfff1d6, 3.1);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, {
    near: 0.1,
    far: 40,
    left: -7,
    right: 7,
    top: 7,
    bottom: -7,
  });
  sun.shadow.normalBias = 0.001;
  sun.shadow.bias = -0.00012;
  scene.add(sun, sun.target, new T.HemisphereLight(0xddeaff, 0xb98a62, 0.5));
  let car = model(boat, color, spec.k, spec),
    ghost = model(boat, 0x57ffff, spec.k, spec);
  car.root.scale.setScalar(spec.scale);
  ghost.root.scale.setScalar(spec.scale);
  scene.add(car.root, ghost.root);
  let gm = new T.MeshBasicMaterial({
    color: 0x7cffff,
    transparent: true,
    opacity: 0.23,
    depthWrite: false,
  });
  ghost.root.traverse((o) => {
    if (o.isMesh) {
      o.material = gm;
      o.castShadow = false;
    }
  });
  ghost.root.visible = false;
  const avatar = makeDriver(scene);
  const { curve, road, gates, width, meeting, river, basin, link } = courseData(
    boat,
    layout,
    extent,
    indoor,
    track,
  );
  const dry =
    boat && basin
      ? courseData(false, layout, extent, indoor, layout === 5 ? 4 : 0)
      : null;
  const pier = boat && !basin && !river ? dock(scene, gates[0].p) : null;
  let stones =
    river || boat || site
      ? null
      : stoneField(
          indoor,
          layout,
          indoor
            ? indoorFloor
            : (x, z) => trail(x / extent, z / extent, layout),
        );
  if (stones) boulders(scene, stones);
  let decor = new T.Group();
  scene.add(decor);
  function mesh(g, m, p = decor) {
    let o = new T.Mesh(g, m);
    p.add(o);
    return o;
  }
  const material = (color) => new T.MeshStandardMaterial({ color }),
    orange = material(0xff5816),
    white = material(0xffffff),
    black = material(0x202125),
    gold = new T.MeshBasicMaterial({ color: 0xffcc41 });
  let time = { value: 0 },
    chop = { value: 0.2 },
    surface = null;
  if (basin || (!indoor && !site)) {
    const half = 92 * extent,
      cx = boat || river ? 0 : 160 * extent;
    surface = water({
      area: basin
        ? [basin.x - basin.a, basin.x + basin.a, basin.z - basin.b, basin.z + basin.b]
        : [cx - half, cx + half, -half, half],
      level: basin ? 0.006 : 0,
      time,
      chop,
      season: style.season,
      floor: basin ? 0.0035 : null,
      fine: boat || !!river,
    });
    if (basin) {
      waterDetails(scene, basin, boat, gates);
    }
    scene.add(surface);
  }
  let objects = [];
  if (river) {
    riverScene(scene, grass, gravel, gates, width, boat, river, style);
    scene.fog.density = 0.012;
  } else if (site) {
    grass.repeat.set(1, 1);
    objects = buildScenery(
      scene,
      layout,
      dry || { gates, road, width, meeting, link },
      gravel,
      grass,
      style,
    );
    if (layout === 8) {
      sun.intensity = 0.65;
      scene.environmentIntensity = 0.35;
    }
    if (layout === 5 || layout === 6) {
      sun.color.setHex(0xffdfae);
      scene.fog.density = 0.0045;
    }
  } else if (indoor)
    hall(
      scene,
      dry?.road || road,
      dry?.gates || gates,
      dry?.width || width,
      gravel,
    );
  else {
    let environment = new T.Group();
    scene.add(environment);
    environment.scale.set(extent, 1, extent);
    park(environment, boat, layout, ramps, jumps, gravel, grass, style);
    for (let j of jumps) {
      j.x *= extent;
      j.z *= extent;
      j.len *= extent;
      j.width *= extent;
    }
    grass.repeat.set(36 * extent, 36 * extent);
    if (!boat) {
      let ground = mesh(
        new T.PlaneGeometry(166 * extent, 206 * extent, 320, 396),
        weathered({
          map: grass,
          color: style.snow ? 0xe9f3ff : style.lawn || 0xb0a66b,
        }),
        scene,
      );
      if (style.snow) {
        ground.material.onBeforeCompile = (s) => {
          s.fragmentShader = s.fragmentShader.replace(
            "#include <map_fragment>",
            "#include <map_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.86,.97),.84);",
          );
        };
      }
      ground.geometry.rotateX(-Math.PI / 2);
      const grade = (x, z) =>
        x > 71 * extent
          ? Math.min(
              0,
              lakeBank(x / extent - 160, z / extent, layout) * 0.22 * extent,
            ) - 0.01
          : elevation(layout, x, z, extent);
      const warp = (o) => {
        const p = o.geometry.attributes.position;
        for (let i = 0; i < p.count; i++)
          p.setY(i, p.getY(i) + grade(p.getX(i), p.getZ(i)));
        p.needsUpdate = true;
        o.geometry.computeVertexNormals();
      };
      warp(ground);
      for (let ramp of ramps.children) {
        ramp.updateMatrix();
        const inv = ramp.matrix.clone().invert();
        for (let o of ramp.children) {
          let p = o.geometry.attributes.position;
          for (let i = 0; i < p.count; i++) {
            let a = new V().fromBufferAttribute(p, i).applyMatrix4(ramp.matrix);
            a.y += grade(a.x * extent, a.z * extent);
            a.applyMatrix4(inv);
            p.setXYZ(i, a.x, a.y, a.z);
          }
          o.geometry.computeVertexNormals();
        }
      }
      ground.position.y = -0.009;
      ground.receiveShadow = true;
      let verts = [],
        uv = [],
        idx = [];
      for (let i = 0; i <= 360; i++) {
        let { p, r } = road[i % 360];
        for (let c = 0; c <= 12; c++) {
          let s = c / 6 - 1;
          let q = p
            .clone()
            .addScaledVector(r, s * (width + 0.22 + 0.045 * Math.sin(i * 2)));
          verts.push(q.x, grade(q.x, q.z) + 0.004, q.z);
          uv.push(s * 1.23, (i * curve.getLength()) / 720);
        }
        if (i)
          for (let j = 0; j < 12; j++) {
            let k = i * 13 + j;
            idx.push(k - 13, k - 12, k, k, k - 12, k + 1);
          }
        if (i % 2 == 0)
          for (let s of [-1, 1]) {
            let l = road[(i + 2) % 360],
              a = p.clone().addScaledVector(r, s * width),
              b = l.p.clone().addScaledVector(l.r, s * width),
              o = mesh(
                new T.BoxGeometry(0.092, 0.033, a.distanceTo(b) + 0.012),
                i % 8 < 4 ? white : orange,
              );
            o.position.lerpVectors(a, b, 0.5);
            o.lookAt(b);
          }
      }
      let geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
      geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      mesh(
        geo,
        weathered({
          map: gravel,
          color: 0xe6bd99,
          side: T.DoubleSide,
        }),
        scene,
      ).receiveShadow = true;
      for (let i = 0; i < 20; i++)
        for (let j = 0; j < 2; j++) {
          let o = mesh(
            new T.BoxGeometry(0.351, 0.003, 0.2),
            (i + j) % 2 ? black : white,
          );
          o.position
            .copy(gates[0].p)
            .addScaledVector(gates[0].r, (i - 9.5) * 0.35)
            .addScaledVector(gates[0].d, -j * 0.2);
          o.rotation.y = gates[0].a;
        }
    }
    for (let [i, g] of gates.entries())
      for (let s of [-1, 1]) {
        let p = g.p.clone().addScaledVector(g.r, width * s);
        function post(r, b, h, y, m) {
          let o = mesh(new T.CylinderGeometry(r, b, h, 16), m);
          o.position.copy(p);
          o.position.y = y;
        }
        if (boat) {
          post(0.14, 0.22, 0.4, 0.15, orange);
          post(0.164, 0.18, 0.09, 0.18, white);
          post(0.07, 0.14, 0.12, 0.41, orange);
        } else {
          post(0.019, 0.024, 0.92, 0.46, black);
          post(0.028, 0.028, 0.18, 0.19, white);
          let o = mesh(
            new T.BoxGeometry(0.014, 0.49, 0.19),
            i ? orange : black,
          );
          o.position.copy(p).addScaledVector(g.r, s * 0.1);
          o.position.y = 0.69;
          o.rotation.y = g.a + Math.PI / 2;
        }
      }
    batch(decor);
    if (relief) {
      for (let o of decor.children) {
        let p = o.geometry.attributes.position;
        for (let i = 0; i < p.count; i++)
          p.setY(
            i,
            p.getY(i) + elevation(layout, p.getX(i), p.getZ(i), extent),
          );
        o.geometry.computeVertexNormals();
      }
    }
  }
  let target = new T.Group();
  scene.add(target);
  for (let s of [-1, 1]) {
    let o = mesh(new T.BoxGeometry(0.055, 0.25, 0.055), gold, target);
    o.position.x = s * 0.074;
    o.rotation.z = -s * 0.72;
  }
  target.scale.setScalar(indoor ? 0.64 : layout === 6 ? 1.25 : 2.5);
  const fx = effects(scene, style.snow);
  function dispose() {
    let materials = new Set();
    scene.traverse((o) => {
      if (o.isReflector) {
        o.field.dispose();
        o.dispose();
      }
      o.geometry?.dispose();
      if (o.material?.map?.isCanvasTexture) o.material.map.dispose();
      if (o.material) materials.add(o.material);
      o.shadow?.dispose();
      if (o.isInstancedMesh) o.dispose();
    });
    materials.forEach((m) => m.dispose());
  }
  const world = {
    spec,
    avatar,
    pier,
    site,
    relief,
    objects,
    extent,
    indoor,
    stones,
    boat,
    layout,
    globe,
    decor,
    jumps,
    ramps,
    scene,
    car,
    ghost,
    sun,
    time,
    chop,
    gates,
    road,
    width,
    target,
    fx,
    river,
    basin,
    meeting,
    link,
    surface,
    curve,

    dispose,
  };
  world.curbs = makeCurbs(world);
  drawCurbs(world, scene);
  world.guide = guidance(world, curve);
  world.season = style.season;
  world.drift = addSeason(world, style);
  return world;
}
