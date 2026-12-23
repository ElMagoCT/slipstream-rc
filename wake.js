import * as T from "three";
import { WAKE_LIFE, crestSpeed } from "./swell";

// The wake is drawn into a height + foam map that the water shader reads, so
// crests bend the reflections instead of lying on top as painted ribbons.
// Heights follow the same formula the hulls feel in swell.js.
const SIZE = 1024,
  SPAN = 48;
export function wakeField() {
  const target = new T.WebGLRenderTarget(SIZE, SIZE, {
    type: T.HalfFloatType,
    depthBuffer: false,
    minFilter: T.LinearFilter,
    magFilter: T.LinearFilter,
  });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-SPAN / 2, SPAN / 2, SPAN / 2, -SPAN / 2, 0, 10);
  camera.up.set(0, 0, -1);
  const material = new T.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    transparent: true,
    blending: T.CustomBlending,
    blendSrc: T.OneFactor,
    blendDst: T.OneFactor,
    blendEquation: T.AddEquation,
    side: T.DoubleSide,
    vertexShader: `attribute vec4 wash;varying vec4 f;
    void main(){f=wash;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec4 f;
    void main(){
      float q=f.x*2.4,ridge=(1.-1.4*q*q)*exp(-q*q);
      float soft=1.-smoothstep(.55,1.,abs(f.x));
      float foam=f.w>.5?1.-smoothstep(.1,1.,abs(f.x)):.85*exp(-q*q*2.2);
      gl_FragColor=vec4(f.w>.5?-.25*f.y*soft:f.y*ridge,f.z*foam,0.,1.);
    }`,
  });
  const trails = new Map(),
    uniforms = {
      wakeMap: { value: target.texture },
      wakeAt: { value: new T.Vector3(0, 0, SPAN) },
    };
  function trail(key) {
    if (trails.has(key)) return trails.get(key);
    const count = 240,
      geo = new T.BufferGeometry(),
      index = [];
    const pos = new T.BufferAttribute(new Float32Array(count * 18), 3),
      wash = new T.BufferAttribute(new Float32Array(count * 24), 4);
    geo.setAttribute("position", pos);
    geo.setAttribute("wash", wash);
    for (let i = 0; i < count - 1; i++)
      for (let j = 0; j < 6; j += 2) {
        const k = i * 6 + j;
        index.push(k, k + 1, k + 6, k + 1, k + 7, k + 6);
      }
    geo.setIndex(index);
    const mesh = new T.Mesh(geo, material);
    mesh.frustumCulled = false;
    scene.add(mesh);
    const t = { geo, pos, wash, count, mesh };
    trails.set(key, t);
    return t;
  }
  // `tape` is a list of past states, newest last. The live state goes first.
  function lay(key, s, tape, spec) {
    const { geo, pos, wash, count } = trail(key);
    let n = 0,
      prev;
    for (let i = tape.length; i >= 0 && n < count; i--) {
      const p = i === tape.length ? s : tape[i],
        age = s.t - p.t;
      if (age < 0 || (prev && age < 0.00001)) continue;
      if (age > WAKE_LIFE) break;
      if (prev && Math.hypot(prev.x - p.x, prev.z - p.z) > 2) break;
      const sn = Math.sin(p.yaw),
        cs = Math.cos(p.yaw),
        speed = Math.abs(p.v),
        beam = spec.track,
        stern = 0.4 * spec.scale * (spec.boat ? 1 : 0.4),
        wet = (spec.boat || p.skimming) && !p.air && !p.beach && !p.crash && p.height < 0.09 && speed > 0.45,
        strength = wet ? Math.min(1, (speed - 0.45) / 4) : 0,
        draft = spec.hullCache?.draft ?? 0.008,
        L = (spec.length || spec.scale * 920) / 1000,
        hump = Math.exp(-(((speed / Math.sqrt(9.81 * L) - 0.85) / 0.45) ** 2)),
        amp = wet ? draft * (0.24 + 0.5 * hump) * Math.min(1, speed / 1.4) * Math.exp(-age * 0.42) * Math.min(1, age * 5) : 0;
      for (let j = -1; j <= 1; j++) {
        const mid = j * (beam * 0.42 + age * crestSpeed(speed, spec.scale)),
          half = j ? 2.4 * (beam * 0.5 + age * 0.09) * 0.8 : beam * 0.5 + age * 0.13,
          foam = j ? 0.5 * Math.exp(-age * 1.1) * strength : (0.35 + 0.65 * (p.bite ?? 1)) * Math.exp(-age * 0.95) * strength;
        for (let e = 0; e < 2; e++) {
          const k = n * 6 + 2 * (j + 1) + e,
            u = e * 2 - 1,
            d = mid + u * half;
          pos.setXYZ(k, p.x + sn * stern + cs * d, 0, p.z + cs * stern - sn * d);
          wash.setXYZW(k, u, amp, foam, j ? 0 : 1);
        }
      }
      n++;
      prev = p;
    }
    geo.setDrawRange(0, Math.max(0, n - 1) * 18);
    pos.needsUpdate = wash.needsUpdate = true;
    return n;
  }
  function drop(key) {
    const t = trails.get(key);
    if (!t) return;
    scene.remove(t.mesh);
    t.geo.dispose();
    trails.delete(key);
  }
  const clear = new T.Color(0);
  function render(renderer, x, z) {
    const texel = SPAN / SIZE;
    x = Math.round(x / texel) * texel;
    z = Math.round(z / texel) * texel;
    camera.position.set(x, 5, z);
    camera.lookAt(x, 0, z);
    uniforms.wakeAt.value.set(x, z, SPAN);
    const old = renderer.getRenderTarget(),
      color = renderer.getClearColor(new T.Color()),
      alpha = renderer.getClearAlpha();
    renderer.setRenderTarget(target);
    renderer.setClearColor(clear, 0);
    renderer.clear();
    renderer.render(scene, camera);
    renderer.setRenderTarget(old);
    renderer.setClearColor(color, alpha);
  }
  return {
    uniforms,
    lay,
    drop,
    render,
    scene,
    trail,
    dispose() {
      target.dispose();
      material.dispose();
      for (const k of [...trails.keys()]) drop(k);
    },
  };
}
