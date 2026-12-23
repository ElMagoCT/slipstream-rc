// The one place where screen frames become physics ticks. The game and the
// replay tests both use it, so a frame-rate bug cannot hide in one of them.
export const TICK = 1 / 120;
export function stepper() {
  let acc = 0;
  return {
    // How far the screen is between the last tick and the next, 0 to 1.
    get between() {
      return Math.max(0, Math.min(1, acc / TICK));
    },
    set(seconds = 0) {
      acc = seconds;
    },
    // `tick` returns false to stop, for example at the finish line.
    run(dt, tick) {
      acc += dt;
      // The small margin keeps 60 Hz at an even two ticks per frame.
      while (acc >= TICK - 1e-7) {
        acc = Math.max(0, acc - TICK);
        if (tick() === false) {
          acc = 0;
          break;
        }
      }
    },
  };
}
// Picture between two ticks. Without this, a 144 Hz screen shows the vehicle
// standing still on every sixth frame.
const smooth = ["x", "z", "height", "pitch", "roll", "spin", "extraSpin", "steer", "wheelAngle", "v", "side", "t", "compression", "motor"];
export function poseOf(s) {
  const p = { yaw: s.yaw };
  for (const k of smooth) p[k] = s[k] || 0;
  p.travel = s.travel.slice();
  return p;
}
export function blend(out, prev, s, k) {
  Object.assign(out, s);
  if (!prev || Math.hypot(prev.x - s.x, prev.z - s.z) > 1) return out;
  for (const n of smooth) if (typeof s[n] === "number") out[n] = prev[n] + (s[n] - prev[n]) * k;
  const turn = Math.atan2(Math.sin(s.yaw - prev.yaw), Math.cos(s.yaw - prev.yaw));
  out.yaw = s.yaw - turn * (1 - k);
  out.travel = s.travel.map((x, i) => prev.travel[i] + (x - prev.travel[i]) * k);
  // A tumbling body wraps its angles. Show the real one.
  if (Math.abs(s.roll - prev.roll) > 1) out.roll = s.roll;
  if (Math.abs(s.pitch - prev.pitch) > 1) out.pitch = s.pitch;
  return out;
}
