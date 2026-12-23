// Races between simulated drivers through a deliberately bad network. Real
// server, real client code, loopback sockets only.   --report to only print
import assert from "node:assert/strict";
import net from "node:net";
import WebSocket from "ws";
import { raceServer } from "./race-server";
const stub = new Proxy(function () {}, { get: (_, k) => (k === Symbol.toPrimitive ? () => 0 : stub), apply: () => stub, set: () => true });
globalThis.localStorage = { getItem: () => null, setItem() {} };
globalThis.document = { createElement: () => ({ getContext: () => stub, width: 0, height: 0 }) };
class Socket extends WebSocket {
  constructor(u) {
    super(u);
    this.on("error", () => {});
  }
}
const report = process.argv.includes("--report"), only = process.argv.find((a) => a.startsWith("only="))?.slice(5);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (f, ms, what) => { const t = Date.now(); while (!f()) { if (Date.now() - t > ms) throw Error("waited too long for " + what); await wait(15); } };
let seed = 11;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
// A TCP link that can lag, jitter, freeze and break. Order is kept, as in life.
function link(target, { up = 0, down = 0, jitter = 0 } = {}) {
  const pairs = new Set(), state = { frozen: false, refuse: false };
  const server = net.createServer((a) => {
    if (state.refuse) return a.destroy();
    const b = net.connect(target, "127.0.0.1"), pair = { a, b };
    pairs.add(pair);
    for (const [x, y, base] of [[a, b, up], [b, a, down]]) {
      let free = 0;
      const queue = [];
      const pump = () => { while (queue.length && !state.frozen && queue[0][0] <= Date.now()) { const [, d] = queue.shift(); if (!y.destroyed) y.write(d); } };
      const timer = setInterval(pump, 4);
      x.on("data", (d) => { free = Math.max(free, Date.now() + base + rnd() * jitter); queue.push([free, d]); });
      x.on("error", () => {});
      x.on("close", () => { clearInterval(timer); if (!pair.silent) y.destroy(); pairs.delete(pair); });
    }
  });
  return new Promise((r) => server.listen(0, "127.0.0.1", () => r({
    port: server.address().port, state,
    cut() { for (const p of pairs) { p.a.destroy(); p.b.destroy(); } },
    // The player's side breaks, the server is not told.
    halfCut() { for (const p of pairs) { p.silent = true; p.a.destroy(); } },
    close() { for (const p of pairs) { p.a.destroy(); p.b.destroy(); } server.close(); },
  })));
}
let racer;
const SET = { layout: 0, track: 2, laps: 1, vehicle: "car0" }, GATES = 24;
// A driver who takes `secs` for the lap. Positions follow a circle.
async function driver(srv, quality, secs, skew = 0) {
  const wire = await link(srv.port, quality), d = { wire, secs, rooms: [], seen: [], started: 0, finishAt: 0 };
  const wall = () => Date.now() + skew;
  d.r = racer((room) => { d.room = room; if (room) { d.rooms.push(room.phase); if (room.phase === "results") d.results ??= room.results; } }, { wall, Socket });
  d.url = "ws://127.0.0.1:" + wire.port;
  const spec = { scale: 0.5, wb: 0.2, k: 0, track: 0.2, radius: 0.045 };
  const w = { boat: false, spec, scene: { add() {} } }, cam = { position: { distanceTo: () => 3 } };
  let attached = -1;
  d.tick = setInterval(() => {
    const room = d.room, me = room?.players.find((p) => p.id === d.r.state.me.id);
    if (room && room.phase !== "race") d.onGrid = false;
    if (!room || room.phase !== "race" || !me?.racing) return;
    if (attached !== room.startAt) { attached = room.startAt; d.sent = false; d.started = 0; }
    if (!d.onGrid) { d.onGrid = true; d.r.attach(w, room.startAt); d.r.onGrid(); }
    if (!room.startAt) return;
    const t = (d.r.now() - room.startAt) / 1000;
    if (t < 0) return;
    if (!d.started) d.started = Date.now();
    if (d.idle && t > d.idle) return;
    const f = Math.min(1, t / d.secs), a = f * 6.28;
    const s = { x: 30 * Math.cos(a), z: 30 * Math.sin(a), height: 0, yaw: Math.PI - a, pitch: 0, roll: 0, v: (30 * 6.28) / d.secs, side: 0, steer: 0, motor: 1, t };
    d.r.report(s, f * GATES);
    d.r.update(s, 0.02, cam);
    for (const [id, o] of d.r.state.others) if (o.live && t > 1 && !o.info.finish) d.seen.push([id, t, o.live.x, o.live.z]);
    for (const [id, o] of d.r.state.others) if (o.live && t > 1 && !o.info.finish && !o.info.away) { const l = (d.last ??= {})[id]; const n = d.r.now(); if (l && n > l[2] && n - l[2] < 200) { const far = Math.hypot(o.live.x - l[0], o.live.z - l[1]), fair = (Math.hypot(o.live.v) * (n - l[2])) / 1000; (d.jumps ??= []).push(Math.abs(far - fair)); } d.last[id] = [o.live.x, o.live.z, n]; }
    if (f >= 1 && !d.sent) { d.sent = true; const ms = Math.round(d.secs * 1000); d.r.finish ? d.r.finish(ms, 0, GATES) : d.r.say({ is: "done", time: ms, pen: 0, gates: GATES }); }
  }, 20);
  d.stop = () => { clearInterval(d.tick); d.r.leave(); wire.close(); };
  return d;
}
async function grid(srv, list) {
  const all = [];
  for (const [q, secs, skew] of list) all.push(await driver(srv, q, secs, skew));
  all[0].r.open(all[0].url, { is: "make", set: SET });
  await until(() => all[0].room, 4000, "room");
  for (const d of all.slice(1)) d.r.open(d.url, { is: "join", code: all[0].room.code });
  await until(() => all.every((d) => d.room?.players.length === all.length), 6000, "everyone in the lobby");
  await wait(700);
  for (const d of all) d.r.say({ is: "ready", on: true });
  await until(() => all[0].room.players.every((p) => p.ready), 4000, "everyone ready");
  return all;
}
const go = async (all) => { all[0].r.say({ is: "start" }); await until(() => all[0].room.phase === "race", 3000, "start"); };
const racing = (d, t) => until(() => d.started && Date.now() - d.started > t * 1000, 12000, "racing");
const done = (all, ms = 14000) => until(() => all.every((d) => d.results), ms, "results");
function same(all) { const t = all.map((d) => JSON.stringify(d.results.map((r) => [r.id, r.time]))); assert.equal(new Set(t).size, 1, "everyone sees the same results"); }
function times(all, want) { for (const d of want) { const r = all[0].results.find((x) => x.id === (d.id || d.r.state.me.id)); assert(r, "driver missing from the results"); assert(r.time, "finished driver shown as not finished"); assert(Math.abs(r.time - d.secs * 1000) < 2, "time changed on the way: " + r.time); } }
const good = { up: 15, down: 15, jitter: 5 }, rough = { up: 90, down: 90, jitter: 90 };
const cases = {
  "8 drivers, good network": async (srv, m) => {
    const all = await grid(srv, Array.from({ length: 8 }, (_, i) => [good, 5 + i * 0.13])); await go(all); await done(all); same(all); times(all, all);
    m.start = Math.max(...all.map((d) => d.started)) - Math.min(...all.map((d) => d.started)); return all; },
  "4 drivers, bad Wi-Fi": async (srv, m) => {
    const all = await grid(srv, [[good, 5], [rough, 5.4], [rough, 5.2], [{ up: 20, down: 160, jitter: 60 }, 5.3]]); await go(all); await done(all); same(all); times(all, all);
    m.start = Math.max(...all.map((d) => d.started)) - Math.min(...all.map((d) => d.started)); return all; },
  "wrong computer clock": async (srv, m) => { const all = await grid(srv, [[good, 5], [good, 5.2, 3600e3], [good, 5.3, -90e3]]); await go(all); await done(all); same(all); times(all, all); m.start = Math.max(...all.map((d) => d.started)) - Math.min(...all.map((d) => d.started)); return all; },
  "drops out for 2 s and returns": async (srv) => { const all = await grid(srv, [[good, 6], [good, 6.5]]); await go(all); await racing(all[1], 1.5); all[1].wire.state.refuse = true; all[1].wire.cut(); await wait(2000); all[1].wire.state.refuse = false; await done(all); same(all); times(all, all); return all; },
  "drops out while crossing the line": async (srv) => { const all = await grid(srv, [[good, 7], [good, 5]]); await go(all); await racing(all[1], 4.6); all[1].wire.state.refuse = true; all[1].wire.cut(); await wait(1500); all[1].wire.state.refuse = false; await done(all); same(all); times(all, all); return all; },
  "last driver drops for a second": async (srv) => { const all = await grid(srv, [[good, 4], [good, 6.5]]); await go(all); await until(() => all[0].room.players.some((p) => p.finish), 12000, "a finish"); await wait(300); all[1].wire.state.refuse = true; all[1].wire.cut(); await wait(900); all[1].wire.state.refuse = false; await done(all); same(all); times(all, all); return all; },
  "network freezes 5 s, then a burst": async (srv) => { const all = await grid(srv, [[good, 9], [good, 9.4]]); await go(all); await racing(all[1], 1); all[1].wire.state.frozen = true; await wait(5000); all[1].wire.state.frozen = false; await done(all, 20000); same(all); times(all, all); return all; },
  "server not told of the break": async (srv) => { const all = await grid(srv, [[good, 6], [good, 6.4]]); await go(all); await racing(all[1], 1.5); all[1].wire.halfCut(); await done(all); assert.equal(all[0].results.length, 2, "the same driver appears twice or not at all"); same(all); times(all, all); return all; },
  "driver quits mid-race": async (srv) => { const all = await grid(srv, [[good, 5], [good, 5.5], [good, 6]]); await go(all); await racing(all[2], 1.5); all[2].r.leave(); const left = all.slice(0, 2); await done(left); same(left); times(left, left); return all; },
  "host quits mid-race": async (srv) => { const all = await grid(srv, [[good, 6], [good, 5], [good, 5.4]]); await go(all); await racing(all[0], 1.5); all[0].r.leave(); const left = all.slice(1); await done(left); same(left); times(left, left); assert(left.some((d) => d.room.host === d.r.state.me.id), "someone takes over as host"); const h = left.find((d) => d.room.host === d.r.state.me.id); h.r.say({ is: "again" }); await until(() => left.every((d) => d.room.phase === "lobby"), 2000, "a new lobby"); return all; },
  "driver parks and never finishes": async (srv) => { const all = await grid(srv, [[good, 4], [good, 60]]); all[1].idle = 1; await go(all); await done(all, 16000); same(all); assert.equal(all[0].results[1].time, null); return all; },
  "computer hangs 6 s at the start": async (srv, m) => { const all = await grid(srv, [[good, 5], [good, 5.3], [good, 5.6]]); all[1].wire.state.frozen = true; await go(all); await wait(6000); all[1].wire.state.frozen = false; await until(() => all.every((d) => d.started), 9000, "everyone to start"); m.start = Math.max(...all.map((d) => d.started)) - Math.min(...all.map((d) => d.started)); assert(m.start < 150, "started " + m.start + " ms apart"); await done(all); same(all); times(all, all); return all; },
  "computer never reaches the grid": async (srv) => { const all = await grid(srv, [[good, 5], [good, 5.3]]); all[1].wire.state.frozen = true; await go(all); await until(() => all[0].started, 14000, "the rest to start without it"); await until(() => all[0].room.players.some((p) => p.finish), 9000, "a finish"); return all; },
  "driver leaves on the grid": async (srv) => { const all = await grid(srv, [[good, 5], [good, 5.2], [good, 5.4]]); all[2].wire.state.frozen = true; await go(all); await wait(400); all[2].wire.cut(); all[2].r.leave(); const left = all.slice(0, 2); await until(() => left.every((d) => d.started), 14000, "start"); await done(left); same(left); return all; },
  "everyone leaves": async (srv) => { const all = await grid(srv, [[good, 6], [good, 6]]); await go(all); await racing(all[0], 1); all.forEach((d) => d.r.leave()); await until(() => srv.rooms.size === 0, 3000, "the room to close"); return all; },
  "joins during a race": async (srv) => { const all = await grid(srv, [[good, 5], [good, 5.2]]); await go(all); await racing(all[0], 1); const late = await driver(srv, good, 5); late.r.open(late.url, { is: "join", code: all[0].room.code }); await until(() => late.room, 3000, "late driver in"); assert(!late.started); await done(all); times(all, all); all[0].r.say({ is: "again" }); await until(() => late.room.phase === "lobby", 2000, "lobby"); all.push(late); all.forEach((d) => { d.results = null; d.r.say({ is: "ready", on: true }); }); await until(() => all[0].room.players.every((p) => p.ready), 3000, "ready"); await go(all); await done(all); same(all); times(all, all); return all; },
};
(async () => {
  racer = (await import("./race")).racer;
  const [part, parts] = (process.argv.find((a) => /^\d+\/\d+$/.test(a)) || "0/1").split("/").map(Number);
  // Notice when this test itself is being starved, so its timing is not blamed on the race code.
  let late = 0, beat = Date.now();
  setInterval(() => { late = Math.max(late, Date.now() - beat - 20); beat = Date.now(); }, 20).unref();
  const rows = await Promise.all(Object.entries(cases).filter(([n], i) => (!only || n.includes(only)) && i % parts === part).map(async ([name, run]) => {
    const srv = await raceServer({ host: "127.0.0.1", port: 0, wrapUp: 5000, grace: 6000, gridWait: 7000 }), m = {};
    let all = [], error = "";
    try { all = await run(srv, m); } catch (e) { error = e.message.split("\n")[0]; }
    // How far others are drawn from where they truly are at that moment.
    let lag = null;
    if (all.length) { const o = []; for (const d of all) for (const [id, t, x, z] of d.seen) { const real = all.find((q) => q.r.state.me.id === id || q.id === id); if (real) { const a = (Math.min(1, t / real.secs)) * 6.28; o.push(Math.hypot(30 * Math.cos(a) - x, 30 * Math.sin(a) - z) / ((30 * 6.28) / real.secs)); } } o.sort((a, b) => a - b); if (o.length) lag = [o[Math.floor(o.length / 2)], o[Math.floor(o.length * 0.99)]].map((x) => Math.round(x * 1000)); }
    const jumps = all.flatMap((d) => d.jumps || []).sort((a, b) => b - a);
    m.jump = jumps.length ? Math.round(jumps[Math.floor(jumps.length * 0.005)] * 100) + " cm" : "";
    all.forEach((d) => d.stop());
    await Promise.race([srv.close(), wait(800)]);
    return { name, ok: !error, error, jump: m.jump, "start spread ms": m.start ?? "", "drawn late ms (typical, worst 1%)": lag ? lag.join(", ") : "" };
  }));
  for (const r of rows) console.log((r.ok ? "pass  " : "FAIL  ") + r.name.padEnd(36) + (r.error || [r["start spread ms"] !== "" ? "start within " + r["start spread ms"] + " ms" : "", r["drawn late ms (typical, worst 1%)"] ? "others drawn late by " + r["drawn late ms (typical, worst 1%)"] + " ms" : "", r.jump ? "largest hops " + r.jump : ""].filter(Boolean).join(", ")));
  console.log("Longest stall of the test machine: " + late + " ms");
  if (!report && rows.some((r) => !r.ok)) process.exit(1);
  process.exit(0);
})();
