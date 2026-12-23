// Pages for the start screen and racing. Plain HTML strings; main.js wires them.
import { label, colors } from "./race";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt() + ";");
export function welcome({ input, needsSetup }) {
  return (
    '<section class="welcome"><small class="tag">' + esc(input) + '</small><h1>What are you<br>driving?</h1><div class="bigRow">' +
    '<button class="big" id="startCar" style="background-image:linear-gradient(0deg,#0b1824f0,#0b182400 60%),url(venue5.webp)"><img alt="" src="preview-car0.webp"><b>Car</b><span>Brophy lawn, club truck</span></button>' +
    '<button class="big" id="startBoat" style="background-image:linear-gradient(0deg,#0b1824f0,#0b182400 60%),url(venue1.webp)"><img alt="" src="preview-boat3.webp"><b>Boat</b><span>Amber Cove, V hull</span></button>' +
    '<button class="big" id="startRace" style="background-image:linear-gradient(0deg,#0b1824f0,#0b182400 60%),url(venue0.webp)"><b>Race</b><span>Against other computers</span></button></div>' +
    '<div class="row">' +
    (needsSetup ? '<button class="cta" id="startRadio">Set up your radio　→</button>' : '<button id="startRadio">Set up a controller</button>') +
    '<button id="startSchool">Learn to drive a car</button><button id="startBoatSchool">Learn to drive a boat</button><button id="startMenu">All vehicles and maps</button></div></section>'
  );
}
export function racePage(R, { names, trackNames, vehicles, draft, canHost, relay, loaded }) {
  const { room, me, status, error } = R.state;
  const pick = (id, list, value) =>
    '<select id="' + id + '" aria-label="' + id + '">' + list.map(([v, n]) => '<option value="' + v + '"' + (String(v) === String(value) ? " selected" : "") + ">" + esc(n) + "</option>").join("") + "</select>";
  const settings = (set, open) =>
    open
      ? '<label>Vehicle' + pick("raceVehicle", vehicles, set.vehicle) + "</label><label>Map" + pick("raceMap", names, set.layout) + "</label><label>Track" + pick("raceTrack", trackNames(set).map((n, i) => [i, n]), set.track) + "</label><label>Laps" + pick("raceLaps", [1, 2, 3, 5, 8].map((n) => [n, n]), set.laps) + "</label>"
      : '<p class="raceSet">' + esc(vehicles.find((v) => v[0] === set.vehicle)?.[1]) + "　·　" + esc(names.find((n) => n[0] === set.layout)?.[1]) + "　·　" + esc(trackNames(set)[set.track]) + "　·　" + set.laps + (set.laps > 1 ? " laps" : " lap") + "</p>";
  if (!room)
    return (
      "<h2>Race</h2>" + (error ? '<p class="warn">' + esc(error) + "</p>" : "") +
      '<div class="row between badge"><span>You are <b>' + esc(label(me)) + '</b></span><button id="raceName">New name</button></div>' +
      (status === "joining"
        ? "<p>Connecting…</p>" + '<button id="raceLeave">Cancel</button>'
        : '<label class="joinRow">Race code<input id="raceCode" maxlength="9" autocomplete="off" spellcheck="false" placeholder="ABC4567"><button id="raceJoin">Join</button></label><hr>' +
          settings(draft, true) +
          '<div class="row">' +
          (canHost ? '<button class="cta" id="raceHost">Host a race　→</button>' : "") +
          (relay ? '<button ' + (canHost ? "" : 'class="cta" ') + 'id="raceOnline">Host online　→</button>' : "") +
          "</div><p>" +
          (canHost ? "Hosting works for computers on the same network. No internet needed. " : "") +
          (relay ? "" : canHost ? "Racing over the internet isn't switched on yet." : "Racing works in the Windows version for now.") + "</p>")
    );
  const mine = room.players.find((p) => p.id === me.id),
    host = room.host === me.id,
    row = (p, extra) => '<li><i style="background:' + colors[p.slot ?? room.players.find((q) => q.id === p.id)?.slot ?? 0] + '"></i>' + esc(label(p)) + (p.id === me.id ? " <small>you</small>" : "") + "<em>" + extra + "</em></li>";
  if (room.phase === "results" && room.results)
    return (
      "<h2>" + (room.results[0]?.id === me.id && room.results[0].time ? "You won" : "Results") + '</h2><ol class="grid">' +
      room.results.map((r) => row(r, r.time ? (r.time / 1000).toFixed(2) + " s" : "Did not finish")).join("") +
      '</ol><div class="row">' + (host ? '<button class="cta" id="raceAgain">Next race　→</button>' : "<p>Waiting for the host.</p>") + '<button id="raceLeave">Leave</button></div>'
    );
  const ready = room.players.filter((p) => p.ready).length;
  return (
    '<div class="row between"><h2>Lobby</h2><div class="code"><small>Race code</small><strong>' + esc(R.state.shown || room.code) + "</strong></div></div>" +
    (status === "lost" ? '<p class="warn">Reconnecting…</p>' : "") +
    '<ol class="grid">' + room.players.map((p) => row(p, room.phase === "race" ? (p.racing ? "Racing" : "Next race") : p.away ? "Reconnecting" : p.ready ? "Ready" : "Loading")).join("") + "</ol>" +
    settings(room.set, host && room.phase !== "race") +
    '<div class="row">' +
    (room.phase === "race"
      ? "<p>A race is running. You're in the next one.</p>"
      : host
        ? '<button class="cta" id="raceStart"' + (mine?.ready ? "" : " disabled") + ">" + (loaded ? "Start　→" : "Loading map…") + "</button>"
        : "<p>" + (mine?.ready ? "Waiting for the host to start." : "Loading map…") + "</p>") +
    '<button id="raceLeave">Leave</button></div>' + (host && ready < room.players.length ? "<p>Computers still loading sit this one out.</p>" : "")
  );
}
export function standings(R, own) {
  const rows = [{ p: { ...R.state.me }, x: own, me: true }];
  for (const o of R.state.others.values()) if (o.info?.racing) rows.push({ p: o.info, x: o.info.finish ? 1e6 - o.info.finish / 1e3 : (o.progress ?? 0) });
  rows.sort((a, b) => b.x - a.x);
  return { place: rows.findIndex((r) => r.me) + 1, html: rows.map((r, i) => "<li" + (r.me ? ' class="me"' : "") + "><b>" + (i + 1) + '</b><i style="background:' + colors[r.p.slot ?? 0] + '"></i>' + esc(label(r.p)) + "</li>").join("") };
}
