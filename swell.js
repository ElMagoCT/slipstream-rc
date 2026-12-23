// One description of the water surface, shared by the physics and the shaders.
// What the camera sees is what the hull rides over.
// Deep-water dispersion: omega = sqrt(g k).
const A = 0.035;
export function swell(x, z, t, chop) {
  return (
    chop *
    A *
    (Math.sin(2.1 * x + 1.1 * z + t * 4.82) +
      0.56 * Math.sin(1.5 * z - 1.3 * x - t * 4.41))
  );
}
export const swellGLSL = `
 float swell(vec2 p,float t,float c){return c*.035*(sin(2.1*p.x+1.1*p.y+t*4.82)+.56*sin(1.5*p.y-1.3*p.x-t*4.41));}`;

// A moving hull sheds a pair of diverging crests. Each entry is a short piece
// of both crests; neighbours overlap so the sum is one continuous ridge.
export const WAKE_LIFE = 5.9;
export const crestSpeed = (v, scale) =>
  Math.min(Math.abs(v) * 0.29, 1.15 * Math.sqrt(scale));
export function shed(ring, s, spec, draft, hump) {
  const last = ring[ring.length - 1],
    speed = Math.abs(s.v),
    gap = last ? Math.hypot(s.x - last.x, s.z - last.z) : 9;
  while (ring.length && s.t - ring[0].t > WAKE_LIFE) ring.shift();
  if (speed < 0.45 || s.air || s.beach || s.crash) return;
  const space = Math.max(0.16, speed * 0.034);
  if (gap < space) return;
  ring.push({
    x: s.x,
    z: s.z,
    sn: Math.sin(s.yaw),
    cs: Math.cos(s.yaw),
    t: s.t,
    // The bow wave is largest while the hull climbs onto plane.
    amp: draft * (0.24 + 0.5 * hump) * Math.min(1, speed / 1.4),
    c: crestSpeed(speed, spec.scale),
    beam: spec.track,
    len: Math.min(1.2, gap),
  });
  if (ring.length > 260) ring.shift();
}
export function wakeHeight(ring, x, z, t, minAge) {
  let h = 0;
  for (let i = ring.length - 1; i >= 0; i--) {
    const e = ring[i],
      age = t - e.t;
    if (age < minAge) continue;
    if (age > WAKE_LIFE) break;
    const dx = x - e.x,
      dz = z - e.z,
      along = Math.abs(dx * e.sn + dz * e.cs);
    if (along > e.len) continue;
    const lat = Math.abs(dx * e.cs - dz * e.sn),
      q = (lat - e.beam * 0.42 - age * e.c) / (e.beam * 0.5 + age * 0.09);
    if (q > 2.4 || q < -2.4) continue;
    h +=
      e.amp *
      Math.exp(-age * 0.42) *
      (1 - along / e.len) *
      (1 - 1.4 * q * q) *
      Math.exp(-q * q);
  }
  return h;
}
