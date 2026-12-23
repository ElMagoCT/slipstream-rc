// Race rooms. Relays positions, owns the clock, the start and the results.
// Keeps nothing on disk, has no chat and takes no free text.
//   node docs/race-server.cjs            all network interfaces, port 47800
//   HOST=127.0.0.1 PORT=47810 node docs/race-server.cjs
import { WebSocketServer } from "ws";
import { createServer } from "node:http";
import { randomBytes } from "node:crypto";
import { first, second } from "./names";
const letters = "BCDFGHJKLMNPQRSTVWXZ",
  MAX = 8,
  PROTOCOL = 2;
const int = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;
export function raceServer({ host = "0.0.0.0", port = 47800, rooms: roomLimit = 60, single = false, grace = 15000, wrapUp = 60000, gridWait = 12000, now = () => Date.now() } = {}) {
  const rooms = new Map(),
    http = createServer((q, r) => {
      r.writeHead(q.url === "/health" ? 200 : 404, { "content-type": "text/plain" });
      r.end(q.url === "/health" ? "ok" : "");
    }),
    wss = new WebSocketServer({ server: http, maxPayload: 2048, perMessageDeflate: false });
  const send = (p, m) => p.ws?.readyState === 1 && p.ws.bufferedAmount < 65536 && p.ws.send(JSON.stringify(m));
  const all = (room, m, but) => room.players.forEach((p) => p !== but && send(p, m));
  const view = (room) => ({
    is: "room",
    code: room.code,
    host: room.host,
    phase: room.phase,
    set: room.set,
    startAt: room.startAt,
    results: room.results,
    players: room.players.map((p) => ({ id: p.id, n: p.n, a: p.a, b: p.b, slot: p.slot, ready: p.ready, away: !p.ws, racing: p.racing, grid: p.grid, finish: p.finish })),
  });
  const tell = (room) => all(room, view(room));
  function code() {
    for (;;) {
      const c = [...randomBytes(4)].map((x) => letters[x % letters.length]).join("");
      if (!rooms.has(c)) return c;
    }
  }
  function settings(x) {
    if (!x || !int(x.layout, 0, 10) || !int(x.track, 0, 4) || !int(x.laps, 1, 9)) return null;
    if (typeof x.vehicle !== "string" || !/^(car[0-5]|boat[0-8])$/.test(x.vehicle)) return null;
    return { layout: x.layout, track: x.track, laps: x.laps, vehicle: x.vehicle };
  }
  // Lights on. Everyone hears the start time at least four seconds ahead.
  function lights(room) {
    if (room.phase !== "race" || room.startAt) return;
    clearTimeout(room.timer);
    room.startAt = now() + 4500;
    room.timer = setTimeout(() => end(room), 4500 + 15 * 60000);
    tell(room);
  }
  function lined(room) {
    if (room.phase !== "race" || room.startAt || room.players.some((p) => p.racing && !p.grid)) return false;
    lights(room);
    return true;
  }
  function settle(room) {
    if (room.phase !== "race") return;
    const racing = room.players.filter((p) => p.racing);
    // Someone whose connection just broke may be back in a moment. Their seat
    // is held for the grace period, and so is the race.
    if (racing.length && racing.some((p) => !p.finish)) return;
    end(room);
  }
  function end(room) {
    clearTimeout(room.timer);
    const list = room.players.filter((p) => p.racing);
    list.sort((a, b) => (a.finish || 1e9) - (b.finish || 1e9) || b.progress - a.progress);
    room.results = list.map((p) => ({ id: p.id, n: p.n, a: p.a, b: p.b, time: p.finish || null }));
    room.phase = "results";
    for (const p of room.players) p.ready = p.racing = false;
    tell(room);
  }
  function leave(p) {
    const room = p.room;
    if (!room) return;
    clearTimeout(p.gone);
    room.players = room.players.filter((q) => q !== p);
    p.room = null;
    if (!room.players.length) {
      clearTimeout(room.timer);
      rooms.delete(room.code);
      return;
    }
    if (room.host === p.id) room.host = (room.players.find((q) => q.ws) || room.players[0]).id;
    all(room, { is: "left", id: p.id });
    if (!lined(room)) tell(room);
    settle(room);
  }
  function enter(p, room) {
    leave(p);
    const used = new Set(room.players.map((q) => q.slot));
    p.slot = [...Array(MAX).keys()].find((i) => !used.has(i));
    // Two cars never share a number on the same grid.
    while (room.players.some((q) => q.n === p.n)) p.n = (p.n % 99) + 1;
    Object.assign(p, { room, ready: false, racing: false, finish: 0, progress: 0 });
    room.players.push(p);
    send(p, { is: "you", id: p.id, key: p.key, n: p.n });
    tell(room);
  }
  const acts = {
    make(p, m) {
      const set = settings(m.set);
      if (!set) return send(p, { is: "no", why: "settings" });
      if (rooms.size >= (single ? 1 : roomLimit)) {
        if (single) return enter(p, [...rooms.values()][0]);
        return send(p, { is: "no", why: "busy" });
      }
      const room = { code: code(), host: p.id, set, phase: "lobby", players: [], results: null, startAt: 0 };
      rooms.set(room.code, room);
      enter(p, room);
    },
    join(p, m) {
      const room = single ? [...rooms.values()][0] : rooms.get(m.code);
      if (!room) return send(p, { is: "no", why: "code" });
      if (room.players.length >= MAX) return send(p, { is: "no", why: "full" });
      enter(p, room);
    },
    set(p, m) {
      const set = settings(m.set),
        room = p.room;
      if (!set || room?.host !== p.id || room.phase === "race") return;
      room.set = set;
      room.phase = "lobby";
      room.players.forEach((q) => (q.ready = false));
      tell(room);
    },
    // "ready" means the map has finished loading on that computer.
    ready(p, m) {
      if (!p.room || p.room.phase === "race") return;
      p.ready = !!m.on;
      tell(p.room);
    },
    start(p) {
      const room = p.room;
      if (room?.host !== p.id || room.phase === "race") return;
      const grid = room.players.filter((q) => q.ready && q.ws);
      if (!grid.length || !p.ready) return;
      room.players.forEach((q) => Object.assign(q, { racing: grid.includes(q), finish: 0, progress: 0, heard: 0, dropped: false, grid: false }));
      room.results = null;
      room.phase = "race";
      room.startAt = 0;
      clearTimeout(room.timer);
      // A computer that hangs cannot hold up the others for ever.
      room.timer = setTimeout(() => lights(room), gridWait);
      tell(room);
    },
    grid(p) {
      if (!p.room || p.room.phase !== "race" || !p.racing || p.grid) return;
      p.grid = true;
      if (!lined(p.room)) tell(p.room);
    },
    // [t, x, z, height, yaw, pitch, roll, v, side, steer, motor, flags, progress]
    p(p, m) {
      const d = m.d;
      if (!p.room || !p.racing || !p.room.startAt || !Array.isArray(d) || d.length !== 13 || !d.every(Number.isFinite)) return;
      if (Math.abs(d[1]) > 1000 || Math.abs(d[2]) > 1000 || Math.abs(d[7]) > 80) return;
      // Nobody passes gates faster than this, except after silence.
      const t = now(),
        most = 1.6 + (p.heard ? Math.min(60, (t - p.heard) / 1000) * 5 : 3);
      p.heard = t;
      p.progress = Math.max(p.progress, Math.min(p.progress + most, d[12]));
      all(p.room, { is: "p", id: p.id, d }, p);
    },
    done(p, m) {
      const room = p.room;
      if (!room || room.phase !== "race" || !room.startAt || !p.racing || p.finish) return;
      const at = now() - room.startAt;
      // The driver's clock may differ from ours by the trip here, not by more.
      // After a dropped connection the news can be old, never from the future.
      if (!Number.isFinite(m.time) || !int(m.pen || 0, 0, 600000)) return;
      const drove = m.time - (m.pen || 0);
      if (drove < 3000 || drove > at + 2500 || (!p.dropped && drove < at - 2500)) return;
      if (m.gates && p.progress < m.gates - 3) return;
      p.finish = Math.round(m.time);
      if (room.players.filter((q) => q.finish).length === 1) {
        clearTimeout(room.timer);
        room.timer = setTimeout(() => end(room), wrapUp);
      }
      tell(room);
      settle(room);
    },
    leave,
    again(p) {
      const room = p.room;
      if (room?.host !== p.id || room.phase !== "results") return;
      room.phase = "lobby";
      tell(room);
    },
  };
  wss.on("connection", (ws) => {
    let p = null,
      tokens = 90,
      last = now();
    ws.alive = true;
    ws.on("pong", () => (ws.alive = true));
    ws.on("error", () => {});
    ws.on("message", (raw) => {
      const t = now();
      tokens = Math.min(90, tokens + (t - last) * 0.05);
      last = t;
      // A frozen network delivers seconds of positions at once. Skip those and
      // hang up only on a real flood.
      if (--tokens < -600) return ws.close(1008, "too fast");
      let m;
      try {
        m = JSON.parse(raw);
      } catch {
        return ws.close(1003, "bad message");
      }
      if (!m || typeof m !== "object") return;
      if (tokens < 0 && m.is === "p") return;
      if (m.is === "time") return ws.send(JSON.stringify({ is: "time", at: m.at, now: t }));
      if (!p) {
        if (m.is !== "hello" || m.v !== PROTOCOL) return ws.close(1008, "version");
        // Coming back after a dropped connection.
        if (typeof m.key === "string")
          for (const room of rooms.values())
            for (const q of room.players)
              if (q.key === m.key) {
                // The old line may still look alive from here. The new one wins.
                const old = q.ws;
                p = q;
                clearTimeout(p.gone);
                p.ws = ws;
                p.dropped = true;
                old?.terminate();
                send(p, { is: "you", id: p.id, key: p.key, n: p.n, back: true });
                tell(room);
                return;
              }
        if (!int(m.a, 0, first.length - 1) || !int(m.b, 0, second.length - 1) || !int(m.n, 1, 99)) return ws.close(1008, "name");
        p = { ws, id: randomBytes(4).toString("hex"), key: randomBytes(12).toString("hex"), a: m.a, b: m.b, n: m.n };
        send(p, { is: "hi" });
        return;
      }
      if (Object.hasOwn(acts, m.is)) acts[m.is](p, m);
    });
    ws.on("close", () => {
      if (!p || p.ws !== ws) return;
      p.ws = null;
      p.dropped = true;
      if (!p.room) return;
      p.gone = setTimeout(() => leave(p), grace);
      if (p.room.host === p.id) {
        const next = p.room.players.find((q) => q.ws);
        if (next && p.room.phase !== "race") p.room.host = next.id;
      }
      tell(p.room);
      settle(p.room);
    });
  });
  const beat = setInterval(() => {
    for (const ws of wss.clients) {
      if (!ws.alive) ws.terminate();
      ws.alive = false;
      if (ws.readyState === 1) ws.ping();
    }
  }, 10000);
  beat.unref?.();
  return new Promise((ok, fail) => {
    http.once("error", fail);
    http.listen(port, host, () =>
      ok({
        port: http.address().port,
        rooms,
        close() {
          clearInterval(beat);
          for (const r of rooms.values()) {
            clearTimeout(r.timer);
            r.players.forEach((p) => clearTimeout(p.gone));
          }
          for (const ws of wss.clients) {
            if (ws.readyState === 1) ws.send('{"is":"bye"}');
            ws.close(1001);
            setTimeout(() => ws.terminate(), 150);
          }
          wss.close();
          return new Promise((r) => http.close(r));
        },
      }),
    );
  });
}
