export const tape = [];
let next = 0;
export function clearTape() {
  tape.length = 0;
  next = 0;
}
export function sample(state, input) {
  if (!state.started || state.t + 1e-6 < next) return;
  const { trace, splits, ...pose } = state;
  tape.push({ ...pose, travel: state.travel.slice(), input: input.slice() });
  if (tape.length > 1201) tape.shift();
  next = state.t + 1 / 40;
}
const by = (id) => document.getElementById(id);
const bar = document.createElement("section");
bar.id = "playback";
bar.hidden = true;
document.body.append(bar);
export function openReview(close, cam) {
  let duration = tape.at(-1).t - tape[0].t;
  let time = Math.max(0, duration - 7),
    playing = true,
    speed = 0.5;
  bar.hidden = false;
  bar.innerHTML =
    '<div class="row between"><div><small>Replay　/　Last ' +
    duration.toFixed(1) +
    ' s</small><strong id="status"></strong></div><div class=row><button id="playPause">Pause</button><select aria-label="Playback speed" id="rate"><option value="0.25">0.25×</option><option selected value="0.5">0.5×</option><option value="1">1×</option></select><button id="view">Camera</button><button id="return">Back　Esc</button></div></div><div class="row between"><span id="data"></span><span><i>Throttle</i>　<b>Steer</b>　<em>Slip</em></span></div><canvas id="graph" width="1100" height="74"></canvas><input aria-label="Replay time" id="seek" type="range" min="0" step=".002" max="' +
    duration +
    '">';
  let c = by("graph").getContext("2d");
  c.strokeStyle = "#58717d";
  c.beginPath();
  c.moveTo(0, 37);
  c.lineTo(1100, 37);
  c.stroke();
  for (let i = 0; i < 3; i++) {
    c.strokeStyle = ["#ff9358", "#76e1ee", "#e7e7a2"][i];
    c.lineWidth = 2;
    c.beginPath();
    tape.forEach((p, j) => {
      let x = (j * 1100) / (tape.length - 1),
        y = 37 - 34 * (i === 2 ? p.slip : p.input[1 - i]);
      c.lineTo(x, y);
    });
    c.stroke();
  }
  function toggle() {
    if (time >= duration) {
      time = 0;
      playing = true;
    } else playing = !playing;
  }
  function seek(n) {
    playing = false;
    time = Math.max(0, Math.min(duration, n));
  }
  by("rate").onchange = (e) => (speed = +e.target.value);
  by("seek").oninput = (e) => seek(+e.target.value);
  by("playPause").onclick = toggle;
  by("view").onclick = cam;
  function exit() {
    bar.hidden = true;
    close();
  }
  by("return").onclick = exit;
  function key(e) {
    e.preventDefault();
    if (e.code === "Escape") exit();
    if (e.code === "KeyC") cam();
    if (e.code === "Space") toggle();
    if (e.code === "ArrowLeft") seek(time - 0.025);
    if (e.code === "ArrowRight") seek(time + 0.025);
  }
  function update(dt) {
    if (playing) time = Math.min(duration, time + dt * speed);
    if (time === duration) playing = false;
    let f = (time / duration) * (tape.length - 1),
      i = Math.floor(f),
      p = tape[i],
      q = tape[i + 1] || p;
    let result = { ...p };
    for (let k of [
      "x",
      "z",
      "v",
      "side",
      "pitch",
      "yaw",
      "roll",
      "height",
      "steer",
      "spin",
      "t",
      "compression",
      "extraSpin",
    ])
      result[k] = p[k] + (q[k] - p[k]) * (f - i);
    by("seek").value = time;
    by("playPause").textContent = playing
      ? "Pause"
      : time === duration
        ? "Replay"
        : "Play";
    by("status").textContent =
      result.t.toFixed(2) +
      " s　 " +
      Math.round(Math.hypot(result.v, result.side) * 3.6) +
      " km/h　 " +
      (p.crash ||
        (p.air
          ? "Airborne"
          : p.gear === "Brake"
            ? "Braking"
            : p.stunt
              ? "Wheelie"
              : ""));
    by("data").textContent =
      "Pitch " +
      Math.round(p.pitch * 57.296) +
      "°　 Roll " +
      Math.round(p.roll * 57.296) +
      "°　 THR " +
      Math.round(p.input[1] * 100) +
      "%　 STR " +
      Math.round(p.input[0] * 100) +
      "%";
    let x = (f / (tape.length - 1)) * 100;
    by("graph").style.background =
      "linear-gradient(90deg, transparent " +
      Math.max(0, x - 0.15) +
      "%, #fff " +
      x +
      "%, transparent " +
      (x + 0.15) +
      "%)";
    return result;
  }
  return { key, update, exit };
}
