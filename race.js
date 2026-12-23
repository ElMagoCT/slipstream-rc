// Client side of racing: connection, shared clock, and smooth remote vehicles.
import * as T from "three";
import { model } from "./models";
import { shed } from "./swell";
import { hullOf } from "./hull";
import { nick, roll } from "./names";
export const colors = ["#ff5117", "#00bcea", "#99ef26", "#9265ff", "#ffcc33", "#ff5fa8", "#f6efdc", "#2f6bff"];
// Others are drawn where they are now, worked out from their last report. Drawn
// late, a car a length ahead of you appears to sit inside yours.
const DELAY = 0,
  clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n));
// `lab` replaces the wall clock and socket in tests.
export function racer(changed, { wall = () => Date.now(), Socket = globalThis.WebSocket } = {}) {
  let ws = null,
    url = "",
    first = null,
    offset = 0,
    samples = [],
    timer = 0,
    tries = 0,
    sentAt = 0,
    quit = false;
  let badge;
  try {
    badge = JSON.parse(localStorage.getItem("raceName"));
  } catch {}
  if (!badge || !Number.isInteger(badge.a)) badge = roll();
  const me = { ...badge, id: null, key: null };
  const others = new Map();
  const state = { status: "off", room: null, error: "", me, others };
  const say = (m) => ws?.readyState === 1 && ws.send(JSON.stringify(m));
  const now = () => wall() + offset;
  // A finish is repeated until the server confirms it, across reconnects.
  let pending = null;
  function tellFinish() {
    if (pending) say({ is: "done", ...pending });
  }
  setInterval(tellFinish, 700).unref?.();
  // Told to the server until it has heard: this car stands on the grid.
  let gridded = false;
  function onGrid() {
    gridded = true;
    sync(6);
    say({ is: "grid" });
  }
  setInterval(() => {
    if (!gridded) return;
    if (state.room?.phase === "race" && !state.room.startAt && !state.room.players.find((p) => p.id === me.id)?.grid) say({ is: "grid" });
    else gridded = false;
  }, 400).unref?.();
  function finish(time, pen, gates) {
    pending = { time, pen, gates };
    tellFinish();
  }
  function sync(count = 1) {
    for (let i = 0; i < count; i++) setTimeout(() => say({ is: "time", at: performance.now() }), i * 120);
  }
  function hear(m) {
    if (m.is === "time") {
      const trip = performance.now() - m.at;
      // The quickest answer of the last minute is the most honest one. Answers
      // that sat in a frozen network or a busy computer are never the quickest.
      const t = performance.now();
      samples.push({ t, trip, guess: m.now + trip / 2 - wall() });
      samples = samples.filter((q) => t - q.t < 60000).slice(-30);
      const top = samples.reduce((a, b) => (b.trip < a.trip ? b : a));
      offset = top.guess;
      state.trip = Math.round(top.trip);
      return;
    }
    if (m.is === "p") {
      const o = others.get(m.id);
      if (!o) return;
      const last = o.buf.at(-1);
      if (last && m.d[0] <= last[0]) return;
      o.buf.push(m.d);
      if (o.buf.length > 40) o.buf.shift();
      o.heard = performance.now();
      return;
    }
    if (m.is === "hi") {
      // Back too late for our old seat: join the same room again, don't open one.
      if (state.room) say({ is: "join", code: state.room.code });
      else if (first) say(first);
      return;
    }
    if (m.is === "bye") {
      const had = state.room;
      quit = true;
      clear();
      state.error = "The host closed the race.";
      changed(null, had || true);
      return;
    }
    if (m.is === "you") {
      me.id = m.id;
      me.key = m.key;
      me.n = m.n;
      tellFinish();
      return;
    }
    if (m.is === "no") {
      state.error = { code: "No race with that code.", full: "That race is full.", busy: "The race server is full.", settings: "That track can't be raced." }[m.why] || "Couldn't join.";
      leave();
      return;
    }
    if (m.is === "left") {
      drop(m.id);
      return;
    }
    if (m.is === "room") {
      const before = state.room;
      state.room = m;
      if (world && m.startAt) raceStart = m.startAt;
      state.status = "room";
      state.error = "";
      const ids = new Set();
      if (m.phase !== "race" || m.players.find((p) => p.id === me.id)?.finish) pending = null;
      for (const p of m.players) {
        if (p.id === me.id) {
          me.slot = p.slot;
          continue;
        }
        ids.add(p.id);
        const o = others.get(p.id) || { buf: [], ring: [], tape: [], car: null };
        o.info = p;
        others.set(p.id, o);
      }
      for (const id of [...others.keys()]) if (!ids.has(id)) drop(id);
      if (m.phase === "race" && before?.startAt !== m.startAt) for (const o of others.values()) o.buf.length = o.ring.length = o.tape.length = 0;
      changed(m, before);
    }
  }
  function drop(id) {
    const o = others.get(id);
    if (o?.car) {
      o.car.root.removeFromParent();
      o.tag.material.map.dispose();
      o.tag.material.dispose();
      world?.surface?.field.drop(id);
    }
    others.delete(id);
  }
  function open(address, message) {
    leave(true);
    quit = false;
    url = address;
    first = message;
    tries = 0;
    state.error = "";
    state.status = "joining";
    dial();
    changed();
  }
  function dial() {
    let sock;
    try {
      sock = new Socket(url);
    } catch {
      state.error = "Couldn't reach that race.";
      state.status = "off";
      return changed();
    }
    ws = sock;
    samples = [];
    const slow = setTimeout(() => sock.readyState === 0 && sock.close(), 5000);
    sock.onopen = () => {
      clearTimeout(slow);
      tries = 0;
      say({ is: "hello", v: 2, a: me.a, b: me.b, n: me.n, ...(me.key && state.room ? { key: me.key } : {}) });
      sync(5);
      clearInterval(timer);
      timer = setInterval(sync, 4000);
    };
    sock.onmessage = (e) => {
      try {
        hear(JSON.parse(e.data));
      } catch (x) {
        console.warn("race message", x);
      }
    };
    sock.onclose = (e) => {
      clearTimeout(slow);
      clearInterval(timer);
      if (quit || ws !== sock) return;
      if (e.reason === "version") {
        const had = state.room;
        clear();
        state.error = "That computer runs a different version of Slipstream. Both need the same one.";
        return changed(null, had);
      }
      // Try to get the same seat back. Driving continues meanwhile.
      if (state.room && tries < 6) {
        state.status = "lost";
        setTimeout(() => !quit && ws === sock && dial(), 500 * ++tries);
      } else {
        state.error = state.room ? "Lost the connection to the race." : "Couldn't reach that race. Check the code and that both computers are on the same network.";
        const had = state.room;
        clear();
        changed(null, had);
        return;
      }
      changed(state.room, state.room);
    };
  }
  function clear() {
    clearInterval(timer);
    for (const id of [...others.keys()]) drop(id);
    pending = null;
    state.room = null;
    state.status = "off";
    me.id = me.key = null;
    ws = null;
  }
  function leave(silent) {
    quit = true;
    say({ is: "leave" });
    const sock = ws,
      had = state.room;
    clear();
    sock?.close();
    if (!silent) changed(null, had);
  }
  // ---- remote vehicles
  let world = null,
    raceStart = 0;
  function tagFor(o) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 80;
    const g = c.getContext("2d");
    g.fillStyle = "#0b1824d8";
    g.beginPath();
    g.roundRect(4, 4, 248, 72, 20);
    g.fill();
    g.fillStyle = colors[o.info.slot];
    g.fillRect(4, 16, 10, 48);
    g.font = "italic 800 50px Race, Arial";
    g.textAlign = "center";
    g.fillStyle = "#fff";
    g.fillText("#" + o.info.n, 134, 58);
    const tag = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), depthTest: false, transparent: true, sizeAttenuation: false, toneMapped: false }));
    tag.material.map.colorSpace = T.SRGBColorSpace;
    tag.scale.set(0.115, 0.036, 1);
    tag.renderOrder = 20;
    return tag;
  }
  // Another car like ours in a different colour. Building seven from nothing
  // took over a second on the grid; a copy shares the shapes already loaded.
  function twin(source, color) {
    const root = source.root.clone(true),
      paint = source.paint.clone(),
      from = [],
      to = [];
    paint.color.set(color);
    source.root.traverse((x) => from.push(x));
    root.traverse((x) => {
      if (x.material === source.paint) x.material = paint;
      to.push(x);
    });
    root.position.set(0, 0, 0);
    const same = (x) => to[from.indexOf(x)];
    return { root, paint, wheels: source.wheels.map((q) => ({ ...q, pivot: same(q.pivot), wheel: same(q.wheel) })) };
  }
  function attach(w, startAt) {
    world = w;
    raceStart = startAt;
    w.others = [];
    w.wakes = [];
    let source = null;
    for (const o of others.values()) {
      o.car?.root.removeFromParent();
      o.car = null;
      if (!o.info.racing) continue;
      source ??= w.car || model(w.boat, "#ffffff", w.spec.k, w.spec);
      o.car = twin(source, colors[o.info.slot]);
      o.car.root.scale.setScalar(w.spec.scale);
      o.car.root.visible = false;
      o.tag = tagFor(o);
      w.scene.add(o.car.root, o.tag);
      o.tag.visible = false;
      o.buf.length = o.ring.length = o.tape.length = 0;
    }
    if (w.boat) hullOf(w.spec);
  }
  function detach() {
    for (const o of others.values()) {
      o.car?.root.removeFromParent();
      o.tag?.removeFromParent();
      o.car = null;
    }
    if (world) world.others = world.wakes = null;
    world = null;
  }
  // Position at race time t (ms). Cubic between samples, short straight guess past the end.
  function at(o, t) {
    const b = o.buf;
    if (!b.length) return null;
    let i = b.length - 1;
    while (i > 0 && b[i][0] > t) i--;
    const p = b[i],
      q = b[i + 1];
    const vel = (d) => {
      const sn = Math.sin(d[4]),
        cs = Math.cos(d[4]);
      return [-sn * d[7] + cs * d[8], -cs * d[7] - sn * d[8]];
    };
    if (!q) {
      // Late news: carry on along the same arc for up to half a second.
      const dt = clamp((t - p[0]) / 1000, 0, 0.5),
        o_ = b[i - 1],
        turn = o_ && p[0] - o_[0] < 400 ? clamp(Math.atan2(Math.sin(p[4] - o_[4]), Math.cos(p[4] - o_[4])) / ((p[0] - o_[0]) / 1000), -4, 4) : 0,
        [ax, az] = vel(p),
        pull = o_ && p[0] - o_[0] > 20 ? clamp((p[7] - o_[7]) / ((p[0] - o_[0]) / 1000), -9, 9) : 0,
        gain = Math.abs(p[7]) > 0.5 ? Math.max(0, 1 + (Math.min(dt, 0.2) * pull) / (2 * p[7])) : 1,
        half = (turn * dt) / 2,
        c = Math.cos(half),
        s = Math.sin(half),
        vx = (ax * c + az * s) * gain,
        vz = (az * c - ax * s) * gain;
      return { d: p, x: p[1] + vx * dt, z: p[2] + vz * dt, vx, vz, k: 0, q: p, yaw: p[4] + turn * dt, stale: t - p[0] > 1500 };
    }
    const span = (q[0] - p[0]) / 1000,
      k = clamp((t - p[0]) / (q[0] - p[0])),
      [ax, az] = vel(p),
      [bx, bz] = vel(q);
    if (Math.hypot(q[1] - p[1], q[2] - p[2]) > 3 + 60 * span) return { d: q, x: q[1], z: q[2], vx: bx, vz: bz, k: 1, q };
    const k2 = k * k,
      k3 = k2 * k,
      h = (a, m, c, n) => (2 * k3 - 3 * k2 + 1) * a + (k3 - 2 * k2 + k) * m * span + (-2 * k3 + 3 * k2) * c + (k3 - k2) * n * span;
    return { d: p, q, k, x: h(p[1], ax, q[1], bx), z: h(p[2], az, q[2], bz), vx: ax + (bx - ax) * k, vz: az + (bz - az) * k };
  }
  function update(s, dt, camera) {
    if (!world) return;
    const clock = raceStart ? now() - raceStart : 0,
      near = [];
    world.wakes = [];
    for (const [id, o] of others) {
      if (!o.car) continue;
      const m = at(o, clock - DELAY);
      o.car.root.visible = o.tag.visible = !!m && !m.stale;
      if (!m || m.stale) continue;
      const lerp = (i) => m.d[i] + (m.q[i] - m.d[i]) * m.k,
        turn = Math.atan2(Math.sin(m.q[4] - m.d[4]), Math.cos(m.q[4] - m.d[4])),
        yaw = m.yaw ?? m.d[4] + turn * m.k,
        live = { x: m.x, z: m.z, height: lerp(3), yaw, pitch: lerp(5), roll: lerp(6), v: lerp(7), side: lerp(8), steer: lerp(9), motor: lerp(10), t: s.t, bite: 1, slip: 0, air: !!(m.d[11] & 1), crash: m.d[11] & 2 ? "x" : null, planing: 1, tread: s.tread };
      // When fresh news corrects a guess, slide over instead of jumping.
      if (o.live && o.shift) {
        const step = clamp((clock - o.clock) / 1000, 0, 0.3),
          dx = o.live.x + m.vx * step - m.x,
          dz = o.live.z + m.vz * step - m.z,
          jump = Math.hypot(dx, dz);
        if (jump > 0.02 && jump < 4) {
          const keep = Math.exp(-step * 9);
          o.shift = [dx * keep, dz * keep];
        } else o.shift = [0, 0];
        live.x += o.shift[0];
        live.z += o.shift[1];
      } else o.shift = [0, 0];
      o.live = live;
      o.clock = clock;
      o.progress = m.d[12];
      const r = o.car.root;
      r.position.set(live.x, live.height, live.z);
      r.rotation.set(live.pitch, yaw, live.roll, "YXZ");
      o.spin = (o.spin || 0) - (live.v * dt) / (world.spec.radius || 0.05);
      for (const { pivot, wheel, f } of o.car.wheels) {
        pivot.rotation.y = f < 0 ? -live.steer * 0.36 : 0;
        wheel.rotation.x = o.spin;
      }
      const far = camera.position.distanceTo(r.position);
      o.tag.position.set(live.x, live.height + world.spec.scale * 0.5 + far * 0.02, live.z);
      o.tag.material.opacity = clamp((far - 0.8) / 1.5) * 0.92;
      if (world.boat) {
        shed(o.ring, live, world.spec, world.spec.hullCache.draft, Math.exp(-(((Math.abs(live.v) / Math.sqrt(9.81 * world.spec.hullCache.L) - 0.85) / 0.45) ** 2)));
        world.wakes.push(o.ring);
        const last = o.tape.at(-1);
        if (!last || s.t - last.t > 0.025) o.tape.push(live);
        while (o.tape.length > 250) o.tape.shift();
        world.surface?.field.lay(id, live, o.tape, world.spec);
      }
      // For contact, use where it is now rather than where it is drawn.
      const c = at(o, clock);
      if (c && !live.crash) near.push({ t: s.t, x: c.x, z: c.z, y: live.height, yaw, vx: c.vx, vz: c.vz });
    }
    world.others = near;
  }
  function report(s, progress) {
    const t = performance.now();
    if (t - sentAt < 48 || state.status !== "room" || !raceStart) return;
    sentAt = t;
    const r = (x, n = 3) => +(+x || 0).toFixed(n);
    say({ is: "p", d: [Math.round(now() - raceStart), r(s.x), r(s.z), r(s.height), r(s.yaw), r(s.pitch), r(s.roll), r(s.v, 2), r(s.side, 2), r(s.steer, 2), r(s.motor, 2), (s.air ? 1 : 0) | (s.crash ? 2 : 0), r(progress)] });
  }
  return {
    state,
    now,
    open,
    leave: () => leave(),
    say,
    finish,
    onGrid,
    // For the tests: answer times and what each says about the clock.
    debug: () => samples.map((q) => Math.round(q.trip) + ":" + Math.round(q.guess)).join(" "),
    attach,
    detach,
    update,
    report,
    rename() {
      Object.assign(me, roll());
      localStorage.setItem("raceName", JSON.stringify({ a: me.a, b: me.b, n: me.n }));
    },
    keepName: () => localStorage.setItem("raceName", JSON.stringify({ a: me.a, b: me.b, n: me.n })),
  };
}
export const label = (p) => "#" + p.n + " " + nick(p.a, p.b);
