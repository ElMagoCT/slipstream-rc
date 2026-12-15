import { vehicle } from "./vehicles";
import { marine } from "./fleet";
import { spec } from "./terrain";
import { reset, step } from "./sim";
export function measurements(
  profile,
  tune = { power: 100, grip: 100, lock: 82, brake: 88 },
) {
  const w = {
    boat: profile.boat,
    spec: profile,
    layout: 0,
    width: 10,
    extent: 12,
    jumps: [],
    road: [{ p: { x: 0, z: 120 } }],
    gates: [{ p: { x: 0, z: 120 }, a: -Math.PI / 2, r: { x: 0, z: 1 } }],
  };
  let s = reset(w),
    h = 1 / 120;
  function move(steer, gas) {
    // Flat, continuous test surface, free of gate posts.
    w.road[0].p.x = s.x;
    w.road[0].p.z = s.z;
    step(s, w, w.boat, tune, [steer, gas, false], h, false);
  }
  let launch,
    dist,
    peakPitch = 0,
    samples = [0];
  for (let i = 0; i < 120 * 12; i++) {
    move(0, 1);
    if (i % 6 === 5) samples.push(Math.abs(s.v) * 3.6);
    if (!launch && s.v >= 20 / 3.6) launch = s.t;
    if (!dist && s.meters >= 10) dist = s.t;
    peakPitch = Math.max(peakPitch, s.pitch);
  }
  const max = s.peak,
    launchCrash = s.crash;
  s = reset(w);
  s.started = true;
  s.v = Math.min(profile.top * 0.64, 10);
  let brakingFrom = s.v;
  for (let i = 0; i < 8 * 120 && s.v > 0.07 && !s.crash; i++) move(0, -1);
  const stopping = s.meters,
    stopCrash = s.crash;
  s = reset(w);
  s.started = true;
  s.v = Math.min(6, profile.top * 0.45);
  let roll = 0,
    drift = 0;
  for (let i = 0; i < 240; i++) {
    move(0.45, 0.38);
    roll = Math.max(roll, Math.abs(s.roll));
    drift = Math.max(drift, Math.abs(s.side));
  }
  return {
    samples,
    turnCrash: s.crash,
    name: profile.name,
    kmh: max * 3.6,
    mph: max * 2.236936,
    seconds20: launch,
    seconds10m: dist,
    lift: (peakPitch * 180) / Math.PI,
    launchCrash,
    brakingFrom: brakingFrom * 3.6,
    stopping,
    stopCrash,
    roll: (roll * 180) / Math.PI,
    drift,
    yaw: ((-s.yaw - Math.PI / 2) * 180) / Math.PI,
  };
}
export const profiles = [0, 1, 2]
  .map((k) => vehicle(spec(k, 1, 1), true))
  .concat([0, 1, 2, 3, 4, 5, 6].map((h) => marine(spec(3, 1, 1), h)));
