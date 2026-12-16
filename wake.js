import * as T from "three";

// Rebuild from fixed-rate physics samples so replay scrubbing and slow frames
// show the same water trail. Two spreading crests and a thinner prop wash.
export function createWake(scene) {
  const count = 240,
    geo = new T.BufferGeometry(),
    indices = [];
  const pos = new T.BufferAttribute(new Float32Array(count * 6 * 3), 3);
  const detail = new T.BufferAttribute(new Float32Array(count * 6 * 4), 4);
  geo.setAttribute("position", pos);
  geo.setAttribute("wash", detail);
  for (let i = 0; i < count - 1; i++)
    for (let j = 0; j < 6; j += 2) {
      const k = i * 6 + j;
      indices.push(k, k + 1, k + 6, k + 1, k + 7, k + 6);
    }
  geo.setIndex(indices);
  const mesh = new T.Mesh(
    geo,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      forceSinglePass: true,
      vertexShader: `attribute vec4 wash;varying vec4 foam;
    void main(){foam=wash;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec4 foam;
    void main(){
      float u=foam.x,v=foam.y;
      float rough=.17*sin(v*9.+u*3.)+.11*sin(v*17.-u*5.);
      float a=1.-smoothstep(.03,1.,abs(u+rough));
      float flecks=.76+.15*sin(v*38.+u*14.)+.09*cos(v*29.-u*23.);
      gl_FragColor=vec4(mix(vec3(.39,.75,.79),vec3(.96,1.,1.),foam.w),a*foam.z*flecks);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
    }),
  );
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  scene.add(mesh);
  return (s, tape, spec) => {
    let n = 0,
      prev;
    for (let i = tape.length; i >= 0 && n < count; i--) {
      let p = i === tape.length ? s : tape[i],
        age = s.t - p.t;
      if (age < 0 || (prev && age < 0.00001)) continue;
      if (age > 5.9) break;
      const sn = Math.sin(p.yaw),
        cs = Math.cos(p.yaw),
        speed = Math.abs(p.v);
      const beam = spec.track,
        stern = 0.43 * spec.scale;
      const wet =
        (spec.boat || p.skimming) &&
        !p.air &&
        !p.beach &&
        !p.crash &&
        p.height < 0.04 &&
        speed > 0.45;
      let strength = wet ? Math.min(1, (speed - 0.45) / 5) : 0;
      if (prev && Math.hypot(prev.x - p.x, prev.z - p.z) > 2) break;
      for (let j = -1; j <= 1; j++) {
        const spread =
          j *
          (beam * 0.42 +
            age * Math.min(speed * 0.29, 1.15 * Math.sqrt(spec.scale)));
        let width = beam * (j ? 0.38 : 0.64) + age * (j ? 0.11 : 0.17);
        let fade = j
          ? 0.66 * Math.exp(-age * 0.54)
          : (0.4 + 0.6 * p.bite) * Math.exp(-age * 1.55);
        for (let edge = 0; edge < 2; edge++) {
          let k = n * 6 + 2 * (j + 1) + edge,
            u = edge * 2 - 1,
            d = spread + u * width;
          pos.setXYZ(
            k,
            p.x + sn * stern + cs * d,
            0.014,
            p.z + cs * stern - sn * d,
          );
          detail.setXYZW(k, u, p.meters, strength * fade, j ? 0.45 : 1);
        }
      }
      n++;
      prev = p;
    }
    geo.setDrawRange(0, Math.max(0, n - 1) * 18);
    pos.needsUpdate = detail.needsUpdate = true;
  };
}
