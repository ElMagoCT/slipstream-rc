import * as T from "three";
import { ground } from "./terrain";
// Soft particles (spray, dust, clippings) in one draw call, and tire marks.
const MAX = 1100,
  clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n));
const kinds = {
  spray: [[0.86, 0.94, 0.97], 0.55, -5.2, 0.62],
  mist: [[0.9, 0.96, 1], 0.2, -0.5, 1.1],
  track: [[0.55, 0.42, 0.31], 0.15, 0.1, 1.15],
  dirt: [[0.66, 0.5, 0.35], 0.18, 0.14, 1],
  desert: [[0.8, 0.62, 0.44], 0.18, 0.16, 1.2],
  gravel: [[0.6, 0.56, 0.5], 0.32, 0.05, 0.8],
  sand: [[0.83, 0.74, 0.56], 0.34, 0.1, 0.9],
  grass: [[0.34, 0.43, 0.2], 0.5, -4.4, 0.5],
  snow: [[0.93, 0.96, 1], 0.5, -1.2, 0.9],
  smoke: [[0.82, 0.83, 0.85], 0.2, 0.28, 0.7],
};
export function effects(scene, snow) {
  const pos = new Float32Array(MAX * 3),
    look = new Float32Array(MAX * 4),
    size = new Float32Array(MAX),
    list = [],
    geo = new T.BufferGeometry(),
    A = (n, a, k) => geo.setAttribute(n, new T.BufferAttribute(a, k).setUsage(T.DynamicDrawUsage));
  A("position", pos, 3);
  A("look", look, 4);
  A("size", size, 1);
  const view = { value: 900 };
  const points = new T.Points(
    geo,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { view },
      vertexShader: `attribute vec4 look;attribute float size;varying vec4 c;uniform float view;
 void main(){c=look;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;
 float far=max(.05,-p.z);c.a*=smoothstep(.25,.9,far);
 gl_PointSize=clamp(size*view*projectionMatrix[1][1]/far,1.5,150.);}`,
      fragmentShader: `varying vec4 c;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;
 gl_FragColor=vec4(c.rgb,c.a*(1.-r)*(1.-r));
 #include <colorspace_fragment>
 }`,
    }),
  );
  points.frustumCulled = false;
  points.renderOrder = 4;
  scene.add(points);
  // Tire marks: a ring of quads laid on the ground where a tire slides.
  const QUADS = 2400,
    mpos = new Float32Array(QUADS * 12),
    mcol = new Float32Array(QUADS * 16),
    mgeo = new T.BufferGeometry(),
    idx = [];
  for (let i = 0; i < QUADS; i++) idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 2, i * 4 + 1, i * 4 + 3);
  mgeo.setIndex(idx);
  mgeo.setAttribute("position", new T.BufferAttribute(mpos, 3).setUsage(T.DynamicDrawUsage));
  mgeo.setAttribute("color", new T.BufferAttribute(mcol, 4).setUsage(T.DynamicDrawUsage));
  const marks = new T.Mesh(
    mgeo,
    new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, side: T.DoubleSide }),
  );
  marks.frustumCulled = false;
  marks.renderOrder = 2;
  scene.add(marks);
  let head = 0,
    dirty = false,
    due = 0;
  const lastMark = [null, null, null, null];
  function add(kind, x, y, z, vx, vy, vz, scale = 1) {
    if (list.length >= MAX) list.splice(0, list.length - MAX + 1);
    list.push({ kind: kinds[kind] || kinds.dirt, x, y, z, vx, vy, vz, r: scale * (0.7 + Math.random() * 0.6), t: 0 });
  }
  function emit(w, s, dt, pad = 0) {
    const p = w.spec,
      sn = Math.sin(s.yaw),
      cs = Math.cos(s.yaw),
      speed = Math.hypot(s.v, s.side),
      at = (f, r) => [s.x - sn * f + cs * r, s.z - cs * f - sn * r];
    if (s.crash || s.sunk) return;
    if (w.boat || s.skimming) {
      if (s.air || speed < 0.9) return;
      const L = (p.length || p.scale * 920) / 1000,
        plane = s.planing ?? 1,
        rate = clamp(speed / 9) * 330 * dt;
      // Chine spray leaves outward from where the hull meets the water.
      for (let n = rate + Math.random(); n > 1; n--) {
        const side = Math.random() < 0.5 ? -1 : 1,
          along = L * (0.22 - 0.42 * plane - 0.16 * Math.random()),
          [x, z] = at(along, side * p.track * 0.46),
          lean = clamp(1 + side * (s.roll || 0) * -2.4, 0.3, 2.2),
          out = side * (0.35 + 0.16 * speed) * (0.5 + Math.random()) * lean,
          fwd = speed * 0.42 * Math.random();
        add("spray", x, s.height + 0.012, z, -sn * fwd + cs * out, (0.35 + 0.085 * speed) * (0.4 + Math.random()) * lean, -cs * fwd - sn * out, 0.008 + 0.0022 * Math.min(8, speed) * p.scale);
      }
      // Rooster tail from a surface propeller, or the jet's flat stream.
      const power = clamp(Math.abs(s.motor || 0) * (s.bite ?? 1));
      for (let n = power * clamp(speed / 6, 0.2, 1) * 230 * dt + Math.random(); n > 1; n--) {
        const [x, z] = at(-L * 0.5, (Math.random() - 0.5) * p.track * 0.2),
          back = p.jet ? 2.6 * power : -speed * 0.35 * Math.random(),
          out = (Math.random() - 0.5) * 0.5;
        add(p.jet ? "mist" : "spray", x, s.height + 0.015, z, sn * back + cs * out, (p.jet ? 0.35 : 0.5 + 0.15 * speed * plane) * (0.5 + Math.random()), cs * back - sn * out, 0.01 + 0.012 * p.scale);
      }
      return;
    }
    if (s.air) return;
    let kind = s.tread || (s.off ? "grass" : "track");
    const slip = clamp(s.slip * 1.3 + (Math.abs(s.side) - 0.5) * 0.35);
    if (snow && ["grass", "sand", "gravel"].includes(kind)) kind = "snow";
    const hard = ["asphalt", "pavers", "floor", "rock"].includes(kind);
    const rate = hard ? (slip > 0.35 ? slip * 60 : 0) : clamp(speed / 6) * (kind === "grass" ? 40 : 230) + slip * 150;
    for (let n = rate * dt + Math.random(); n > 1; n--) {
      const r = Math.random() < 0.5 ? -1 : 1,
        [x, z] = at(-p.wb * 0.5, r * p.track * 0.46),
        back = (0.12 * speed + slip * 1.8) * Math.random();
      add(hard ? "smoke" : kind, x, s.height + 0.008, z, sn * back + (Math.random() - 0.5) * 0.35, 0.16 + Math.random() * (0.25 + 0.05 * speed + slip * 0.5), cs * back + (Math.random() - 0.5) * 0.35, hard ? 0.05 : kind === "grass" ? 0.012 : 0.06 + 0.012 * Math.min(8, speed) + 0.06 * slip);
    }
    // Marks at 60 Hz for tires past their peak.
    due += dt;
    if (due < 1 / 60) return;
    due = 0;
    // Soft ground keeps a print even when nothing slides.
    const soft = snow && kind === "snow" ? 0.3 : ["sand", "desert", "grass"].includes(kind) ? 0.13 : 0;
    const strength = Math.max(soft, clamp((slip - 0.12) * 1.4) * (hard ? 0.62 : 0.34));
    const tone = snow && kind === "snow" ? [0.42, 0.5, 0.62] : hard ? [0.04, 0.04, 0.05] : [0.16, 0.1, 0.06];
    for (let i = 0; i < 4; i++) {
      const front = i % 2 ? -1 : 1,
        right = i < 2 ? -1 : 1,
        load = s.corner ? s.corner[i] : 2,
        [x, z] = at(front * p.wb * 0.5, right * p.track * 0.44),
        prev = lastMark[i];
      if (strength < 0.03 || load < 0.3) {
        lastMark[i] = null;
        continue;
      }
      const here = { x, z, y: ground(w, x, z, !!w.markTimed) + 0.004, a: strength * clamp(load / 3) };
      if (prev && Math.hypot(x - prev.x, z - prev.z) > 0.012 && Math.hypot(x - prev.x, z - prev.z) < 0.6) {
        const dx = x - prev.x,
          dz = z - prev.z,
          l = Math.hypot(dx, dz),
          half = (p.k === 0 ? 0.15 : 0.11) * p.track,
          ox = (-dz / l) * half,
          oz = (dx / l) * half,
          k = head * 12;
        mpos.set([prev.x - ox, prev.y, prev.z - oz, prev.x + ox, prev.y, prev.z + oz, x - ox, here.y, z - oz, x + ox, here.y, z + oz], k);
        for (let j = 0; j < 4; j++) mcol.set([...tone, j < 2 ? prev.a : here.a], head * 16 + j * 4);
        head = (head + 1) % QUADS;
        dirty = true;
      } else if (prev && Math.hypot(x - prev.x, z - prev.z) <= 0.012) continue;
      lastMark[i] = here;
    }
  }
  function splash(x, y, z, force, kind = "spray") {
    for (let i = 0; i < Math.min(60, 12 + force * 16); i++) {
      const a = Math.random() * 6.28,
        v = (0.3 + Math.random()) * Math.min(2.6, 0.5 + force * 0.4);
      add(kind, x + Math.cos(a) * 0.06, y + 0.01, z + Math.sin(a) * 0.06, Math.cos(a) * v, v * 0.9, Math.sin(a) * v, 0.028);
    }
  }
  function update(dt, height) {
    view.value = height * 0.5;
    let n = 0;
    for (let i = 0; i < list.length; i++) {
      const o = list[i],
        [rgb, alpha, g, life] = o.kind;
      o.t += dt;
      const k = o.t / life;
      if (k >= 1) continue;
      o.vy += g * dt;
      const drag = Math.exp(-dt * (g < -2 ? 0.9 : 2.6));
      o.vx *= drag;
      o.vz *= drag;
      o.x += o.vx * dt;
      o.y += o.vy * dt;
      o.z += o.vz * dt;
      list[n] = o;
      pos[n * 3] = o.x;
      pos[n * 3 + 1] = o.y;
      pos[n * 3 + 2] = o.z;
      look[n * 4] = rgb[0];
      look[n * 4 + 1] = rgb[1];
      look[n * 4 + 2] = rgb[2];
      look[n * 4 + 3] = alpha * (1 - k) * Math.min(1, k * 14 + 0.3);
      size[n] = o.r * (1 + k * (g > -2 ? 3.2 : 1));
      n++;
    }
    list.length = n;
    geo.setDrawRange(0, n);
    for (const a of ["position", "look", "size"]) geo.attributes[a].needsUpdate = true;
    if (dirty) {
      mgeo.attributes.position.needsUpdate = mgeo.attributes.color.needsUpdate = true;
      dirty = false;
    }
  }
  function clear() {
    list.length = 0;
    mcol.fill(0);
    dirty = true;
    lastMark.fill(null);
  }
  return { emit, update, splash, clear };
}
