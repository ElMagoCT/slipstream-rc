// Collision response. `nx, nz` is how far the obstacle pushed the vehicle out,
// so it points along the contact normal. Glancing hits keep their speed.
// `other` is the velocity of what was hit, when that can move out of the way.
export function bounce(s, w, nx, nz, other) {
  const len = Math.hypot(nx, nz);
  if (len < 1e-7) return 0;
  nx /= len;
  nz /= len;
  const sn = Math.sin(s.yaw),
    cs = Math.cos(s.yaw);
  // World velocity from forward and side speed.
  const ox = other?.vx || 0,
    oz = other?.vz || 0;
  let vx = -sn * s.v + cs * s.side - ox,
    vz = -cs * s.v - sn * s.side - oz;
  const into = vx * nx + vz * nz;
  if (into >= 0) return 0;
  const boat = !!w.spec.boat,
    e = -into > 0.8 ? (boat ? 0.32 : 0.24) : 0,
    tx = vx - into * nx,
    tz = vz - into * nz,
    slide = Math.hypot(tx, tz),
    rub = slide > 0 ? Math.max(0, 1 - ((boat ? 0.12 : 0.28) * (1 + e) * -into) / slide) : 0;
  // Two equal vehicles share the push. Each computer moves only its own.
  const share = other ? 0.5 * (1 + e) : 1 + e;
  vx = tx * rub + (into - share * into) * nx + ox;
  vz = tz * rub + (into - share * into) * nz + oz;
  s.v = -sn * vx - cs * vz;
  s.side = cs * vx - sn * vz;
  if (s.ws !== undefined) s.ws = s.wf = s.v;
  // A nose hit turns the vehicle along the obstacle.
  const front = -sn * nx - cs * nz,
    right = cs * nx - sn * nz;
  s.rate -= Math.sign(right || 1) * Math.min(other ? 1.6 : 3.2, -into * 0.55) * Math.max(0, -front) * (Math.abs(right) > 0.05 ? 1 : 0.2);
  s.rr -= right * Math.min(5, -into) * 0.5;
  s.knock = Math.max(s.knock || 0, -into);
  return -into;
}
// Vehicle against vehicle. Each is two circles, nose and tail.
export function bump(s, w) {
  if (!w.others?.length || s.crash || s.t < (s.safe || 0)) return 0;
  const p = w.spec,
    reach = p.boat ? (p.length || p.scale * 920) / 1000 / 4 : p.wb * 0.42,
    r = p.boat ? p.track * 0.55 : (p.width || p.track * 1.15) * 0.55;
  let force = 0;
  for (const at of w.others) {
    // Others are known once per frame. Move them along with every tick since,
    // or a slow screen drives you into a car that is really pulling away.
    const age = Math.max(0, Math.min(0.5, s.t - (at.t ?? s.t))),
      o = age ? { ...at, x: at.x + at.vx * age, z: at.z + at.vz * age } : at;
    if (Math.abs(o.y - s.height) > 0.35 || Math.hypot(o.x - s.x, o.z - s.z) > 2 * (reach + r)) continue;
    for (const a of [-1, 1])
      for (const b of [-1, 1]) {
        const dx = s.x - Math.sin(s.yaw) * reach * a - (o.x - Math.sin(o.yaw) * reach * b),
          dz = s.z - Math.cos(s.yaw) * reach * a - (o.z - Math.cos(o.yaw) * reach * b),
          d = Math.hypot(dx, dz);
        if (d >= 2 * r || d < 1e-4) continue;
        const push = Math.min(0.03, (2 * r - d) * 0.5);
        s.x += (dx / d) * push;
        s.z += (dz / d) * push;
        force = Math.max(force, bounce(s, w, dx, dz, o));
      }
  }
  return force;
}
