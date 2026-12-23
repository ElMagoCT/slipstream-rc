import { clamp } from "./sim";
export let keys = new Set();
// A tap can start and end between two frames of a slow screen. Hold it until
// the game has looked at it once.
const fresh = new Set(),
  ended = new Set();
export function keyDown(code) {
  keys.add(code);
  fresh.add(code);
  ended.delete(code);
}
export function keyUp(code) {
  if (keys.has(code) && fresh.has(code)) ended.add(code);
  else keys.delete(code);
}
export function keysSeen() {
  for (const c of ended) keys.delete(c);
  ended.clear();
  fresh.clear();
}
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
  previous,
  watch = null,
  jitter = 0;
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
    watch = null;
    if (stage >= 0) watch = { since: performance.now(), low: null, high: null, press: () => q("capture").click(), bound: (i, d) => bindings.some(([j, , e]) => j === i && d * e > 0) };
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
      (stage === 4 ? "<button id=noBrake>No brake on my radio</button>" : "") +
      (stage >= 0 ? "<button id=cancel>Cancel</button>" : "") +
      '</div>' +
      (stage >= 0
        ? '<strong class="step">' +
          ["Let go of everything", "Steer full right and hold", "Steer full left and hold", "Full throttle and hold", "Full brake and hold", "Let go to save"][stage] +
          '</strong><div class="hold"><i id="holdBar"></i></div>'
        : "") +
      '<p id="info"></p>';
    if (q("noBrake"))
      q("noBrake").onclick = () => {
        // Throttle that rests at the bottom: there is nothing below it.
        const [i, o, d] = bindings[2];
        bindings.push([i, o, -d]);
        stage++;
        prompt();
      };
    if (q("cancel")) q("cancel").onclick = radio;
    q("capture").onclick = () => {
      let now = current();
      if (!now) return;
      let v = channels(now);
      if (stage === 0) {
        base = v;
        bindings = [];
        // A jittery stick gets a wider dead zone.
        jitter = watch?.low ? Math.max(...v.map((_, i) => watch.high[i] - watch.low[i])) : 0;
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
        conf.dead = Math.min(20, Math.max(5, Math.round(jitter * 130 + 3)));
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
            : "It moves on by itself. You can also click the button.";
    };
  }
  prompt();
}
// Hands-free mapping. A person holding a radio has no hand for the mouse, so a
// control held steady for a moment counts as the click.
function follow() {
  const now = current();
  if (stage < 0 || !watch || !now || !q("holdBar")) return;
  const v = channels(now),
    t = performance.now();
  let done = 0;
  if (stage === 0) {
    watch.low = watch.low ? watch.low.map((x, i) => Math.min(x, v[i])) : v.slice();
    watch.high = watch.high ? watch.high.map((x, i) => Math.max(x, v[i])) : v.slice();
    if (v.some((_, i) => watch.high[i] - watch.low[i] > 0.12)) {
      watch.low = watch.high = null;
      watch.since = t;
    }
    done = (t - watch.since) / 1400;
  } else {
    const d = v.map((x, i) => x - base[i]),
      i = d.reduce((b, x, j) => (Math.abs(x) > Math.abs(d[b]) ? j : b), 0),
      far = Math.abs(d[i]);
    if (stage === 5) {
      if (far > 0.15) watch.since = t;
      done = (t - watch.since) / 900;
    } else {
      const good = far > 0.4 && !watch.bound(i, d[i]),
        steady = watch.last !== undefined && watch.i === i && Math.abs(d[i]) > watch.last - 0.03;
      if (!good || !steady) watch.since = t;
      watch.last = good ? Math.max(watch.i === i ? watch.last || 0 : 0, far) : 0;
      if (good && far < watch.last - 0.03) watch.last = far;
      watch.i = i;
      done = (t - watch.since) / 700;
    }
  }
  q("holdBar").style.width = Math.min(100, done * 100) + "%";
  if (done >= 1) watch.press();
}
export function meters(input) {
  follow();
  for (let i = 0; i < 2; i++) {
    let v = input[i] * 50;
    q("bar" + i).style.cssText =
      "left:" + Math.min(50, 50 + v) + "%;width:" + Math.abs(v) + "%";
    q("out" + i).textContent = Math.round(2 * v) + "%";
  }
}
