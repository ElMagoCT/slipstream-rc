// Ranks every course by how often a clumsy driver comes unstuck per lap.
import { thumb } from "./thumbs";
const [part, parts] = (process.argv[2] || "0/1").split("/").map(Number), kind = process.argv[3];
const list = [];
for (const l of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) for (let t = 0; t < (l === 5 ? 5 : l === 6 ? 4 : 3); t++) {
  list.push(["car0", l, t]);
  if (l !== 6 && t < 3) list.push([l > 3 ? "boat7" : "boat3", l, t]);
}
for (const [i, [v, l, t]] of list.entries()) {
  if (i % parts !== part || (kind && !v.startsWith(kind))) continue;
  const o = { crash: 0, stuck: 0, beach: 0, spin: 0, offs: 0, hits: 0, laps: 0, kmh: 0 };
  for (let seed = 1; seed <= 4; seed++) { const r = thumb(v, l, t, seed * 131, { seconds: 45 }); for (const k in o) o[k] += r[k] / 4; }
  const trouble = (o.crash * 2 + o.stuck * 2 + o.beach + o.offs + o.hits * 0.5) / Math.max(0.3, o.laps);
  console.log([trouble.toFixed(2).padStart(6), v.padEnd(6), (l + "/" + t).padEnd(5), "laps " + o.laps.toFixed(2), "kmh " + o.kmh.toFixed(0), "crash " + o.crash, "stuck " + o.stuck, "aground " + o.beach, "missed " + o.offs, "hits " + o.hits].join("  "));
}
