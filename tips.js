// Short advice for new drivers, given at the moment it helps. Each tip shows a
// few times at most on a computer, one at a time, never during a race.
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const list = {
  // Kept up for a moment before it speaks, so a single slip says nothing.
  wrongWay: { hold: 1.6, times: 99, text: () => "Wrong way　 •　 Turn around, or press {F} twice" },
  rudder: { hold: 0.9, times: 3, text: (w) => (w.spec.jet ? "A jet only steers with throttle on　 •　 Add a little power" : "Steering is weak without power　 •　 Add a little throttle") },
  spin: { hold: 0.7, times: 3, text: () => "Wheels are spinning　 •　 Squeeze the throttle instead of stabbing it" },
  wide: { hold: 0.8, times: 3, text: () => "Too fast for this turn　 •　 Ease off before you steer" },
  lock: { hold: 0.5, times: 2, text: () => "Tires are sliding　 •　 Brake a little less to stop sooner" },
};
export function tipNow(s, input, w) {
  const v = Math.hypot(s.v, s.side);
  if (s.crash || s.air || s.sunk || s.beach || !s.started) return null;
  // Nearest bit of course, to know which way it runs.
  let best = 1e9, near = null;
  for (let i = 0; i < w.road.length; i += 4) {
    const a = w.road[i], d = (a.p.x - s.x) ** 2 + (a.p.z - s.z) ** 2;
    if (d < best) { best = d; near = a; }
  }
  const vx = -Math.sin(s.yaw) * s.v + Math.cos(s.yaw) * s.side,
    vz = -Math.cos(s.yaw) * s.v - Math.sin(s.yaw) * s.side;
  if (near && v > 1.2 && s.v > 0 && best < (w.width * 1.6) ** 2 && (vx * near.d.x + vz * near.d.z) / v < -0.75) return "wrongWay";
  if (w.boat) return Math.abs(input[0]) > 0.5 && Math.abs(input[1]) < 0.05 && v > 0.4 && Math.abs(s.rate) < (w.spec.jet ? 0.25 : 0.18) ? "rudder" : null;
  if (s.gear === "Brake" && s.slip > 0.55 && v > 2.5) return "lock";
  if (input[1] > 0.7 && s.slip > 0.5 && v < 6) return "spin";
  if (input[1] > 0.6 && Math.abs(input[0]) > 0.7 && v > 7 && s.off) return "wide";
  return null;
}
export function coachTips(store = globalThis.localStorage) {
  let since = {}, showing = null, until = 0, quiet = 0, seen = {};
  try { seen = JSON.parse(store.getItem("tipsSeen") || "{}"); } catch {}
  return (s, input, w, pad, now) => {
    const lapped = w.meeting || s.laps !== undefined || w.boards?.visible || s.next > 1;
    let kind = tipNow(s, input, w);
    if (kind === "wrongWay" && !lapped) kind = null;
    for (const k in list) if (k !== kind) delete since[k];
    if (showing) {
      if (now < until || (showing === "wrongWay" && kind === "wrongWay")) return say(showing, w, pad);
      showing = null;
      quiet = now + 6000;
    }
    if (!kind || now < quiet || (seen[kind] || 0) >= list[kind].times) return null;
    since[kind] ??= now;
    if (now - since[kind] < list[kind].hold * 1000) return null;
    seen[kind] = (seen[kind] || 0) + 1;
    try { store.setItem("tipsSeen", JSON.stringify(seen)); } catch {}
    showing = kind;
    until = now + (kind === "wrongWay" ? 600 : 3600);
    return say(kind, w, pad);
  };
}
const say = (k, w, pad) => list[k].text(w).replace("{F}", pad ? "B" : "F");
