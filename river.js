import * as T from "three";
import { batch } from "./models";
const { sin, cos, hypot, abs } = Math;
const sat = (x) => Math.max(0, Math.min(1, x));
export const channel = (x) => 6 * sin(x * 0.098);
export const pools = [
  [-48, 6, 16],
  [0, 0, 15],
  [48, -6, 17],
];
export function bank(x, z) {
  let d = Math.max(
    abs(z - channel(x)) - 6.4 - 0.8 * sin(x * 0.35),
    abs(x) - 50,
  );
  for (const [cx, cz, r] of pools) d = Math.min(d, hypot(x - cx, z - cz) - r);
  return d + 0.23 * sin(z * 0.64 + x * 0.31) + 0.17 * cos(z * 0.9 - x * 0.38);
}
export function land(x, z, d = bank(x, z)) {
  if (d < 0) return Math.max(-1.5, d * 0.25);
  return (
    0.15 * Math.min(4, d) +
    sat((d - 3) / 10) *
      (0.74 + 0.4 * sin(z * 0.19) + 0.3 * cos(x * 0.14 - z * 0.21)) +
    sat((d - 15) / 23) *
      (3 + 2 * sin(z * 0.12 + x * 0.09) + 1.2 * cos(x * 0.24))
  );
}
export const materials = ["Grass", "Gravel", "Sand", "Trail"];
export function soil(x, z, d = bank(x, z)) {
  const trail = Math.abs(d - 8 - 1.3 * sin(x * 0.23 + z * 0.16));
  if (d < 3.4 + 0.72 * sin(z * 0.66 + x * 0.2)) return 2;
  if (trail < 2.35) return sin(x * 0.11 + z * 0.08) > 0.53 ? 1 : 3;
  return d < 13 && sin(z * 0.31) + cos(x * 0.17) > 0.95 ? 1 : 0;
}
export function courseRiver(boat, short) {
  if (!boat) {
    if (short)
      return [
        [0, 23],
        [17, 19],
        [31, 23],
        [39, 29],
        [22, 36],
        [0, 32],
        [-19, 40],
        [-33, 34],
        [-26, 24],
        [-12, 21],
      ];
    return [
      [0, 23],
      [18, 21],
      [34, 16],
      [53, 18],
      [70, 6],
      [72, -14],
      [58, -28],
      [35, -27],
      [19, -18],
      [0, -23],
      [-21, -21],
      [-39, -17],
      [-58, -17],
      [-71, -5],
      [-72, 15],
      [-55, 29],
      [-35, 26],
      [-18, 17],
    ];
  }
  const points = [
    [0, 14],
    [8, 10],
  ];
  for (let x = 14; x < 42; x += 5) points.push([x, channel(x) + 3]);
  points.push([49, 3], [58, -3], [55, -13], [44, -15]);
  for (let x = 39; x > 9; x -= 5) points.push([x, channel(x) - 3]);
  points.push([6, -6], [0, -10]);
  if (short) return [...points, [-9, -5], [-10, 6], [-6, 11]];
  for (let x = -10; x > -41; x -= 5) points.push([x, channel(x) - 3]);
  points.push([-48, -3], [-59, 4], [-54, 14], [-46, 15]);
  for (let x = -39; x < -9; x += 5) points.push([x, channel(x) + 3]);
  return [...points, [-6, 6]];
}
export const islands = [
  [-27, 1, 13],
  [6, -6, 11],
  [33, 7, 8],
];
export function lagoon(x, z) {
  let d = hypot(x * 0.64, z) - 36 + 1.2 * sin(x * 0.23) * cos(z * 0.19);
  for (const [cx, cz, r] of islands)
    d = Math.max(
      d,
      r - hypot(x - cx, z - cz) + 0.52 * sin(z * 0.85 + x * 0.21),
    );
  return d;
}
export function keysRoute(boat, short) {
  if (!boat)
    return short
      ? [
          [0, 44],
          [23, 40],
          [41, 34],
          [61, 23],
          [68, 32],
          [47, 47],
          [14, 55],
          [-23, 55],
          [-32, 47],
          [-20, 42],
        ]
      : [
          [0, 44],
          [34, 39],
          [59, 22],
          [66, 0],
          [57, -26],
          [28, -43],
          [-13, -44],
          [-53, -32],
          [-67, -2],
          [-53, 28],
          [-27, 43],
        ];
  if (short)
    return [
      [0, 34.8],
      [21, 24],
      [39, 20],
      [48, 8],
      [43, -7],
      [29, -15],
      [19, -6],
      [20, 8],
      [5, 13],
      [-9, 21],
    ];
  return [
    [0, 34.8],
    [23, 24],
    [43, 19],
    [48, 3],
    [33, -13],
    [16, -25],
    [-4, -25],
    [-11, -9],
    [-6, 6],
    [9, 13],
    [16, 6],
    [17, -15],
    [3, -24],
    [-30, -24],
    [-48, -9],
    [-46, 12],
    [-29, 24],
    [-16, 21],
  ];
}
export function riverScene(
  scene,
  grass,
  gravel,
  gates,
  width,
  boat,
  bank,
  style = {},
) {
  const geo = new T.PlaneGeometry(192, 192, 360, 360);
  geo.rotateX(-Math.PI / 2);
  const v = geo.attributes.position,
    colors = [],
    blend = [];
  const palette = [
    style.snow ? 0xedf4ff : style.lawn || 0x849553,
    0x888585,
    style.snow ? 0xd7e2e8 : 0xdeb678,
    0xa56c42,
  ].map((c) => new T.Color(c));
  for (let i = 0; i < v.count; i++) {
    const x = v.getX(i),
      z = v.getZ(i),
      d = bank(x, z),
      s = soil(x, z, d);
    v.setY(i, land(x, z, d));
    const tone =
      0.91 +
      0.08 * sin(x * 0.72 + sin(z)) +
      0.09 * cos(z * 0.3 + x * 0.5) +
      0.06 * sin(x * 4.2 - z * 3);
    colors.push(...palette[s].clone().multiplyScalar(tone).toArray());
    blend.push(s === 0 ? 1 : 0, s === 2 ? 1 : 0);
  }
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  geo.setAttribute("soilMix", new T.Float32BufferAttribute(blend, 2));
  geo.computeVertexNormals();
  const mat = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.95,
  });
  mat.onBeforeCompile = (s) => {
    s.uniforms.sod = { value: grass };
    s.uniforms.stone = { value: gravel };
    s.vertexShader =
      "attribute vec2 soilMix;varying vec2 terrainBlend;varying vec2 groundXZ;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nterrainBlend=soilMix;groundXZ=position.xz;",
      );
    s.fragmentShader =
      "uniform sampler2D sod;uniform sampler2D stone;varying vec2 terrainBlend;varying vec2 groundXZ;\n" +
      s.fragmentShader.replace(
        "#include <map_fragment>",
        `
     vec2 p=groundXZ;
     vec2 q=mat2(.76,.65,-.65,.76)*p;
     vec2 bend=.11*sin(.51*q+.7*sin(.2*p.yx));
     float a=.5+.26*sin(p.x*.64+p.y*.22)+.22*cos(q.x*.95);
     vec3 soilColor=mix(texture2D(stone,p*.53+bend).rgb,texture2D(stone,q*.82-bend).rgb,a);
     vec3 turf=mix(texture2D(sod,q*.87+bend).rgb,texture2D(sod,p*.59-bend).rgb,1.-a);
     vec3 sand=texture2D(stone,1.8*q+.4*bend).rgb;
     diffuseColor.rgb*=mix(mix(.6+soilColor*.9,.36+turf*1.7,terrainBlend.x),.84+.36*sand,terrainBlend.y);
   `,
      );
  };
  const terrain = new T.Mesh(geo, mat);
  terrain.receiveShadow = true;
  scene.add(terrain);
  const group = new T.Group();
  scene.add(group);
  const mats = [
    0x624035,
    style.snow ? 0x497065 : style.leaf?.[1] || 0x47683c,
    style.snow ? 0x274540 : style.leaf?.[0] || 0x355646,
    0x84847b,
    0xafa08d,
    style.leaf?.[2] || 0x849447,
    0xff6429,
    0xf2edd9,
  ].map((color) => new T.MeshStandardMaterial({ color }));
  if (style.snow) mats.push(new T.MeshStandardMaterial({ color: 0xe2eff7 }));
  function add(g, m, x, y, z) {
    const o = new T.Mesh(g, mats[m]);
    o.position.set(x, y, z);
    group.add(o);
    return o;
  }
  let seed = 719;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 5200; i++) {
    const x = rnd() * 176 - 88,
      z = rnd() * 176 - 88,
      d = bank(x, z),
      y = land(x, z, d);
    if (d > 27 && i % 5 === 0 && abs(z) > 43) {
      const h = 3 + rnd() * 8;
      add(new T.CylinderGeometry(0.07, 0.21, h, 6), 0, x, y + h * 0.47, z);
      for (let j = 0; j < 3; j++)
        add(
          new T.ConeGeometry(h * (0.27 - 0.045 * j), h * 0.49, 7),
          style.snow && j === 2 ? 8 : 1 + (i % 2),
          x,
          y + h * (0.53 + j * 0.2),
          z,
        );
    } else if (d > 0 && d < 1.9) {
      if (i % 3) {
        const r = 0.035 + rnd() * 0.135;
        add(
          new T.DodecahedronGeometry(r),
          3 + (i % 2),
          x,
          y + r * 0.22,
          z,
        ).scale.set(1.55, 0.77, 1);
      } else
        for (let j = 0; j < 5; j++)
          add(
            new T.ConeGeometry(0.018, 0.25 + rnd() * 0.41, 4),
            5,
            x + 0.14 * rnd(),
            y + 0.13,
            z + 0.16 * rnd(),
          ).rotation.z = rnd() - 0.5;
    }
  }
  for (const [i, g] of gates.entries())
    for (const k of [-1, 1]) {
      let x = g.p.x + g.r.x * k * width,
        z = g.p.z + g.r.z * k * width;
      add(
        new T.CylinderGeometry(0.052, 0.127, 0.29, 12),
        i ? 6 : 7,
        x,
        (boat ? 0 : land(x, z, bank(x, z))) + 0.14,
        z,
      );
    }
  batch(group);
}
