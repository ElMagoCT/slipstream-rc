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
  // Use the current normal loads for the available grip. Drive torque is
  // split equally in 4WD and all goes to the rear in 2WD.
  let load = Math.min(0.86, Math.max(0.13, front + 0.66 * (frontLoad - front)));
  let frontShare = braking ? Math.min(0.8, load + 0.055) : rwd ? 0 : 0.5;
  function budget(normal, portion) {
    let radial = limit * normal;
    let usage = Math.min(1, Math.abs(force * portion) / radial);
    return radial * Math.sqrt(Math.max(0.024, 1 - usage * usage));
  }
  let frontGrip = budget(load, frontShare) * (1 - 0.95 * wheelie),
    rearGrip = budget(1 - load, 1 - frontShare) * (slide ? 0.18 : 1);
  let yaw = -s.rate;
  let steer = angle / (1 + 0.008 * speed * speed);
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
