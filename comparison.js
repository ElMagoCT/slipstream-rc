import { measurements } from "./measure";
export function comparison(profile, tune) {
  const stock = measurements(profile),
    custom = measurements(profile, tune);
  const ceiling = Math.max(
    1,
    Math.ceil(Math.max(stock.kmh, custom.kmh) / 10) * 10,
  );
  const line = (r, c, dash) =>
    '<polyline fill="none" stroke="' +
    c +
    '" stroke-width="2.7" stroke-dasharray="' +
    dash +
    '" points="' +
    r.samples
      .map(
        (v, i) =>
          (32 + (374 * i) / (r.samples.length - 1)).toFixed(1) +
          "," +
          (119 - (v * 101) / ceiling).toFixed(1),
      )
      .join(" ") +
    '"/>';
  const value = (r, key, u) => {
    if (
      r.launchCrash &&
      ["kmh", "mph", "seconds20", "seconds10m", "lift"].includes(key)
    )
      return r.launchCrash;
    if (r.stopCrash && key === "stopping") return r.stopCrash;
    if (r.turnCrash && key === "roll") return r.turnCrash;
    return r[key] == null
      ? "—"
      : r[key].toFixed(u === " s" || u === " m" ? 2 : 1) + u;
  };
  let rows = [
    ["Peak speed", "kmh", " km/h"],
    ["Peak speed", "mph", " mph"],
    ["First 10 m", "seconds10m", " s"],
    ["0–20 km/h", "seconds20", " s"],
    ["Launch pitch", "lift", "°"],
    ["Stop from " + stock.brakingFrom.toFixed(1) + " km/h", "stopping", " m"],
    ["Corner roll", "roll", "°"],
  ];
  return (
    '<div id="compare"><div class="row between"><small>Garage　/　Simulated tests</small><button id="editSetup">Edit setup</button></div><h2>Setup comparison</h2><p>Full throttle　·　12 seconds　·　km/h</p>' +
    '<svg viewBox="0 0 420 148" role="img" aria-label="Accelerating from rest for twelve seconds"><g stroke="#34444f" stroke-width="1"><path d="M32 18H406M32 68H406M32 119H406M32 18V119M219 18V119M406 18V119"/></g><g fill="#c3d3dc" font-size="12"><text x="2" y="22">' +
    ceiling +
    '</text><text x="8" y="72">' +
    ceiling / 2 +
    '</text><text x="15" y="121">0</text><text x="29" y="137">0</text><text x="212" y="137">6</text><text x="383" y="137">12 s</text></g>' +
    line(custom, "#ff853e", "none") +
    line(stock, "#75e1ec", "6 5") +
    "</svg>" +
    "<table><thead><tr><th>Test</th><th>Stock</th><th>Current</th></tr></thead><tbody>" +
    rows
      .map(
        ([title, k, u]) =>
          "<tr><td>" +
          title +
          "</td><td>" +
          value(stock, k, u) +
          "</td><td>" +
          value(custom, k, u) +
          "</td></tr>",
      )
      .join("") +
    "</tbody></table><p>Runs use " +
    (profile.boat
      ? "open water at the selected chop level for the current setup and 20% for stock"
      : "level, high-grip ground") +
    ". The turn test holds 45% steering and 38% throttle for two seconds. A dash means the run missed the target.</p></div>"
  );
}
