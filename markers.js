import * as T from "three";
import { ground } from "./terrain";

// Small double-sided split boards just beyond the outer gate posts.
export function splitBoards(scene, w) {
  const group = new T.Group();
  scene.add(group);
  const post = new T.MeshStandardMaterial({ color: 0x23313c });
  const scale = w.indoor ? 0.42 : w.layout === 6 ? 0.72 : 1;
  const count = w.indoor ? 4 : 6;
  for (let i = 0; i < count; i++) {
    const n = Math.floor((i * w.gates.length) / count),
      gate = w.gates[n];
    const at = gate.p.clone().addScaledVector(gate.r, w.width + 0.42 * scale);
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 144;
    const c = canvas.getContext("2d");
    c.fillStyle = "#142331";
    c.fillRect(0, 0, 256, 144);
    c.fillStyle = i ? "#ff9349" : "#69ecd8";
    c.fillRect(0, 0, 256, 12);
    c.font = "bold 27px Arial";
    c.textAlign = "center";
    c.fillText(i ? "SECTOR " + (i + 1) : "SLIPSTREAM", 128, 47);
    c.fillStyle = "#fcfaf4";
    c.font = "900 76px Arial";
    c.fillText(i ? String(n).padStart(2, "0") : "START", 128, 122, 227);
    const tex = new T.CanvasTexture(canvas);
    tex.colorSpace = T.SRGBColorSpace;
    const ink = new T.MeshBasicMaterial({ map: tex });
    const sign = new T.Group();
    sign.position.copy(at);
    sign.position.y = ground(w, at.x, at.z, true);
    sign.rotation.y = gate.a;
    sign.scale.setScalar(scale);
    group.add(sign);
    const stem = new T.Mesh(new T.BoxGeometry(0.045, 0.81, 0.045), post);
    stem.position.y = 0.36;
    sign.add(stem);
    for (const d of [-1, 1]) {
      const face = new T.Mesh(new T.PlaneGeometry(0.68, 0.383), ink);
      face.position.set(0, 0.82, d * 0.027);
      face.rotation.y = d === 1 ? 0 : Math.PI;
      sign.add(face);
    }
  }
  return group;
}
