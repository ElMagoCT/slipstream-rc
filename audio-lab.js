// Renders the game's sound without speakers and measures it. Runs in the page.
import { engineRoom } from "./audio";
import { bareWorld, fair, pilot } from "./pilot";
import { reset, step } from "./sim";
const TAIL = { "frames stop after 2 s": 4 };
const RATE = 48000, FPS = 60;
function measure(buf, from = 0.3) {
  const d = buf.getChannelData(0), a = Math.floor(from * RATE);
  let peak = 0, sum = 0, over = 0, jump = 0, dc = 0;
  const parts = [];
  for (let i = a; i < d.length; i++) { const x = d[i], m = Math.abs(x); if (m > peak) peak = m; if (m >= 1) over++; sum += x * x; dc += x; jump = Math.max(jump, Math.abs(x - d[i - 1])); }
  for (let i = a; i + RATE / 10 <= d.length; i += RATE / 10) { let q = 0; for (let k = 0; k < RATE / 10; k++) q += d[i + k] ** 2; parts.push(Math.sqrt(q / (RATE / 10))); }
  parts.sort((x, y) => x - y);
  const db = (x) => +(20 * Math.log10(Math.max(1e-6, x))).toFixed(1), n = d.length - a;
  return { peak: db(peak), rms: db(Math.sqrt(sum / n)), quiet: db(parts[Math.floor(parts.length * 0.1)] ?? 0), loud: db(parts[Math.floor(parts.length * 0.95)] ?? 0), clipped: over, jump: +jump.toFixed(3), dc: +(dc / n).toFixed(4), bad: d.some((x) => !Number.isFinite(x)) };
}
async function render(seconds, volume, each) {
  const ac = new OfflineAudioContext(1, RATE * seconds, RATE), room = engineRoom(ac);
  for (let f = 0; f < seconds * FPS; f++) ac.suspend(Math.max(0.003, f / FPS)).then(() => { each(room, f / FPS, volume); return ac.resume(); });
  return ac.startRendering();
}
function driver(id, l, t, hands) {
  const w = bareWorld(id, l, t), s = reset(w), who = pilot(w, 0.95);
  s.started = true;
  return { w, s, frame(at) { let i; for (let k = 0; k < 2; k++) { i = hands ? hands(s, at, who) : who.drive(s).input; step(s, w, w.boat, fair, i, 1 / 120, false); } return i; } };
}
const cases = {
  "car, idle": () => { const d = driver("car0", 0, 2, () => [0, 0, false]); return [3, (r, t, v) => r.update(d.s, d.w.spec, d.frame(t), v, true)]; },
  "car, lap": () => { const d = driver("car0", 0, 2); return [10, (r, t, v) => { r.update(d.s, d.w.spec, d.frame(t), v, true); d.s.knock = d.s.thump = 0; }]; },
  "6S buggy, flat out": () => { const d = driver("car3", 2, 0, () => [0, 1, false]); return [5, (r, t, v) => { r.update(d.s, d.w.spec, d.frame(t), v, true); d.s.knock = d.s.thump = 0; }]; },
  "car, sliding": () => { const d = driver("car0", 5, 0, (s, t) => [Math.sin(t * 3) > 0 ? 1 : -1, 1, t % 2 > 1.6]); return [6, (r, t, v) => { r.update(d.s, d.w.spec, d.frame(t), v, true); d.s.knock = d.s.thump = 0; }]; },
  "car, pile-up": () => { const d = driver("car0", 0, 2); return [6, (r, t, v) => { const i = d.frame(t); d.s.knock = Math.floor(t * 60) % 6 === 0 ? 9 : 0; d.s.thump = 6; r.update(d.s, d.w.spec, i, v, true); }]; },
  "boat, lap": () => { const d = driver("boat3", 1, 2); return [10, (r, t, v) => { r.update(d.s, d.w.spec, d.frame(t), v, true); d.s.knock = d.s.thump = 0; }]; },
  "8S catamaran, flat out": () => { const d = driver("boat2", 3, 0, () => [0, 1, false]); return [6, (r, t, v) => { r.update(d.s, d.w.spec, d.frame(t), v, true); d.s.knock = d.s.thump = 0; }]; },
  "boat, slamming": () => { const d = driver("boat1", 0, 2); return [6, (r, t, v) => { const i = d.frame(t); if (Math.floor(t * 60) % 30 === 0) r.hit(6, true, v); r.update(d.s, d.w.spec, i, v, true); }]; },
  "race start, engine and beeps": () => { const d = driver("car0", 0, 2, (s, t) => [0, t < 3 ? 0 : 1, false]); const seen = new Set(); return [6, (r, t, v) => { const n = Math.floor(t); if (t < 3.5 && !seen.has(n)) { seen.add(n); r.beep(n < 3 ? 440 : 880, n < 3 ? 0.1 : 0.35, undefined, v); } r.update(d.s, d.w.spec, d.frame(t), v, true); d.s.knock = d.s.thump = 0; }]; },
  "everything at once": () => { const d = driver("boat2", 3, 0, () => [0, 1, false]); return [5, (r, t, v) => { const i = d.frame(t), f = Math.floor(t * 60); if (f % 5 === 0) { r.hit(9, f % 2 === 0); r.beep(880, 0.3, undefined, v); } d.s.knock = d.s.thump = 9; r.update(d.s, d.w.spec, i, v, true); }]; },
  "frames stop after 2 s": () => { const d = driver("car0", 0, 2); return [6, (r, t, v) => t < 2 && r.update(d.s, d.w.spec, d.frame(t), v, true)]; },
  "pause and resume": () => { const d = driver("car0", 0, 2); return [6, (r, t, v) => r.update(d.s, d.w.spec, t % 2 < 1.2 ? d.frame(t) : [0, 0, false], v, t % 2 < 1.2)]; },
  "seen from the stand, 20 m": () => { const d = driver("car0", 0, 2); return [8, (r, t, v) => { r.update(d.s, d.w.spec, d.frame(t), v, true, 20); d.s.knock = d.s.thump = 0; }]; },
};
// How loud each part is on its own, in the same drive.
export async function parts() {
  const out = [];
  for (const [name, id, l, t, hands] of [["car, driving", "car0", 0, 2], ["car, sliding", "car0", 5, 0, (s, t) => [Math.sin(t * 3) > 0 ? 1 : -1, 1, t % 2 > 1.6]], ["boat, driving", "boat3", 1, 2]]) {
    const row = { name };
    for (const only of ["motor", "road", "scrub", "rush", "wash"]) {
      const d = driver(id, l, t, hands);
      let cut = false;
      const buf = await render(7, 24, (r, at, v) => { if (!cut) { cut = true; for (const k in r.stems) if (k !== only) r.stems[k].disconnect(); } r.update(d.s, d.w.spec, d.frame(at), v, true); d.s.knock = d.s.thump = 0; });
      row[only] = measure(buf).loud;
    }
    out.push(row);
  }
  return out;
}
export async function run(only) {
  const out = [];
  for (const name in cases) for (const v of [24, 100, 0]) {
    if ((only && !name.includes(only)) || (v === 0 && !/lap|start/.test(name))) continue;
    const [sec, each] = cases[name]();
    out.push({ name, volume: v, ...measure(await render(sec, v, each), TAIL[name] || 0.3) });
  }
  return out;
}
