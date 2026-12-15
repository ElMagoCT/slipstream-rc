import { ground, shore } from "./terrain";
export const clamp = (n, a = -1, b = 1) => Math.max(a, Math.min(b, n));
export const mix = (a, b, k) => a + (b - a) * k;
export function reset(w) {
  const { p, a } = w.gates[0];
  return {
    height: 0,
    vy: 0,
    bounce: 0,
    compression: 0,
    x: p.x,
    z: p.z,
    yaw: a,
    v: 0,
    side: 0,
    steer: 0,
    rate: 0,
    roll: 0,
    pitch: 0,
    t: 0,
    next: 1,
    spin: 0,
    trace: [],
    splits: [],
    started: false,
    finish: false,
    off: false,
    impact: 0,
    bank: 0,
    grade: 0,
    pr: 0,
    rr: 0,
    peak: 0,
    air: false,
    travel: [0, 0, 0, 0],
    hang: 0,
    meters: 0,
  };
}
export function recover(s, w) {
  let n = reset(w);
  if (s.beach) {
    s.x = s.wetX ?? 0;
    s.z = s.wetZ ?? 0;
    s.yaw += Math.PI;
  }
  Object.assign(s, {
    ...n,
    x: s.x,
    z: s.z,
    yaw: s.yaw,
    t: s.t,
    started: true,
    meters: s.meters,
    peak: s.peak,
    trace: s.trace,
    next: s.next,
    splits: s.splits,
    crash: null,
    beach: false,
    tip: null,
    stunt: 0,
    air: false,
  });
  s.height = ground(w, s.x, s.z, false);
}
function contacts(s, w, timed) {
  let { wb, track } = w.spec,
    sn = Math.sin(s.yaw),
    cs = Math.cos(s.yaw);
  let h = [];
  for (let r of [-1, 1])
    for (let f of [1, -1])
      h.push(
        ground(
          w,
          s.x + (r * track * cs - f * wb * sn) * 0.5,
          s.z - (r * track * sn + f * wb * cs) * 0.5,
          timed,
        ),
      );
  let y = (h[0] + h[1] + h[2] + h[3]) * 0.25,
    front = (h[0] + h[2] - h[1] - h[3]) * 0.25,
    right = (h[2] + h[3] - h[0] - h[1]) * 0.25;
  s.grade = Math.atan2(2 * front, wb);
  s.bank = Math.atan2(2 * right, track);
  for (let i = 0; i < 4; i++)
    s.travel[i] = clamp(
      h[i] - y - (i % 2 ? -front : front) - (i < 2 ? -right : right),
      -0.035,
      0.035,
    );
  return y;
}
export function step(s, w, boat, tune, input, h, timed) {
  if (s.finish) return;
  let [steer, gas, slide] = input;
  if (!s.started) {
    if (Math.abs(gas) < 0.03) return;
    s.started = true;
  }
  if (timed && s.trace.length < 18001 && s.t >= s.trace.length * 0.05)
    s.trace.push(
      [s.x, s.z, s.yaw, s.height, s.pitch, s.roll].map((x) => +x.toFixed(4)),
    );
  s.t += h;
  let { scale, drive, top, crawl, cg, track, wb, k } = w.spec;
  let sn = Math.sin(s.yaw),
    cs = Math.cos(s.yaw),
    speed = Math.abs(s.v),
    old = s.v,
    x = s.x,
    z = s.z;
  let shoreDist = boat ? shore(x, z, w.layout) : -100;
  s.beach = shoreDist > -0.28;
  if (boat && shoreDist < -2) {
    s.wetX = x;
    s.wetZ = z;
  }
  if (s.crash) {
    let axis = s.tip === "pitch" ? "pitch" : "roll",
      d = s.sign;
    s[axis] = mix(s[axis], d * Math.PI, 1 - Math.exp(-h * 6));
    s.v *= Math.exp(-h * 5);
    s.side *= Math.exp(-h * 5);
    s.height = Math.max(
      ground(w, x, z, timed),
      s.height + (s.vy -= 9.81 * h) * h,
    );
    s.x += (-sn * s.v + cs * s.side) * h;
    s.z += (-cs * s.v - sn * s.side) * h;
    return;
  }
  s.steer = mix(s.steer, steer, 1 - Math.exp(-h * (boat ? 7 : 14)));
  let roadDist = Infinity;
  if (!boat)
    for (let { p } of w.road)
      roadDist = Math.min(roadDist, (p.x - x) ** 2 + (p.z - z) ** 2);
  s.off = !boat && roadDist > w.width ** 2;
  let grip = tune.grip * 0.01,
    rock = !boat && Math.abs(x) < 21 && Math.abs(z) < 3;
  let limit = grip * (boat ? 18 : rock ? 14 : s.off ? 12 : 18.9),
    power = tune.power * 0.01;
  let braking = gas * s.v < 0 && speed > 0.12;
  let thrust =
    gas * (braking ? tune.brake * 0.16 : drive * power * (gas < 0 ? 0.46 : 1));
  let drag = drive * (s.v / top) * Math.abs(s.v / top);
  let force = clamp(thrust, -limit, limit);
  let slope = 9.81 * Math.sin(s.grade);
  let accel =
    force - drag - (boat ? 0.16 : s.off && !rock ? 0.32 : 0.055) * s.v - slope;
  if (slide && !boat) accel -= s.v * 2.4;
  if (s.beach) {
    let normalVelocity =
      (x * (-sn * s.v + cs * s.side) + z * (-cs * s.v - sn * s.side)) /
      Math.max(1, Math.hypot(x, z));
    if (normalVelocity >= 0 && shoreDist > 0 && gas * s.v >= 0)
      accel = -s.v * 14;
    else accel -= s.v * 2;
    s.side *= Math.exp(-h * 11);
  }
  if (s.air) accel = -0.035 * s.v;
  s.v = clamp(s.v + accel * h, -top * 0.44, top * 1.25);
  if (!gas && !s.air)
    s.v =
      Math.sign(s.v) *
      Math.max(0, Math.abs(s.v) - h * (crawl ? 13 : boat ? 0.25 : 0.71));
  let wheelie = clamp((s.pitch - s.grade) * 2, 0, 1);
  let angle = s.steer * tune.lock * 0.005 * (crawl ? 1.5 : 1);
  let desired = boat
    ? (-s.v * angle) / (0.79 * scale + 0.016 * speed * speed)
    : (-s.v * Math.tan(angle)) / (wb + 0.017 * speed * speed);
  let yawGrip = boat ? 1 : 1 - wheelie * 0.89;
  if (!s.air)
    s.rate = mix(
      s.rate,
      clamp(desired, -5.2, 5.2) * yawGrip * (slide && !boat ? 1.28 : 1),
      1 - Math.exp(-h * (boat ? 4.3 : 14) * grip),
    );
  let delta = s.rate * h;
  s.yaw += delta;
  let side = s.side * Math.cos(delta) + s.v * Math.sin(delta);
  s.v = s.v * Math.cos(delta) - s.side * Math.sin(delta);
  let lateral =
    limit *
    Math.sqrt(Math.max(0.18, 1 - (force / limit) ** 2)) *
    (slide && !boat ? 0.32 : 1);
  let ay = s.air
    ? 0
    : clamp(-side * (boat ? 5.4 : 23) * grip, -lateral, lateral);
  s.side = side + (ay - (s.air ? 0 : 9.81 * Math.sin(s.bank))) * h;
  s.spin -= (s.v * h) / (0.079 * scale);
  s.x += (-sn * s.v + cs * s.side) * h;
  s.z += (-cs * s.v - sn * s.side) * h;
  s.meters += Math.hypot(s.x - x, s.z - z);
  s.peak = Math.max(s.peak, speed);
  let hit = false;
  if (timed || !boat)
    for (let g of w.gates)
      for (let b of [-1, 1]) {
        let dx = s.x - g.p.x - b * w.width * g.r.x,
          dz = s.z - g.p.z - b * w.width * g.r.z,
          r = (boat ? 0.21 : 0.02) + track * 0.55,
          l = Math.hypot(dx, dz);
        if (l < r && l > 0.0001 && s.height < 0.5) {
          s.x += dx * (r / l - 1);
          s.z += dz * (r / l - 1);
          hit = true;
        }
      }
  if (hit && s.impact < s.t) {
    s.rr += clamp(s.side + old * 0.55, -10, 10);
    s.v *= -0.18;
    s.side *= 0.15;
    s.impact = s.t + 0.3;
  }
  if (
    boat &&
    shore(x, z, w.layout) > 0 &&
    shore(s.x, s.z, w.layout) > shoreDist &&
    shoreDist > 1.8
  ) {
    s.x = x;
    s.z = z;
    s.v *= 0.5;
    s.side = 0;
  }
  if (!boat && (Math.abs(s.x) > 71 || Math.abs(s.z) > 69)) {
    s.x = clamp(s.x, -71, 71);
    s.z = clamp(s.z, -69, 69);
    s.v = 0;
    s.side = 0;
  }
  let floor = contacts(s, w, timed),
    wasAir = s.air;
  s.vy -= 9.81 * h;
  s.height += s.vy * h;
  if (s.height > floor + 0.0015) {
    s.air = true;
    s.hang += h;
  } else {
    if (wasAir) {
      s.bounce = Math.max(-1.4, s.vy * 0.3);
      s.rr += Math.sin(s.roll - s.bank) * Math.abs(s.vy) * 1.3;
    }
    s.air = false;
    s.height = floor;
    s.hang = 0;
    s.vy = clamp(Math.tan(s.grade) * s.v + Math.tan(s.bank) * s.side, -8, 9);
  }
  // Angular acceleration from the load moment around the outside tire or chine.
  let ax = (s.v - old) / h,
    ratio = ((ax / 9.81) * cg) / (wb * 0.387),
    lat = boat ? ay / (11.6 * scale ** 0.2) : (ay * cg) / (9.81 * track * 0.5);
  let lift = s.pitch - s.grade,
    lean = s.roll - s.bank;
  if (s.air) {
    s.pr += h * (gas * (boat ? 1 : 6) - s.pr * 1.4 - (boat ? 2 : 1));
    s.rr *= Math.exp(-h * 0.35);
  } else {
    let bow = boat
      ? 0.119 * clamp(speed / 6) +
        0.035 * Math.sin(s.t * 6 + z) * clamp(speed / 10)
      : 0;
    let wheelTorque =
      !boat && !crawl && ratio > 1.16
        ? Math.max(0, ratio - 1.16) *
          (k === 0 ? [38, 52, 82, 121][w.spec.pack] : 40)
        : 0;
    let pitchTarget = bow + s.grade + clamp(ratio, -1, 1) * 0.046;
    s.pr +=
      h *
      ((pitchTarget - s.pitch) * (lift > 0.12 && !boat ? 50 : 220) +
        wheelTorque -
        s.pr * (lift > 0.12 ? 6 : 21));
    let tripping = Math.abs(lat) > 1 && speed > (boat ? 6 : 3) && !s.beach;
    let rollTarget =
      s.bank +
      clamp(lat) * (boat ? 0.31 : 0.115) +
      (boat ? 0.036 * Math.sin(s.t * 5 + x) : 0);
    s.rr +=
      h *
      ((rollTarget - s.roll) * (tripping ? 35 : 170) +
        (tripping ? Math.sign(lat) * (Math.abs(lat) - 1) * 155 : 0) -
        s.rr * (tripping ? 5 : 16));
  }
  s.roll += s.rr * h;
  s.pitch += s.pr * h;
  if (Math.abs(s.roll) > 1.33 || Math.abs(s.pitch) > 1.46) {
    s.tip = Math.abs(s.roll) > 1.33 ? "roll" : "pitch";
    s.sign = Math.sign(s[s.tip]);
    s.crash = boat ? "Capsized" : s.tip === "roll" ? "Rolled over" : "Flipped";
  }
  s.stunt =
    !boat && !s.air && s.pitch - s.grade > 0.16 ? (s.stunt || 0) + h : 0;
  s.bounce += (-s.compression * 640 - s.bounce * 25) * h;
  s.compression = clamp(s.compression + s.bounce * h, -0.035, 0.026);
  if (!timed) return;
  let g = w.gates[s.next % w.gates.length],
    dx = s.x - g.p.x,
    dz = s.z - g.p.z;
  if (
    (x - g.p.x) * g.d.x + (z - g.p.z) * g.d.z < 0 &&
    dx * g.d.x + dz * g.d.z >= 0 &&
    Math.abs(dx * g.r.x + dz * g.r.z) < w.width
  ) {
    s.splits.push(s.t);
    if (s.next === w.gates.length) s.finish = true;
    else s.next++;
  }
}
