import * as T from "three";
import { Reflector } from "three/addons/objects/Reflector.js";
import { swellGLSL } from "./swell";
import { wakeField } from "./wake";
const tint = {
  summer: ["vec3(.012,.15,.17)", "vec3(.05,.30,.29)"],
  winter: ["vec3(.02,.062,.09)", "vec3(.07,.16,.19)"],
  other: ["vec3(.011,.085,.1)", "vec3(.05,.21,.2)"],
};
// `area` is the wet rectangle in world metres. The grid follows the vehicle and
// packs its vertices close in, so waves have real height where you can see it.
export function water({ area, level, time, chop, season, sun, fine = true, floor = null }) {
  const field = wakeField(),
    [deep, shallow] = tint[season] || tint.other,
    focus = { value: new T.Vector2() },
    N = fine ? 220 : 90,
    pos = new Float32Array((N + 1) * (N + 1) * 3),
    index = [];
  for (let j = 0, k = 0; j <= N; j++)
    for (let i = 0; i <= N; i++) {
      pos[k++] = (i / N) * 2 - 1;
      pos[k++] = (j / N) * 2 - 1;
      k++;
      if (i < N && j < N) {
        const a = j * (N + 1) + i;
        index.push(a, a + N + 1, a + 1, a + 1, a + N + 1, a + N + 2);
      }
    }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.BufferAttribute(pos, 3));
  geo.setIndex(index);
  const [x0, x1, z0, z1] = area,
    cx = (x0 + x1) / 2,
    cz = (z0 + z1) / 2;
  const mesh = new Reflector(geo, {
    textureWidth: 1024,
    textureHeight: 640,
    multisample: 0,
    clipBias: 0.002,
    shader: {
      uniforms: {
        time,
        chop,
        focus,
        color: { value: null },
        tDiffuse: { value: null },
        textureMatrix: { value: null },
        sunDir: { value: new T.Vector3(0.82, 0.34, 0.44).normalize() },
        wakeMap: { value: null },
        wakeAt: { value: null },
      },
      vertexShader: `
 varying vec3 v;varying vec4 proj;uniform mat4 textureMatrix;uniform float time,chop;uniform vec2 focus;
 uniform sampler2D wakeMap;uniform vec3 wakeAt;${swellGLSL}
 void main(){
  vec2 u=position.xy;
  vec2 g=focus+sign(u)*pow(abs(u),vec2(2.9))*${(Math.max(x1 - x0, z1 - z0) + 4).toFixed(1)};
  g=clamp(g,vec2(${x0.toFixed(3)},${z0.toFixed(3)}),vec2(${x1.toFixed(3)},${z1.toFixed(3)}));
  float near=1.-smoothstep(16.,34.,distance(g,focus));
  vec2 m=vec2(g.x-wakeAt.x,wakeAt.y-g.y)/wakeAt.z+.5;
  float w=texture2D(wakeMap,m).r*step(abs(m.x-.5),.49)*step(abs(m.y-.5),.49);
  float y=near*(swell(g,time,chop)+w);
  v=vec3(g.x,${level.toFixed(3)}+y,g.y);
  ${floor === null ? "" : `// Pools sit on flat ground. A wave trough must not dip under it and show the floor.
  v.y=max(v.y,${floor.toFixed(4)});y=v.y-${level.toFixed(3)};`}
  proj=textureMatrix*vec4(v.x-(${cx.toFixed(3)}),-(v.z-(${cz.toFixed(3)})),y,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);
 }`,
      fragmentShader: `
 uniform float time,chop;uniform sampler2D tDiffuse,wakeMap;uniform vec3 wakeAt,sunDir;varying vec4 proj;varying vec3 v;${swellGLSL}
 float ripple(vec2 q){
  return .5*sin(q.x*9.+q.y*16.+time*3.+sin(q.x*4.))+.3*sin(q.x*28.-q.y*13.-time*4.+sin(q.y*13.))+.14*sin(q.x*47.+q.y*65.+time*5.+sin(q.x*18.));}
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 vec2 wake(vec2 p){vec2 m=vec2(p.x-wakeAt.x,wakeAt.y-p.y)/wakeAt.z+.5;
  vec2 e=smoothstep(.5,.44,abs(m-.5));return texture2D(wakeMap,m).rg*e.x*e.y;}
 void main(){
  vec3 e=normalize(cameraPosition-v);
  float far=distance(cameraPosition,v);
  vec2 q=v.xz;
  float calm=1./(1.+far*far*.0016),amp=(.0011+.0022*chop)*calm;
  float r0=ripple(q);
  vec2 d=vec2(ripple(q+vec2(.012,0))-r0,ripple(q+vec2(0,.012))-r0)/.012*amp;
  float s0=swell(q,time,chop);
  d+=vec2(swell(q+vec2(.05,0),time,chop)-s0,swell(q+vec2(0,.05),time,chop)-s0)/.05;
  vec2 w=wake(q);
  d+=vec2(wake(q+vec2(.06,0)).r-wake(q-vec2(.06,0)).r,wake(q+vec2(0,.06)).r-wake(q-vec2(0,.06)).r)/.12*1.5;
  vec3 n=normalize(vec3(-d.x,1.,-d.y));
  vec3 r=reflect(-e,n);r.y=abs(r.y);
  vec2 uv=proj.xy/proj.w+n.xz*vec2(.32,.42)*min(1.,3./far+.18);
  vec3 sky=texture2D(tDiffuse,uv).rgb;
  float facing=max(dot(e,n),0.);
  float fres=.02+.98*pow(1.-facing,5.);
  // Crests lit from behind turn green, troughs stay dark.
  float lift=clamp((s0+w.r)*14.+.35,0.,1.);
  vec3 body=mix(${deep},${shallow},lift*.55*(.35+.65*facing));
  vec3 col=mix(body,sky,clamp(fres*1.05+.09,0.,1.));
  float glint=pow(max(0.,dot(r,sunDir)),${season === "summer" ? "260." : "900."});
  col+=vec3(1.5,1.32,.98)*glint*${season === "winter" ? ".45" : "1."};
  float bubbles=noise(q*34.+time*.25)*.55+noise(q*83.-time*.4)*.45;
  float foam=smoothstep(.62-w.g*.75,.98-w.g*.62,bubbles)*min(1.,w.g*1.7);
  foam+=smoothstep(.055,.09,(s0+w.r)*step(.5,chop))*bubbles*.5;
  col=mix(col,vec3(.86,.93,.94)*(.72+.28*n.y),clamp(foam,0.,.92));
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`,
    },
  });
  // Reflector clones its uniforms. Point them back at the shared values.
  Object.assign(mesh.material.uniforms, { time, chop, focus, ...field.uniforms });
  if (sun) mesh.material.uniforms.sunDir.value.copy(sun).normalize();
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(cx, level, cz);
  // The vertices are grid coordinates, so give the real extent by hand. Off
  // screen water then costs nothing, reflection pass included.
  geo.boundingSphere = new T.Sphere(new T.Vector3(), Math.hypot(x1 - x0, z1 - z0) / 2 + 1);
  mesh.field = field;
  mesh.focus = focus.value;
  return mesh;
}
