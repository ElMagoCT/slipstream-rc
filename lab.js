// Repeatable handling lab. Same scripted inputs, same flat test surface, so two
// versions of the physics can be compared number for number.
//   node dist/lab.cjs [out.json]
import { models, setupModel, selectModel } from "./catalog";
import { reset, step } from "./sim";
import { writeFileSync } from "node:fs";
const H = 1 / 120,
  G = 9.81;
export function rig(id, opts = {}) {
  const cfg = {};
  const m = selectModel(cfg, id),
    spec = setupModel(cfg, m);
  const p = { x: 0, z: 120 };
  const w = {
    spec,
    boat: !!spec.boat,
    layout: 0,
    width: 10,
    extent: 12,
    jumps: opts.jumps || [],
    road: [{ p: { ...p } }],
    gates: [{ p, a: -Math.PI / 2, r: { x: 0, z: 1 } }],
  };
  const s = reset(w),
    tune = { power: 100, lock: 82, grip: 100, brake: 88, chop: 0, ...opts };
  s.started = true;
  return {
    w,
    s,
    spec,
    go(seconds, steer, gas, each) {
      for (let n = 0; n < seconds * 120 && !s.crash; n++) {
        w.road[0].p.x = s.x;
        w.road[0].p.z = s.z;
        const u = typeof gas === "function" ? gas(s) : gas;
        step(s, w, w.boat, tune, [steer, u, false], H, false);
        if (!Number.isFinite(s.x + s.z + s.v + s.height + s.roll)) throw Error("NaN " + id);
        if (each && each(s, n * H) === false) break;
      }
      return s;
    },
  };
}
const hold = (v) => (s) => Math.max(0, Math.min(1, (v - s.v) * 0.9 + 0.12 + (v / 30) * 0.3));
const R = (x, d = 2) => (x == null ? null : +x.toFixed(d));
function car(id) {
  const o = { name: rig(id).spec.name, kind: "car" };
  const top = rig(id).spec.top;
  // launch
  let r = rig(id), t20, d10, lift = 0;
  r.go(8, 0, 1, (s) => {
    if (t20 == null && s.v >= 20 / 3.6) t20 = s.t;
    if (d10 == null && s.meters >= 10) d10 = s.t;
    lift = Math.max(lift, s.pitch);
  });
  o.top_kmh = R(r.s.peak * 3.6, 1);
  o.t0_20 = R(t20);
  o.launch_g = t20 ? R(20 / 3.6 / t20 / G) : null;
  // braking, full and half trigger
  for (const [key, u] of [["brake_full", -1], ["brake_half", -0.5]]) {
    r = rig(id);
    const v0 = Math.min(10, top * 0.64);
    r.s.v = v0;
    r.s.vx = v0;
    const m0 = r.s.meters;
    r.go(10, 0, u, (s) => s.v > 0.07);
    o[key + "_m"] = R(r.s.meters - m0);
    o[key + "_g"] = R((v0 * v0) / 2 / (r.s.meters - m0) / G);
    if (r.s.crash) o[key + "_crash"] = r.s.crash;
  }
  // coast from the same speed for 2 s
  r = rig(id);
  r.s.v = Math.min(10, top * 0.64);
  r.go(2, 0, 0);
  o.coast2s_kmh = R(r.s.v * 3.6, 1);
  // skidpad: steady speed, full and half lock
  for (const [key, st, v] of [["skid_slow", 1, 3], ["skid_fast", 0.5, 8]]) {
    const vv = Math.min(v, top * 0.8);
    r = rig(id);
    r.go(1.5, 0, hold(vv));
    r.go(2, st, hold(vv));
    let g = 0, yaw = 0, n = 0, beta = 0, sp = 0;
    r.go(2, st, hold(vv), (s) => {
      yaw += Math.abs(s.rate);
      sp += Math.hypot(s.v, s.side);
      beta += Math.abs(Math.atan2(s.side, Math.abs(s.v)));
      n++;
    });
    if (n) {
      o[key + "_g"] = R(((yaw / n) * (sp / n)) / G);
      o[key + "_radius_m"] = R(sp / yaw);
      o[key + "_driftdeg"] = R((beta / n) * 57.3, 1);
    }
    if (r.s.crash) o[key + "_crash"] = r.s.crash;
  }
  // lift-off mid corner: does the tail step out and does it come back?
  r = rig(id);
  const v = Math.min(8, top * 0.8);
  r.go(1.5, 0, hold(v));
  r.go(0.8, 0.35, hold(v));
  let peak = 0;
  r.go(0.6, 0.35, -0.35, (s) => (peak = Math.max(peak, Math.abs(Math.atan2(s.side, Math.max(0.6, Math.abs(s.v)))))));
  o.liftoff_driftdeg = R(peak * 57.3, 1);
  // step steer response
  r = rig(id);
  r.go(1.5, 0, hold(Math.min(5, top * 0.8)));
  const tr = [];
  r.go(1.5, 0.4, hold(Math.min(5, top * 0.8)), (s, t) => tr.push([t, Math.abs(s.rate)]));
  if (tr.length > 100) {
    const end = tr.slice(-40).reduce((a, b) => a + b[1], 0) / 40;
    o.steer_t90 = R(tr.find((x) => x[1] >= end * 0.9)?.[0]);
    o.steer_overshoot_pct = R((Math.max(...tr.map((x) => x[1])) / end - 1) * 100, 0);
  }
  return o;
}
function boat(id) {
  const o = { name: rig(id).spec.name, kind: "boat" };
  const top = rig(id).spec.top;
  let r = rig(id), t20, bow = 0;
  const h0 = r.s.height;
  r.go(2, 0, 0.0001);
  o.float_settle_mm = R((r.s.height - h0) * 1000, 1);
  r = rig(id);
  r.go(12, 0, 1, (s) => {
    if (t20 == null && s.v >= 20 / 3.6) t20 = s.t;
    bow = Math.max(bow, s.pitch);
  });
  o.top_kmh = R(r.s.peak * 3.6, 1);
  o.t0_20 = R(t20);
  o.bow_peak_deg = R(bow * 57.3, 1);
  o.bow_cruise_deg = R(r.s.pitch * 57.3, 1);
  const v0 = Math.min(10, top * 0.8);
  for (const [key, u] of [["coast", 0], ["reverse", -1]]) {
    r = rig(id);
    r.go(6, 0, hold(v0));
    const m0 = r.s.meters;
    const t0 = r.s.t;
    r.go(20, 0, u, (s) => s.v > 0.6);
    o[key + "_stop_m"] = R(r.s.meters - m0);
    o[key + "_stop_s"] = R(r.s.t - t0);
  }
  for (const [key, st, v] of [["turn_idle", 1, 1.5], ["turn_fast", 0.6, 7]]) {
    const vv = Math.min(v, top * 0.7);
    r = rig(id);
    r.go(4, 0, hold(vv));
    r.go(1.5, st, hold(vv));
    let yaw = 0, sp = 0, beta = 0, roll = 0, n = 0;
    r.go(2, st, hold(vv), (s) => {
      yaw += Math.abs(s.rate);
      sp += Math.hypot(s.v, s.side);
      beta += Math.abs(Math.atan2(s.side, Math.abs(s.v)));
      roll += s.roll;
      n++;
    });
    if (n) {
      o[key + "_radius_len"] = R(sp / yaw / (r.spec.length / 1000 || r.spec.scale * 0.92), 1);
      o[key + "_slipdeg"] = R((beta / n) * 57.3, 1);
      o[key + "_rolldeg"] = R((roll / n) * 57.3, 1);
      o[key + "_g"] = R(((yaw / n) * (sp / n)) / G);
    }
    if (r.s.crash) o[key + "_crash"] = r.s.crash;
  }
  // unpowered rudder: how much turning is left once the throttle is shut?
  r = rig(id);
  r.go(4, 0, hold(Math.min(5, top * 0.7)));
  const y0 = r.s.yaw;
  r.go(1.5, 1, 0);
  o.coast_turn_deg = R(Math.abs(r.s.yaw - y0) * 57.3, 1);
  // ride in chop: vertical travel and airtime
  r = rig(id, { chop: 60 });
  let hh = [], air = 0;
  r.go(8, 0, 0.8, (s) => {
    hh.push(s.height);
    air += s.air ? 1 : 0;
  });
  const mean = hh.reduce((a, b) => a + b, 0) / hh.length;
  o.chop_heave_mm = R(Math.sqrt(hh.reduce((a, b) => a + (b - mean) ** 2, 0) / hh.length) * 1000, 1);
  o.chop_air_pct = R((air / hh.length) * 100, 1);
  if (r.s.crash) o.chop_crash = r.s.crash;
  return o;
}
if (process.argv[1]?.includes("lab")) {
  const rows = models.filter((m) => m.car || (m.k === 3 && m.hull !== 6)).map((m) => (m.car ? car(m.id) : boat(m.id)));
  for (const kind of ["car", "boat"]) {
    const list = rows.filter((r) => r.kind === kind),
      cols = [...new Set(list.flatMap((r) => Object.keys(r)))].filter((c) => c !== "kind" && c !== "name");
    console.log("\n" + "".padEnd(24) + list.map((r) => r.name.slice(0, 11).padStart(12)).join(""));
    for (const c of cols) console.log(c.padEnd(24) + list.map((r) => String(r[c] ?? "-").padStart(12)).join(""));
  }
  if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(rows, null, 1));
}
