// Car dynamics for everything except low range and dedicated crawlers.
// Wheel speed is a state, so tires can spin, lock and recover. Each corner has
// its own spring, damper, bump stop and droop, and its load sets its grip.
// Forces are divided by mass. Local right is +, r is + for a right turn.
const G = 9.81,
  clamp = (n, a = -1, b = 1) => Math.max(a, Math.min(b, n)),
  mix = (a, b, k) => a + (b - a) * k;
// mu: peak grip. kp / ap: slip ratio and slip angle at the peak. slide: how much
// grip is left when sliding. roll: rolling loss in m/s². Loose ground peaks later
// and falls away less, so the car drifts instead of snapping.
export const surfaces = {
  grass: { mu: 0.88, kp: 0.2, ap: 0.24, slide: 0.86, roll: 0.62, rough: 0.0016 },
  pavers: { mu: 1.24, kp: 0.11, ap: 0.14, slide: 0.8, roll: 0.2, rough: 0.0009 },
  asphalt: { mu: 1.38, kp: 0.1, ap: 0.125, slide: 0.78, roll: 0.16, rough: 0.0003 },
  desert: { mu: 0.74, kp: 0.26, ap: 0.3, slide: 0.92, roll: 0.75, rough: 0.0019 },
  dirt: { mu: 1.0, kp: 0.17, ap: 0.2, slide: 0.88, roll: 0.34, rough: 0.0014 },
  track: { mu: 1.16, kp: 0.14, ap: 0.17, slide: 0.85, roll: 0.26, rough: 0.0008 },
  gravel: { mu: 0.84, kp: 0.22, ap: 0.26, slide: 0.9, roll: 0.55, rough: 0.002 },
  sand: { mu: 0.6, kp: 0.32, ap: 0.36, slide: 0.95, roll: 1.35, rough: 0.0014 },
  floor: { mu: 1.3, kp: 0.11, ap: 0.13, slide: 0.8, roll: 0.16, rough: 0.0002 },
  rock: { mu: 1.2, kp: 0.15, ap: 0.17, slide: 0.86, roll: 0.45, rough: 0.0008 },
  water: { mu: 0.16, kp: 0.5, ap: 0.5, slide: 1, roll: 0.3, rough: 0 },
};
const site = ["grass", "pavers", "asphalt", "desert", "dirt"],
  river = ["grass", "gravel", "sand", "track"];
export function surfaceName(w, s, rock) {
  if (s.skimming) return "water";
  if (w.site) return site[s.surface ?? 0];
  if (w.river) return river[s.surface ?? 0];
  if (w.indoor) return "floor";
  if (rock) return "rock";
  return s.off ? "grass" : "track";
}
// Magic-formula shape normalised to 1 at rho = 1, falling to `slide`.
function curve(rho, slide) {
  if (rho <= 0) return 0;
  const C = 2 - (2 / Math.PI) * Math.asin(slide),
    B = Math.tan(Math.PI / (2 * C));
  return Math.sin(C * Math.atan(B * rho));
}
export function carOf(p, tune) {
  const front = (tune.balance ?? (p.front ?? 0.387) * 100) / 100,
    weight = 1 + (tune.ballast || 0) / 100,
    { wb, track, scale } = p;
  // `top` in the car tables is the unloaded figure. This is the published one.
  const limit = Math.min(18.9 * (p.rwd ? 1 - (p.front ?? 0.387) : 1), p.drive),
    loss = 0.055 * p.top,
    top =
      (p.top * (Math.sqrt(loss * loss + 4 * p.drive * limit) - loss)) /
      (2 * p.drive);
  const omega = 27 / Math.sqrt(scale) / Math.sqrt(weight);
  return {
    front,
    weight,
    lf: wb * (1 - front),
    lr: wb * front,
    cg: p.cg / Math.sqrt(weight),
    omega,
    zeta: (0.52 * (tune.damping || 100)) / 100,
    stroke: (p.stroke ?? 0.034) * scale,
    help: tune.help !== false,
    bar: p.k === 0 && !p.real,
    kp: (0.4 * wb) ** 2,
    kr: (0.43 * track) ** 2,
    iz: 0.3 * wb * wb + 0.09 * track * track,
    share: [front / 2, (1 - front) / 2, front / 2, (1 - front) / 2],
    drive: (p.drive * tune.power * 0.01) / weight,
    top,
    free: top * 1.22 * Math.min(1.12, (tune.power * 0.01) ** 0.4),
    tire: (p.tire ?? (p.real ? 1.04 : [1.3, 1.02, 1, 1][p.k])) * tune.grip * 0.01,
  };
}
const N = 4,
  spinMass = 0.11;
export function driveCar(s, w, tune, input, h, env) {
  const p = w.spec,
    c = carOf(p, tune),
    [stick, gas, slide] = input,
    { lf, lr } = c,
    rwd = !!p.rwd,
    ground = surfaces[env.surface],
    dt = h / N;
  s.steer = mix(s.steer, stick, 1 - Math.exp(-h * 15));
  s.sprung = true;
  s.tread = env.surface;
  const braking = env.brake;
  // Trigger to motor. Punch sets how fast torque may build.
  const cmd = braking || slide ? 0 : gas * (gas < 0 ? 0.46 : 1),
    slew = (3 + 0.19 * (tune.punch ?? 70)) * h;
  s.motor =
    cmd * s.motor < 0 || Math.abs(cmd) < Math.abs(s.motor)
      ? cmd
      : s.motor + clamp(cmd - s.motor, -slew, slew);
  const brake = braking ? tune.brake * 0.16 * Math.abs(gas) : 0,
    drag = !gas && !braking ? 0.18 + (tune.dragBrake ?? 4) * 0.1 : 0;
  let angle =
    (s.steer * tune.lock * 0.005) / (1 + 0.0036 * Math.max(0, s.v) ** 2);
  if (tune.help !== false && s.v > 2 && !s.air && !slide) {
    // The gyro many club cars carry. It counter-steers when the tail steps out.
    const want = clamp(
        (s.v * Math.tan(angle)) / p.wb,
        (-0.95 * ground.mu * c.tire * G) / s.v,
        (0.95 * ground.mu * c.tire * G) / s.v,
      ),
      over = -s.rate - want;
    if (over * -s.rate > 0) s.gyro = mix(s.gyro || 0, clamp(over * 0.28, -0.4, 0.4), 1 - Math.exp(-h * 40));
    else s.gyro = mix(s.gyro || 0, 0, 1 - Math.exp(-h * 20));
    angle -= s.gyro;
  } else s.gyro = 0;
  s.wheelAngle = angle;
  const sd = Math.sin(angle),
    cd = Math.cos(angle);
  const load = s.corner || c.share.map((x) => x * G);
  let nf = load[0] + load[2],
    nr = load[1] + load[3];
  // A tire carrying more than its share grips proportionally less.
  const sens = (n, rest) => clamp(1 - 0.09 * (n / Math.max(0.1, rest) - 1), 0.72, 1.06),
    lean = (a, b) => 1 - 0.07 * Math.min(1, Math.abs(a - b) / Math.max(0.5, a + b));
  const mu = ground.mu * c.tire * env.grip,
    mf = mu * nf * sens(nf, G * c.front) * lean(load[0], load[2]),
    mr = mu * 1.14 * nr * sens(nr, G * (1 - c.front)) * lean(load[1], load[3]);
  const top = c.top,
    aero = Math.max(0.0008, (0.18 * p.drive - ground.roll - 0.3) / (top * top));
  let v = s.v,
    side = s.side,
    r = -s.rate,
    ws = s.ws ?? s.v,
    wf = s.wf ?? s.v,
    fxAll = 0,
    fyAll = 0,
    use = 0;
  if (!Number.isFinite(ws)) ws = v;
  const gx = s.air ? 0 : G * Math.sin(s.grade),
    gy = s.air ? 0 : G * Math.sin(s.bank);
  const before = ws;
  // Full throttle unloads the front tires, so help also leaves some weight on
  // them in a turn.
  const most =
      tune.help === false || s.air || v < 2
        ? Infinity
        : mu * G * (1 - 0.72 * Math.min(1, 1.25 * Math.abs(s.steer))),
    cap = (t) => clamp(t, -most, most);
  for (let k = 0; k < N; k++) {
    const a = Math.abs(v),
      base = Math.max(a, 1.1),
      blend = s.air ? 0 : clamp((v - 1.1) / 1.5, 0, 1);
    const af = angle - Math.atan2(side + lf * r, base),
      ar = -Math.atan2(side - lr * r, base);
    const yf = (Math.tan(clamp(af, -1.3, 1.3)) / ground.ap) * blend,
      yr = (Math.tan(clamp(ar, -1.3, 1.3)) / ground.ap) * blend;
    const pull = (wheel, y, grip) => {
      if (grip <= 0) return 0;
      const x = (wheel - v) / base / ground.kp,
        rho = Math.hypot(x, y);
      return rho < 1e-6 ? 0 : (grip * curve(rho, ground.slide) * x) / rho;
    };
    // Implicit wheel speed. The bracket is monotonic, so bisection cannot fail.
    // Traction help eases the motor off once the tires are past their peak, and
    // sooner while steering. Turn it off in Garage for raw power.
    const ease = (x) =>
      tune.help === false || s.air
        ? 1
        : clamp(1 - (Math.sign(s.motor) * (x - v) / base / ground.kp - 2.2 + 1.9 * Math.min(1, Math.abs(s.steer))) * 1.6, 0.02, 1);
    const torque = (x) =>
      ease(x) *
      cap(s.motor
        ? s.motor > 0
          ? clamp(c.drive * (s.motor - x / c.free), 0, c.drive)
          : clamp(c.drive * (s.motor - x / c.free), -c.drive, 0)
        : 0) -
      Math.min(brake + drag, most) * Math.tanh(x / 0.06);
    const solve = (w0, front, rear, driven) => {
      let lo = -top * 0.8,
        hi = c.free * 1.2 + 2;
      for (let i = 0; i < 17; i++) {
        const x = (lo + hi) / 2;
        const f = x - w0 - (dt / spinMass) * ((driven ? torque(x) : -0.02 * x) - (front ? pull(x, yf, mf) : 0) - (rear ? pull(x, yr, mr) : 0));
        f > 0 ? (hi = x) : (lo = x);
      }
      return (lo + hi) / 2;
    };
    if (slide) {
      // Handbrake: rear axle locked, front rolls free.
      ws = mix(ws, 0, 1 - Math.exp(-dt * 60));
      wf = solve(wf, true, false, false);
    } else if (rwd) {
      ws = solve(ws, false, true, true);
      wf = solve(wf, true, false, false);
    } else wf = ws = solve(ws, true, true, true);
    let fxf = pull(wf, yf, mf),
      fxr = pull(ws, yr, mr);
    const lateral = (wheel, y, grip) => {
      const x = (wheel - v) / base / ground.kp,
        rho = Math.hypot(x, y);
      return rho < 1e-6 ? 0 : (grip * curve(rho, ground.slide) * y) / rho;
    };
    const fyf = lateral(wf, yf, mf),
      fyr = lateral(ws, yr, mr);
    use = Math.max(use, Math.abs(ws - v) / base / ground.kp);
    const loss = s.air
      ? 0.02 * v
      : Math.sign(v) * Math.min(1, a / 0.12) * (ground.roll + env.drag * a) * (s.lean ?? 1) + aero * v * a;
    let ax = fxf * cd - fyf * sd + fxr - loss - gx,
      ay = fyf * cd + fxf * sd + fyr - gy;
    // Below walking pace tires roll without a slip angle. Blend to geometry.
    v += (ax + side * r * blend) * dt;
    if (blend) {
      side += (ay - v * r) * dt * blend;
      const yaw = (lf * (fyf * cd + fxf * sd) - lr * fyr) / c.iz;
      r += (yaw - (2.1 + 0.15 * a) * r) * dt * blend;
    }
    if (blend < 1 && !s.air) {
      const hold = Math.abs(gy) < mu * G * 0.9;
      side = hold ? side * Math.exp(-dt * 26 * (1 - blend)) : side - gy * dt * (1 - blend);
      const want = clamp((v * Math.tan(angle)) / p.wb, -5.2, 5.2) * (nf > 0.6 ? 1 : nf / 0.6);
      r += (want - r) * (1 - Math.exp(-dt * 20 * (1 - blend)));
      if (blend === 0) ay = v * r;
    }
    r = clamp(r, -9, 9);
    fxAll += (fxf * cd + fxr) / N;
    fyAll += (blend ? fyf * cd + fxf * sd + fyr : clamp(v * r, -mu * G, mu * G)) / N;
  }
  // Static friction holds a braked or idle car on a slope.
  if (!s.air && !gas && Math.abs(v) < 0.09 && Math.abs(gx) < Math.min(mu * G, 0.5 + drag * 4)) v = ws = 0;
  if (braking && !s.air && Math.abs(v) < 0.1 && Math.abs(gx) < mu * G) v = ws = wf = 0;
  s.v = clamp(v, -top * 0.5, top * 1.3);
  s.side = side;
  s.ws = ws;
  s.wf = wf;
  s.rate = -r;
  s.yaw += s.rate * h;
  s.fx = fxAll;
  s.fy = fyAll;
  s.ax = mix(s.ax, clamp(fxAll, -28, 28), 1 - Math.exp(-h * 18));
  s.slip = mix(s.slip, s.air ? 0 : clamp((use - 0.9) / 2.6, 0, 1), 1 - Math.exp(-h * 16));
  s.scrub = 0;
  // Reaction of the spinning drivetrain on the airborne chassis.
  s.twist = s.air ? ((ws - before) * 0.017 * p.radius) / c.kp : 0;
  const radius = p.radius || 0.079 * p.scale;
  s.spin -= (ws * h) / radius;
  s.extraSpin = (s.extraSpin || 0) - ((ws - wf) * h) / radius;
  return c;
}
// Four independent corners. `hs` is the ground height under each wheel:
// left front, left rear, right front, right rear.
export function suspend(s, w, c, hs, h) {
  const { track } = w.spec,
    dt = h / N,
    X = [c.lf, -c.lr, c.lf, -c.lr],
    Y = [-track / 2, -track / 2, track / 2, track / 2];
  // The tire itself squashes over sharp edges before the shock sees them.
  // A wheel can only climb an edge as fast as the car drives it up.
  // Smooth hills have no such limit, or the car would sink into them.
  const climb = clamp(0.75 * Math.hypot(s.v, s.side) + 0.5, 0.5, 3.6) * h,
    hill = Math.max(0, Math.tan(s.grade) * s.v + Math.tan(s.bank) * s.side) * h * 1.3;
  const real = hs;
  if (s.under && s.sprung)
    hs = hs.map((x, i) => s.under[i] + clamp((x - s.under[i]) * (1 - Math.exp(-h * 75)), -5 * h, climb + hill));
  // Never more than a few centimetres behind the real ground.
  if (s.under && s.sprung) hs = hs.map((x, i) => Math.max(x, real[i] - 0.085));
  const prev = s.under && s.sprung ? s.under : hs,
    rate = hs.map((x, i) => clamp((x - prev[i]) / h, -5, 5 + hill / h));
  const w2 = c.omega * c.omega;
  const wasAir = s.air,
    fall = s.vy;
  let sum = [0, 0, 0, 0],
    hit = 0;
  if (!wasAir) s.takeoff = s.grade;
  s.pr += s.twist || 0;
  for (let k = 0; k < N; k++) {
    let up = 0,
      mp = 0,
      ml = 0;
    const sp = Math.sin(s.pitch),
      sr = Math.sin(s.roll);
    for (let i = 0; i < 4; i++) {
      const floor = hs[i] - rate[i] * h * (1 - (k + 1) / N);
      const gap = s.height + X[i] * sp + Y[i] * sr - floor,
        vel = s.vy + X[i] * s.pr + Y[i] * s.rr - rate[i];
      let f = 0;
      if (gap < G / w2) {
        // Shock valving blows off on sharp hits, so a kerb does not launch the car.
        f = G - w2 * gap - clamp(2 * c.zeta * c.omega * vel * (vel > 0 ? 1.15 : 0.9), -2.4 * G, 2 * G);
        if (gap < -c.stroke) {
          // Rubber stop: firm going in, dead coming out.
          f += w2 * 9 * (-c.stroke - gap) * (vel < 0 ? 1 : 0.2) - c.omega * 2.2 * vel;
          hit = Math.max(hit, -vel);
        }
        f = clamp(f, 0, G * 45);
      }
      f *= c.share[i];
      sum[i] += f / N;
      up += f;
      mp += f * X[i];
      ml += f * Y[i];
    }
    const touching = up > 0 ? 1 : 0;
    // Trophy trucks carry a wheelie bar. It catches the chassis near 35 degrees.
    const over = s.pitch - s.grade - 0.6;
    if (c.bar && touching && over > 0) mp -= c.kp * (900 * over + 26 * Math.max(-2, s.pr));
    s.vy += (up - G) * dt;
    s.pr += ((mp + touching * (s.fx || 0) * c.cg) / c.kp - s.pr * (touching ? 4 : 0.8)) * dt;
    s.rr += ((ml + touching * (s.fy || 0) * c.cg) / c.kr - s.rr * (touching ? 4 : 0.7)) * dt;
    if (!touching && c.help) {
      // Air help: what a practised thumb does with the throttle, half as well.
      const path = Math.atan2(s.vy, Math.max(2, Math.abs(s.v))) * 0.45;
      s.pr -= ((s.pitch - path) * 9 + s.pr * 2.4) * dt;
      s.rr -= (s.roll * 9 + s.rr * 2.4) * dt;
    }
    s.pr = clamp(s.pr, -11, 11);
    s.rr = clamp(s.rr, -11, 11);
    // Springs give back what the car brought, never more.
    if (touching) s.vy = Math.min(s.vy, Math.max(3.2, 0.85 * Math.hypot(s.v, s.side)));
    s.height += s.vy * dt;
    s.pitch += s.pr * dt;
    s.roll += s.rr * dt;
  }
  const mean = (hs[0] + hs[1] + hs[2] + hs[3]) / 4,
    belly = mean - c.stroke * 1.8;
  if (s.height < belly) {
    hit = Math.max(hit, -s.vy);
    s.height = belly;
    s.vy = Math.min(
      Math.max(s.vy, (mean - (prev[0] + prev[1] + prev[2] + prev[3]) / 4) / h) * 0.6,
      Math.max(3.2, 0.85 * Math.hypot(s.v, s.side)),
    );
  }
  s.under = hs;
  s.corner = sum;
  s.support = mean;
  const total = sum[0] + sum[1] + sum[2] + sum[3];
  s.loadFactor = total / G;
  s.air = total < 0.02 && s.height > mean + G / w2;
  s.thump = hit;
  if (s.air && !wasAir) s.v *= Math.cos(s.takeoff || 0);
  if (!s.air && wasAir && fall < 0) s.v += Math.sin(s.grade) * fall * 0.7;
  for (let i = 0; i < 4; i++) {
    const gap = s.height + X[i] * Math.sin(s.pitch) + Y[i] * Math.sin(s.roll) - hs[i];
    s.travel[i] = clamp(-gap, -Math.min(c.stroke, G / w2), c.stroke);
  }
}
