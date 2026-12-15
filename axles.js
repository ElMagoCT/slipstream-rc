// Single-track model. Local right is positive, positive yaw turns left.
// Axle forces are divided by mass. Squared radius of gyration gives Izz/m.
export function axles(
  s,
  {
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
  },
) {
  let lf = wb * (1 - front),
    lr = wb * front;
  let forward = Math.max(1.45, speed);
  // At the traction limit a lightly loaded axle cannot deliver half
  // the tractive force. Apportion realized 4WD force by available load.
  // RWD still drives only the rear axle.
  let load = Math.min(
    0.86,
    Math.max(0.13, front + (braking ? 0.66 : 0.36) * (frontLoad - front)),
  );
  let frontShare = braking ? Math.min(0.8, load + 0.055) : rwd ? 0 : load;
  function budget(normal, portion) {
    let radial = limit * normal;
    let usage = Math.min(1, Math.abs(force * portion) / radial);
    return radial * Math.sqrt(Math.max(0.024, 1 - usage * usage));
  }
  let frontGrip = budget(load, frontShare) * (1 - 0.95 * wheelie),
    rearGrip = budget(1 - load, 1 - frontShare) * (slide ? 0.18 : 1);
  let yaw = -s.rate;
  let steer = angle / (1 + 0.004 * speed * speed);
  let fSlip = steer - Math.atan2(s.side + lf * yaw, forward),
    rSlip = -Math.atan2(s.side - lr * yaw, forward);
  let fy = frontGrip * Math.tanh(5.6 * fSlip),
    ry = rearGrip * Math.tanh(7.15 * rSlip);
  let inertia = 0.325 * wb * wb + 0.092 * track * track;
  let angular = (lf * fy * Math.cos(steer) - lr * ry) / inertia;
  let next = Math.max(
    -7,
    Math.min(7, yaw + h * (angular - (2.8 + 0.17 * speed) * yaw)),
  );
  s.frontSlip = fSlip;
  s.rearSlip = rSlip;
  return {
    rate: -next,
    ay: fy * Math.cos(steer) + ry,
    loss: Math.max(0, fy * Math.sin(steer)),
  };
}
