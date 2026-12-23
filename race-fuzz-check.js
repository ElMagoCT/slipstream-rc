// Random people doing random things to one race server for a few seconds.
// The room must stay sensible whatever order things arrive in.
import assert from "node:assert/strict";
import WebSocket from "ws";
import { raceServer } from "./race-server";
let seed = +(process.argv[2] || 5);
const r = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296), pick = (a) => a[Math.floor(r() * a.length)];
const wait = (ms) => new Promise((k) => setTimeout(k, ms));
(async () => {
  const errors = [];
  process.on("uncaughtException", (e) => errors.push(e.stack));
  const srv = await raceServer({ host: "127.0.0.1", port: 0, grace: 150, wrapUp: 300, gridWait: 200 });
  const people = Array.from({ length: 14 }, () => ({ ws: null, key: null, code: null }));
  const seen = { race: 0, results: 0, moves: 0 };
  const set = () => ({ layout: Math.floor(r() * 12) - 0, track: Math.floor(r() * 5), laps: 1 + Math.floor(r() * 3), vehicle: pick(["car0", "boat1", "tank", 7]) });
  const dial = (p) => {
    p.ws = new WebSocket("ws://127.0.0.1:" + srv.port);
    p.ws.on("error", () => {});
    p.ws.on("message", (d) => { const m = JSON.parse(d); if (m.is === "you") p.key = m.key; if (m.is === "room") p.code = m.code; });
    p.ws.on("open", () => p.ws.send(JSON.stringify({ is: "hello", v: 2, a: 1, b: 2, n: 1 + Math.floor(r() * 5), ...(p.key && r() < 0.7 ? { key: p.key } : {}) })));
  };
  const codes = () => [...srv.rooms.keys()];
  const end = Date.now() + 6000;
  while (Date.now() < end) {
    const p = pick(people), say = (m) => p.ws?.readyState === 1 && p.ws.send(typeof m === "string" ? m : JSON.stringify(m));
    seen.moves++;
    const x = r();
    if (!p.ws || p.ws.readyState > 1) dial(p);
    else if (x < 0.05) p.ws.terminate();
    else if (x < 0.12) say({ is: "make", set: set() });
    else if (x < 0.3) say({ is: "join", code: pick([...codes(), "NOPE"]) });
    else if (x < 0.5) say({ is: "ready", on: r() < 0.9 });
    else if (x < 0.6) say({ is: "start" });
    else if (x < 0.66) say({ is: "grid" });
    else if (x < 0.8) say({ is: "p", d: Array.from({ length: 13 }, () => r() * 40) });
    else if (x < 0.88) say({ is: "done", time: 3000 + r() * 9000, pen: 0, gates: 1 });
    else if (x < 0.92) say({ is: "leave" });
    else if (x < 0.95) say({ is: "again" });
    else if (x < 0.97) say({ is: "set", set: set() });
    else say(pick(["{", "null", "[]", '{"is":"constructor"}', '{"is":"__proto__"}', '{"is":"p","d":null}', '{"is":"done"}']));
    if (r() < 0.25) await wait(r() * 6);
    for (const room of srv.rooms.values()) {
      const ids = room.players.map((q) => q.id);
      assert(room.players.length >= 1 && room.players.length <= 8, "room size " + room.players.length);
      assert.equal(new Set(ids).size, ids.length, "same person twice");
      assert.equal(new Set(room.players.map((q) => q.slot)).size, ids.length, "two in one grid slot");
      assert.equal(new Set(room.players.map((q) => q.n)).size, ids.length, "two with one number");
      assert(ids.includes(room.host), "host is not in the room");
      if (room.phase === "race") { seen.race++; assert(room.players.some((q) => q.racing && !q.finish), "a race with nobody left in it"); }
      if (room.phase === "results") seen.results++;
    }
  }
  people.forEach((p) => p.ws?.terminate());
  await wait(500);
  assert.deepEqual(errors, []);
  assert.equal(srv.rooms.size, 0, "empty rooms close");
  console.log("Race server survived " + seen.moves + " random moves", seen);
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
