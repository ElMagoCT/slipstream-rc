export const cars = [
  {
    name: "MT14R",
    brand: "Jyscend / JIUSI",
    label: "Brophy club • 1/14 4WD",
    cells: 3,
    mass: 1.13,
    wb: 0.195,
    track: 0.183,
    radius: 0.045,
    cg: 0.058,
    front: 0.43,
    drive: 22,
    top: 24.95,
    color: "#ff4731",
    width: 0.229,
  },
  {
    name: "Mini-B",
    brand: "Losi",
    label: "1/16 • 2WD",
    cells: 2,
    mass: 0.52,
    wb: 0.191,
    track: 0.15,
    radius: 0.03,
    cg: 0.038,
    front: 0.39,
    drive: 15,
    top: 15.8,
    color: "#117bff",
    width: 0.178,
    rwd: true,
  },
  {
    name: "SCX24",
    brand: "Axial Deadbolt",
    label: "1/24 • 4WD",
    cells: 2,
    mass: 0.16,
    wb: 0.1335,
    track: 0.079,
    radius: 0.027,
    cg: 0.042,
    front: 0.53,
    drive: 9.5,
    top: 1.21,
    color: "#c94427",
    width: 0.099,
  },
];
export function vehicle(base, real) {
  const p = real ? cars[base.k] : null;
  return {
    ...base,
    front: [0.387, 0.45, 0.54][base.k],
    radius: base.scale * (base.crawl ? 0.09 : 0.079),
    ...(p ? { ...p, scale: p.wb / 0.394, real: true } : {}),
  };
}
// Throttle channel state, shared across keyboard, radio and gamepad.
export function transmission(s, axis, immediate, h) {
  let pressed = axis < -0.075,
    neutral = Math.abs(axis) < 0.04;
  s.reverseWindow = Math.max(0, (s.reverseWindow || 0) - h);
  if (axis > 0.05) {
    s.gear = "D";
    s.reverseWindow = 0;
  }
  if (neutral && s.gear === "D") s.gear = "N";
  if (neutral && s.pull) {
    if (s.gear === "Brake") s.reverseWindow = 0.82;
    s.gear = "N";
    s.pull = false;
  }
  if (pressed && !s.pull) {
    s.gear = immediate || s.reverseWindow > 0 ? "R" : "Brake";
    s.reverseWindow = 0;
    s.pull = true;
  }
  if (!pressed && !neutral && axis >= 0) s.pull = false;
  return pressed && s.gear === "Brake";
}
