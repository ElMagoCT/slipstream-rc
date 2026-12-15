import { clamp } from "./sim";
export let keys = new Set();
export const pads = () =>
  Array.from(navigator.getGamepads?.() || []).filter(Boolean);
const channels = (p) => [...p.axes, ...p.buttons.map((b) => b.value)];
const name = (i, p) =>
  i < p.axes.length ? "Axis " + (i + 1) : "Button " + (i - p.axes.length + 1);
const defaults = (p) => ({
  dead: 6,
  expo: 20,
  trim: 0,
  flip: false,
  rev: false,
  bindings:
    p.mapping === "standard"
      ? [
          [0, 0, 1],
          [0, 0, -1],
          [p.axes.length + 7, 0, 1],
          [p.axes.length + 6, 0, 1],
        ]
      : [
          [0, 0, 1],
          [0, 0, -1],
          [1, 0, -1],
          [1, 0, 1],
        ],
});
let device,
  conf,
  stage = -1,
  base,
  bindings,
  previous;
export function connect(p) {
  device = p;
  stage = -1;
  conf = p && (JSON.parse(localStorage.getItem("radio" + p.id)) || defaults(p));
  if (p) localStorage.setItem("lastPad", p.id);
}
export const current = () =>
  pads().find((p) => p.index === device?.index && p.id === device?.id);
function save() {
  localStorage.setItem("radio" + device.id, JSON.stringify(conf));
}
export function read(walk = false) {
  const drive = (key) => !walk && keys.has(key);
  let a =
      Number(drive("KeyD") || keys.has("ArrowRight")) -
      Number(drive("KeyA") || keys.has("ArrowLeft")),
    b =
      Number(drive("KeyW") || keys.has("ArrowUp")) -
      Number(drive("KeyS") || keys.has("ArrowDown")),
    slide = keys.has("Space");
  let p = current();
  if (p) {
    let c = channels(p),
      [r, l, f, v] = conf.bindings.map(([i, o, d]) =>
        clamp(((c[i] ?? o) - o) / d, 0, 1),
      );
    function shape(x) {
      let y = clamp(
        (Math.abs(x) - conf.dead * 0.01) / (1 - conf.dead * 0.01),
        0,
        1,
      );
      return Math.sign(x) * y * (1 - conf.expo * 0.01 * (1 - y * y));
    }
    a = a || clamp(shape(r - l) * (conf.flip ? -1 : 1) + conf.trim * 0.01);
    b = b || shape(f - v) * (conf.rev ? -1 : 1);
    slide = slide || !!(p.mapping === "standard" && p.buttons[0]?.pressed);
  }
  return [a, b, slide];
}
const q = (id) => document.getElementById(id);
export function radio() {
  stage = -1;
  let p = current();
  q("radio").innerHTML =
    '<label>Input device<select id="dev"><option value="-1">Keyboard</option></select></label><p id="details"></p><div id="mapping"></div><div id="wizard"></div>' +
    ["Steering", "Throttle"]
      .map(
        (n, i) =>
          '<div class="row between">' +
          n +
          '<output id="out' +
          i +
          '"></output></div><div class="meter"><i id="bar' +
          i +
          '"></i></div>',
      )
      .join("") +
    '<div id="controls"></div>';
  for (let pad of pads())
    q("dev").add(new Option(pad.id, pad.index, false, pad.index === p?.index));
  q("dev").onchange = (e) => {
    connect(pads().find((o) => o.index == e.target.value));
    if (!device) localStorage.setItem("lastPad", "keyboard");
    radio();
  };
  q("details").textContent = p
    ? p.mapping === "standard"
      ? "Left stick steers. RT accelerates. LT brakes, then release and squeeze again to reverse. Check both meters below."
      : "Center the controls, then map each direction. Settings save for this device."
    : "W / S accelerate and brake or reverse. A / D steer. Space slides the truck. For a USB radio, use joystick mode and press a button to detect it.";
  if (!p) return;
  q("mapping").innerHTML =
    "<small>Right · Left · Forward · Reverse</small><p>" +
    conf.bindings
      .map(([i, o, d]) => name(i, p) + (d < 0 ? " −" : " +"))
      .join("　") +
    "</p>";
  q("controls").innerHTML =
    [
      ["dead", "Dead zone", 0, 35],
      ["expo", "Center softness", 0, 95],
      ["trim", "Steering trim", -25, 25],
    ]
      .map(
        ([key, n, min, max]) =>
          "<label>" +
          n +
          '<input type=range id="' +
          key +
          '" min="' +
          min +
          '" max="' +
          max +
          '" value="' +
          conf[key] +
          '"><output>' +
          conf[key] +
          "%</output></label>",
      )
      .join("") +
    '<div class=row><label>Invert steering <input type=checkbox id=flip></label><label>Invert throttle <input type=checkbox id=rev></label></div><button id="resetPad">Restore defaults</button>';
  for (let k of ["dead", "expo", "trim", "flip", "rev"]) {
    let o = q(k);
    if (o.type === "checkbox") o.checked = conf[k];
    o.oninput = () => {
      conf[k] = o.type === "checkbox" ? o.checked : +o.value;
      if (o.nextElementSibling)
        o.nextElementSibling.textContent = o.value + "%";
      save();
    };
  }
  q("resetPad").onclick = () => {
    conf = defaults(p);
    save();
    radio();
  };
  function prompt() {
    q("wizard").innerHTML =
      '<div class=row><button id="capture">' +
      [
        "Map channels",
        "Record neutral",
        "Hold full right",
        "Hold full left",
        "Hold full forward",
        "Hold brake / reverse",
        "Save mapping",
      ][stage + 1] +
      "</button>" +
      (stage >= 0 ? "<button id=cancel>Cancel</button>" : "") +
      '</div><p id="info"></p>';
    if (q("cancel")) q("cancel").onclick = radio;
    q("capture").onclick = () => {
      let now = current();
      if (!now) return;
      let v = channels(now);
      if (stage === 0) {
        base = v;
        bindings = [];
      }
      if (stage > 0 && stage < 5) {
        let diff = v.map((a, i) => a - base[i]),
          i = diff.reduce(
            (best, x, j) => (Math.abs(x) > Math.abs(diff[best]) ? j : best),
            0,
          );
        if (
          Math.abs(diff[i]) < 0.18 ||
          bindings.some(([j, o, d]) => j === i && d * diff[i] > 0)
        ) {
          q("info").textContent =
            "Move a different control to its limit and click again.";
          return;
        }
        bindings.push([i, base[i], diff[i]]);
      }
      if (stage === 5) {
        conf.bindings = bindings;
        conf.flip = conf.rev = false;
        conf.trim = 0;
        save();
        radio();
        return;
      }
      stage++;
      prompt();
      if (stage > 0)
        q("info").textContent =
          stage === 5
            ? bindings.map(([i]) => name(i, now)).join(" / ")
            : "Hold the indicated control and click the button above.";
    };
  }
  prompt();
}
export function meters(input) {
  for (let i = 0; i < 2; i++) {
    let v = input[i] * 50;
    q("bar" + i).style.cssText =
      "left:" + Math.min(50, 50 + v) + "%;width:" + Math.abs(v) + "%";
    q("out" + i).textContent = Math.round(2 * v) + "%";
  }
}
