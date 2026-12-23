// Tips must stay quiet for good driving and speak up for the usual mistakes.
import assert from "node:assert/strict";
import { bareWorld, fair, pilot } from "./pilot";
import { reset, step } from "./sim";
import { coachTips } from "./tips";
const store = () => { const m = {}; return { getItem: (k) => m[k] ?? null, setItem: (k, v) => (m[k] = v) }; };
function run(id, l, t, hands, seconds, setup) {
  const w = bareWorld(id, l, t), s = reset(w), who = pilot(w, 0.8), tips = coachTips(store()), said = new Set();
  setup?.(s, w);
  for (let n = 0; n < 120 * seconds; n++) {
    const i = hands(s, n / 120, who);
    step(s, w, w.boat, fair, i, 1 / 120, true);
    if (n % 4 === 0) { const m = tips(s, i, w, false, (n / 120) * 1000); if (m) said.add(m.split("　")[0].trim()); }
  }
  return [...said];
}
for (const [id, l, t] of [["car0", 0, 2], ["car0", 5, 4], ["car3", 7, 2], ["car4", 1, 0], ["car0", 6, 3], ["boat3", 7, 0], ["boat1", 0, 2], ["boat7", 9, 2], ["boat7", 10, 0]]) assert.deepEqual(run(id, l, t, (s, _, who) => who.drive(s).input, 30), [], id + " " + l + "/" + t + " clean lap");
const back = (s) => { s.yaw += Math.PI; s.next = 3; };
assert.match(run("car0", 0, 2, () => [0, 0.4, false], 5, back).join(), /Wrong way/);
assert.match(run("boat3", 1, 2, () => [0, 0.6, false], 6, back).join(), /Wrong way/);
assert.match(run("boat7", 7, 0, (s, t) => (t < 2.5 ? [0, 0.7, false] : [1, 0, false]), 7).join(), /jet only steers/);
console.log("Tips stay quiet on 9 clean drives and catch wrong way and coasting turns");
