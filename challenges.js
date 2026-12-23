// Fixed vehicle, fixed setup, fixed course. Medal times come from the scripted
// driver in pilot.js at 80% effort: gold is 8% slower than that lap, silver 35%,
// bronze 90%. challenge-check.js fails if a change moves them out of reach.
export const challenges = [
  { id: "club", name: "Club loop", text: "One lap of the Dec 9 meeting course.", vehicle: "car0", layout: 5, track: 4, cells: 3, medals: [18.6, 23.3, 32.7] },
  { id: "oval", name: "Dirt oval", text: "Brake before the turn, not in it.", vehicle: "car1", layout: 0, track: 2, cells: 3, medals: [18.9, 23.6, 33.2] },
  { id: "loose", name: "Rear drive", text: "Two driven wheels. Squeeze, don't stab.", vehicle: "car4", layout: 1, track: 0, cells: 2, medals: [37.2, 46.5, 65.4] },
  { id: "garage", name: "Night shift", text: "Smooth floor, hard kerbs.", vehicle: "car0", layout: 8, track: 0, cells: 3, medals: [29.4, 36.7, 51.6] },
  { id: "ridge", name: "Ridge run", text: "850 m of climbs and blind crests.", vehicle: "car3", layout: 7, track: 0, cells: 6, medals: [76.2, 95.2, 134] },
  { id: "box", name: "Stop on the mark", text: "Reach 25 km/h, then stop with the car on the ring.", vehicle: "car0", layout: 0, track: 2, cells: 3, stop: 26, min: 25, medals: [0.25, 0.6, 1.3] },
  { id: "cove", name: "Cove lap", text: "Hold power through the turn. The rudder needs it.", vehicle: "boat3", layout: 1, track: 2, cells: 3, medals: [25.4, 31.8, 44.7] },
  { id: "cat", name: "Catamaran oval", text: "72 km/h and no brakes. Lift early.", vehicle: "boat1", layout: 0, track: 2, cells: 4, medals: [23.6, 29.6, 41.6] },
  { id: "jet", name: "East bend by jet", text: "No throttle, no steering.", vehicle: "boat7", layout: 9, track: 2, cells: 2, medals: [39.9, 49.9, 70.2] },
  { id: "tank", name: "Test tank", text: "Tight buoys indoors. Each touch adds two seconds.", vehicle: "boat4", layout: 4, track: 0, cells: 2, medals: [10.3, 12.9, 18.1] },
  { id: "dock", name: "Dock it", text: "Reach 12 km/h, then drift to a stop on the ring.", vehicle: "boat7", layout: 5, track: 0, cells: 2, stop: 24, min: 12, medals: [0.35, 0.8, 1.6] },
];
export const medalNames = ["Gold", "Silver", "Bronze"];
export const medalFor = (c, score) => c.medals.findIndex((m) => score <= m);
export const scoreText = (c, x) => (x == null ? "—" : c.stop ? Math.round(x * 100) + " cm" : x.toFixed(2) + " s");
const read = () => JSON.parse(localStorage.getItem("challenges-4") || "{}");
export const best = (id) => read()[id];
export function keep(id, score) {
  const all = read(),
    better = all[id] == null || score < all[id];
  if (better) {
    all[id] = +score.toFixed(3);
    try {
      localStorage.setItem("challenges-4", JSON.stringify(all));
    } catch {}
  }
  return better;
}
// The point `metres` along the course from the start line.
export function markOn(w, metres) {
  const gap = w.curve.getLength() / w.road.length;
  return w.road[Math.round(metres / gap) % w.road.length];
}
const dot = (i) => '<i class="medal m' + i + '"></i>';
export function board() {
  const all = read(),
    count = [0, 0, 0];
  for (const c of challenges) {
    const m = all[c.id] == null ? -1 : medalFor(c, all[c.id]);
    if (m >= 0) count[m]++;
  }
  return (
    '<div class="row between"><h2>Challenges</h2><span class="tally">' +
    count.map((n, i) => dot(i) + n).join("　") +
    '</span></div><p>Same vehicle and setup for everyone. Times stay on this computer.</p><div class="challengeGrid">' +
    challenges
      .map((c) => {
        const x = all[c.id],
          m = x == null ? -1 : medalFor(c, x);
        return (
          '<button class="challenge" id="ch-' + c.id + '"><small>' +
          (c.vehicle.startsWith("boat") ? "Boat" : "Car") +
          "</small><b>" + (m >= 0 ? dot(m) : "") + c.name + "</b><span>" + c.text + "</span><em>" +
          (x == null ? "Gold " + scoreText(c, c.medals[0]) : "Best " + scoreText(c, x)) +
          "</em></button>"
        );
      })
      .join("") +
    "</div>"
  );
}
export function result(c, score, better) {
  const m = medalFor(c, score),
    next = m < 0 ? 2 : m - 1;
  return (
    '<small class="tag">Challenge　/　' + c.name + "</small><h1>" +
    (m >= 0 ? medalNames[m] : "No medal yet") + "</h1><p>" +
    (c.stop ? "Off the mark by　" : "Time　") + scoreText(c, score) + "　　 Best　" + scoreText(c, best(c.id)) +
    (better ? "　 New best" : "") + "</p>" +
    (next >= 0 ? "<p>" + medalNames[next] + " needs " + scoreText(c, c.medals[next]) + "</p>" : "<p>Nothing left to prove here.</p>")
  );
}
