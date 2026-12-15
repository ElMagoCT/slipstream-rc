import { cars, vehicle } from "./vehicles";
import { spec, packs, sizes, types } from "./terrain";
import { fleet, marine } from "./fleet";
// Geometry and battery families are based on published specifications.
// Handling values are model estimates. All chassis use the same solver.
const references = [
  { ...cars[0], k: 0, video: "W4kI0EtHfNA&t=517s" },
  {
    k: 0,
    name: "Rustler 4X4 VXL",
    brand: "Traxxas",
    label: "1/10 • Stadium truck",
    cells: 3,
    options: [2, 3],
    mass: 2.32,
    wb: 0.295,
    track: 0.267,
    width: 0.329,
    radius: 0.058,
    cg: 0.074,
    front: 0.427,
    drive: 24,
    top: 28.4,
    color: "#27adfa",
    video: "rM1ohQZvsN0&t=24s",
  },
  {
    k: 2,
    name: "TRX-4 Sport",
    brand: "Traxxas",
    label: "1/10 • Trail crawler",
    cells: 2,
    options: [2, 3],
    mass: 2.65,
    wb: 0.312,
    track: 0.205,
    width: 0.249,
    radius: 0.059,
    cg: 0.103,
    front: 0.54,
    drive: 10.4,
    top: 2.65,
    color: "#1182dd",
    video: "vHoERA2vA1E&t=26s",
    stroke: 0.059,
  },
  {
    k: 1,
    name: "Typhon 6S BLX",
    brand: "ARRMA",
    label: "1/8 • 4WD buggy",
    cells: 6,
    options: [4, 6],
    mass: 3.42,
    wb: 0.328,
    track: 0.263,
    width: 0.306,
    radius: 0.058,
    cg: 0.064,
    front: 0.478,
    drive: 26,
    top: 35.5,
    color: "#d7333d",
    video: "Gk_I5-zAZok&t=48s",
  },
  { ...cars[1], k: 1 },
  { ...cars[2], k: 2 },
];
export const models = references.map((car, i) => ({
  id: "car" + i,
  k: car.k,
  name: car.name,
  car,
  options: car.options || [car.cells],
  cells: car.cells,
  video: car.video,
}));
for (const [i, f] of fleet.entries())
  if (f.length)
    models.push({
      id: "boat" + i,
      k: 3,
      hull: i,
      name: f.name,
      options: [f.cells],
      cells: f.cells,
      video: i === 1 ? "suuuOmUcCkg&t=272s" : null,
    });
for (const [k, type] of types.entries())
  for (let size = 0; size < 3; size++)
    for (const high of [0, 2]) {
      const name =
        type +
        " " +
        (k === 3 ? [47, 75, 99][size] : [16, 10, 8][size]) +
        (high ? " XR" : " Sport");
      models.push({
        k,
        size,
        id: "sim" + k + size + high,
        hull: 6,
        name,
        cells: packs[high],
        options: packs.slice(high, high + 2),
      });
    }
export function selectModel(cfg, id, cells) {
  const m = models.find((o) => o.id === id) || models[0];
  cfg.selected = m.id;
  cfg.batteries ??= {};
  cfg.batteries[m.id] = m.options.includes(cells)
    ? cells
    : m.options.includes(cfg.batteries[m.id])
      ? cfg.batteries[m.id]
      : m.cells;
  cfg.kind = m.k;
  cfg.boat = Number(m.k === 3);
  cfg.size = m.size ?? 1;
  cfg.hull = m.hull ?? 0;
  cfg.pack = Math.max(0, packs.indexOf(cfg.batteries[m.id]));
  if (cfg.boat && cfg.layout >= 4 && cfg.layout < 9) {
    cfg.landMap = cfg.layout;
    cfg.layout = cfg.lake ?? 0;
  }
  if (cfg.layout >= 9) delete cfg.landMap;
  if (!cfg.boat && cfg.landMap != null) {
    cfg.lake = cfg.layout;
    cfg.layout = cfg.landMap;
    delete cfg.landMap;
  }
  return m;
}
export function setupModel(cfg, m) {
  const base = spec(m.k, cfg.size, cfg.pack);
  if (base.boat) return marine(base, m.hull);
  if (!m.car) return vehicle(base, false);
  const p = m.car,
    cells = cfg.batteries[m.id],
    ratio = cells / p.cells;
  return {
    ...base,
    ...p,
    real: true,
    scale: p.wb / 0.394,
    cells,
    drive: p.drive * ratio ** 0.78,
    top: p.top * ratio ** 0.91,
    mass: p.mass * (1 + (ratio - 1) * 0.075),
  };
}
export function picker(m, p, pad) {
  const idx = models.indexOf(m);
  const desc = (o) =>
    o.car
      ? o.car.brand
      : o.k === 3 && o.hull !== 6
        ? fleet[o.hull].brand
        : "Slipstream";
  return (
    '<div class="picker"><div class="row"><button aria-label="Previous vehicle" id="prevVehicle">‹</button><select aria-label="Vehicle" id="vehicle">' +
    models
      .map(
        (o) =>
          '<option value="' +
          o.id +
          '" ' +
          (m === o ? "selected" : "") +
          ">" +
          desc(o) +
          " · " +
          o.name +
          "</option>",
      )
      .join("") +
    '</select><button aria-label="Next vehicle" id="nextVehicle">›</button></div><div class="row packRow"><small>' +
    String(idx + 1).padStart(2, "0") +
    " / " +
    models.length +
    "</small>" +
    m.options
      .map(
        (n) =>
          '<button id="cell' +
          n +
          '" class="' +
          (p.cells === n ? "chosen" : "") +
          '" aria-pressed="' +
          (p.cells === n) +
          '">' +
          n +
          "S</button>",
      )
      .join("") +
    (m.video
      ? '<a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=' +
        m.video +
        '">▶ Real run</a>'
      : "") +
    (pad ? "<small>LB / RB</small>" : "") +
    "</div></div>"
  );
}
