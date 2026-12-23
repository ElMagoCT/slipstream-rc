import * as T from "three";
import { ground } from "./terrain";
import { speedPlan } from "./pilot";

// Both the map and the track use arc distance, including at the lap seam.
export function coaching(w) {
  const { limit, gap, slow } = speedPlan(w, .85), n = limit.length;
  const actions = [
    { color: "#37ff96", text: "» Throttle" },
    { color: "#ffcd40", text: "– Ease off" },
    { color: "#ff454f", text: w.boat ? "Ⅱ Slow" : "Ⅱ Brake" },
  ];
  // Don't assume the vehicle can reach its top speed between two tight bends.
  for (let k = 1; k <= 2*n; k++) {
    const v = limit[(k-1)%n];
    limit[k%n] = Math.min(limit[k%n], Math.sqrt(v*v + 2*gap*(w.boat ? 2 : 4)));
  }
  const zones = limit.map((v, i) => {
    const steps = Math.max(1, Math.round(.22*v/gap));
    const next = limit[(i+steps)%n], later = limit[(i+2*steps)%n];
    const decel = (v*v-next*next)/(2*gap*steps);
    if (decel > .46*slow) return 2;
    if (decel > .1 || later < v*.96 || (next <= v*1.01 && v < w.spec.top*.72)) return 1;
    return 0;
  });
  const paths = actions.map(({color}) => ({path:new Path2D(), color}));
  w.road.forEach(({p},i) => {
    const path = paths[zones[i]].path, q = w.road[(i+1)%n].p;
    path.moveTo(p.x,p.z);
    path.lineTo(q.x,q.z);
  });
  function action(s) {
    let best = Infinity, near = 0;
    for (let i=0; i<n; i++) {
      const {p,d} = w.road[i], x=p.x-s.x, z=p.z-s.z;
      const dist=x*x+z*z;
      if (dist<best && -Math.sin(s.yaw)*d.x-Math.cos(s.yaw)*d.z > .1) {
        near=i; best=dist;
      }
    }
    if (best > Math.max(w.width*1.6, gap*2)**2) return null;
    const ahead=(near+Math.round(.14*Math.max(0,s.v)/gap))%n;
    const target=limit[ahead];
    if (s.v > target*1.12+.12) return actions[2];
    if (s.v < target*.78) return actions[0];
    return actions[zones[ahead]===2 && s.v<target*.94 ? 1 : zones[ahead]];
  }
  return { actions, zones, paths, action, limit };
}

export function guidance(w, curve) {
  const group = new T.Group(), coach = coaching(w), length = curve.getLength();
  group.coach = coach;
  const width = Math.max(.048, Math.min(w.boat ? .38 : .24, w.width*.105));
  const count = Math.max(60, Math.round(length/(width*3.4)));
  const cols = coach.actions.map(a=>new T.Color(a.color));
  // A single batched mesh per layer. Each vertex follows the road independently.
  for (const base of [true, false]) {
    const pos=[], rgb=[], idx=[];
    for(let i=0;i<count;i++) {
      const zone=coach.zones[Math.floor((i+.5)/count*coach.zones.length)];
      const color=cols[zone], center=curve.getPointAt((i+.5)/count);
      const f=curve.getTangentAt((i+.5)/count);
      function quad(a,b,c,d) {
        const j=pos.length/3;
        for(const [u,v] of [a,b,c,d]){
          const x=center.x+width*(u*f.z+v*f.x), z=center.z+width*(-u*f.x+v*f.z);
          pos.push(x,(w.boat?0:ground(w,x,z,true))+(w.meeting?.018:.032)+(base?0:.003),z);
          rgb.push(color.r,color.g,color.b);
        }
        idx.push(j,j+1,j+2,j+2,j+1,j+3);
      }
      const bar=(x,y,h)=>quad([-x,y-h],[x,y-h],[-x,y+h],[x,y+h]);
      if(base) bar(.84,0, length/count/width*.51);
      else if(zone===0) {
        for(const side of [-1,1]) quad([0,.08],[side*.8,-.78],[0,.96],[side*.8,.1]);
      } else if(zone===1) bar(.42,0,1.06);
      else {bar(.8,-.62,.34);bar(.8,.62,.34);}
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    geo.setAttribute("color",new T.Float32BufferAttribute(rgb,3));
    geo.setIndex(idx);
    const mesh=new T.Mesh(geo,new T.MeshBasicMaterial({
      vertexColors:true,transparent:true,opacity:base?.22:.96,depthWrite:false,
      side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
      toneMapped:false,forceSinglePass:true
    }));
    mesh.renderOrder=base?3:4;
    group.add(mesh);
  }
  w.scene.add(group);
  return group;
}
