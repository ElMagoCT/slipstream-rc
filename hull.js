// Boat dynamics. The hull is ten buoyancy points in a moving water surface plus
// a propeller (or jet), a rudder that needs flow over it, and a keel that slips.
// Forces are divided by mass. Local right is +, r is + for a right turn.
// Running trim and rise are empirical; everything around them is dynamic.
import { swell, wakeHeight, shed } from "./swell";
const G = 9.81,
  clamp = (n, a = -1, b = 1) => Math.max(a, Math.min(b, n)),
  mix = (a, b, k) => a + (b - a) * k,
  smooth = (x) => ((x = clamp(x, 0, 1)), x * x * (3 - 2 * x));
//          keel grip, heel into turn, half track of buoyancy, load at which it trips
const shapes = {
  cat: { keel: 1.2, heel: 0.42, stance: 0.41, trip: 3.5, power: 1.05, aero: 0.3 },
  vee: { keel: 0.5, heel: 1, stance: 0.31, trip: 2.9, power: 1.35, aero: 0.05 },
  sport: { keel: 0.42, heel: 1, stance: 0.32, trip: 2.9, power: 1.3, aero: 0.05 },
  jet: { keel: 0.36, heel: 0.9, stance: 0.35, trip: 2.9, power: 1.2, aero: 0.05 },
};
const stations = [0.42, 0.21, 0, -0.21, -0.42];
export function hullOf(p) {
  if (p.hullCache) return p.hullCache;
  const L = (p.length || p.scale * 920) / 1000,
    B = (p.beam || p.scale * 304) / 1000,
    mass = p.mass,
    push = p.drive * 0.86,
    top = p.top * 0.89,
    shape = shapes[p.shape] || shapes.vee;
  return (p.hullCache = {
    ...shape,
    L,
    B,
    mass,
    push,
    draft: clamp(mass / (1000 * L * B * 0.45), 0.008, 0.09),
    // Friction balances the propeller at the published top speed.
    skin: Math.max(0.004, (push * (p.jet ? 0.42 : 0.33) - 0.057 * G) / top ** 2),
    top,
    fin: (0.5 * 1000 * 0.0105 * L * B * 2.6 * (p.turn || 1)) / mass,
    side: 1000 * L * 0.5,
  });
}
export function stepHull(s, w, tune, input, h, env) {
  const p = w.spec,
    q = hullOf(p),
    [stick, gas] = input,
    { L, B, draft } = q;
  const payload = 1 + (tune.ballast || 0) / 100,
    trim = ((tune.trim ?? 50) - 50) / 50,
    chop = (tune.chop ?? 20) / 100,
    grip = tune.grip * 0.01,
    power = tune.power * 0.01;
  s.steer = mix(s.steer, stick, 1 - Math.exp(-h * 9));
  // A brushless motor spools quickly but not instantly.
  s.motor += clamp(gas - s.motor, -11 * h, 6.5 * h);
  if (gas * s.motor < 0) s.motor *= Math.exp(-h * 14);
  const speed = Math.abs(s.v),
    Fn = speed / Math.sqrt(G * L),
    planing = smooth((Fn - 0.75) / 1.9),
    hump = Math.exp(-(((Fn - 0.85) / 0.45) ** 2)),
    u = s.motor,
    push = (q.push * power) / payload,
    top = q.top * power ** 0.5;
  s.planing = planing;

  // Propeller. Thrust falls with advance speed, a hard launch cavitates, and a
  // stern out of the water has nothing to push against.
  const wetStern = s.air ? 0 : clamp((s.stern ?? 1) * 1.7, 0, 1);
  const cavitate = p.jet
    ? 0
    : 0.34 * smooth((Math.abs(u) - 0.55) / 0.45) * (1 - smooth(speed / 3.4));
  s.bite = mix(
    s.bite,
    wetStern * (1 - cavitate),
    1 - Math.exp(-h * (wetStern < s.bite ? 34 : 9)),
  );
  s.slip = mix(s.slip, (1 - s.bite) * Math.abs(u), 1 - Math.exp(-h * 14));
  let thrust;
  if (u >= 0) thrust = push * (u * u - (0.5 * u * Math.max(0, s.v)) / top);
  else
    thrust =
      -push * (p.jet ? 0.5 : 0.5) * (tune.brake / 88) * u * u -
      (s.v > 0 ? push * 0.1 * Math.min(1, s.v / 4) * -u : 0);
  thrust *= s.bite;
  // Backing off a bank: the propeller sits lower than the keel and can still pull.
  if (env.beach && gas < 0) thrust = Math.min(thrust, -0.6 * push * -gas);

  const angle = s.steer * tune.lock * 0.005,
    trimWet = 1 + 0.14 * Math.max(0, -trim) + 0.08 * chop * chop;
  const wet = s.air ? 0 : clamp(s.wet ?? 1, 0.15, 1.6);
  const n = 2,
    dt = h / n;
  let r = -s.rate,
    v = s.v,
    side = s.side,
    ayAll = 0,
    axAll = 0;
  for (let i = 0; i < n; i++) {
    const a = Math.abs(v),
      dir = Math.sign(v);
    let ax = 0,
      ay = 0,
      yaw = 0;
    if (!s.air) {
      const x = v / q.top;
      ax =
        thrust -
        q.skin * (1 + 3 * (1 - planing)) * trimWet * wet * v * a -
        dir * Math.min(1, a / 0.35) * G * (0.012 + 0.045 * planing + 0.17 * hump) -
        (p.jet ? 0.08 : 0.17) * q.push * x;
      // Keel and chines. Lift grows with speed, crossflow drag with slip.
      const area = (q.side * draft * (1 - 0.42 * planing) * wet) / (q.mass * payload);
      const lateral =
        -(q.keel * a + 1.1 * Math.abs(side)) * side * area * grip;
      ay += lateral;
      yaw += (lateral * (-0.035 - 0.05 * trim * planing) * L) / (0.095 * L * L);
      const lr = 0.47 * L,
        stern = side - lr * r;
      let fr;
      if (p.jet) {
        // Vectored thrust only. Shut the throttle and the nozzle does nothing.
        fr = -push * u * Math.abs(u) * s.bite * Math.sin(angle * 1.35) * (p.turn || 1) * (0.62 + 0.3 * a);
        // Hull strakes give a small weathervane effect.
        fr -= clamp(0.1 * q.fin * a * stern, -5, 5);
      } else {
        const flow = v * a + 1.6 * Math.max(0, thrust) - 0.25 * Math.max(0, -thrust);
        const attack = angle * (v < -0.2 ? 1 : 1) + Math.atan2(stern, Math.max(0.7, a));
        fr =
          (-q.fin * flow * 0.34 * Math.tanh(attack / 0.34) * wetStern) /
          (payload * (1 + (a / 9.5) ** 2));
      }
      ay += fr * Math.cos(angle);
      ax -= Math.abs(fr * Math.sin(angle)) * 0.8;
      yaw += (-lr * fr) / (0.095 * L * L);
      yaw -= r * ((1.25 * a) / L + 1.1 * Math.abs(r) + 0.5);
    } else ax = -0.03 * v;
    v += (ax + side * r) * dt;
    side += (ay - v * r) * dt;
    r = clamp(r + yaw * dt, -6, 6);
    ayAll += ay / n;
    axAll += ax / n;
  }
  if (env.beach) {
    v *= Math.exp(-h * (env.onto ? 14 : 2));
    side *= Math.exp(-h * 11);
    r *= Math.exp(-h * 4);
  }
  s.v = clamp(v, -p.top * 0.44, p.top * 1.3);
  s.side = side;
  s.rate = -r;
  s.yaw += s.rate * h;
  s.ax = mix(s.ax, clamp(axAll, -28, 28), 1 - Math.exp(-h * 18));
  s.ay = mix(s.ay || 0, ayAll, 1 - Math.exp(-h * 16));
  const sn = Math.sin(s.yaw),
    cs = Math.cos(s.yaw);
  s.x += (-sn * s.v + cs * s.side) * h;
  s.z += (-cs * s.v - sn * s.side) * h;
  return { planing, hump, trim, chop, q };
}
// Heave, pitch and roll from buoyancy at ten points. `floor` is solid ground or
// a launch ramp under the hull, in which case the hull rests on that instead.
export function floatHull(s, w, run, input, h, floor, grade, bank, tune) {
  const { planing, hump, trim, chop, q } = run,
    { L, B, draft, power } = q,
    gas = input[1],
    cat = w.spec.shape === "cat";
  const T = draft * (1 - 0.35 * planing),
    ride = draft * 0.55 * planing;
  const bow =
    (cat ? 0.062 : 0.105) * planing +
    0.075 * hump +
    0.065 * trim * planing +
    0.018 * Math.max(0, s.motor) * s.bite +
    0.03 * clamp(s.ax / 10) * planing;
  const heel =
    -(w.spec.bank || 0.27) * q.heel * Math.tanh(s.ay / 11) +
    0.02 * s.motor * (1 - planing) * (w.spec.jet ? 0.3 : 1);
  s.wk ??= [];
  s.eta ??= new Array(10).fill(0);
  const sn = Math.sin(s.yaw),
    cs = Math.cos(s.yaw),
    y = q.stance * B,
    eta = [],
    fresh = !s.floating;
  for (let i = 0; i < 10; i++) {
    const lx = stations[i >> 1] * L,
      ly = i & 1 ? y : -y,
      px = s.x - sn * lx + cs * ly,
      pz = s.z - cs * lx - sn * ly;
    let e = swell(px, pz, s.t, chop) + wakeHeight(s.wk, px, pz, s.t, 0.55);
    if (w.wakes) for (const ring of w.wakes) e += wakeHeight(ring, px, pz, ring.now ?? s.t, 0.1);
    eta.push(e);
  }
  const rates = eta.map((e, i) => (fresh ? 0 : clamp((e - s.eta[i]) / h, -3, 3)));
  s.floating = true;
  const n = 2,
    dt = h / n,
    omega = Math.sqrt((G * power) / T),
    // High bow trim at speed removes pitch damping. The hull starts to porpoise.
    loose = clamp(1 - 1.15 * Math.max(0, trim - 0.3) * smooth((Math.abs(s.v) / w.spec.top - 0.6) / 0.3), 0.15, 1),
    damp = (2 * (0.34 + 0.24 * planing) * omega) / 10,
    kp = (0.27 * L) ** 2,
    kr = (0.36 * B) ** 2;
  let any = 0,
    stern = 0,
    total = 0;
  for (let k = 0; k < n; k++) {
    let up = 0,
      mp = 0,
      mr = 0;
    any = stern = total = 0;
    for (let i = 0; i < 10; i++) {
      const lx = stations[i >> 1] * L,
        ly = i & 1 ? y : -y;
      const level = eta[i] - rates[i] * h * (1 - (k + 1) / n);
      const at = s.height + lx * Math.sin(s.pitch) + ly * Math.sin(s.roll),
        rest = ride + lx * bow + ly * heel;
      const d = 1 - (at - level - rest) / T;
      if (d <= 0) continue;
      any++;
      if (i >= 8) stern += Math.min(1, d) / 2;
      total += Math.min(1.5, d) / 10;
      const rel = rates[i] - (s.vy + lx * s.pr * loose + ly * s.rr);
      const f = Math.max(
        0,
        (G / 10) * Math.min(7, d ** power) +
          damp * rel * Math.min(1, d) * (rel > 0 ? 1.25 : 0.8),
      );
      up += f;
      mp += f * lx;
      mr += f * ly;
    }
    const v2 = s.v * Math.abs(s.v);
    // Air under a raised bow. Fast catamarans can blow over backwards.
    mp += q.aero * kp * Math.max(0, v2) * Math.max(0, s.pitch - 0.17);
    s.vy += (up - G) * dt;
    s.pr += (mp / kp) * dt;
    s.rr += (mr / kr) * dt;
    if (!any) {
      s.pr -= s.pr * 0.5 * dt;
      s.rr -= s.rr * 0.3 * dt;
      // The heavier stern drops first unless the propeller is still spinning up.
      s.pr -= (1.1 - 1.3 * Math.max(0, gas)) * dt;
    }
    // Lateral load beyond the hull's limit catches the outside chine.
    const load =
      (Math.abs(s.ay) / G) *
      (1 + 0.17 * trim + 1.2 * Math.max(0, eta[4] / draft) * 0.2) *
      Math.max(1, (tune.lock / 100) ** 0.8);
    s.overload = mix(s.overload, load / q.trip, 1 - Math.exp(-dt * 5));
    if (s.overload > 1 && any) s.rr += Math.sign(s.ay) * (s.overload - 1) * 900 * dt;
    s.pr = clamp(s.pr, -9, 9);
    s.rr = clamp(s.rr, -14, 14);
    s.height += s.vy * dt;
    s.pitch += s.pr * dt;
    s.roll += s.rr * dt;
  }
  s.eta = eta;
  s.stern = stern;
  s.wet = total;
  if (floor > 0.004 && s.height < floor + 0.002) {
    // Bank or launch ramp. Follow the surface and leave it along its tangent.
    s.height = floor;
    s.vy = clamp(Math.tan(grade) * s.v + Math.tan(bank) * s.side, -8, 9);
    const k = 1 - Math.exp(-h * 24);
    s.pr = mix(s.pr, (grade - s.pitch) * 24, k);
    s.rr = mix(s.rr, (bank - s.roll) * 24, k);
    any = 1;
    s.stern = Math.max(s.stern, 0.5);
  }
  s.air = !any;
  shed(s.wk, s, w.spec, draft, hump);
}
