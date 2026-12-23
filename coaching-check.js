import assert from "node:assert/strict";
import { bareWorld, pilot } from "./pilot";
import { coaching } from "./guideline";
import { tracks } from "./route";
globalThis.Path2D = class {
  moveTo(x,y) { assert(Number.isFinite(x+y)); }
  lineTo(x,y) { assert(Number.isFinite(x+y)); }
};
let total=0;
for (const [vehicle,layouts] of [["car0",[0,1,2,3,4,5,6,7,8,9]],["boat7",[0,1,2,3,4,9,10]]]) {
  const seen=new Set();
  for (const layout of layouts) {
    for (let track=0;track<tracks(layout).length;track++) {
      const w=bareWorld(vehicle,layout,track);
      const original=pilot(w,.85).limit;
      const c=coaching(w);
      assert.equal(c.zones.length,w.road.length);
      c.limit.forEach((speed,i)=>{
        assert(speed>0 && speed<=original[i]);
        assert(c.actions[c.zones[i]]);
        seen.add(c.zones[i]);
      });
      const {p,a}=w.road[0];
      const s={x:p.x,z:p.z,yaw:a,v:0};
      assert.equal(c.action(s), c.actions[0]);
      assert.equal(c.action({...s,v:w.spec.top*1.2}),c.actions[2]);
      assert.equal(c.action({...s,x:1e5}),null);
      assert.equal(c.actions[2].text.includes("Brake"), !w.boat);
      assert.deepEqual(pilot(w,.85).limit,original);
      total++;
    }
  }
  assert.equal(seen.size,3);
}
console.log(total,"car and boat routes pass");
