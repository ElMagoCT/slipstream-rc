// Protocol test: real sockets on this computer only.
import assert from "node:assert/strict";
import { raceServer } from "./race-server";
import { packAddress, unpackAddress, tidy } from "./names";
import WebSocket from "ws";
(async () => {
for (const ip of ["192.168.1.20", "10.4.200.3", "172.16.0.9"]) assert.equal(unpackAddress(packAddress(ip)), ip);
assert.equal(unpackAddress(packAddress("8.8.8.8")), null);
assert.equal(tidy("k7p-42qx"), "K7P42QX");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let skew = 0;
const srv = await raceServer({ host: "127.0.0.1", port: 0, grace: 300, wrapUp: 400, now: () => Date.now() + skew });
async function client(extra = {}) {
  const ws = new WebSocket("ws://127.0.0.1:" + srv.port),
    c = { ws, log: [], room: null, you: null, closed: 0, say: (m) => ws.send(JSON.stringify(m)) };
  ws.on("message", (d) => {
    const m = JSON.parse(d);
    c.log.push(m);
    if (m.is === "room") c.room = m;
    if (m.is === "you") c.you = m;
  });
  ws.on("close", (n) => (c.closed = n));
  await new Promise((r) => ws.once("open", r));
  c.say({ is: "hello", v: 2, a: 1, b: 2, n: 14, ...extra });
  await wait(30);
  return c;
}
const set = { layout: 0, track: 2, laps: 2, vehicle: "car0" };
const a = await client(),
  b = await client();
a.say({ is: "make", set });
await wait(30);
assert.match(a.room.code, /^[A-Z]{4}$/);
b.say({ is: "join", code: "ZZZZ" });
await wait(30);
assert.equal(b.log.at(-1).why, "code");
b.say({ is: "join", code: a.room.code });
await wait(30);
assert.equal(b.room.players.length, 2);
assert.notEqual(b.room.players[0].n, b.room.players[1].n);
assert(!JSON.stringify(b.room).includes(a.you.key), "keys stay private");
// Only the host changes the race or starts it, and only when loaded.
b.say({ is: "set", set: { ...set, laps: 9 } });
b.say({ is: "start" });
a.say({ is: "start" });
await wait(30);
assert.equal(a.room.phase, "lobby");
assert.equal(a.room.set.laps, 2);
a.say({ is: "ready", on: true });
b.say({ is: "ready", on: true });
await wait(30);
a.say({ is: "start" });
await wait(30);
assert.equal(b.room.phase, "race");
// The lights wait for every car to be on its grid.
assert.equal(b.room.startAt, 0);
a.say({ is: "grid" });
await wait(30);
assert.equal(b.room.startAt, 0);
b.say({ is: "grid" });
await wait(30);
assert(a.room.startAt > Date.now() + 3000);
const pose = (t, g) => ({ is: "p", d: [t, 1, 2, 0, 0, 0, 0, 5, 0, 0, 1, 0, g] });
a.say(pose(0, 0));
a.say({ is: "p", d: ["x"] });
await wait(30);
assert.equal(b.log.filter((m) => m.is === "p").length, 1);
// Impossible finishes are refused.
a.say({ is: "done", time: 4000, gates: 30 });
await wait(30);
assert(!a.room.players[0].finish);
for (let g = 0; g <= 30; g++) a.say(pose(g, g));
skew = 4500 + 20000;
a.say({ is: "done", time: 20000, gates: 30 });
await wait(60);
assert.equal(b.room.players[0].finish, 20000);
// A dropped connection comes back to the same seat.
b.ws.terminate();
await wait(60);
assert(a.room.players[1].away);
const b2 = await client({ key: b.you.key });
assert(b2.you.back && b2.room.players.length === 2);
await wait(500);
assert.equal(a.room.phase, "results");
assert.equal(a.room.results[0].time, 20000);
assert.equal(a.room.results[1].time, null);
// Host leaves, someone else takes over. Last one out closes the room.
a.say({ is: "leave" });
await wait(30);
assert.equal(b2.room.host, b2.you.id);
b2.ws.close();
await wait(420);
assert.equal(srv.rooms.size, 0);
// Bad clients are dropped.
const bad = await client({ a: "Real Name" });
assert.equal(bad.closed, 1008);
const flood = await client();
for (let i = 0; i < 1200; i++) flood.say({ is: "time", at: i });
await wait(80);
assert.equal(flood.closed, 1008);
await srv.close();
console.log("Race protocol passed");
process.exit(0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
