// Playtest with a person's hands: keyboard-style on/off inputs, late reactions
// and wandering aim. Reports how often a normal lap goes wrong, and where.
import { bareWorld, pilot, fair } from "./pilot";
import { reset, step, rejoin } from "./sim";
function rng(seed) {
  return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
}
export function thumb(vehicle, layout, track, seed, { help = true, seconds = 60, digital = true } = {}) {
  const w = bareWorld(vehicle, layout, track),
    s = reset(w),
    r = rng(seed),
    who = pilot(w, 0.62 + 0.2 * r()),
    delay = 14 + Math.floor(r() * 10),
    queue = [];
  let out = { crash: 0, stuck: 0, beach: 0, spin: 0, laps: 0, offs: 0, hits: 0, where: [] },
    wander = 0,
    key = [0, 0],
    was = false,
    spun = false;
  w.laps = 99;
  for (let n = 0; n < 120 * seconds; n++) {
    wander += (r() - 0.5) * 0.02 - wander * 0.004;
    const d = who.drive(s);
    queue.push(d.input);
    const [a, g] = queue.length > delay ? queue.shift() : [0, 0];
    if (digital) {
      // Hold a key until the aim error is clearly gone, like a beginner does.
      if (n % 5 === 0) key = [Math.abs(a + wander) > 0.24 ? Math.sign(a + wander) : 0, g > 0.12 ? 1 : g < -0.35 ? -1 : 0];
    } else key = [a + wander, g];
    const gas = !w.boat && key[1] < 0 && s.v < 0.7 ? 1 : key[1];
    step(s, w, w.boat, { ...fair, help }, [key[0], gas, false], 1 / 120, true);
    if (s.knock > 1.5) out.hits++;
    s.knock = 0;
    const slide = Math.abs(Math.atan2(s.side, Math.max(1, Math.abs(s.v)))) > 1;
    if (slide && !spun) out.spin++;
    spun = slide;
    if (s.beach && !was) out.beach++;
    was = s.beach;
    if (s.crash || d.stuck || s.missed) {
      s.crash ? out.crash++ : s.missed ? out.offs++ : out.stuck++;
      out.where.push([s.crash || "stuck", s.x.toFixed(0), s.z.toFixed(0)].join(" "));
      const next = s.next;
      rejoin(s, w, true);
      who.seek(next);
      queue.length = 0;
    }
  }
  out.laps = (s.laps || 0) + (s.next - 1) / w.gates.length;
  out.kmh = (s.meters / seconds) * 3.6;
  return out;
}
if (process.argv[1]?.includes("thumbs")) {
  const list = [["car0", 5, 4], ["car0", 5, 0], ["car0", 0, 0], ["car1", 0, 2], ["car1", 2, 0], ["car3", 7, 0], ["car3", 3, 0], ["car4", 1, 2], ["car4", 1, 0], ["car0", 8, 0], ["car0", 9, 0], ["car0", 10, 0], ["car0", 6, 0], ["boat0", 0, 0], ["boat1", 0, 2], ["boat1", 1, 0], ["boat2", 3, 0], ["boat3", 1, 2], ["boat4", 1, 0], ["boat7", 9, 0], ["boat7", 5, 0], ["boat8", 10, 0], ["boat3", 7, 0], ["boat4", 4, 0]];
  const rows = [];
  const [part, parts] = (process.argv[2] || "0/1").split("/").map(Number);
  for (const [i, [v, l, t]] of list.entries()) {
    if (i % parts !== part) continue;
    const sum = {};
    let where = [];
    const runs = 5;
    for (let seed = 1; seed <= runs; seed++) {
      const o = thumb(v, l, t, seed * 77, { seconds: 45 });
      for (const k in o) if (k !== "where") sum[k] = (sum[k] || 0) + o[k] / runs;
      where.push(...o.where);
    }
    rows.push({ run: v + " " + l + "/" + t, laps: +sum.laps.toFixed(2), kmh: +sum.kmh.toFixed(1), crash: +sum.crash.toFixed(1), stuck: +sum.stuck.toFixed(1), beach: +sum.beach.toFixed(1), spin: +sum.spin.toFixed(1), missed: +sum.offs.toFixed(1), hits: +sum.hits.toFixed(1), where: where.slice(0, 3).join(", ") });
  }
  console.table(rows);
  // A clumsy driver may leave the course. The vehicle must not keep crashing.
  for (const r of rows) if (r.crash > 1 || r.stuck > 1 || r.beach > 1) throw Error("Too rough: " + r.run);
}
