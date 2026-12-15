import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export function model(boat, color, k, hull = {}) {
  const root = new T.Group(),
    wheels = [],
    body = new T.Group();
  root.add(body);
  const mat = (color, metalness = 0.12, roughness = 0.43) =>
    new T.MeshStandardMaterial({ color, metalness, roughness });
  const paint = mat(color, 0.32, 0.24),
    dark = mat(0x161a20),
    glass = mat(0x182731, 0.63, 0.09),
    steel = mat(0x9da6a5, 0.85, 0.24),
    rubber = mat(0x141416, 0, 0.84),
    white = mat(0xfaf7ed),
    red = mat(0xcd2109),
    light = new T.MeshBasicMaterial({ color: 0xfff8de });
  function part(g, m, x, y, z, p = body) {
    let a = new T.Mesh(g, m);
    a.position.set(x, y, z);
    p.add(a);
    return a;
  }
  function box(m, x, y, z, w, h, d, r = 0, p) {
    return part(
      r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
      m,
      x,
      y,
      z,
      p,
    );
  }
  function rod(m, a, b, r) {
    let u = new T.Vector3(...a),
      v = new T.Vector3(...b),
      o = part(new T.CylinderGeometry(r, r, u.distanceTo(v), 10), m, 0, 0, 0);
    o.position.lerpVectors(u, v, 0.5);
    o.quaternion.setFromUnitVectors(
      new T.Vector3(0, 1, 0),
      v.sub(u).normalize(),
    );
  }
  function shell(rows, m) {
    let a = [],
      idx = [];
    for (let [z, w, b, t, k] of rows) {
      let i = a.length / 3;
      a.push(-w, b, z, w, b, z, k, t, z, -k, t, z);
      if (i)
        for (let j = 0; j < 4; j++) {
          let x = i + j,
            y = i + ((j + 1) % 4);
          idx.push(x - 4, y - 4, x, x, y - 4, y);
        }
    }
    let n = a.length / 3 - 4;
    idx.push(0, 2, 1, 0, 3, 2, n, n + 1, n + 2, n, n + 2, n + 3);
    let g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(a, 3));
    g.setIndex(idx);
    g = g.toNonIndexed();
    g.computeVertexNormals();
    return part(g, m, 0, 0, 0);
  }
  if (!boat) {
    box(dark, 0, 0.087, 0, 0.22, 0.055, 0.51, 0.014);
    shell(
      [
        [-0.29, 0.114, 0.113, 0.153, 0.104],
        [-0.19, 0.131, 0.116, 0.18, 0.116],
        [-0.1, 0.125, 0.06, 0.173, 0.12],
        [0.115, 0.125, 0.06, 0.175, 0.12],
        [0.18, 0.106, 0.12, 0.168, 0.101],
        [0.28, 0.105, 0.117, 0.15, 0.1],
      ],
      paint,
    );
    shell(
      [
        [-0.111, 0.117, 0.17, 0.174, 0.114],
        [-0.029, 0.114, 0.17, 0.249, 0.095],
        [0.08, 0.115, 0.17, 0.245, 0.096],
        [0.135, 0.11, 0.17, 0.175, 0.105],
      ],
      glass,
    );
    box(paint, 0, 0.248, 0.027, 0.207, 0.012, 0.127, 0.005);
    box(dark, 0, 0.143, -0.289, 0.174, 0.044, 0.009, 0.004);
    for (let i = -3; i <= 3; i++)
      box(steel, 0, 0.143 + i * 0.004, -0.294, 0.102, 0.001, 0.002);
    box(dark, 0, 0.093, -0.294, 0.26, 0.028, 0.028, 0.01);
    box(dark, 0, 0.148, 0.28, 0.213, 0.042, 0.018, 0.005);
    box(dark, 0, 0.26, -0.019, 0.165, 0.016, 0.018, 0.003);
    for (let i = -7; i <= 7; i++)
      box(light, 0.0105 * i, 0.26, -0.029, 0.007, 0.008, 0.002);
    for (let s of [-1, 1]) {
      box(light, s * 0.087, 0.149, -0.295, 0.057, 0.018, 0.005, 0.002);
      box(red, s * 0.084, 0.148, 0.291, 0.032, 0.024, 0.005);
      rod(paint, [s * 0.116, 0.17, -0.11], [s * 0.096, 0.247, -0.03], 0.006);
      rod(paint, [s * 0.114, 0.17, 0.127], [s * 0.096, 0.246, 0.08], 0.009);
      rod(dark, [s * 0.116, 0.17, 0.044], [s * 0.098, 0.245, 0.044], 0.005);
      rod(dark, [s * 0.1, 0.242, 0.08], [s * 0.091, 0.163, 0.253], 0.006);
      box(dark, s * 0.124, 0.097, 0, 0.009, 0.045, 0.21, 0.003);
      for (let i = 0; i < 3; i++)
        box(
          i == 0 ? white : dark,
          s * 0.126,
          0.146,
          -0.04 + 0.026 * i,
          0.004,
          0.06,
          0.015,
        ).rotation.x = -0.44;
      box(dark, s * 0.057, 0.169, -0.19, 0.028, 0.005, 0.182).rotation.x =
        -0.127;
      box(dark, s * 0.078, 0.191, 0.244, 0.009, 0.07, 0.017).rotation.x = 0.32;
      for (let f of [-1, 1]) {
        let z = f * 0.197;
        box(paint, s * 0.125, 0.187, z, 0.085, 0.023, 0.158, 0.011).rotation.x =
          f * -0.07;
        rod(steel, [s * 0.067, 0.085, z], [s * 0.143, 0.077, z], 0.006);
        rod(red, [s * 0.083, 0.164, z], [s * 0.145, 0.068, z], 0.01);
        let pivot = new T.Group(),
          wheel = new T.Group();
        root.add(pivot);
        pivot.add(wheel);
        pivot.position.set(
          (k === 1 ? 0.166 : k === 2 ? 0.1425 : 0.151) * s,
          0.079,
          z,
        );
        wheels.push({ pivot, wheel, f });
        function cyl(m, r, d, x) {
          part(
            new T.CylinderGeometry(r, r, d, 36),
            m,
            x,
            0,
            0,
            wheel,
          ).rotation.z = Math.PI / 2;
        }
        cyl(rubber, 0.074, 0.081, 0);
        cyl(dark, 0.047, 0.084, 0);
        cyl(steel, 0.013, 0.099, 0);
        for (let i = 0; i < 32; i++) {
          let t = (i * Math.PI) / 16;
          for (let j = -1; j <= 1; j++) {
            let u = t + j * 0.048;
            let tread = box(
              rubber,
              j * 0.027,
              0.074 * Math.cos(u),
              0.074 * Math.sin(u),
              0.026,
              0.009,
              0.011,
              0,
              wheel,
            );
            tread.rotation.set(u, j * 0.24, 0);
          }
          if (i % 4 == 0)
            box(
              steel,
              s * 0.043,
              0.026 * Math.cos(t),
              0.026 * Math.sin(t),
              0.006,
              0.034,
              0.008,
              0,
              wheel,
            ).rotation.x = t;
        }
        part(
          new T.TorusGeometry(0.043, 0.003, 8, 36),
          paint,
          s * 0.044,
          0,
          0,
          wheel,
        ).rotation.y = Math.PI / 2;
        batch(wheel);
      }
    }
    if (k === 2) {
      box(paint, 0, 0.227, 0.135, 0.224, 0.112, 0.206, 0.013);
      box(glass, 0, 0.245, 0.137, 0.228, 0.059, 0.18, 0.008);
      box(dark, 0, 0.29, 0.09, 0.244, 0.014, 0.35, 0.005);
      for (let i = -3; i <= 3; i++)
        box(steel, 0, 0.303, 0.09 + i * 0.048, 0.236, 0.009, 0.008);
      let spare = part(
        new T.TorusGeometry(0.057, 0.022, 12, 32),
        rubber,
        0,
        0.199,
        0.285,
      );
      part(
        new T.CylinderGeometry(0.039, 0.039, 0.047, 12),
        steel,
        0,
        0.199,
        0.285,
      ).rotation.x = Math.PI / 2;
      for (let sign of [-1, 1])
        rod(
          steel,
          [sign * 0.112, 0.29, -0.08],
          [sign * 0.112, 0.14, -0.155],
          0.006,
        );
    } else
      box(dark, 0, 0.224, 0.264, 0.316, 0.013, 0.073, 0.004).rotation.x = -0.19;
    rod(dark, [0.088, 0.164, 0.16], [0.099, 0.337, 0.197], 0.0018);
  } else if (hull.shape === "cat") {
    let big = hull.id === "bj42",
      classic = hull.id === "bj24";
    // Separate planing surfaces, with an open tunnel between the sponsons.
    for (let d of [-1, 1]) {
      let offset = d * 0.112;
      shell(
        [
          [-0.49, 0.002, 0.056, 0.062, 0.002],
          [-0.394, 0.015, 0.006, 0.079, 0.025],
          [-0.24, 0.025, -0.029, 0.082, 0.037],
          [-0.04, 0.031, -0.046, 0.079, 0.04],
          [0.15, 0.03, -0.049, 0.064, 0.039],
          [0.43, 0.03, -0.046, 0.05, 0.036],
        ],
        paint,
      ).position.x = offset;
      shell(
        [
          [-0.485, 0.003, 0.058, 0.064, 0.002],
          [-0.39, 0.025, 0.077, 0.09, 0.015],
          [-0.235, 0.037, 0.08, 0.097, 0.025],
          [-0.04, 0.04, 0.077, 0.093, 0.024],
          [0.15, 0.039, 0.063, 0.078, 0.025],
          [0.43, 0.036, 0.049, 0.056, 0.024],
        ],
        classic ? white : dark,
      ).position.x = offset;
      rod(paint, [offset, 0.094, -0.388], [offset, 0.101, -0.23], 0.006);
      rod(paint, [offset, 0.101, -0.23], [offset, 0.097, -0.04], 0.006);
      rod(paint, [offset, 0.097, -0.04], [offset, 0.06, 0.426], 0.006);
      for (let n = 0; n < 4; n++)
        box(
          white,
          offset + d * 0.024,
          0.082 - n * 0.002,
          0.03 + n * 0.031,
          0.018,
          0.004,
          0.013,
        ).rotation.y = d * 0.38;
      box(steel, offset, 0.002, 0.449, 0.046, 0.005, 0.044);
      rod(steel, [d * 0.084, 0.061, 0.16], [d * 0.074, 0.055, 0.38], 0.003);
    }
    shell(
      [
        [-0.316, 0.071, 0.048, 0.06, 0.072],
        [-0.12, 0.112, 0.03, 0.094, 0.106],
        [0.14, 0.11, 0.024, 0.08, 0.104],
        [0.43, 0.107, 0.018, 0.054, 0.108],
      ],
      paint,
    );
    shell(
      [
        [-0.267, 0.016, 0.068, 0.076, 0.008],
        [-0.09, 0.067, 0.083, 0.122, 0.048],
        [0.12, 0.076, 0.075, 0.119, 0.052],
        [0.38, 0.064, 0.056, 0.064, 0.05],
      ],
      classic ? dark : white,
    );
    shell(
      [
        [-0.155, 0.032, 0.103, 0.106, 0.02],
        [0.01, 0.056, 0.114, big ? 0.176 : 0.158, 0.041],
        [0.103, 0.053, 0.113, 0.147, 0.04],
        [0.253, 0.042, 0.088, 0.095, 0.034],
      ],
      glass,
    );
    for (let d of [-1, 1]) {
      rod(
        paint,
        [d * 0.041, big ? 0.176 : 0.158, 0.011],
        [d * 0.04, 0.148, 0.102],
        0.004,
      );
      for (let i = 0; i < 4; i++)
        box(
          dark,
          d * 0.031,
          0.091 - 0.004 * i,
          0.265 + i * 0.018,
          0.04,
          0.006,
          0.008,
        );
    }
    box(dark, 0, 0.018, 0.441, 0.071, 0.041, 0.019, 0.006);
    rod(steel, [0, 0.01, 0.43], [0, -0.028, 0.52], 0.007);
    box(steel, 0.048, -0.01, 0.5, 0.005, 0.135, 0.038);
    box(steel, 0.048, 0.03, 0.465, 0.012, 0.014, 0.074);
    for (let d of [-1, 1])
      box(steel, d * 0.014, -0.028, 0.521, 0.032, 0.013, 0.004).rotation.x =
        d * 0.68;
  } else {
    shell(
      [
        [-0.49, 0.003, 0.092, 0.095, 0.005],
        [-0.21, 0.064, -0.039, 0.081, 0.119],
        [0.06, 0.085, -0.073, 0.076, 0.152],
        [0.43, 0.094, -0.052, 0.054, 0.15],
      ],
      paint,
    );
    shell(
      [
        [-0.49, 0.005, 0.094, 0.099, 0.003],
        [-0.21, 0.119, 0.081, 0.108, 0.068],
        [0.06, 0.152, 0.076, 0.116, 0.091],
        [0.43, 0.15, 0.054, 0.074, 0.092],
      ],
      white,
    );
    shell(
      [
        [-0.233, 0.035, 0.102, 0.105, 0.025],
        [0.008, 0.08, 0.1, 0.18, 0.051],
        [0.13, 0.076, 0.096, 0.16, 0.055],
        [0.34, 0.068, 0.078, 0.083, 0.049],
      ],
      glass,
    );
    for (let s of [-1, 1]) {
      rod(paint, [s * 0.047, 0.182, 0.009], [s * 0.055, 0.161, 0.13], 0.004);
      rod(dark, [s * 0.117, 0.085, -0.21], [s * 0.154, 0.079, 0.06], 0.004);
      rod(dark, [s * 0.154, 0.079, 0.06], [s * 0.151, 0.057, 0.43], 0.004);
      rod(paint, [s * 0.094, 0.097, 0.045], [s * 0.094, 0.066, 0.429], 0.015);
      box(dark, s * 0.085, 0.037, 0.438, 0.053, 0.067, 0.038, 0.009);
      if (!hull.jet) box(steel, s * 0.085, 0.002, 0.467, 0.007, 0.111, 0.039);
      for (let j = 0; j < 3; j++)
        box(
          dark,
          s * 0.04,
          0.103 - j * 0.003,
          0.282 + j * 0.018,
          0.05,
          0.008,
          0.01,
        );
    }
    if (hull.jet) {
      part(
        new T.CylinderGeometry(0.037, 0.045, 0.093, 16),
        dark,
        0,
        0.022,
        0.462,
      ).rotation.x = Math.PI / 2;
      part(new T.TorusGeometry(0.038, 0.005, 6, 18), steel, 0, 0.022, 0.509);
      for (let d of [-1, 1]) {
        rod(dark, [d * 0.109, 0.084, 0.12], [d * 0.091, 0.21, 0.115], 0.009);
        rod(dark, [d * 0.091, 0.21, 0.115], [d * 0.1, 0.082, 0.285], 0.009);
      }
      box(paint, 0, 0.21, 0.115, 0.21, 0.018, 0.035);
      box(dark, 0, 0.077, 0.36, 0.18, 0.019, 0.13);
    } else if (hull.shape === "sport") {
      for (let d of [-1, 1]) {
        rod(light, [d * 0.123, 0.083, -0.21], [d * 0.152, 0.076, 0.066], 0.004);
        rod(light, [d * 0.152, 0.076, 0.066], [d * 0.15, 0.057, 0.414], 0.004);
      }
      box(dark, 0, 0.144, 0.22, 0.078, 0.046, 0.14, 0.016);
      box(light, 0, 0.11, -0.227, 0.054, 0.009, 0.012);
    } else
      box(paint, 0, 0.12, 0.36, 0.014, 0.11, 0.088, 0.006).rotation.x = 0.42;
  }
  if (hull.real && !boat) {
    if (k === 0) {
      // Truggy wheelie bar, raised wing, front skid, cage and center spine
      for (let d of [-1, 1]) {
        rod(dark, [d * 0.075, 0.075, 0.22], [d * 0.02, 0.105, 0.347], 0.012);
        rod(
          steel,
          [d * 0.089, 0.228, -0.032],
          [d * 0.087, 0.185, -0.25],
          0.008,
        );
        box(dark, d * 0.123, 0.151, 0.038, 0.016, 0.075, 0.096, 0.007);
        box(
          paint,
          d * 0.144,
          0.244,
          0.294,
          0.012,
          0.067,
          0.115,
          0.007,
        ).rotation.x = -0.22;
        box(white, d * 0.047, 0.258, 0.022, 0.019, 0.006, 0.116);
        box(steel, d * 0.109, 0.105, -0.293, 0.025, 0.019, 0.056);
      }
      part(
        new T.CylinderGeometry(0.023, 0.023, 0.047, 24),
        rubber,
        0,
        0.103,
        0.345,
      ).rotation.z = Math.PI / 2;
      box(dark, 0, 0.248, 0.294, 0.292, 0.014, 0.115, 0.006).rotation.x = -0.22;
      box(dark, 0, 0.09, -0.32, 0.224, 0.043, 0.036, 0.014);
    } else if (k === 1) {
      for (let d of [-1, 1])
        rod(white, [d * 0.066, 0.161, -0.2], [d * 0.048, 0.212, -0.07], 0.008);
      box(white, 0, 0.245, 0.262, 0.329, 0.013, 0.092).rotation.x = -0.22;
    } else {
      for (let d of [-1, 1]) {
        rod(dark, [d * 0.115, 0.205, -0.12], [d * 0.11, 0.319, 0.018], 0.012);
        rod(dark, [d * 0.11, 0.319, 0.018], [d * 0.11, 0.315, 0.19], 0.012);
        rod(dark, [d * 0.11, 0.315, 0.19], [d * 0.11, 0.178, 0.26], 0.012);
      }
      for (let i = -2; i <= 2; i++)
        part(
          new T.CylinderGeometry(0.022, 0.022, 0.023, 16),
          light,
          i * 0.047,
          0.319,
          -0.056,
        ).rotation.x = Math.PI / 2;
    }
    if (hull.name === "TRX-4 Sport") {
      for (const d of [-1, 1]) {
        rod(dark, [d * 0.104, 0.29, 0.17], [d * 0.104, 0.301, -0.11], 0.008);
        box(steel, d * 0.129, 0.097, 0, 0.021, 0.012, 0.24);
      }
      box(dark, 0, 0.297, 0.052, 0.227, 0.012, 0.145);
      box(steel, 0, 0.11, -0.297, 0.23, 0.024, 0.024);
    }
    if (hull.name === "Typhon 6S BLX") {
      for (const d of [-1, 1])
        box(paint, d * 0.153, 0.256, 0.265, 0.009, 0.056, 0.104).rotation.x =
          -0.2;
    }
    for (let { pivot, wheel } of wheels) {
      pivot.position.x =
        (Math.sign(pivot.position.x) * hull.track) / (2 * hull.scale);
      const f = hull.radius / (0.079 * hull.scale);
      wheel.scale.set((hull.width - hull.track) / (0.086 * hull.scale), f, f);
    }
  }
  batch(body);
  if (boat && hull.length)
    body.scale.x = (hull.beam / hull.length) * (0.92 / 0.304);
  if (k === 1) {
    body.scale.set(0.82, 0.74, 1);
    body.position.y = 0.021;
  }
  if (k === 2) {
    body.position.y = 0.033;
    if (!hull.real)
      for (let { wheel } of wheels) wheel.scale.set(0.95, 1.14, 1.14);
  }
  body.userData.y = body.position.y;
  return { root, body, wheels, paint };
}
export function batch(group) {
  let groups = new Map();
  for (let o of [...group.children]) {
    if (!o.isMesh) continue;
    o.updateMatrix();
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    g.applyMatrix4(o.matrix);
    g.deleteAttribute("uv");
    if (!groups.has(o.material)) groups.set(o.material, []);
    groups.get(o.material).push(g);
    group.remove(o);
  }
  for (let [m, list] of groups) {
    let mesh = new T.Mesh(mergeGeometries(list), m);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }
}
