import { palms, lawnTrees } from "./meeting";
import { baseHeight, meetingSurface, addProps, dressMeeting } from "./meeting";
import * as T from "three";
import { batch } from "./models";
import { elevation, sites, siteObjects, campusSurface } from "./sites";

const v = T.Vector3,
  pi = Math.PI,
  abs = Math.abs;
export function buildScenery(scene, layout, course, gravel, grass, style = {}) {
  const { road, gates, width } = course,
    site = sites[layout],
    hill = layout === 7,
    deck = layout === 8,
    campus = !hill && !deck;
  const y = (x, z) =>
    campus
      ? baseHeight(x, z, elevation(layout, x, z))
      : elevation(layout, x, z);
  let obstacles = siteObjects(layout);
  let seed = 147;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const g = new T.Group(),
    palette = new Map();
  scene.add(g);
  const material = (c) => {
    if (!palette.has(c))
      palette.set(c, new T.MeshStandardMaterial({ color: c, roughness: 0.8 }));
    return palette.get(c);
  };
  const cream = 0xffe7be,
    trim = 0xfff2d9,
    tile = 0xb44a2b,
    tileLight = 0xd77147,
    sand = 0xd0aa83,
    iron = 0x29303a,
    night = 0x172330,
    cedar = 0x754531,
    ochre = 0xc59657,
    maroon = 0x93132c;
  const lamp = new T.MeshBasicMaterial({ color: 0xfff5d5 });
  function mesh(geo, c, x, h, z) {
    const a = new T.Mesh(geo, c.isMaterial ? c : material(c));
    g.add(a);
    a.position.set(x, h, z);
    return a;
  }
  function box(c, x, h, z, a, b, d) {
    return mesh(new T.BoxGeometry(a, b, d), c, x, h, z);
  }
  function cyl(c, x, h, z, top, base, d, n = 16) {
    return mesh(new T.CylinderGeometry(top, base, d, n), c, x, h, z);
  }
  function line(c, a, b, r, n = 7) {
    let u = new v(...a),
      p = new v(...b),
      d = p.clone().sub(u);
    let o = cyl(c, 0, 0, 0, r, r, d.length(), n);
    o.position.lerpVectors(u, p, 0.5);
    o.quaternion.setFromUnitVectors(new v(0, 1, 0), d.normalize());
    return o;
  }
  function panel(text, x, h, z, a, b, angle, bg = "#88112c", fg = "#fff1d0") {
    let cc = document.createElement("canvas");
    cc.width = 1024;
    cc.height = 256;
    let t = cc.getContext("2d");
    t.fillStyle = bg;
    t.fillRect(0, 0, 1024, 256);
    t.fillStyle = fg;
    t.font = "bold 145px Georgia";
    t.textAlign = "center";
    t.fillText(text, 512, 177, 960);
    t.strokeStyle = fg;
    t.lineWidth = 4;
    t.strokeRect(13, 13, 998, 230);
    let map = new T.CanvasTexture(cc);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 8;
    let o = new T.Mesh(
      new T.PlaneGeometry(a, b),
      new T.MeshBasicMaterial({ map, side: T.DoubleSide }),
    );
    o.position.set(x, h, z);
    o.rotation.y = angle;
    scene.add(o);
  }
  function blob(c, x, h, z, a, b, d, detail = 0) {
    let o = mesh(new T.IcosahedronGeometry(1, detail), c, x, h, z);
    o.scale.set(a, b, d);
    o.rotation.y = rand() * 6.28;
    return o;
  }
  function shade(x, z, a, d) {
    let geo = new T.CircleGeometry(1, 20);
    geo.rotateX(-pi / 2);
    let o = new T.Mesh(
      geo,
      new T.MeshBasicMaterial({
        color: 0x30291f,
        transparent: true,
        opacity: 0.23,
        depthWrite: false,
      }),
    );
    o.position.set(x, y(x, z) + 0.019, z);
    o.scale.set(a, 1, d);
    scene.add(o);
  }
  function roof(x, z, w, d, h, drop) {
    let angle = Math.atan2(drop, d / 2),
      s = Math.hypot(d / 2, drop);
    for (let k of [-1, 1]) {
      box(tile, x, h + drop * 0.5, z + k * d * 0.25, w, 0.24, s).rotation.x =
        k * angle;
      for (let j = -w * 0.5; j < w * 0.5; j += 0.43)
        line(
          j % 2 > 0.8 ? tileLight : 0xca5b38,
          [x + j, h + 0.12, z + (k * d) / 2],
          [x + j, h + drop + 0.12, z],
          0.095,
          5,
        );
    }
    line(
      tileLight,
      [x - w / 2, h + drop + 0.18, z],
      [x + w / 2, h + drop + 0.18, z],
      0.18,
    );
  }
  function arch(x, z, r, base, top, depth, c, angle) {
    let path = new T.Shape();
    path.moveTo(-r, base);
    path.lineTo(-r, top);
    path.lineTo(r, top);
    path.lineTo(r, base);
    path.absarc(0, base, r, 0, pi, false);
    path.closePath();
    let geo = new T.ExtrudeGeometry(path, {
      depth,
      bevelEnabled: false,
      curveSegments: 12,
    });
    geo.translate(0, 0, -depth / 2);
    let o = mesh(geo, c, x, 0, z);
    o.rotation.y = angle;
  }

  // Soft projected tree shadows remain on the grass beyond the local vehicle shadow.
  let shadeMap = document.createElement("canvas");
  shadeMap.width = shadeMap.height = campus ? 2048 : 1;
  let brush = shadeMap.getContext("2d");
  brush.fillStyle = "white";
  brush.fillRect(0, 0, shadeMap.width, shadeMap.height);
  if (campus) {
    let sc = 2048 / 128;
    brush.setTransform(sc, 0, 0, sc, 72 * sc, 54 * sc);
    brush.strokeStyle = "#232717";
    brush.fillStyle = "#182114";
    brush.lineCap = "round";
  }
  function drawTree(x, z, h, palm) {
    let sx = x - 0.63 * h,
      sz = z - 0.42 * h;
    brush.globalAlpha = 0.33;
    brush.lineWidth = palm ? 0.36 : 0.74;
    brush.beginPath();
    brush.moveTo(x, z);
    brush.lineTo(sx, sz);
    brush.stroke();
    for (let j = 0; j < 22; j++) {
      let a = 2.399 * j,
        dx = Math.cos(a),
        dz = Math.sin(a),
        r = 2.8 + Math.sin(j) * 0.7;
      brush.globalAlpha = palm ? 0.29 : 0.17;
      brush.beginPath();
      if (palm) {
        brush.moveTo(sx, sz);
        brush.quadraticCurveTo(
          sx + dx * 1.8 - dz * 0.73,
          sz + dz * 1.8 + dx * 0.73,
          sx + dx * r,
          sz + dz * r,
        );
        brush.quadraticCurveTo(
          sx + dx * 1.8 + dz * 0.73,
          sz + dz * 1.8 - dx * 0.73,
          sx,
          sz,
        );
      } else brush.arc(sx + dx * r, sz + dz * r, r * 0.73, 0, 2 * pi);
      brush.fill();
    }
  }
  // Keep the canopies separate so a high camera can see the lawn.
  const crowns = new T.Group();
  if (campus) {
    scene.add(crowns);
    scene.userData.crowns = crowns;
  }
  function canopyPart(x, z, part) {
    if (campus && x < -11 && x > -37 && Math.abs(z - 2) < 22) crowns.add(part);
  }
  function palm(x, z, h) {
    drawTree(x, z, h, true);
    let H = y(x, z);
    cyl(0x8a6847, x, H + 0.55, z, 0.3, 0.31, 1.1, 10);
    canopyPart(
      x,
      z,
      cyl(0x8a6847, x, H + (h + 1.1) / 2, z, 0.185, 0.3, h - 1.1, 10),
    );
    for (let i = 0; i < 9; i++)
      canopyPart(
        x,
        z,
        cyl(0x5a432a, x, H + h - 0.23 * i, z, 0.245, 0.32, 0.21, 9),
      );
    for (let i = 0; i < 19; i++) {
      let t = i * 2.4,
        q = 2.6 + rand() * 1.7,
        dx = Math.cos(t),
        dz = Math.sin(t),
        drop = 0.7 + rand() * 2.3;
      let vertices = [];
      function pos(u, a) {
        let f = Math.sin(u * pi) * a;
        return [
          x + dx * q * u + dz * f,
          H +
            h +
            0.6 +
            2.1 * Math.sin(u * 2.7) -
            drop * u * u -
            Math.abs(f) * 0.61,
          z + dz * q * u - dx * f,
        ];
      }
      for (let j = 0; j < 10; j++) {
        let a = j / 10,
          b = (j + 1) / 10;
        for (let k of [-1, 1])
          vertices.push(
            ...pos(a, 0),
            ...pos(a + 0.035, k * 0.46),
            ...pos(b, 0),
            ...pos(b, 0),
            ...pos(a + 0.035, k * 0.46),
            ...pos(b, k * 0.36),
          );
      }
      let geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
      geo.computeVertexNormals();
      let m = material([0x496527, 0x304f24, 0x728634, 0x435c2f][i % 4]);
      m.side = T.DoubleSide;
      let frond = mesh(geo, m, 0, 0, 0);
      canopyPart(x, z, frond);
    }
  }
  function tree(x, z, h) {
    drawTree(x, z, h, false);
    let H = y(x, z);
    cyl(0x674834, x, H + 0.55, z, 0.42, 0.54, 1.1, 9);
    canopyPart(
      x,
      z,
      cyl(0x674834, x, H + h * 0.28 + 0.55, z, 0.24, 0.42, h * 0.56 - 1.1, 9),
    );
    for (let j = 0; j < 19; j++) {
      let t = j * 2.4,
        dx = Math.sin(t) * h * 0.24,
        dz = Math.cos(t) * h * 0.24;
      if (j < 6)
        canopyPart(
          x,
          z,
          line(
            0x614031,
            [x, H + 0.29 * h, z],
            [x + dx, H + 0.65 * h, z + dz],
            0.17,
          ),
        );
      const leaf = blob(
        (style.leaf || [0x395b25, 0x4a692c, 0x577733, 0x648141])[j % 4],
        x + dx,
        H + 0.68 * h + rand() * h * 0.28,
        z + dz,
        h * 0.22,
        h * 0.21,
        h * 0.22,
        1,
      );
      canopyPart(x, z, leaf);
    }
  }
  // Each vertex and tire sample uses the same elevation function.
  const [x0, x1, z0, z1] = site.bounds;
  let nx = deck ? 220 : hill ? 510 : 390,
    nz = deck ? 48 : hill ? 480 : 530;
  let terrain = new T.PlaneGeometry(x1 - x0 + 2, z1 - z0 + 2, nx, nz);
  terrain.rotateX(-pi / 2);
  let p = terrain.attributes.position,
    uv = terrain.attributes.uv,
    colors = [],
    weights = [];
  let pathDist = new Float32Array(p.count);
  pathDist.fill(100);
  if (hill)
    for (let { p: a } of road) {
      let cx = Math.round(((a.x - x0 + 1) * nx) / (x1 - x0 + 2)),
        cz = Math.round(((a.z - z0 + 1) * nz) / (z1 - z0 + 2));
      for (let j = cz - 14; j <= cz + 14; j++)
        for (let i = cx - 14; i <= cx + 14; i++) {
          let n = j * (nx + 1) + i;
          pathDist[n] = Math.min(
            pathDist[n],
            Math.hypot(a.x - p.getX(n), a.z - p.getZ(n)),
          );
        }
    }
  let tint = new T.Color();
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i) + (x0 + x1) * 0.5,
      z = p.getZ(i) + (z0 + z1) * 0.5,
      h = y(x, z);
    p.setXYZ(i, x, h, z);
    uv.setXY(i, x / 3, z / 3);
    let kind = deck ? 2 : hill ? 3 : campusSurface(x, z);
    if (campus) kind = meetingSurface(x, z, kind);
    let col = deck
      ? 0x9aa3ac
      : hill
        ? pathDist[i] < width
          ? 0xedb77f
          : {
              spring: 0xb98b57,
              summer: 0xd28748,
              autumn: 0xba5c32,
              winter: 0xb48567,
            }[style.season] || 0xba7049
        : [style.lawn || 0x83a44a, 0xe7c398, 0x50545b][kind];
    if (campus && kind === 1 && x > -3) col = 0xd5906a;
    let tone = 0.93 + 0.045 * Math.cos(x * 0.6 + z * 0.31) + rand() * 0.045;
    if (kind === 0) tone *= 0.97 + 0.04 * Math.sin(z * 1.48);
    if (campus && x > -4 && x < 2.4 && abs(z) < 24) tone *= 0.55;
    if (campus && x > 14 && abs(z) < 24) tone *= 0.88;
    if (deck)
      tone *=
        0.56 +
        0.36 *
          (0.5 + 0.5 * Math.cos(z * 0.81)) *
          (0.74 + 0.26 * Math.sin(x * 0.72));
    tint.setHex(col).multiplyScalar(tone);
    colors.push(tint.r, tint.g, tint.b);
    weights.push(kind === 0 ? 1 : 0, kind === 1 ? 1 : 0, kind === 2 ? 1 : 0);
  }
  terrain.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  terrain.setAttribute("weights", new T.Float32BufferAttribute(weights, 3));
  terrain.computeVertexNormals();
  let shadowTexture = new T.CanvasTexture(shadeMap);
  shadowTexture.flipY = false;
  let groundMat = new T.MeshStandardMaterial({
    map: gravel,
    vertexColors: true,
    roughness: 0.92,
  });
  groundMat.onBeforeCompile = (shader) => {
    shader.uniforms.lawn = { value: grass };
    shader.uniforms.canopy = { value: shadowTexture };
    shader.vertexShader =
      "attribute vec3 weights;varying vec3 mixW;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n mixW=weights;",
      );
    shader.fragmentShader =
      "uniform sampler2D canopy;uniform sampler2D lawn;varying vec3 mixW;\n" +
      shader.fragmentShader.replace(
        "#include <map_fragment>",
        `
 vec2 q=mat2(.76,.65,-.65,.76)*vMapUv;float blend=.5+.24*sin(q.x*2.)+.22*cos(q.y*1.8);vec3 grit=mix(texture2D(map,vMapUv*1.75).rgb,texture2D(map,q*2.23).rgb,blend);
 vec3 blades=mix(texture2D(lawn,vMapUv*.7).rgb,texture2D(lawn,q*1.13+.09*sin(q)).rgb,blend);
 vec2 grid=abs(fract(vMapUv*vec2(8.,13.))-.5);
 float joints=1.-.15*smoothstep(.46,.496,max(grid.x,grid.y))*(1.-smoothstep(2.,10.,length(vViewPosition)));
 vec3 c=mix(vec3(.62)+grit*.84,vec3(.41)+blades*1.48,mixW.x);
 c=mix(c,(vec3(.89)+grit*.22)*joints,mixW.y);
 c=mix(c,vec3(.76)+grit*.58,mixW.z);
 diffuseColor.rgb*=c*(.34+.66*texture2D(canopy,(vMapUv*3.+vec2(72.,54.))/128.).r);
 `,
      );
  };
  groundMat.addEventListener("dispose", () => shadowTexture.dispose());
  let surface = new T.Mesh(terrain, groundMat);
  surface.receiveShadow = true;
  scene.add(surface);
  if (campus) {
    // Distant low desert ridges, streetscape and warm afternoon sky.
    const horizon = new T.Mesh(
      new T.SphereGeometry(380, 64, 40),
      new T.ShaderMaterial({
        side: T.BackSide,
        depthWrite: false,
        vertexShader: `varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader: `varying vec3 d;void main(){vec3 n=normalize(d);float t=pow(clamp(n.y,0.,1.),.42);vec3 sky=mix(vec3(1.,.78,.56),vec3(.105,.387,.755),t);sky+=vec3(1.,.78,.39)*pow(max(0.,dot(n,normalize(vec3(.8,.37,.4)))),48.)*.52;gl_FragColor=vec4(sky,1.);
 #include <colorspace_fragment>
 }`,
      }),
    );
    horizon.renderOrder = -9;
    scene.add(horizon);
    for (let i = 0; i < 80; i++) {
      let a = (2 * pi * i) / 80;
      blob(
        0x9c7a6c,
        202 * Math.cos(a),
        -5,
        202 * Math.sin(a),
        18,
        9 + rand() * 18,
        23,
      );
    }
    for (let x = -69; x <= -13; x += 14)
      for (let k of [-1, 1])
        box(0x887c71, x, 3.4, k * 91, 13.8, 8 + rand() * 4, 16);
    // Mission arcade along the west face of the chapel garden.
    for (let d of [-1, 1]) {
      let x = 1.48 * d;
      for (let i = -5; i <= 6; i++) {
        let z = (i - 0.5) * 4.4;
        box(cream, x, 1.48, z, 0.62, 2.96, 0.66);
        box(sand, x, 0.22, z, 0.79, 0.44, 0.83);
        box(trim, x, 2.78, z, 0.81, 0.23, 0.85);
        box(ochre, x, 2.6, z, 0.73, 0.08, 0.74);
        cyl(cream, x, 5.57, z, 0.06, 0.24, 0.8, 6);
      }
      for (let i = -5; i <= 5; i++)
        arch(x, i * 4.4, 1.87, 2.86, 5.24, 0.56, cream, pi / 2);

      for (let i = -5; i <= 6; i++)
        box(cream, x, 4.09, (i - 0.5) * 4.4, 0.56, 2.3, 0.67);
      box(trim, x, 5.23, 0, 0.72, 0.18, 49);
    }
    for (let d of [-1, 1])
      box(tile, d * 0.97, 5.54, 0, 2.1, 0.18, 49).rotation.z = -d * 0.28;
    for (let j = -5; j <= 5; j++) {
      let z = j * 4.4;
      box(cedar, 0, 4.94, z, 3.4, 0.19, 0.25);
      line(iron, [0, 4.89, z], [0, 4.23, z], 0.025);
      cyl(lamp, 0, 4, z, 0.15, 0.22, 0.45, 6);
      cyl(iron, 0, 4.28, z, 0.08, 0.25, 0.16, 6);
    }
    // Garden fountain and paths.
    cyl(sand, 11.5, 0.28, 2, 2.26, 2.19, 0.54, 12);
    cyl(trim, 11.5, 0.58, 2, 2.35, 2.35, 0.11, 12);
    cyl(0x36868d, 11.5, 0.65, 2, 2.06, 2.06, 0.04, 32);
    for (let [h, r] of [
      [0.89, 0.4],
      [1.19, 1.14],
      [1.64, 0.22],
      [1.96, 0.75],
      [2.29, 0.14],
      [2.54, 0.37],
    ])
      cyl(sand, 11.5, h, 2, r, r * 0.56, 0.4, 14);
    blob(trim, 11.5, 2.91, 2, 0.19, 0.24, 0.19, 1);
    shade(11.5, 2, 2.54, 2.54);
    for (let d of [-1, 1]) {
      for (let x of [4, 18.8])
        for (let z of [5.4, 20.65]) palm(x, z * d, 7 + rand() * 4);
      for (let side of [-1, 1]) {
        let x = 11.5 + side * 7.86,
          z = 12 * d - (d < 0 ? -1 : 0);
        box(cedar, x, 0.51, z, 0.64, 0.13, 2.6);
        box(cedar, x + side * 0.28, 0.82, z, 0.1, 0.65, 2.6);
        for (let q of [-1, 1]) box(iron, x, 0.23, z + q, 0.45, 0.46, 0.08);
      }
    }
    // Garden planting, lanterns, terracotta planters and water jets.
    for (let d of [-1, 1]) {
      for (let x of [2.7, 19.5])
        for (let j = -19; j <= 19; j += 0.46) {
          if (abs(j) < 2.25 || abs(j - 8.8) < 2 || d < 0) continue;
          blob(0x345b2d, x, 0.25, j, 0.42, 0.38, 0.42);
          if (rand() > 0.38)
            blob(
              rand() > 0.5 ? 0xad2635 : 0xe5676e,
              x - 0.12,
              0.57,
              j,
              0.12,
              0.12,
              0.12,
            );
        }
      for (let z of [-21, 21])
        for (let x of [7, 16]) {
          if (d < 0) continue;
          cyl(tile, x, 0.34, z, 0.47, 0.28, 0.68, 12);
          cyl(tileLight, x, 0.65, z, 0.51, 0.51, 0.15, 12);
          blob(0x487035, x, 1.2, z, 0.52, 0.68, 0.52, 1);
        }
      for (let i = 0; i < 9; i++) {
        let t = (i * 2 * pi) / 9;
        line(
          0x8ccacf,
          [11.5 + Math.cos(t) * 1.03, 1.35, 2 + Math.sin(t) * 1.03],
          [11.5 + Math.cos(t) * 1.22, 0.66, 2 + Math.sin(t) * 1.22],
          0.02,
        );
      }
    }
    // Chapel nave, tall arched windows and stepped buttresses.
    box(cream, 30, 7, 0, 19, 14, 48);
    for (let i = -3; i <= 3; i++) {
      let z = i * 6;
      box(trim, 20.1, 7.15, z - 2.92, 0.92, 14.3, 0.89);
      cyl(trim, 20.1, 15.08, z - 2.92, 0.055, 0.47, 1.75, 8);
      box(night, 20.41, 7.75, z, 0.18, 6.5, 2.42);
      cyl(night, 20.4, 11, z, 1.21, 1.21, 0.2, 24).rotation.z = pi / 2;
      for (let j = -1; j <= 1; j++)
        box(ochre, 20.26, 8.02, z + j * 0.66, 0.15, 7.37, 0.063);
      for (let j = 0; j < 5; j++)
        box(ochre, 20.26, 5 + j * 1.32, z, 0.13, 0.066, 2.42);
    }
    box(trim, 20.42, 13.94, 0, 0.9, 0.41, 48);
    // Tower, belfry, crown and cross.
    let tx = 23.9,
      tz = -19.8;
    for (let [h, a, b, c] of [
      [9, 8.6, 18, cream],
      [18.2, 9.1, 0.48, trim],
      [21.8, 7.84, 7, cream],
      [25.3, 8.24, 0.42, trim],
      [28.75, 6.85, 6.5, cream],
      [32.15, 7.37, 0.46, trim],
    ])
      box(c, tx, h, tz, a, b, a);
    for (let d of [-1, 1])
      for (let axis of [0, 1]) {
        for (let [h, w, o] of [
          [21.8, 0.94, 3.95],
          [28.6, 0.78, 3.46],
        ])
          for (let j of [-1, 1]) {
            let x = tx + (axis ? j * 1.43 : d * o),
              z = tz + (axis ? d * o : j * 1.43);
            box(
              0x49362a,
              x,
              h,
              z,
              axis ? w * 2 : 0.12,
              3.14,
              axis ? 0.12 : w * 2,
            );
            cyl(0x49362a, x, h + 1.56, z, w, w, 0.14, 18).rotation[
              axis ? "x" : "z"
            ] = pi / 2;
          }
      }
    for (let d of [-1, 1])
      for (let b of [-1, 1]) {
        let x = tx + d * 3.26,
          z = tz + b * 3.26;
        box(trim, x, 29, z, 0.88, 8.1, 0.88);
        cyl(sand, x, 34, z, 0.055, 0.5, 2.2, 6);
      }
    cyl(cream, tx, 33, tz, 3.14, 3.46, 1.6, 12);
    mesh(
      new T.SphereGeometry(3.12, 18, 12, 0, 2 * pi, 0, pi / 2),
      0xd7ae6b,
      tx,
      33.68,
      tz,
    );
    cyl(sand, tx, 37.07, tz, 0.36, 0.56, 0.92);
    box(iron, tx, 39.15, tz, 0.27, 4.11, 0.27);
    box(iron, tx, 39.8, tz, 0.27, 0.25, 2.18);
    for (let [x, z, w, d, h] of [
      [29, -34.6, 58, 20.6, 9],
      [29, 34.6, 58, 20.6, 9],
      [28, -58, 65, 13, 8],
      [70, 1, 24, 90, 10],
      [61, 51, 45, 13, 8],
    ]) {
      box(cream, x, h / 2, z, w, h, d);
      box(trim, x, h - 0.25, z, w + 0.4, 0.42, d + 0.4);
      roof(x, z, w + 1, d + 0.85, h, 3.6);
      for (let side of [-1, 1])
        for (let n = 1; n < w / 4; n++)
          for (let a of [2.3, 6.5]) {
            let u = x - w / 2 + n * 4;
            box(night, u, a, z + side * (d / 2 + 0.06), 1.92, 2.44, 0.18);
            box(trim, u, a - 1.31, z + side * (d / 2 + 0.16), 2.28, 0.18, 0.3);
            box(sand, u, a, z + side * (d / 2 + 0.162), 0.12, 2.4, 0.05);
          }
      for (let j = -1; j <= 1; j++)
        for (let h1 of [2.3, 6.45])
          box(night, x - w / 2 - 0.06, h1, z + j * 4, 0.18, 2.54, 2.2);
    }
    panel("BROPHY", -0.18, 5.1, 34.6, 10.5, 2.28, -pi / 2);
    panel("RC CLUB", -1.91, 4.56, 13.2, 3.58, 0.91, -pi / 2);
    for (let z of [-2, 6])
      for (let i = 0; i < 5; i++) palm(-66 + i * 7.25, z, 10.6 + rand() * 4);
    for (const [x, z, h] of lawnTrees) tree(x, z, h);
    for (const [x, z] of palms) palm(x, z, 10.7 + rand() * 3);
    for (let z of [-39, -26, -18.7, 22, 28, 40]) tree(-15, z, 9 + rand() * 4);
    for (let x of [-64, -57, -50, -43, -36, -29, -22])
      palm(x, 45, 12 + rand() * 4);
    for (let x = -65; x < -12; x += 2.9)
      box(trim, x, 0.012, 61, 0.085, 0.012, 5.6);
    for (let x of [-58, -39, -20]) {
      box(iron, x, 2.12, 64, 0.42, 4.24, 0.42);
      box(0x253849, x, 4.25, 64, 18.6, 0.22, 10).rotation.x = 0.075;
      for (let j = -8; j <= 8; j++)
        box(0x6b8799, x + j, 4.37, 64, 0.034, 0.05, 10).rotation.x = 0.075;
    }
    for (let i = 0; i < 16; i++)
      box(
        i % 2 ? 0xbfad97 : 0xad9b81,
        -123,
        4 + rand() * 3,
        -90 + i * 12,
        19,
        11 + rand() * 6,
        11,
      );
    for (let [x, z, a, b] of [
      [-112, 9, 0.18, 124],
      [-24, 72, 95, 0.18],
      [-38, -53, 68, 0.18],
    ])
      box(sand, x, 0.27, z, a, 0.54, b);
  }
  if (hill) {
    for (let j = 0; j < 530; j++) {
      let x = rand() * 238 - 119,
        z = rand() * 210 - 105;
      if (z > 80 && abs(x) < 76) continue;
      if (road.some((q) => (q.p.x - x) ** 2 + (q.p.z - z) ** 2 < 64)) continue;
      let h = y(x, z);
      if (j % 4 === 0) {
        obstacles.push({ x, z, r: 0.2 });
        let d = 1.7 + rand() * 3.65;
        cyl(0x456241, x, h + d / 2, z, 0.12, 0.23, d, 9);
        for (let b of [-1, 1]) {
          let H = h + d * (0.28 + rand() * 0.3);
          line(0x526e41, [x, H, z], [x + b * 0.52, H + 0.21, z], 0.13);
          cyl(0x557944, x + b * 0.52, H + 0.59, z, 0.1, 0.135, 0.9, 9);
        }
      } else {
        let r = 0.35 + rand() * 2.1;
        obstacles.push({ x, z, r: r * 0.95 });
        blob(
          [0x8e513a, 0x9b6249, 0xad7157][j % 3],
          x,
          h,
          z,
          r,
          r * 0.76,
          r * 0.92,
        );
      }
    }
    for (let i = 0; i < 52; i++) {
      let t = (2 * pi * i) / 52;
      blob(
        style.season === "winter" ? 0x967673 : 0x995c43,
        181 * Math.cos(t),
        -7,
        159 * Math.sin(t),
        29,
        24 + rand() * 34,
        31,
        1,
      );
    }
  }
  if (deck) {
    scene.background = new T.Color(0x151f30);
    scene.fog = new T.FogExp2(0x1e324e, 0.017);
    for (let k of [-1, 1]) {
      box(iron, -11, 2.35, k * 24, 104, 14, 0.3);
      box(iron, k < 0 ? -63 : 40, 3, 0, 0.3, 14, 48);
      for (let i = -39; i <= 38; i += 2) {
        let H = y(i, 0);
        box(ochre, i, H + 0.65, k * 23.1, 2.03, 0.16, 0.16);
        if (abs(i) > 18) box(trim, i, H + 0.016, k * 20, 0.08, 0.015, 5.2);
      }
    }
    for (let k = -18; k <= 18; k += 6) box(trim, -50, 5, k, 19, 0.09, 0.23);
    for (let i = -38; i < 40; i += 4)
      for (let z of [-16, -8, 0, 8, 16]) {
        let H = y(i, z) + 5.62;
        box(lamp, i, H, z, 2.77, 0.09, 0.21);
        box(iron, i, H + 0.23, z, 3.9, 0.23, 0.36);
      }
    for (let o of siteObjects(layout)) {
      let H = y(o.x, o.z);
      if (o.a < 0.5) {
        box(0xb2b6b8, o.x, H + 3, o.z, 0.68, 6, 0.68);
        box(orangeColor(), o.x, H + 1, o.z, 0.7, 0.74, 0.7);
        for (let k of [-1, 1])
          box(trim, o.x, H + 1 + 0.3 * k, o.z, 0.71, 0.07, 0.71);
      } else {
        let c = [0x3e6276, 0xad3830, 0xd2ccc5, 0x354054][
          Math.floor(rand() * 4)
        ];
        box(c, o.x, H + 0.64, o.z, 1.94, 0.75, 4.1);
        box(night, o.x, H + 1.19, o.z, 1.75, 0.47, 2.53);
        box(c, o.x, H + 1.47, o.z, 1.8, 0.15, 2.58);
        for (let k of [-1, 1])
          for (let a of [-1, 1]) {
            cyl(
              iron,
              o.x + k * 0.89,
              H + 0.32,
              o.z + a * 1.32,
              0.355,
              0.355,
              0.24,
            ).rotation.z = pi / 2;
            box(
              lamp,
              o.x + k * 0.59,
              H + 0.74,
              o.z + a * 2.07,
              0.36,
              0.19,
              0.04,
            );
          }
      }
    }
    for (let x = -36; x < 37; x += 3)
      for (let z of [-17, 16]) {
        box(0xffbd32, x, y(x, z) + 0.03, z, 1.6, 0.014, 0.091).rotation.z =
          Math.atan2(y(x + 0.8, z) - y(x - 0.8, z), 1.6);
      }
    panel("P1    /    WEST", -39.7, 2.6, 0, 9, 2.1, pi / 2, "#16647b");
    panel("P2    /    EAST", 39.7, 6.55, 0, 9, 2.1, -pi / 2, "#af4721");
    for (let k = 0; k < 41; k++) {
      let x = -40 + k * 2;
      box(0x454d58, x, y(x, 0) + 6.45, 0, 2.02, 0.6, 48);
    }
  }
  function orangeColor() {
    return 0xff6923;
  }
  if (deck || campus) {
    // Recessed storm grates, slotted covers and faded paint by the curb.
    const locations = deck ? [-32, -16, 0, 16, 32] : [-57, -36, -18];
    for (let x of locations)
      for (let side of deck ? [-1, 1] : [1]) {
        const z = side * (deck ? 22.02 : 49.15),
          H = y(x, z);
        box(0x50545b, x, H + 0.005, z, 0.81, 0.014, 0.34);
        for (let i = -6; i <= 6; i++)
          box(0x1b2328, x + i * 0.055, H + 0.014, z, 0.027, 0.008, 0.263);
      }
    if (deck)
      for (let side of [-1, 1])
        for (let x of [-26, -5, 17]) {
          const z = side * 15.6;
          for (let i = -6; i <= 6; i++)
            box(
              0xe5dac0,
              x + i * 0.12,
              y(x + i * 0.12, z) + 0.012,
              z,
              0.125,
              0.009,
              0.097,
            );
          for (let d of [-1, 1])
            for (let i = 0; i < 8; i++) {
              const a = x + side * (0.77 - i * 0.058);
              box(
                0xe5dac0,
                a,
                y(a, z) + 0.015,
                z + d * i * 0.043,
                0.09,
                0.01,
                0.072,
              );
            }
        }
  }
  if (campus) {
    batch(crowns);
    for (const leaf of crowns.children) {
      leaf.material = leaf.material.clone();
      leaf.material.transparent = true;
      leaf.material.forceSinglePass = true;
    }
    dressMeeting({ y, box, cyl, line, mesh, rand, link: course.link });
    addProps(obstacles);
  }
  if (course.meeting) {
    batch(g);
    return obstacles;
  }
  // Gate markers and a chequered stripe. The racing line follows the grade.
  for (let [i, a] of gates.entries())
    for (let k of [-1, 1]) {
      let x = a.p.x + a.r.x * k * width,
        z = a.p.z + a.r.z * k * width,
        H = y(x, z);
      let h = layout === 6 ? 0.45 : 0.76;
      cyl(iron, x, H + h / 2, z, 0.019, 0.031, h, 9);
      cyl(i ? 0xff5d19 : trim, x, H + 0.14, z, 0.039, 0.066, 0.26, 9);
      let o = box(
        i ? (campus ? maroon : 0xff5d19) : trim,
        x + k * 0.103 * a.r.x,
        H + h - 0.135,
        z + k * 0.103 * a.r.z,
        0.21,
        0.27,
        0.012,
      );
      o.rotation.y = a.a;
    }
  let gate = gates[0];
  for (let j = 0; j < 20; j++)
    for (let k = 0; k < 2; k++) {
      let p = gate.p
        .clone()
        .addScaledVector(gate.r, ((j - 9.5) * width) / 10)
        .addScaledVector(gate.d, -k * 0.15);
      let o = box(
        (j + k) % 2 ? iron : trim,
        p.x,
        y(p.x, p.z) + 0.016,
        p.z,
        width / 10,
        0.012,
        0.15,
      );
      o.rotation.y = gate.a;
    }
  batch(g);
  return obstacles;
}
