// Records the four pace ghosts with the scripted driver. npm run pace
import { writeFileSync } from "node:fs";
import { fly } from "./pilot";
const out = [["car0", 0], ["car0", 1], ["boat1", 0], ["boat1", 1]].map(([v, l]) => {
  const r = fly(v, l, 0, { skill: 0.78 });
  if (!r.finish || r.penalty) throw Error("No clean lap for " + v + " " + l);
  console.log(v, l, r.time.toFixed(2));
  return { t: r.time, splits: r.splits, trace: r.trace.map((p) => p.map((x) => +x.toFixed(3))) };
});
writeFileSync("pace.json", JSON.stringify(out));
