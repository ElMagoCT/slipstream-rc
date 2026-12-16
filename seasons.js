import * as T from "three";
import { ground, shore } from "./terrain";
import { elevation, campusSurface } from "./sites";
import { meetingSurface, palms, lawnTrees } from "./meeting";
import { land } from "./river";

export const seasons = [
  "auto",
  "spring",
  "summer",
  "autumn",
  "winter",
  "original",
];
export function resolveSeason(choice, month = new Date().getMonth()) {
  if (!seasons.includes(choice) || choice === "auto")
    return ["winter", "spring", "summer", "autumn"][
      Math.floor(((month + 1) % 12) / 3)
    ];
  return choice;
}
export function seasonPicker(choice, pad) {
  const title = (s) => s[0].toUpperCase() + s.slice(1);
  return (
    '<label class="climate"><small>' +
    (pad ? "Y　" : "") +
    'Season</small><select id="season" aria-label="Season">' +
    seasons
      .map(
        (s) =>
          '<option value="' +
          s +
          '" ' +
          (choice === s ? "selected" : "") +
          ">" +
          title(s) +
          (s === "auto" ? " · " + title(resolveSeason(s)) : "") +
          "</option>",
      )
      .join("") +
    "</select></label>"
  );
}

const palettes = {
  spring: {
    light: 0xfff5da,
    fog: 0xcce2ee,
    sky: 0xf4fffe,
    lawn: 0x8abd47,
    leaf: [0x528b36, 0x689633, 0x85ad41, 0xa2be4d],
    colors: [0xffacc8, 0xfff3da, 0xffd35e, 0xb69cfb],
  },
  summer: {
    light: 0xffe3b7,
    fog: 0xabcfee,
    sky: 0xfff7e9,
    lawn: 0x9eae46,
    leaf: [0x294e2c, 0x38723a, 0x497931, 0x639536],
    colors: [0x06c9dc, 0xff603a, 0xffcd35, 0xfff2cb],
  },
  autumn: {
    light: 0xffc082,
    fog: 0xf6c797,
    sky: 0xffdfbf,
    lawn: 0xaf9245,
    leaf: [0x903c1c, 0xb6431b, 0xe27420, 0xf0ae30],
    colors: [0xca4526, 0xff8a28, 0xffcc40, 0x9c3622],
  },
  winter: {
    light: 0xe4eeff,
    fog: 0xcbdbe9,
    sky: 0xcbdcf1,
    lawn: 0x7e9957,
    leaf: [0x485537, 0x75733a, 0x98713a, 0xb7934a],
    colors: [0xffeab0, 0xee3333, 0x66e7ce, 0xffce6d],
  },
};
const tau = 2 * Math.PI;
const snowMaps = [0, 3, 9];
export function seasonStyle(layout, choice) {
  const season = resolveSeason(choice);
  return {
    ...palettes[season],
    season,
    snow: season === "winter" && snowMaps.includes(layout),
  };
}

// All scenery has its own repeatable random stream. No changes to physics,
// track geometry, object placement, gate order or the simulation random state.
export function addSeason(w, style) {
  const { scene, layout: l, extent: m, boat } = w;
  const { season, snow, colors } = style;
  if (season === "original") return;
  const spring = season === "spring",
    summer = season === "summer",
    fall = season === "autumn",
    winter = season === "winter";
  const campus = l === 5 || l === 6,
    inside = l === 4 || l === 8;
  const mountain = l === 7,
    park = l < 4;
  let seed = 48611 + 31 * (campus ? 5 : l);
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
  if (!inside) {
    w.sun.color.lerp(new T.Color(style.light), 0.85);
    w.sun.intensity *= snow ? 0.87 : summer ? 1.08 : fall ? 0.96 : 1;
    w.globe.material.color.set(style.sky);
    scene.fog.color.lerp(new T.Color(style.fog), 0.68);
    scene.fog.density *= snow ? 1.14 : summer ? 0.89 : 1;
    if (snow) {
      // Winter haze desaturates the distant photo. Blend meadow greens
      // toward frosted grass without bleaching the blue sky or lake.
      w.globe.material.onBeforeCompile = (s) => {
        s.fragmentShader = s.fragmentShader.replace(
          "#include <map_fragment>",
          `#include <map_fragment>
       vec3 rgb=diffuseColor.rgb;
       float luma=dot(rgb,vec3(.22,.66,.12));
       float field=smoothstep(.003,.065,rgb.g-rgb.b)*smoothstep(-.03,.035,rgb.g-rgb.r);
       vec3 cold=mix(vec3(luma)*vec3(.84,.94,1.07),rgb,.33);
       diffuseColor.rgb=mix(mix(cold,vec3(.62,.72,.82),field*.84),vec3(.67,.77,.87),.23);
       `,
        );
      };
    }
  }
  const group = new T.Group();
  group.name = "Season • " + season;
  scene.add(group);
  const clusters = new Map(),
    temp = new T.Object3D();
  function put(kind, color, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) {
    if (!clusters.has(kind)) clusters.set(kind, []);
    temp.position.set(x, y, z);
    temp.scale.set(sx, sy, sz);
    temp.rotation.set(rx, ry, rz, "YXZ");
    temp.updateMatrix();
    clusters.get(kind).push([temp.matrix.clone(), color]);
  }
  function cord(a, b) {
    const start = new T.Vector3(...a),
      end = new T.Vector3(...b),
      dist = start.distanceTo(end);
    const steps = Math.ceil(dist / (winter ? 0.31 : 0.68));
    let prev = start;
    for (let i = 1; i <= steps; i++) {
      const f = i / steps,
        q = start.clone().lerp(end, f);
      q.y -= Math.min(0.42, 0.07 * dist) * Math.sin(f * Math.PI);
      const v = q.clone().sub(prev),
        p = q.clone().lerp(prev, 0.5);
      const rotation = Math.atan2(-v.z, v.x);
      put(
        "box",
        0x354338,
        p.x,
        p.y,
        p.z,
        v.length() + 0.012,
        0.022,
        0.022,
        0,
        rotation,
        Math.atan2(v.y, Math.hypot(v.x, v.z)),
      );
      if (winter)
        put("light", colors[i % 4], p.x, p.y - 0.045, p.z, 0.067, 0.09, 0.067);
      else
        put(
          "flag",
          colors[i % 4],
          p.x,
          p.y - 0.174,
          p.z,
          0.225,
          0.36,
          0.225,
          0,
          rotation,
          Math.PI,
        );
      prev = q;
    }
  }
  if (campus) {
    for (const x of [-1.91, 1.91])
      for (let i = -5; i < 6; i++)
        cord([x, 4.37, (i - 0.5) * 4.4], [x, 4.37, (i + 0.5) * 4.4]);
    if (winter)
      for (const d of [-1, 1])
        for (let j = -4; j <= 5; j++) {
          const z = (j - 0.5) * 4.4,
            x = d * 1.96;
          for (let k = 0; k < 24; k++) {
            const a = (tau * k) / 24;
            put(
              "leaf",
              k % 2 ? 0x164828 : 0x297944,
              x,
              3.23 + 0.38 * Math.cos(a),
              z + 0.38 * Math.sin(a),
              0.108,
              0.122,
              0.122,
              a,
            );
            if (k % 3 === 0)
              put(
                "light",
                k % 2 ? 0xffda6a : 0xef2535,
                x + d * 0.092,
                3.23 + 0.38 * Math.cos(a),
                z + 0.38 * Math.sin(a),
                0.047,
                0.047,
                0.047,
              );
          }
          for (const side of [-1, 1]) {
            put(
              "leaf",
              0xda1825,
              x + d * 0.13,
              3.57,
              z + side * 0.128,
              0.086,
              0.122,
              0.182,
              side * 0.42,
            );
            put(
              "box",
              0xb81921,
              x + d * 0.1,
              3.415,
              z + side * 0.08,
              0.055,
              0.285,
              0.09,
              side * 0.35,
            );
          }
        }
    if (winter)
      for (const [x, z, height] of [...palms, ...lawnTrees]) {
        const palm = !height;
        for (let k = 0; k < 59; k++) {
          const a = k * 0.64,
            h = 0.67 + k * 0.057,
            r = palm
              ? 0.314
              : h < 1.1
                ? 0.558 - 0.108 * h
                : 0.44 - (0.18 * (h - 1.1)) / (height * 0.56 - 1.1);
          put(
            "light",
            k % 4 ? 0xffdb86 : 0xff6952,
            x + r * Math.cos(a),
            0.67 + k * 0.057,
            z + r * Math.sin(a),
            0.047,
            0.047,
            0.047,
          );
        }
      }
    // The river launch faces a row of palms along the west end of the lawn.
    for (const z of [-2, 6])
      for (let i = 0; i < 4; i++)
        cord([-66 + 7.25 * i, 4.4, z], [-58.75 + 7.25 * i, 4.4, z]);
  } else if (inside) {
    const hall = l === 4;
    const spans = hall
      ? [-12, -6, 0, 6, 12, 18, 24, 30]
      : [-59, -50, -41, -38, -23, -12, 0, 12, 23, 38];
    for (const x of spans) {
      const y = hall ? 5.3 : elevation(8, x, 0) + 4.55;
      const z = hall ? 9.5 : 21;
      for (let j = -z; j < z; j += z / 2) cord([x, y, j], [x, y, j + z / 2]);
    }
    for (const d of [-1, 1])
      for (let i = 0; i < (hall ? 14 : 30); i++) {
        let x = (hall ? -13 : -60) + i * (hall ? 3.1 : 3.3),
          z = d * (hall ? 9.72 : 23.7);
        put(
          "neon",
          colors[i % 4],
          x,
          hall ? 2.22 : elevation(8, x, z) + 2.8,
          z,
          hall ? 2.96 : 3.16,
          0.11,
          0.08,
        );
      }
  } else if (park) {
    // Match the boathouse and dock locations in park.js.
    const basin = boat ? 0 : 160;
    for (const z of [-13, 0, 13])
      cord(
        [(basin - 88.1) * m, 4, (z - 4.9) * m],
        [(basin - 88.1) * m, 4, (z + 4.9) * m],
      );
    if (!boat)
      for (let d of [-1, 1])
        for (let j = -70; j < 70; j += 10)
          cord([j * m, 1.02, 69.5 * m * d], [(j + 10) * m, 1.02, 69.5 * m * d]);
  }
  // Flower heads, grass and fallen leaves are placed in small irregular patches.
  // Keep markers, open water and asphalt clear.
  function spray(x, y, z, tint) {
    const a = rnd() * tau;
    if (fall || snow) {
      put(
        "leaf",
        snow ? 0xe8f1f5 : tint,
        x,
        y + 0.014,
        z,
        0.037 + rnd() * 0.04,
        0.006,
        0.022 + rnd() * 0.014,
        0.12,
        a,
        0.08,
      );
      return;
    }
    const h = 0.075 + rnd() * 0.125;
    put("box", 0x60833a, x, y + h * 0.5, z, 0.008, h, 0.008, 0, a, 0);
    put(
      "leaf",
      0x85a648,
      x + 0.018 * Math.cos(a),
      y + h * 0.6,
      z - 0.018 * Math.sin(a),
      0.045,
      0.009,
      0.017,
      0,
      a,
      0.44,
    );
    for (let k = 0; k < 5; k++) {
      let t = a + (k * tau) / 5;
      put(
        "leaf",
        tint,
        x + 0.023 * Math.cos(t),
        y + h,
        z - 0.023 * Math.sin(t),
        0.024,
        0.009,
        0.016,
        0,
        t,
        0.24,
      );
    }
    put("leaf", 0xffc343, x, y + h + 0.009, z, 0.015, 0.014, 0.015);
  }
  function patch(x, z, n, size, floor) {
    const tint = summer ? pick([0xffb62d, 0xffe669, 0xff7526]) : pick(colors);
    for (let i = 0; i < n; i++) {
      const r = Math.sqrt(rnd()) * size,
        a = rnd() * tau,
        X = x + r * Math.cos(a),
        Z = z + r * Math.sin(a),
        Y = floor(X, Z);
      if (Number.isFinite(Y)) spray(X, Y, Z, tint);
    }
  }
  if (campus) {
    const dry = { ...w, boat: false };
    const lawn = (x, z) =>
      meetingSurface(x, z, campusSurface(x, z)) === 0
        ? ground(dry, x, z, true)
        : null;
    for (let [x, z] of [
      ...palms,
      ...lawnTrees,
      [4, 5.4],
      [4, -5.4],
      [17, 14],
      [17, -14],
    ])
      patch(x, z, fall ? 110 : 48, fall ? 3.8 : 1.4, lawn);
    for (let z = -49; z < 48; z += 3) patch(-68.9, z, 20, 1, lawn);
    // Petals and leaf litter by the meeting start, kept flat on the concrete.
    if (spring || fall)
      for (let i = 0; i < 145; i++) {
        const x = -21 + 6 * rnd(),
          z = -15 + 3.4 * rnd();
        const h = ground(dry, x, z, true);
        put(
          "leaf",
          pick(colors),
          x,
          h + 0.009,
          z,
          spring ? 0.018 : 0.041,
          0.005,
          spring ? 0.012 : 0.022,
          0,
          rnd() * tau,
        );
      }
    if (fall)
      for (let i = 0; i < 45; i++)
        patch(-30 + rnd() * 16, -15 + rnd() * 32, 12, 1.4, (x, z) =>
          ground(dry, x, z, true),
        );
  } else if (mountain) {
    for (let item of w.objects)
      if (item.r === 0.2)
        patch(item.x, item.z, 12, 1.35, (x, z) => elevation(l, x, z));
    for (let x = -66; x < 70; x += 4)
      patch(x, 82, 18, 0.9, (x, z) => elevation(l, x, z));
  } else if (w.river) {
    for (let i = 0; i < 4500; i++) {
      const x = rnd() * 134 - 67,
        z = rnd() * 100 - 50,
        d = w.river(x, z);
      if (d > 0.8 && d < 2.25)
        patch(x, z, 8, 0.6, (X, Z) => {
          const b = w.river(X, Z);
          return b > 0.2 ? land(X, Z, b) : null;
        });
    }
  } else if (park) {
    if (!boat)
      for (let i = 0; i < 86; i++) {
        const a = w.road[Math.floor((i * w.road.length) / 86)],
          side = i % 2 ? 1 : -1;
        const x = a.p.x + side * a.r.x * (w.width + 1.9),
          z = a.p.z + side * a.r.z * (w.width + 1.9);
        if (Math.abs(z) > 4 * m)
          patch(x, z, 13, 1.3, (x, z) => elevation(l, x, z, m));
      }
    for (let i = 0; i < 98; i++) {
      const a = (i * tau) / 98,
        dx = Math.cos(a),
        dz = Math.sin(a) / 1.08;
      let r = 80;
      for (let j = 0; j < 5; j++) r -= shore(r * dx, r * dz, l);
      const cx = boat ? 0 : 160;
      patch(
        (cx + (r + 1.45) * dx) * m,
        (r + 1.45) * dz * m,
        7,
        0.84,
        (X, Z) => {
          let d = shore(X / m - cx, Z / m, l);
          return d > 0 ? Math.min(1.7, d * 0.22) : null;
        },
      );
    }
  }
  for (const [kind, list] of clusters) {
    const box = kind === "box" || kind === "neon";
    const geo = box
      ? new T.BoxGeometry()
      : kind === "flag"
        ? new T.ConeGeometry(1, 1, 3)
        : new T.IcosahedronGeometry(1, 0);
    const material = ["neon", "light", "flag"].includes(kind)
      ? new T.MeshBasicMaterial()
      : new T.MeshStandardMaterial({ roughness: 0.83 });
    const mesh = new T.InstancedMesh(geo, material, list.length);
    const col = new T.Color();
    for (let i = 0; i < list.length; i++) {
      mesh.setMatrixAt(i, list[i][0]);
      mesh.setColorAt(i, col.set(list[i][1]));
    }
    group.add(mesh);
  }
  if (
    !inside &&
    !summer &&
    (snow || !winter) &&
    !globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  )
    return drift(group, style, rnd);
}

// Analytic motion follows simulation time and replays without a second clock.
function drift(group, style, rnd) {
  const { snow, season, colors } = style,
    petal = season === "spring";
  const count = snow ? 450 : petal ? 72 : 98;
  const pieces = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 0),
    new T.MeshBasicMaterial({
      transparent: true,
      opacity: snow ? 0.75 : 0.91,
      depthWrite: false,
    }),
    count,
  );
  const seeds = Array.from({ length: count }, () => [
    rnd() * 26 - 13,
    rnd() * 26 - 13,
    rnd() * 8,
    rnd() + 0.55,
    rnd() * tau,
  ]);
  pieces.frustumCulled = false;
  for (let i = 0; i < count; i++)
    pieces.setColorAt(
      i,
      new T.Color(snow ? 0xf3faff : colors[i % colors.length]),
    );

  group.add(pieces);
  const temp = new T.Object3D(),
    wrap = (v) => v - 26 * Math.floor(v / 26 + 0.5);
  return (time, p) => {
    for (let i = 0; i < count; i++) {
      const [x, z, h, v, a] = seeds[i],
        t = time * v;
      const y = (((h - t * (snow ? 0.73 : 0.53)) % 8) + 8) % 8;
      const size =
        (snow ? 0.016 : petal ? 0.021 : 0.05) *
        v *
        Math.min(1, y * 2, (8 - y) * 2);
      temp.position.set(
        p.x + wrap(x + t * 0.52 - p.x + Math.sin(t + a) * 0.54),
        p.y + y - 0.18,
        p.z + wrap(z + 0.4 * Math.sin(t * 1.6 + a) - p.z),
      );
      temp.rotation.set(t * 2, a + t, 1.2 * Math.sin(t + a));
      temp.scale.set(
        size,
        snow ? size : size * 0.15,
        snow ? size : size * 0.52,
      );
      temp.updateMatrix();
      pieces.setMatrixAt(i, temp.matrix);
    }
    pieces.instanceMatrix.needsUpdate = true;
  };
}
