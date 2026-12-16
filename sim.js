import { wetDistance, planingSpeed } from "./waters";
import { soil, channel } from "./river";
import { resolveContact, siteSurface, elevation } from "./sites";
import { axles } from "./axles";
import { transmission } from "./vehicles";
import { recovery } from "./fleet";
import { ground, shore, rampHeight } from "./terrain";
export const clamp = (n, a = -1, b = 1) => Math.max(a, Math.min(b, n));
export const mix = (a, b, k) => a + (b - a) * k;
export function reset(w) {
  const { p, a } = w.gates[0];
  return {
    height: w.river || w.site || w.relief ? ground(w, p.x, p.z, true) : 0,
    skimming: false,
    sunk: false,
    dry: null,
    skimMeters: 0,
    landingAngle: null,
    tumble: 0,
    scrub: 0,
    extraSpin: 0,
    motor: 0,
    bite: 1,
    loadFactor: 1,
    gear: "N",
    pull: false,
    reverseWindow: 0,
    slip: 0,
    ax: 0,
    low: !!w.indoor,
    penalty: 0,
    rescue: 0,
    overload: 0,
    support: w.river || w.site || w.relief ? ground(w, p.x, p.z, true) : 0,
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
  if (
    !w.boat &&
    (s.sunk || s.skimming || wetDistance(w, s.x, s.z, shore) < 0)
  ) {
    const dry = s.dry || n;
    s.x = dry.x;
    s.z = dry.z;
    s.yaw = dry.yaw + Math.PI;
  }
  if (s.beach) {
    s.x = s.wetX ?? 0;
    s.z = s.wetZ ?? 0;
    s.yaw += Math.PI;
  }
  Object.assign(s, {
    ...n,
    low: s.low,
    penalty: s.penalty,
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
  s.height = s.support = contacts(s, w, false);
  s.pitch = s.grade;
  s.roll = s.bank;
}
function contacts(s, w, timed) {
  let { wb, track } = w.spec,
    sn = Math.sin(s.yaw),
    cs = Math.cos(s.yaw);
  let h = [];
  // Finite tire footprint over crests, including wheelbase foreshortening on slopes.
  if (!w.boat) {
    wb *= Math.cos(s.grade);
    track *= Math.cos(s.bank);
  }
  const radius = w.spec.radius || (w.spec.crawl ? 0.09 : 0.079) * w.spec.scale;
  function patch(x, z) {
    let center = ground(w, x, z, timed);
    if (
      w.boat ||
      (!w.indoor &&
        !w.curbs?.near(x, z) &&
        (Math.abs(x) > 23 * (w.extent || 1) ||
          Math.abs(z) > 4 * (w.extent || 1)))
    )
      return center;
    for (let a of [-0.8, -0.42, 0.42, 0.8]) {
      let d = radius * a;
      center = Math.max(
        center,
        ground(w, x + d * sn, z + d * cs, timed) -
          radius * (1 - Math.sqrt(1 - a * a)),
      );
    }
    return center;
  }
  for (let r of [-1, 1])
    for (let f of [1, -1])
      h.push(
        patch(
          s.x + (r * track * cs - f * wb * sn) * 0.5,
          s.z - (r * track * sn + f * wb * cs) * 0.5,
          timed,
        ),
      );
  let y = (h[0] + h[1] + h[2] + h[3]) * 0.25,
    front = (h[0] + h[2] - h[1] - h[3]) * 0.25,
    right = (h[2] + h[3] - h[0] - h[1]) * 0.25;
  s.grade = Math.atan2(2 * front, Math.max(0.08, wb));
  s.bank = Math.atan2(2 * right, Math.max(0.07, track));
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

  let {
    scale,
    drive,
    top,
    crawl,
    cg,
    track,
    wb,
    k,
    front = 0.387,
    mass = 1,
    rwd = false,
  } = w.spec;
  const m = w.extent || 1,
    low = !boat && s.low,
    brakeOnly = !boat && transmission(s, gas, tune.immediate, h);
  if (!boat) {
    front = (tune.balance ?? front * 100) / 100;
    let weight = 1 + (tune.ballast || 0) / 100;
    mass *= weight;
    drive /= weight;
    cg /= Math.sqrt(weight);
  }
  const trim = boat ? ((tune.trim ?? 50) - 50) / 50 : 0,
    chop = boat ? (tune.chop ?? 20) / 100 : 0;
  // Transition scales with the square root of waterline length.
  const hullScale = Math.sqrt(scale / 0.66);
  const planing = boat ? clamp((Math.abs(s.v) / hullScale - 1.2) / 4, 0, 1) : 0;
  const wave = boat
    ? Math.sin(2.1 * s.x + 1.1 * s.z + s.t * 3.2) +
      0.56 * Math.sin(1.5 * s.z - 1.3 * s.x - s.t * 2.7)
    : 0;
  if (boat) {
    let payload = 1 + (tune.ballast || 0) / 100;
    drive /= payload;
    top /= Math.pow(payload, 0.21);
  }
  let rawGas = gas;
  if (low) {
    top = Math.min(top, 1.55 * scale ** 0.25);
    drive = Math.min(12, drive * 1.2);
  }
  if (!boat && gas < 0 && gas > -0.075) gas = 0;
  if (brakeOnly && s.v <= 0.05) gas = 0;

  let sn = Math.sin(s.yaw),
    cs = Math.cos(s.yaw),
    speed = Math.abs(s.v),
    old = s.v,
    x = s.x,
    z = s.z;
  let shoreDist = boat ? wetDistance(w, x, z, shore) : -100;
  if (!boat) {
    const d = wetDistance(w, x, z, shore);
    if (d > 1 && !s.air && !s.crash) s.dry = { x, z, yaw: s.yaw };
    if (s.sunk) {
      s.height = Math.max(-0.46, s.height - h * 0.55);
      s.pitch = Math.max(-0.55, s.pitch - h);
      return;
    }
    if (d < 0 && !s.air) {
      const min =
        planingSpeed(w.spec, tune.ballast) *
        (1 +
          0.4 * Math.abs(steer) +
          Math.abs(s.roll) * 0.32 +
          0.35 * (1 - Math.max(0, gas)));
      if (s.v < min || s.crash || s.vy < -5) {
        s.sunk = true;
        s.skimming = false;
        s.v = s.side = s.vy = 0;
        return;
      }
      if (!s.skimming) s.skimMeters = 0;
      s.skimming = true;
      s.skimMeters += s.v * h;
    } else if (d >= 0) s.skimming = false;
  }
  s.beach = shoreDist > (w.spec.jet ? -0.075 : -0.28);
  if (boat && shoreDist < -2) {
    s.wetX = x;
    s.wetZ = z;
  }
  if (s.crash) {
    if (boat && recovery(s, w, tune.auto, h, gas)) return;
    if (!boat && s.landingAngle !== null) {
      // Rotate the last fraction of a turn into the resting contact.
      s[s.tip] = mix(s[s.tip], s.landingAngle, 1 - Math.exp(-h * 17));
      s.v *= Math.exp(-h * 8);
      s.side *= Math.exp(-h * 8);
      if (Math.abs(s[s.tip] - s.landingAngle) < 0.015) {
        if (!s.landingAngle) {
          s.crash = null;
          s.pr = s.rr = 0;
          s.support = s.height;
          s.roll = s.pitch = 0;
        }
        s.landingAngle = null;
      }
      return;
    }
    if (!boat && s.tumble > 0) {
      // Resolve repeated edge impacts. Each half-turn sheds angular energy.
      const axis = s.tip,
        a = s[axis],
        sign = s.sign,
        before = Math.floor(Math.abs(a) / Math.PI);
      const floor = ground(w, x, z, timed);
      s.vy -= 9.81 * h;
      s.height += s.vy * h;
      const hit = s.height <= floor;
      if (hit) {
        s.height = floor;
        s.vy = Math.max(0, -s.vy * 0.24 - 0.12);
        const r = Math.max(0.05, track * 0.48);
        const gx =
          (ground(w, x + r, z, timed) - ground(w, x - r, z, timed)) / (2 * r);
        const gz =
          (ground(w, x, z + r, timed) - ground(w, x, z - r, timed)) / (2 * r);
        s.v += h * 9.81 * clamp(sn * gx + cs * gz);
        s.side += h * 9.81 * clamp(-cs * gx + sn * gz);
      }
      const drag = Math.exp(-(hit ? 3.7 : 0.1) * h);
      s.v *= drag;
      s.side *= drag;
      s.x += (-sn * s.v + cs * s.side) * h;
      s.z += (-cs * s.v - sn * s.side) * h;
      if (w.site) resolveContact(s, w, x, z);
      const bounds =
        w.basin?.bounds ||
        w.site?.bounds ||
        (w.indoor
          ? [-12.2, 12.2, -6.8, 6.8]
          : [-71 * m, 71 * m, -69 * m, 69 * m]);
      s.x = clamp(s.x, bounds[0], bounds[1]);
      s.z = clamp(s.z, bounds[2], bounds[3]);
      s[axis] += sign * s.tumble * h;
      s.tumble *= Math.exp(-h * (hit ? 1.85 : 0.12));
      if (hit && Math.floor(Math.abs(s[axis]) / Math.PI) > before) {
        s.vy += Math.min(1.5, s.tumble * track * 0.21);
        s.tumble *= 0.76;
      }
      if (hit && s.tumble < 3.8) {
        s.tumble = 0;
        s.air = false;
        s.vy = 0;
        const turns = Math.max(1, Math.round(Math.abs(s[axis]) / Math.PI));
        s[axis] -= sign * 2 * Math.PI * Math.floor(turns / 2);
        s.landingAngle = turns % 2 ? sign * Math.PI : 0;
      }
      return;
    }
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
  if (w.site && !boat) {
    s.surface = siteSurface({ ...w, off: s.off }, x, z);
    s.off = s.surface === 0 || s.surface === 3;
  }
  let grip = tune.grip * 0.01,
    rock =
      !w.river &&
      !w.site &&
      !boat &&
      (w.indoor || (Math.abs(x) < 21 * m && Math.abs(z) < 3 * m));
  const loose =
    rock &&
    (w.indoor
      ? z < -3.35
      : Math.abs(x / m + 10) < 3.4 || Math.abs(x / m - 11) < 3);
  const contact = clamp(
    1 - (Math.max(...s.travel) - Math.min(...s.travel)) / (scale * 0.21),
    0.52,
    1,
  );
  const frontLoad = clamp(
    front - ((s.ax / 9.81 + Math.sin(s.grade)) * cg) / wb,
    0.03,
    0.97,
  );
  const normal =
    9.81 * mass * Math.max(0.28, Math.cos(s.grade) * Math.cos(s.bank));

  let limit = grip * (boat ? 18 : rock ? 14 : s.off ? 12 : 18.9),
    power = tune.power * 0.01;
  if (w.site && !boat) limit = grip * [10.6, 16.2, 18.6, 9.5, 13.8][s.surface];
  if (w.river && !boat) {
    s.surface = soil(x, z, w.river(x, z));
    limit = grip * [10.6, 11.8, 7.2, 15.5][s.surface];
    s.off = s.surface === 0 || s.surface === 2;
  }
  if (rock && !s.air) {
    const mu =
      grip * (loose ? 1.08 : w.indoor ? 1.38 : 1.22) * (crawl ? 1.25 : 1);
    limit = (mu * normal * contact) / mass;
    // Cross-axle twist and side slope consume the same tire budget as drive.
    const obstacle = w.stones && (w.indoor ? z < -3.35 : Math.abs(z) < 2.75);
    if (obstacle) {
      const cross = Math.abs(Math.sin(s.bank)) * 9.81;
      const steep = clamp((Math.abs(s.grade) - 0.27) * 2.25, 0, 1);
      const uneven = clamp((1 - contact) * 3, 0, 1);
      const stress = clamp(steep * 0.58 + uneven * 0.52 + cross * 0.042, 0, 1);
      const spin = clamp((Math.abs(gas) - 0.38) * 1.62, 0, 1);
      s.scrub = mix(
        s.scrub,
        stress * spin,
        1 - Math.exp(-h * (spin > 0 ? 12 : 4)),
      );
      limit *= 1 - (loose ? 0.45 : 0.32) * s.scrub;
      limit *= Math.sqrt(Math.max(0.18, 1 - (cross / Math.max(1, limit)) ** 2));
    } else s.scrub = 0;
  }
  let braking = brakeOnly || (gas * s.v < 0 && speed > 0.12);
  let thrust =
    gas * (braking ? tune.brake * 0.16 : drive * power * (gas < 0 ? 0.46 : 1));
  let drag = drive * (s.v / top) * Math.abs(s.v / top);
  if (!boat && !crawl && !low) {
    // Near stall the ESC limits current. As motor speed rises, back EMF
    // reduces available wheel torque. Separate rolling loss from that taper.
    const cmd = braking ? 0 : gas;
    const slew = 3 + 0.19 * (tune.punch ?? 70);
    s.motor =
      cmd * s.motor < 0 || Math.abs(cmd) < Math.abs(s.motor)
        ? cmd
        : s.motor + clamp(cmd - s.motor, -slew * h, slew * h);
    const motorLimit = Math.min(18.9 * (rwd ? 1 - front : 1), drive);
    const rolling = 0.055 * top;
    const loaded =
      (top *
        (Math.sqrt(rolling * rolling + 4 * drive * motorLimit) - rolling)) /
      (2 * drive);
    const aero = 0.16 * motorLimit;
    const loadTorque = aero + 0.055 * loaded;
    drag = Math.sign(s.v) * aero * (speed / loaded) ** 2;
    if (braking) {
      thrust *= 1 + 0.38 * clamp((speed - 9) / 8, 0, 1);
    } else {
      let fraction = Math.abs(s.motor) * (gas < 0 ? 0.46 : 1);
      thrust =
        Math.sign(gas) *
        Math.max(
          0,
          drive * fraction * power - ((drive - loadTorque) * speed) / loaded,
        );
    }
    limit *= s.loadFactor;
  } else s.motor = gas;
  if (boat) {
    // Propeller unloads on wave crests and needs time to re-engage after a jump.
    let exposed = s.air
      ? 1
      : clamp((wave - 0.48) * chop * planing * (0.6 + 0.25 * trim), 0, 0.85);
    s.bite = mix(
      s.bite,
      1 - exposed,
      1 - Math.exp(-h * (exposed > 1 - s.bite ? 36 : 8)),
    );
    // Displacement resistance peaks before the hull planes. Bow-down trim wets more surface.
    drag *=
      1 +
      0.29 * Math.sin(planing * Math.PI) +
      0.095 * Math.max(0, -trim) +
      0.078 * chop * chop +
      0.12 * Math.abs(s.steer) * planing +
      0.13 * clamp((Math.abs(s.side) / Math.max(1, speed)) * 4, 0, 1) * planing;
    if (!braking) thrust *= s.bite * (0.38 + 0.62 * Math.abs(gas));
  }
  let capacity = limit * (rwd && !braking ? 1 - frontLoad : 1);
  const demand =
    boat || s.air || braking
      ? 0
      : Math.max(0, (Math.abs(thrust) - capacity) / Math.max(1, capacity));
  s.slip = mix(
    s.slip,
    clamp(demand * 1.3 + (rock ? s.scrub * 0.62 : 0), 0, 1),
    1 - Math.exp(-h * (demand > 0 ? 11 : 6)),
  );
  // Resolve drive and turn together. At full motor demand the tires can
  // trade forward force for cornering force instead of locking out steering.
  const turnDemand =
    !boat && !braking && !rwd && s.v > 0
      ? Math.tanh(Math.abs(s.steer) * tune.lock * 0.022) *
        clamp((s.v - 1.8) / 2.3, 0, 1)
      : 0;
  const longitudinal = capacity * Math.sqrt(1 - (turnDemand * 0.86) ** 2);
  let force =
    clamp(thrust, -longitudinal, longitudinal) *
    (rock ? 1 - (loose ? 0.28 : 0.18) * s.slip : 1);
  if (!boat && speed > top)
    drag = Math.sign(s.v) * Math.min(20, Math.abs(drag));

  let slope = 9.81 * Math.sin(s.grade);
  let accel =
    force - drag - (boat ? 0.16 : s.off && !rock ? 0.32 : 0.055) * s.v - slope;
  if (rock && !s.air) {
    accel -= s.v * (crawl ? 0.12 : 0.34);
    if (low && gas && !braking && !w.stones)
      accel += clamp(slope, -2, 2) * Math.abs(gas) * (1 - s.slip);
  }
  if (w.river && !boat) accel -= s.v * [0.14, 0.25, 0.86, 0.09][s.surface];
  if (slide && !boat) accel -= s.v * 2.4;
  if (s.beach) {
    let normalVelocity =
      w.river || w.basin
        ? ((w.river || w.basin.bank)(
            x + (-sn * s.v + cs * s.side) * h,
            z + (-cs * s.v - sn * s.side) * h,
          ) -
            shoreDist) /
          h
        : (x * (-sn * s.v + cs * s.side) + z * (-cs * s.v - sn * s.side)) /
          Math.max(1, Math.hypot(x, z));
    if (normalVelocity >= 0 && shoreDist > 0 && gas * s.v >= 0)
      accel = -s.v * 14;
    else accel -= s.v * 2;
    s.side *= Math.exp(-h * 11);
  }
  if (s.skimming) {
    accel = -s.v * (0.19 + 0.72 * (1 - gas) + 0.7 * Math.abs(steer));
    limit *= 0.14;
  }
  if (s.air) accel = -0.035 * s.v;
  s.v = clamp(s.v + accel * h, -top * 0.44, top * 1.25);
  if (brakeOnly && !s.air && Math.abs(slope) < limit) {
    if ((old >= 0 && s.v < 0) || Math.abs(s.v) < 0.065) s.v = 0;
    else if (old < 0) s.v = Math.min(0, s.v + h * tune.brake * 0.16);
  }

  if (!gas && !s.air)
    s.v =
      Math.sign(s.v) *
      Math.max(
        0,
        Math.abs(s.v) -
          h *
            (crawl || low
              ? Math.min(limit, 10)
              : boat
                ? 0.25
                : 0.31 + (tune.dragBrake ?? 4) * 0.1),
      );
  let wheelie = clamp((s.pitch - s.grade) * 2, 0, 1);
  let angle = s.steer * tune.lock * 0.005 * (crawl ? 1.5 : 1);
  let desired = boat
    ? (-s.v *
        angle *
        (w.spec.turn || 1) *
        (1 - 0.08 * trim) *
        (0.8 + 0.2 * Math.abs(gas) * s.bite)) /
      (0.85 * scale + 0.018 * speed * speed)
    : (-s.v * Math.tan(angle)) / (wb + 0.017 * speed * speed);
  // Steering on a jet follows pump thrust and falls away on lift.
  if (w.spec.jet) desired *= 0.06 + 1.32 * Math.sqrt(Math.abs(gas)) * s.bite;
  let yawGrip = boat
    ? 1
    : (1 - wheelie * 0.89) *
      clamp(1 + (frontLoad - front) * 0.43, 0.68, 1.25) *
      (1 - s.slip * (rock ? 0.46 : 0.08));

  let dynamic =
    !boat && !s.air && s.v > 1.8 ? clamp((s.v - 1.8) / 2.3, 0, 1) : 0;
  let corner = dynamic
    ? axles(s, {
        speed,
        wb,
        track,
        front,
        frontLoad,
        limit,
        force,
        braking,
        rwd,
        slide,
        angle,
        wheelie,
        h,
      })
    : null;
  if (!s.air)
    s.rate = mix(
      s.rate,
      clamp(desired, -5.2, 5.2) * yawGrip * (slide && !boat ? 1.28 : 1),
      1 -
        Math.exp(
          -h * (boat ? (w.spec.shape === "cat" ? 3.5 : 4.3) : 14) * grip,
        ),
    );

  if (corner) {
    s.rate = mix(s.rate, corner.rate, dynamic);
    s.v -= corner.loss * h * dynamic;
  }
  let delta = s.rate * h;
  s.yaw += delta;
  let side = s.side * Math.cos(delta) + s.v * Math.sin(delta);
  s.v = s.v * Math.cos(delta) - s.side * Math.sin(delta);
  let lateral =
    limit *
    Math.sqrt(Math.max(0.18, 1 - (force / limit) ** 2)) *
    (slide && !boat ? 0.32 : 1) *
    (rock ? 1 - 0.56 * s.slip : 1);
  let ay = s.air
    ? 0
    : clamp(-side * (boat ? 5.4 : 23) * grip, -lateral, lateral);
  if (corner) ay = mix(ay, corner.ay, dynamic);
  s.side = side + (ay - (s.air ? 0 : 9.81 * Math.sin(s.bank))) * h;
  s.extraSpin =
    (s.extraSpin || 0) -
    (s.slip * Math.sign(gas) * Math.min(5, top) * h) /
      (w.spec.radius || 0.079 * scale);
  s.spin -=
    ((s.v + s.slip * Math.sign(gas) * Math.min(5, top)) * h) /
    (w.spec.radius || 0.079 * scale);

  if (!s.air && !boat && rock) {
    let hill = Math.abs(Math.sin(s.bank));
    if (hill * 9.81 < lateral && Math.abs(s.side) < 0.65 && s.scrub < 0.26)
      s.side *= Math.exp(-h * (crawl ? 75 : 24));
    if ((crawl || low) && !gas && !s.v && hill * 9.81 < lateral) s.side = 0;
  }
  let forward = s.v * (boat || s.air ? 1 : Math.cos(s.grade)),
    across = s.side * (boat || s.air ? 1 : Math.cos(s.bank));
  s.x += (-sn * forward + cs * across) * h;
  s.z += (-cs * forward - sn * across) * h;
  if (w.river) {
    const d = w.river(s.x, s.z);
    if (
      w.layout === 9 &&
      boat &&
      !s.air &&
      d < -0.2 &&
      Math.abs(x) > 13 &&
      Math.abs(x) < 37
    ) {
      const flow =
        0.48 *
        clamp((-d - 0.2) / 2, 0, 1) *
        Math.sin((Math.PI * (Math.abs(x) - 13)) / 24);
      s.x += flow * h;
      s.z += flow * h * 0.588 * Math.cos(x * 0.098);
    }
  }
  s.meters += Math.hypot(s.x - x, s.z - z);
  s.peak = Math.max(s.peak, speed);
  let hit = w.site ? resolveContact(s, w, x, z) : false;
  if (!w.meeting && (timed || !boat))
    for (let g of w.gates)
      for (let b of [-1, 1]) {
        let dx = s.x - g.p.x - b * w.width * g.r.x,
          dz = s.z - g.p.z - b * w.width * g.r.z,
          r = (boat ? 0.21 : 0.02) + track * 0.55,
          l = Math.hypot(dx, dz);
        if (
          l < r &&
          l > 0.0001 &&
          (w.indoor || s.height - elevation(w.layout, g.p.x, g.p.z, m) < 0.5)
        ) {
          s.x += dx * (r / l - 1);
          s.z += dz * (r / l - 1);
          hit = true;
        }
      }
  if (hit && s.impact < s.t && w.indoor) {
    s.penalty += 2;
    s.impact = s.t + 0.8;
    s.v *= 0.45;
  }
  if (hit && s.impact < s.t) {
    s.rr += clamp(s.side + old * 0.55, -10, 10);
    s.v *= -0.18;
    s.side *= 0.15;
    s.impact = s.t + 0.3;
  }
  if (
    boat &&
    shoreDist > 0 &&
    wetDistance(w, s.x, s.z, shore) > shoreDist &&
    shoreDist > 1.8
  ) {
    s.x = x;
    s.z = z;
    s.v *= 0.5;
    s.side = 0;
  }
  let xmax = w.indoor ? 12.22 : 71 * m,
    zmax = w.indoor ? 6.86 : 69 * m;
  if (w.basin || w.site) {
    let [a, b, c, d] = w.basin?.bounds || w.site.bounds;
    if (s.x < a || s.x > b || s.z < c || s.z > d) {
      s.x = clamp(s.x, a, b);
      s.z = clamp(s.z, c, d);
      s.v *= 0.08;
      s.side = 0;
    }
  } else if (!boat && (s.x < -xmax || s.x > 249 * m || Math.abs(s.z) > zmax)) {
    s.x = clamp(s.x, -xmax, 249 * m);
    s.z = clamp(s.z, -zmax, zmax);
    s.v = 0;
    s.side = 0;
  }

  let prevGrade = s.grade,
    prevBank = s.bank,
    floor = contacts(s, w, timed),
    wasAir = s.air;
  if (boat) {
    s.vy -= 9.81 * h;
    s.height += s.vy * h;
    s.air = s.height > floor + 0.0015;
    if (!s.air) {
      if (wasAir) s.rr += Math.sin(s.roll - s.bank) * Math.abs(s.vy) * 1.3;
      s.height = floor;
      s.vy = clamp(Math.tan(s.grade) * s.v + Math.tan(s.bank) * s.side, -8, 9);
    }
  } else {
    // Damped suspension with static sag. Contact force cannot pull the chassis down.
    const stroke = (w.spec.stroke ?? (crawl ? 0.048 : 0.033)) * scale,
      omega = (crawl ? 31 : 38) / Math.sqrt(scale);
    const slopeSpeed = clamp((floor - s.support) / h, -9, 9);
    s.support = floor;
    const gap = s.height - floor,
      closing = slopeSpeed - s.vy;
    let normal =
      gap > stroke
        ? 0
        : clamp(
            9.81 -
              gap * omega * omega +
              (closing * omega * 1.36 * (tune.damping || 100)) / 100,
            0,
            145,
          );
    // Damped contact load filters brief impacts and unloads tires over crests.
    s.loadFactor = mix(
      s.loadFactor,
      clamp(normal / 9.81, 0.23, 1.23),
      1 - Math.exp(-h * 32),
    );
    s.vy += (normal - 9.81) * h;
    s.height += s.vy * h;
    if (s.height < floor - stroke) {
      s.height = floor - stroke;
      s.vy = slopeSpeed + Math.max(0, closing) * 0.055;
    }
    // At the foot of a launch ramp the damper can kick the chassis
    // above the plane in a single step. Keep the tires on the rising face
    // while they are in contact, then release along its tangent at the lip.
    if (!timed && !wasAir && w.jumps?.length && rampHeight(w, s.x, s.z) > 0) {
      const slope = Math.tan(s.grade) * s.v + Math.tan(s.bank) * s.side;
      const prior = Math.tan(prevGrade) * s.v + Math.tan(prevBank) * s.side;
      if (prior > 0.5 && slope < prior * 0.55 && speed > 2.2) {
        s.vy = clamp(prior, 0, 9);
        s.height = Math.max(s.height, floor + stroke * 0.64);
        normal = 0;
      } else if (slope > 0.1 && speed > 1) {
        s.vy = Math.min(s.vy, slope * 1.03);
        s.height = Math.min(floor + stroke * 0.3, s.height);
      }
    }
    if (!wasAir) s.freeSpin = clamp(speed / top, 0, 1);
    s.air = normal === 0 && s.height > floor + stroke * 0.6;
    if (s.air) {
      if (!wasAir) {
        // Resolve the ramp tangent into horizontal and vertical velocity once.
        const rise = clamp(
          Math.max(0, Math.sin(prevGrade) * s.v + Math.sin(prevBank) * s.side),
          0,
          9,
        );
        const takeoff = Math.max(
          0,
          Math.min(s.vy, Math.hypot(s.v, s.side) * 0.84),
        );
        s.vy = Math.min(Math.max(takeoff, rise), Math.hypot(s.v, s.side) * 0.9);
        const ratio = Math.sqrt(
          Math.max(0, 1 - s.vy ** 2 / Math.max(0.001, s.v ** 2 + s.side ** 2)),
        );
        s.v *= ratio;
        s.side *= ratio;
      }
      s.grade = prevGrade;
      s.bank = prevBank;
    } else {
      if (wasAir) {
        // Normal landing speed relative to the downslope controls rebound.
        const impact = Math.max(0, closing);
        const skew = Math.sin(s.pitch - s.grade);
        s.pr -= skew * impact * 1.5;
        if (impact > 2.6 && s.height <= floor + stroke) {
          s.vy =
            slopeSpeed +
            clamp(((impact - 2.6) * 0.21 * 100) / (tune.damping || 100), 0, 2);
          s.height = Math.max(s.height, floor);
        }
        s.bounce = -Math.min(0.85, Math.max(0, closing) * 0.13);
        s.rr += Math.sin(s.roll - s.bank) * Math.max(0, closing) * 1.1;
        s.v *=
          1 -
          clamp(
            Math.abs(s.pitch - s.grade) * Math.max(0, closing) * 0.018,
            0,
            0.22,
          );
      }
      let blend = 1 - Math.exp(-h * (crawl ? 38 : 28));
      s.grade = mix(prevGrade, s.grade, blend);
      s.bank = mix(prevBank, s.bank, blend);
      if (!wasAir) {
        s.pitch += s.grade - prevGrade;
        s.roll += s.bank - prevBank;
      }
      for (let i = 0; i < 4; i++) {
        let front = i % 2 ? -1 : 1,
          right = i < 2 ? -1 : 1;
        let dx = front * wb * 0.5 * (Math.tan(s.grade) - Math.tan(s.pitch));
        let dz = right * track * 0.5 * (Math.tan(s.bank) - Math.tan(s.roll));
        s.travel[i] = clamp(
          s.travel[i] + floor - s.height + dx + dz,
          -stroke,
          stroke,
        );
      }
    }
  }
  s.hang = s.air ? s.hang + h : 0;
  // Angular acceleration from the load moment around the outside tire or chine.
  let ax = (s.v - old) / h,
    ratio = ((ax / 9.81) * cg) / (wb * front),
    lat = boat
      ? ay / ((w.spec.shape === "cat" ? 18.6 : 15.9) * scale ** 0.08)
      : (ay * cg) / (9.81 * track * 0.5);
  s.ax = mix(s.ax, clamp(accel + slope, -28, 28), 1 - Math.exp(-h * 18));
  let lift = s.pitch - s.grade,
    lean = s.roll - s.bank;
  if (s.air) {
    if (boat) s.pr += h * (gas - s.pr * 1.4 - 2);
    else {
      let wheelTarget = gas > 0 ? gas : gas < 0 ? 0 : s.freeSpin;
      let change = (wheelTarget - s.freeSpin) * (1 - Math.exp(-h * 8));
      s.freeSpin += change;
      s.pr += change * 2.15 - h * (s.pr * 0.65 + 0.28);
    }
    s.rr *= Math.exp(-h * 0.35);
  } else {
    let bow = boat
      ? (w.spec.shape === "cat" ? 0.067 : 0.119) * planing +
        0.055 * Math.sin(planing * Math.PI) +
        0.065 * trim * planing +
        0.065 * chop * wave * (0.3 + planing) +
        0.02 * Math.abs(gas) * s.bite +
        0.035 * clamp(s.ax / 10) * planing
      : 0;
    let wheelTorque =
      !boat && ratio > 1.16
        ? Math.max(0, ratio - 1.16) * clamp(3.3 * drive * power, 28, 126)
        : 0;
    // Rear lift is driven by braking moment about the front axle, including deceleration on slopes.
    const load =
      braking && !boat && old > 0
        ? (Math.max(0, -s.ax) * cg) / (9.81 * wb * (1 - front))
        : 0;
    const bite = clamp((speed - 5) / 7, 0, 1) * clamp(-rawGas, 0, 1);
    let brakeTorque = boat
      ? 0
      : Math.max(0, load - 0.46) *
        bite *
        (130 + 90 * clamp((speed - 10) / 5, 0, 1));
    if (!boat && lift < -0.48 && s.pr < 0)
      brakeTorque += Math.max(0, -lift - 0.48) * 80;
    let pitchTarget = bow + s.grade + (boat ? 0 : clamp(ratio, -1, 1) * 0.046);
    s.pr +=
      h *
      ((pitchTarget - s.pitch) * (Math.abs(lift) > 0.12 && !boat ? 50 : 220) -
        brakeTorque +
        wheelTorque -
        s.pr * (Math.abs(lift) > 0.12 ? 6 : 21));
    // A short rudder input banks the hull. Only sustained lateral load or a hard impact can trip it.
    let cat = w.spec.shape === "cat";
    let risk =
      boat && speed > (cat ? 13 : 10) && Math.abs(s.steer) > 0.83 && !s.beach
        ? Math.abs(lat) *
          Math.min(1.46, speed / (cat ? 16 : 13)) *
          Math.max(1, (Math.abs(angle) / 0.5) ** 2) *
          (1 + 0.17 * trim + 0.16 * chop * Math.max(0, wave))
        : 0;
    s.overload = mix(
      s.overload,
      risk,
      1 - Math.exp(-h * (risk > s.overload ? 4.6 : 8)),
    );
    // A tire catching while sliding converts lateral momentum into roll.
    let catchLoad = !boat
      ? ((Math.abs(s.side) * Math.abs(ay) * cg) / (track * 9.81)) *
        (rock ? 1.1 : 0.29)
      : 0;
    if (!boat) lat += Math.sign(ay) * Math.min(1.6, catchLoad);
    let tripping = boat
      ? s.overload > 1.03 && risk > 1.03
      : Math.abs(lat) > 1 && speed > 3;
    let rollTarget =
      s.bank +
      clamp(lat) * (boat ? -(w.spec.bank || 0.27) : 0.115) +
      (boat
        ? (0.012 + 0.045 * chop) * Math.sin(s.t * 5 + x) +
          chop * 0.058 * wave * Math.sin(s.yaw) +
          0.017 * gas * (1 - planing)
        : 0);
    s.rr +=
      h *
      ((rollTarget - s.roll) * (tripping ? 35 : 170) +
        (tripping
          ? Math.sign(lat) *
            (boat ? (s.overload - 1) * 125 : (Math.abs(lat) - 1) * 155)
          : 0) -
        s.rr * (tripping ? 5 : boat ? 21 : 16));
  }
  s.roll += s.rr * h;
  s.pitch += s.pr * h;
  if (Math.abs(s.roll) > 1.33 || Math.abs(s.pitch) > 1.46) {
    s.tip = Math.abs(s.roll) > 1.33 ? "roll" : "pitch";
    s.sign = Math.sign(s[s.tip]);
    if (!boat)
      s.tumble = clamp(
        4 +
          Math.abs(s.tip === "roll" ? s.rr : s.pr) * 0.54 +
          (s.tip === "roll" ? Math.abs(s.side) + 0.26 * speed : speed * 0.63) /
            Math.sqrt(scale),
        4,
        30,
      );
    s.crash = boat ? "Capsized" : s.tip === "roll" ? "Rolled over" : "Flipped";
  }
  s.stunt =
    !boat && !s.air && s.pitch - s.grade > 0.16 ? (s.stunt || 0) + h : 0;
  s.bounce += (-s.compression * 640 - s.bounce * 25) * h;
  s.compression = clamp(s.compression + s.bounce * h, -0.035, 0.026);
  if (!timed && !w.indoor && !w.meeting && !(boat && w.basin)) return;
  let g = w.gates[s.next % w.gates.length],
    dx = s.x - g.p.x,
    dz = s.z - g.p.z;
  if (
    (x - g.p.x) * g.d.x + (z - g.p.z) * g.d.z < 0 &&
    dx * g.d.x + dz * g.d.z >= 0 &&
    Math.abs(dx * g.r.x + dz * g.r.z) < w.width
  ) {
    s.splits.push(s.t);
    if (s.next === w.gates.length) {
      if (timed) s.finish = true;
      else {
        s.next = 1;
        s.laps = (s.laps || 0) + 1;
        s.splits = [];
      }
    } else s.next++;
  }
}
