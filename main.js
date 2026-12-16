import { seasonPicker, seasons } from "./seasons";
import { basinFor, wetDistance, planingSpeed } from "./waters";
import { shore } from "./terrain";
import { land, materials, channel, pools, islands } from "./river";
import { ground } from "./terrain";
import { instructor, pointOut, clearGuidePosition } from "./instructor";
import { drawWalk, meetingViews } from "./meeting";
import { models, selectModel, setupModel, picker } from "./catalog";
import { help } from "./guide";
import { splitBoards } from "./markers";
import { tracks } from "./route";
import { createWake } from "./wake";
import { placeStand, driverView, positionDriver, moveDriver } from "./driver";
import { views, courseView } from "./tour";
import { sites, elevation } from "./sites";
import { clearTape, sample, openReview, tape } from "./review";
let review;
import { comparison } from "./comparison";
import { transmission } from "./vehicles";
import { indoorFloor } from "./courses";
import { fleet } from "./fleet";
import { sizes } from "./terrain";
import { recover } from "./sim";
import pace from "./pace.json";
import * as T from "three";
import { renderer, camera, build, resize } from "./world";
import { reset, step, mix, clamp } from "./sim";
import { keys, read, pads, connect, current, radio, meters } from "./radio";
const $ = (id) => document.getElementById(id),
  ui = $("ui"),
  hud = $("hud"),
  V = T.Vector3;
let stock = () => ({
  power: 100,
  lock: 82,
  grip: 100,
  brake: 88,
  color: "#ff5117",
});
let cfg = {
  boat: 0,
  layout: 5,
  line: true,
  season: "auto",
  real: [false, false, false],
  immediate: false,
  fixedStand: false,
  timed: 0,
  kind: 0,
  hull: 0,
  size: 1,
  pack: 1,
  zoom: [1, 1, 1, 1],
  setups: {},
  tracking: 72,
  trackPicks: {},
  startCam: 5,
  cam: 5,
  res: 100,
  volume: 24,
  fov: 59,
  rival: 1,
  tunes: [stock(), { ...stock(), color: "#00bcea" }],
  ...JSON.parse(localStorage.getItem("slipSettings") || "{}"),
};
const seasonLink = new URLSearchParams(location.search).get("season");
if (seasons.includes(seasonLink)) cfg.season = seasonLink;
if (!seasons.includes(cfg.season)) cfg.season = "auto";
function chooseSeason(value) {
  if (!seasons.includes(value) || value === cfg.season) return;
  cfg.season = value;
  save();
  load();
  show();
  if (seasonLink && location.protocol === "https:") {
    const url = new URL(location.href);
    url.searchParams.set("season", value);
    history.replaceState(null, "", url.href);
  }
}
function nextSeason() {
  chooseSeason(seasons[(seasons.indexOf(cfg.season) + 1) % seasons.length]);
}
let operator;
const chase = { yaw: 0, boom: 0, level: 0 };
const shoulderAim = new V(),
  shoulderEye = new V();
const isWalking = () => keys.has("ShiftLeft") || keys.has("ShiftRight");
const xbox = () => current()?.mapping === "standard";
function defaultDevice() {
  const list = pads();
  if (localStorage.lastPad === "keyboard") return;
  return (
    list.find((p) => p.id === localStorage.lastPad) ||
    list.find((p) => p.mapping === "standard") ||
    list[0]
  );
}
const useDriver = () => cfg.cam === 4 || cfg.cam === 5;
// Camera shortcuts are temporary. Only Settings changes the next start.
cfg.cam = cfg.startCam;
while (cfg.zoom.length < 6) cfg.zoom.push(1);
let tour = -1;
const meetingLink =
  new URLSearchParams(location.search).get("course") === "meeting";
const shortcut = meetingLink
  ? "brophy"
  : new URLSearchParams(location.search).get("course");
if (shortcut === "brophy") cfg.trackPicks["5-0"] = 4;
if (["brophy", "chapel", "ridge", "garage"].includes(shortcut)) {
  cfg.layout = 5 + ["brophy", "chapel", "ridge", "garage"].indexOf(shortcut);
  cfg.kind = cfg.boat = cfg.timed = 0;
  cfg.selected = "car0";
  delete cfg.landMap;
}
if (shortcut === "campus-river") {
  cfg.layout = 5;
  cfg.selected = "boat7";
  cfg.timed = 0;
}
if (shortcut === "skip") {
  cfg.layout = 5;
  cfg.selected = "car1";
  cfg.timed = 0;
  (cfg.batteries ??= {}).car1 = 3;
}
if (shortcut === "willow" || shortcut === "keys") {
  cfg.layout = shortcut === "keys" ? 10 : 9;
  cfg.selected = shortcut === "keys" ? "boat8" : "boat7";
  cfg.timed = 0;
  delete cfg.landMap;
}
let selected = selectModel(
  cfg,
  cfg.selected ?? (cfg.boat ? "boat" + cfg.hull : "car0"),
);
const carPreset = () => !!selected.car,
  boatInfo = () => fleet[cfg.hull],
  vehicleName = () => selected.name,
  variant = () =>
    selected.car
      ? selected.name +
        (cfg.batteries[selected.id] === selected.cells
          ? ""
          : "-" + cfg.batteries[selected.id] + "S")
      : cfg.boat && boatInfo().length
        ? boatInfo().id
        : [cfg.kind, cfg.size, cfg.pack].join("-"),
  profile = () => setupModel(cfg, selected);
const venues = [0, 1, 2, 3, 4, 5, 7, 8, 9, 10];
function adjacent(d) {
  return venues[
    (venues.indexOf(campus() ? 5 : cfg.layout) + d + venues.length) %
      venues.length
  ];
}
function mapName(i) {
  return i === 5 ? "Brophy Campus" : names[i];
}
function card(d) {
  const i = adjacent(d);
  return (
    '<button class="mapCard" id="' +
    (d < 0 ? "prevMap" : "nextMap") +
    '" style="background-image:url(venue' +
    i +
    '.webp)" aria-label="' +
    (d < 0 ? "Previous" : "Next") +
    " map " +
    mapName(i) +
    '"><b>' +
    (d < 0 ? "‹" : "›") +
    "</b><span>" +
    mapName(i) +
    "</span></button>"
  );
}
function animateScene(d) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  renderer.domElement.animate(
    [
      { opacity: 0.32, transform: "translateX(" + d * 5 + "%) scale(1.11)" },
      { opacity: 1, transform: "none" },
    ],
    { duration: 410, easing: "ease-out" },
  );
}
function moveMap(d) {
  const i = adjacent(d);
  cfg.layout = i;
  save();
  load();
  show();
  animateScene(d);
}
function choose(id, cell) {
  selected = selectModel(cfg, id, cell);
  save();
  load();
  show();
}
function cycle(delta) {
  choose(
    models[(models.indexOf(selected) + delta + models.length) % models.length]
      .id,
  );
  animateScene(delta);
}
let lesson = null,
  pointers = null,
  lessonSnapshot;
function endLesson(skip) {
  lesson = null;
  localStorage.setItem("inCarGuide", "yes");
  Object.assign(cfg, lessonSnapshot);
  selected = selectModel(cfg, cfg.selected);
  load();
  show();
  if (!skip)
    pointers = pointOut(() => {
      pointers = null;
      clearGuidePosition();
    });
}
function beginDrive() {
  lessonSnapshot = { ...cfg };
  cfg.layout = 0;
  cfg.timed = 0;
  cfg.startCam = 5;
  delete cfg.landMap;
  selected = selectModel(cfg, "car0");
  load();
  restart();
  lesson = instructor(endLesson);
}
let guidePage = 0,
  alternate = false;
function openGuide(step = 0) {
  if (step === 0) return beginDrive();
  guidePage = step;
  alternate = false;
  show("Help");
}
function closeGuide() {
  localStorage.setItem("guide28", "seen");
  show(active ? "Paused" : "Drive");
}
function nextGuide() {
  if (guidePage >= 2) closeGuide();
  else openGuide(guidePage + 1);
}
const trackId = () => cfg.layout + "-" + Number(!!cfg.boat);
const trackPick = () =>
  cfg.trackPicks[trackId()] ?? (cfg.layout === 5 && !cfg.boat ? 4 : 0);
const basinBoat = () => cfg.boat && basinFor(cfg.layout);
const courseNames = () =>
  basinBoat() ? [basinBoat().name, "Reverse", "Sprint"] : tracks(cfg.layout);
const campus = () => cfg.layout === 5 || cfg.layout === 6;
const routes = () =>
  basinBoat()
    ? courseNames()
    : campus()
      ? [
          ...tracks(5).map((n) => "Lawn · " + n),
          ...tracks(6).map((n) => "Chapel · " + n),
        ]
      : tracks(cfg.layout);
const routeIndex = () =>
  trackPick() + (cfg.layout === 6 ? tracks(5).length : 0);
function changeTrack(i) {
  if (campus() && !cfg.boat) {
    cfg.layout = i >= tracks(5).length ? 6 : 5;
    if (cfg.layout === 6) i -= tracks(5).length;
  }
  cfg.trackPicks[trackId()] = i;
  save();
  load();
  show();
}
let practice = false,
  drillTime = 0,
  cleared = false,
  inputs = [0, 0];
function coach() {
  if (w.indoor || w.site || w.river) return;
  const b = cfg.boat,
    k = cfg.kind;
  let clean = !s.crash && !s.beach;
  let achieved =
    k === 0 && cfg.pack === 0
      ? s.v >= 7.23 && Math.abs(s.side) < 0.6
      : k === 0
        ? s.stunt > 0.2
        : k === 1
          ? s.v >= 7.23 && Math.abs(s.side) < 0.6
          : k === 2
            ? s.x > 18 * w.extent && Math.abs(s.z) < 3 * w.extent
            : s.hang > 0.125;
  if (achieved && clean) practice = true;
  if (
    practice &&
    clean &&
    !s.air &&
    Math.abs(s.pitch) < 0.11 &&
    Math.abs(s.roll) < 0.12 &&
    Math.abs(s.v) < 0.3 &&
    Math.abs(s.side) < 0.2 &&
    !cleared
  ) {
    cleared = true;
    toast("Drill complete　 •　 " + s.t.toFixed(2) + " s");
  }
}
let stand = new V(0, 2.1, 15);
const save = () => {
    if (!lesson) localStorage.setItem("slipSettings", JSON.stringify(cfg));
  },
  tune = () =>
    (cfg.setups[variant()] ??= {
      ...stock(),
      auto: !!(cfg.boat && boatInfo().auto),
      color: carPreset()
        ? selected.car.color
        : cfg.boat && boatInfo().length
          ? boatInfo().color
          : ["#ff5117", "#b5e522", "#d7a45e", "#00bcea"][cfg.kind],
    }),
  bestKey = () =>
    (campus() && !cfg.boat ? "pb7-" : "pb5-") +
    variant() +
    "-" +
    cfg.layout +
    (trackPick() ? "-track" + trackPick() : "");
let orbit = 0,
  dragX = null;
ui.addEventListener("pointerdown", (e) => {
  if (menu === "Garage" && e.target === ui) {
    dragX = e.clientX;
    ui.setPointerCapture(e.pointerId);
  }
});
ui.addEventListener("pointermove", (e) => {
  if (dragX !== null) {
    orbit += (e.clientX - dragX) * 0.009;
    dragX = e.clientX;
  }
});
ui.addEventListener("lostpointercapture", () => (dragX = null));
let w,
  s,
  menu = "Drive",
  running = false,
  active = false,
  best,
  record = false,
  elapsed = 0,
  acc = 0,
  snap = true,
  particles = [],
  audio,
  gain,
  osc,
  filter,
  noiseGain,
  toastId;
let names = [
    "Alpine Park",
    "Amber Cove",
    "Red Quarry",
    "North Reach",
    "Crawl Hall 02",
    ...Object.values(sites).map((o) => o.name),
    "Willow Run",
    "Juniper Keys",
  ],
  cams = [
    "Chase",
    "Driver stand",
    "Onboard",
    "Overhead",
    "Third person",
    "First person",
  ],
  course = () => names[cfg.layout];
let fmt = (t) =>
  t == null
    ? "—"
    : String(Math.floor(t / 60)).padStart(2, "0") +
      ":" +
      (t % 60).toFixed(3).padStart(6, "0");
function rival() {
  if (cfg.layout >= 2 || trackPick())
    return cfg.rival === 1 && best?.trace.length ? best : null;
  return cfg.rival === 0
    ? null
    : cfg.rival === 1 && best?.trace.length
      ? best
      : pace[cfg.boat * 2 + cfg.layout];
}
function load() {
  if (
    w &&
    menu === "Drive" &&
    !running &&
    !active &&
    w.layout !== cfg.layout &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    const canvas = renderer.domElement;
    const fade = document.createElement("canvas");
    fade.width = canvas.width;
    fade.height = canvas.height;
    renderer.render(w.scene, camera);
    fade.getContext("2d").drawImage(canvas, 0, 0);
    fade.style.cssText =
      "position:fixed;inset:0;width:100%;height:100%;pointer-events:none";
    canvas.after(fade);
    const dir = adjacent(-1) === w.layout ? -1 : 1;
    requestAnimationFrame(() => {
      const anim = fade.animate(
        [
          { opacity: 1, transform: "none" },
          { opacity: 0, transform: "translateX(" + dir * 6 + "%)" },
        ],
        { duration: 440, easing: "ease-out" },
      );
      anim.onfinish = () => fade.remove();
    });
  }
  w?.dispose();
  w = build(
    cfg.boat,
    cfg.layout,
    tune().color,
    profile(),
    trackPick(),
    cfg.season,
  );
  if (w.meeting && selected.id === "car0" && tune().color === "#ff4731")
    w.car.paint.color.set("#1548df");
  if (!w.boat && !w.meeting && !w.river) w.boards = splitBoards(w.scene, w);
  best = JSON.parse(localStorage.getItem(bestKey()) || "null");
  restart(false);
}
function restart(go = true) {
  carrying = null;
  cfg.cam = cfg.startCam;
  clearTape();
  practice = false;
  cleared = false;
  s = reset(w);
  stand.set(0, 2.1, 15 * w.extent);
  if (w.indoor) stand.set(0, 2.2, 6.45);
  if (w.site) {
    stand.set(...w.site.stand);
    stand.y += elevation(cfg.layout, stand.x, stand.z);
  }
  if (w.meeting) stand.set(-6.2, 2.55, 1.9);
  if (w.basin && w.boat) stand.set(w.basin.stand[0], 2.3, w.basin.stand[1]);
  if (!w.river && !w.site && !w.indoor && !cfg.timed && cfg.kind === 2) {
    s.x = -22 * w.extent;
    s.z = 0;
    s.yaw = -Math.PI / 2;
    stand.set(-17 * w.extent, 1.8, 4);
  }
  if (shortcut === "skip" && cfg.layout === 5 && !cfg.boat && !cfg.timed) {
    s.x = -31;
    s.z = 2;
    s.yaw = Math.PI / 2;
    s.height = s.support = ground(w, s.x, s.z, false);
  }
  operator = positionDriver(w, s, cfg.timed);
  placeStand(w, operator);
  particles = [];
  w.dust.count = 0;
  record = false;
  active = go;
  acc = 0;
  if (go) play();
}
function toast(str) {
  clearTimeout(toastId);
  $("msg").textContent = str;
  $("msg").hidden = false;
  toastId = setTimeout(() => ($("msg").hidden = true), 2700);
}
function sound() {
  if (audio) {
    audio.resume();
    return;
  }
  audio = new AudioContext();
  gain = audio.createGain();
  gain.gain.value = 0;
  gain.connect(audio.destination);
  osc = audio.createOscillator();
  osc.type = "triangle";
  osc.connect(gain);
  osc.start();
  let buf = audio.createBuffer(1, audio.sampleRate, audio.sampleRate),
    arr = buf.getChannelData(0);
  for (let i = 0; i < arr.length; i++) arr[i] = Math.random() * 2 - 1;
  let src = audio.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  filter = audio.createBiquadFilter();
  noiseGain = audio.createGain();
  src.connect(filter).connect(noiseGain).connect(gain);
  src.start();
}
let requireNeutral = false,
  buttons = [];
function play() {
  tour = -1;
  $("speed").textContent = "0";
  requireNeutral = !!current() && Math.abs(read()[1]) > 0.1;
  if (navigator.userActivation?.hasBeenActive) sound();
  running = active = true;
  ui.hidden = true;
  hud.hidden = false;
  snap = true;
  menu = "";
  keys.clear();
  last = performance.now();
  $("course").textContent =
    course() + (trackPick() ? " · " + courseNames()[trackPick()] : "");
  // Refresh the stand distance before the first frame of the new course.
  hudUpdate();
}
function pause() {
  if (lesson) {
    lesson.end(true);
    return;
  }
  if (!running) return;
  running = false;
  keys.clear();
  show("Paused");
}
$("pause").onclick = pause;
const btn = (id, title, on = false, cls = "") =>
  '<button id="' +
  id +
  '" class="' +
  cls +
  (on ? " active" : "") +
  '">' +
  title +
  "</button>";
const tag = (t) => "<small class=tag>" + t + "</small>";
const set = (id, fn) => {
  if ($(id)) $(id).onclick = fn;
};
const options = (k, list) =>
  "<div class=options>" +
  list
    .map((n, i) => btn(k + i, n, (k === "cam" ? cfg.startCam : cfg[k]) === i))
    .join("") +
  "</div>";
const slider = (obj, id, n, a, b, unit = "%") =>
  "<label>" +
  n +
  '<input type=range id="' +
  id +
  '" min="' +
  a +
  '" max="' +
  b +
  '" value="' +
  obj[id] +
  '"><output>' +
  obj[id] +
  unit +
  "</output></label>";
function assist() {
  return (
    '<label class="assist"><input type="checkbox" id="assist" ' +
    (tune().auto ? "checked" : "") +
    "> Self-righting</label>"
  );
}
function visit(index) {
  let group = w.meeting ? meetingViews : views[cfg.layout];
  if (!group) return;
  tour = (index + group.length) % group.length;
  menu = "Explore";
  ui.classList.add("scouting");
  snap = true;
  let pts = w.road.map((a) => ground(w, a.p.x, a.p.z, true));
  ui.innerHTML =
    "<header><div class=logo>Slipstream <em>RC</em></div>" +
    btn("returnMap", xbox() ? "Setup　B" : "Setup　Esc") +
    '</header><footer class="panorama"><div>' +
    tag(
      course() +
        " · " +
        courseNames()[trackPick()] +
        "　 /　 " +
        (tour + 1) +
        " of " +
        group.length,
    ) +
    "<h2>" +
    group[tour][0] +
    "</h2><p>" +
    Math.round(
      w.road.reduce(
        (d, a, i) => d + a.p.distanceTo(w.road[(i + 1) % 360].p),
        0,
      ),
    ) +
    " m lap　 ·　 " +
    w.gates.length +
    " gates　 ·　 " +
    (Math.max(...pts) - Math.min(...pts)).toFixed(1) +
    ' m elevation range</p></div><div class="row">' +
    btn("previous", "←") +
    btn("next", "→") +
    btn("runTour", "Drive " + vehicleName() + "　→", false, "cta") +
    "</div></footer>";
  set("previous", () => visit(tour - 1));
  set("next", () => visit(tour + 1));
  set("returnMap", () => show());
  set("runTour", () => restart());
}
function show(page = "Drive") {
  pointers?.end();
  tour = -1;
  ui.classList.remove("scouting");
  if (page === "Explore") page = "Drive";
  $("hudKeys").textContent =
    current()?.mapping === "standard"
      ? "X　Restart　　 Y　Camera　　 Menu　Pause"
      : "R　Restart　　 C　Camera　　 Esc　Menu";
  menu = page;
  ui.hidden = false;
  hud.hidden = true;
  running = false;
  snap = true;
  keys.clear();
  let b = cfg.boat,
    t = tune(),
    home = page === "Drive",
    panel = "",
    tabs = [active ? "Paused" : "Drive", "Garage", "Radio", "Settings"];
  if (!b) {
    t.balance ??= Math.round(profile().front * 1000) / 10;
    t.ballast ??= 0;
    t.damping ??= 100;
    t.punch ??= 70;
    t.dragBrake ??= 4;
  } else {
    t.trim ??= 50;
    t.chop ??= 20;
    t.ballast ??= 0;
  }
  if (home)
    panel =
      "<div id=home><div>" +
      tag(
        b
          ? boatInfo().brand +
              " • " +
              {
                cat: "Catamaran",
                vee: "Deep V",
                sport: "Sport V",
                jet: "River jet",
              }[profile().shape] +
              "　/　" +
              Math.round(profile().length) +
              " × " +
              (profile().estimated ? "≈" : "") +
              Math.round(profile().beam) +
              " mm"
          : carPreset()
            ? profile().brand + "　 /　 " + profile().label
            : [
                "4WD • Trophy truck",
                "4WD • Low buggy",
                "4WD • Rock crawler",
                "Marine • Deep V",
              ][cfg.kind] +
              "　 /　 " +
              (b ? [47, 75, 99][cfg.size] + " cm" : sizes[cfg.size]) +
              "　 /　 " +
              profile().mass.toFixed(2) +
              " kg",
      ) +
      "<h1>" +
      vehicleName() +
      " <em>" +
      profile().cells +
      "S</em></h1>" +
      picker(selected, profile(), xbox()) +
      (b ? assist() : "") +
      '</div><div id="mapRail">' +
      card(-1) +
      '<label class="mapCard current" style="background-image:url(venue' +
      adjacent(0) +
      '.webp)"><small>MAP　' +
      (venues.indexOf(adjacent(0)) + 1) +
      " / 10</small><span>" +
      mapName(adjacent(0)) +
      '　⌄</span><select id="venue" aria-label="Course">' +
      names
        .slice()
        .map((n, i) =>
          i === 6
            ? ""
            : '<option value="' +
              i +
              '" ' +
              ((campus() ? 5 : cfg.layout) === i ? "selected" : "") +
              ">" +
              (i === 5 ? "Brophy Campus" : n) +
              "　 ·　" +
              (i === 10
                ? "Island lagoon"
                : i === 9
                  ? "River and trails"
                  : i === 5
                    ? "Lawn + Chapel"
                    : sites[i]
                      ? sites[i].label
                      : i === 4
                        ? "Indoor precision"
                        : (b ? "Lake" : "Land") +
                          "　" +
                          (i === cfg.layout
                            ? w.gates.length
                            : [24, 28, 36, 40][i]) +
                          " gates") +
              "</option>",
        )
        .join("") +
      "</select></label>" +
      card(1) +
      '</div><div class="routePick"><label class="venue"><small>Track</small><select id="track" aria-label="Track">' +
      routes()
        .map(
          (name, i) =>
            '<option value="' +
            i +
            '" ' +
            (routeIndex() === i ? "selected" : "") +
            ">" +
            name +
            "</option>",
        )
        .join("") +
      "</select></label>" +
      seasonPicker(cfg.season, xbox()) +
      "</div>" +
      '<div class="row">' +
      options("timed", ["Free drive", "Time trial"]) +
      (w.site ? btn("tour", "Explore ↗") : "") +
      "</div>" +
      "<div class=row>" +
      btn("go", (b ? "Launch" : "Drive") + "　 →", false, "cta") +
      (location.hostname === "elmagoct.github.io"
        ? '<a class=download href="https://github.com/ElMagoCT/slipstream-rc/releases/latest/download/Slipstream-RC-Windows.zip">↓　Windows ZIP</a>'
        : "") +
      "</div>" +
      "</div>";
  else {
    if (page === "Garage")
      panel =
        tag(vehicleName() + "　 " + profile().cells + "S") +
        "<div class='row between'><h2>Setup</h2><button id='measure'>Compare runs →</button></div><p>Drag the vehicle to rotate. Each setup saves automatically.</p><div class=row>" +
        ["#ff5117", "#00bcea", "#f6efdc", "#99ef26", "#9265ff", "#252d38"]
          .map(
            (c, i) =>
              '<button aria-label="Paint ' +
              c +
              '" data-paint="' +
              c +
              '" style="background:' +
              c +
              ";height:36px;border:3px solid " +
              (c === t.color ? "white" : "transparent") +
              '"></button>',
          )
          .join("") +
        "</div><hr>" +
        (b
          ? assist() +
            (xbox()
              ? "<p>Release RT after capsizing to let the assist roll you upright.</p>"
              : "<p>Release throttle after capsizing to let the assist roll you upright. Press T in Free drive to practice.</p>")
          : "") +
        slider(t, "power", "Motor power", 30, 135) +
        slider(t, "lock", b ? "Rudder travel" : "Steering lock", 30, 125) +
        slider(t, "grip", b ? "Hull tracking" : "Tire grip", 45, 150) +
        slider(t, "brake", "Braking force", 30, 125) +
        (b
          ? slider(t, "trim", "Bow trim", 0, 100) +
            slider(t, "chop", "Water chop", 0, 100) +
            slider(t, "ballast", "Payload", 0, 40)
          : slider(t, "balance", "Front weight", 33, 62) +
            slider(t, "ballast", "Added weight", 0, 40) +
            slider(t, "damping", "Shock damping", 50, 155) +
            (profile().crawl
              ? ""
              : slider(t, "punch", "Launch punch", 0, 100) +
                slider(t, "dragBrake", "Neutral drag brake", 0, 100))) +
        btn("stock", "Reset setup");
    if (page === "Radio") panel = "<h2>Radio setup</h2><div id=radio></div>";
    if (page === "Settings")
      panel =
        '<h2>Settings</h2><label>Car reverse<select id="esc"><option value="0">Brake, release, press again</option><option value="1">Immediate reverse</option></select></label><label>Suggested driving line<input type="checkbox" id="guideLine"></label><label>Fixed zoom in driver views<input type="checkbox" id="fixed"></label><p>Default camera</p>' +
        options("cam", cams) +
        (xbox()
          ? "<p>RT accelerates. LT brakes. Release LT and press again to reverse. Hold RB and move the right stick to walk. View returns to the stand. D-pad up and down zooms.</p>"
          : "<p>First person starts on a raised stand. Scroll to zoom, hold Shift + WASD to walk and press H to return. O switches to shoulder view.</p>") +
        slider(cfg, "fov", "Field of view", 40, 95, "°") +
        slider(cfg, "tracking", "Chase response", 20, 100) +
        slider(cfg, "res", "Render scale", 50, 130) +
        slider(cfg, "volume", "Motor & surface", 0, 100) +
        "<p>Time trial ghost</p>" +
        options("rival", ["Off", "Best lap", "Pace driver"]) +
        "<p>Best lap uses the pace driver until you set a time.</p><hr>" +
        btn("full", "Toggle fullscreen");
    if (page === "Paused" || page === "Finish")
      panel =
        tag(course() + "　 /　 " + (cfg.timed ? "Time trial" : "Free drive")) +
        "<h1>" +
        (s.finish ? (record ? "New best" : "Finish") : "Paused") +
        "</h1><p>Time　" +
        fmt(s.t) +
        "　　 Best　" +
        fmt(best?.t) +
        "</p>" +
        (s.finish
          ? cfg.layout >= 2 || trackPick()
            ? "<p>" +
              (w.indoor
                ? "Gate penalties　 +" + s.penalty + " s"
                : "Course complete") +
              "</p>"
            : "<p>Pace driver　 " +
              fmt(pace[cfg.boat * 2 + cfg.layout].t) +
              "　 " +
              (s.t < pace[cfg.boat * 2 + cfg.layout].t
                ? "Beaten by "
                : "Behind by ") +
              Math.abs(s.t - pace[cfg.boat * 2 + cfg.layout].t).toFixed(3) +
              " s</p>"
          : btn("resume", "Resume　 →", false, "cta")) +
        "<p></p><div class=row>" +
        btn("go", s.finish ? "Run again" : "Restart") +
        btn("exit", "Course select") +
        (tape.length > 2 ? btn("review", "Replay") : "") +
        "</div>";
    if (page === "Help") panel = help(guidePage, alternate ? !xbox() : xbox());
    panel = "<section class=panel>" + panel + "</section>";
  }
  ui.innerHTML =
    "<header><div class=logo>Slipstream <em>RC</em></div><nav>" +
    tabs.map((n) => btn(n, n, page === n)).join("") +
    '<button id="help" aria-label="Help and controls">?</button></nav>' +
    btn(
      "device",
      xbox() ? "●　Gamepad" : current() ? "●　Radio online" : "⌨　Keyboard",
    ) +
    "</header>" +
    panel +
    "<footer><span>" +
    (home
      ? cfg.timed
        ? "Best　 " +
          fmt(best?.t) +
          (rival()
            ? "　　 " +
              (rival() === best ? "Personal ghost" : "Pace　 " + fmt(rival().t))
            : "")
        : b
          ? w.basin
            ? w.basin.name + "　 /　 " + w.gates.length + " gates"
            : w.layout === 10
              ? "Lagoon　 /　 Island channels"
              : w.river
                ? "Three ponds　 /　 River channel"
                : "Launch ramps　 /　 Open lake"
          : w.river
            ? "Bank trails　 /　 Mixed surfaces"
            : w.site
              ? w.site.label + "　 /　 " + w.gates.length + " gates"
              : w.indoor
                ? w.gates.length + " gates　 /　 +2 s per contact"
                : cfg.kind === 2
                  ? "Crawl trail　 /　 " + Math.round(42 * w.extent) + " m"
                  : "Jumps　 /　 Open park"
      : xbox()
        ? "B　 Back"
        : "Esc　 Back") +
    "</span><span>" +
    (home
      ? current()?.mapping === "standard"
        ? "RT / LT　Drive　 •　 ↑ ↓ Map　← → Track　 •　 Menu　Start"
        : current()
          ? "Radio connected　 •　 Check channels in Radio"
          : "WASD　Drive　 •　 Shift + WASD　Walk　 •　 C　View"
      : btn("back", active && !s.finish ? "Resume　 →" : "Back　 →")) +
    "</span></footer>";
  tabs.forEach((n) => set(n, () => show(n)));
  set("help", () => openGuide(3));
  set("beginTour", () => openGuide(0));
  set("allControls", () => openGuide(3));
  set("doneHelp", closeGuide);

  set("otherInput", () => {
    alternate = !alternate;
    show("Help");
  });
  set("prevMap", () => moveMap(-1));
  set("nextMap", () => moveMap(1));
  set("prevVehicle", () => cycle(-1));
  set("nextVehicle", () => cycle(1));
  if ($("vehicle")) $("vehicle").onchange = (e) => choose(e.target.value);
  for (const cells of selected.options)
    set("cell" + cells, () => choose(selected.id, cells));
  set("tour", () => visit(0));
  set("device", () => show("Radio"));
  set("back", back);
  set("resume", play);
  set("review", () => {
    let savedCam = cfg.cam;
    ui.hidden = true;
    hud.hidden = true;
    particles = [];
    snap = true;
    keys.clear();
    review = openReview(
      () => {
        cfg.cam = savedCam;
        review = null;
        show(s.finish ? "Finish" : "Paused");
      },
      () => {
        cfg.cam = (cfg.cam + 1) % cams.length;
        snap = true;
      },
    );
  });
  set("exit", () => {
    restart(false);
    show();
  });
  if ($("season")) $("season").onchange = (e) => chooseSeason(e.target.value);
  if ($("track")) $("track").onchange = (e) => changeTrack(+e.target.value);
  if ($("venue"))
    $("venue").onchange = (e) => {
      const d = +e.target.value > cfg.layout ? 1 : -1;
      cfg.layout = +e.target.value;
      animateScene(d);
      save();
      load();
      show();
    };
  if ($("esc")) {
    $("esc").value = String(+cfg.immediate);
    $("esc").onchange = (e) => {
      cfg.immediate = e.target.value === "1";
      s.gear = "N";
      s.pull = false;
      s.reverseWindow = 0;
      save();
    };
    $("guideLine").checked = cfg.line;
    $("guideLine").onchange = (e) => {
      cfg.line = e.target.checked;
      save();
    };
    $("fixed").checked = cfg.fixedStand;
    $("fixed").onchange = (e) => {
      cfg.fixedStand = e.target.checked;
      save();
    };
  }
  if ($("assist"))
    $("assist").onchange = (e) => {
      tune().auto = e.target.checked;
      save();
    };
  set("go", () => restart());
  for (let k of ["kind", "pack", "size", "layout", "timed", "cam", "rival"])
    for (let i = 0; i < (k === "cam" ? cams.length : 4); i++)
      set(k + i, () => {
        cfg[k] = i;
        if (k === "cam") cfg.startCam = i;
        save();
        if (["kind", "size", "pack", "layout", "timed"].includes(k)) {
          cfg.boat = +(cfg.kind === 3);

          if (k === "kind" && cfg.kind === 2) cfg.timed = 0;
          save();
          if (k === "pack" || k === "size" || k === "timed") {
            w.spec = profile();
            w.car.root.scale.setScalar(w.spec.scale);
            w.ghost.root.scale.setScalar(w.spec.scale);
            w.car.paint.color.set(tune().color);
            best = JSON.parse(localStorage.getItem(bestKey()) || "null");
            restart(false);
          } else load();
        }
        show(page);
      });
  for (let o of ui.querySelectorAll("[data-paint]"))
    o.onclick = () => {
      t.color = o.dataset.paint;
      save();
      w.car.paint.color.set(t.color);
      show(page);
    };
  set("stock", () => {
    delete cfg.setups[variant()];
    if (b) tune().color = boatInfo().color || "#00bcea";
    w.car.paint.color.set(tune().color);
    save();
    show(page);
  });
  for (let o of ui.querySelectorAll("input[type=range]"))
    o.oninput = () => {
      (o.id in t ? t : cfg)[o.id] = +o.value;
      o.nextElementSibling.textContent = o.value + (o.id === "fov" ? "°" : "%");
      save();
      if (o.id === "res") onresize();
    };

  set("full", () =>
    document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement
          .requestFullscreen()
          .catch(() => toast("Use F11 for fullscreen")),
  );
  set("measure", () => {
    let el = ui.querySelector(".panel");
    el.innerHTML = comparison(profile(), tune());
    el.scrollTop = 0;
    set("editSetup", () => show("Garage"));
  });
  if (page === "Radio") radio();
}
function back() {
  if (menu === "Help") return closeGuide();
  if (active && !s.finish) play();
  else if (active) show("Finish");
  else show();
}
onresize = () => resize(cfg.res / 100);
function zoom(f) {
  cfg.zoom[cfg.cam] = f ? clamp(cfg.zoom[cfg.cam] * f, 0.28, 4) : 1;
  save();
}
window.addEventListener(
  "wheel",
  (e) => {
    if (running) {
      e.preventDefault();
      zoom(Math.exp(-clamp(e.deltaY, -180, 180) * 0.0016));
    }
  },
  { passive: false },
);
let carrying = null;
function canGrab() {
  return (
    !s.air &&
    !s.sunk &&
    Math.hypot(s.v, s.side) < 0.55 &&
    Math.hypot(
      s.x - operator.feet.x,
      s.z - operator.feet.z,
      s.height - operator.feet.y,
    ) < 1.58
  );
}
function grab() {
  if (!running || cfg.timed || lesson) return;
  if (!carrying) {
    if (!canGrab()) {
      toast("Walk closer to the stopped vehicle");
      return;
    }
    const angle = Math.atan2(s.x - operator.feet.x, s.z - operator.feet.z);
    carrying = { dx: Math.sin(angle), dz: Math.cos(angle) };
    cfg.cam = 5;
    snap = true;
    s.v = s.side = s.vy = s.pitch = s.roll = s.pr = s.rr = 0;
    s.crash = null;
    s.air = false;
    s.tumble = 0;
    s.landingAngle = null;
    keys.clear();
  } else {
    if (
      w.boat
        ? wetDistance(w, s.x, s.z, shore) > -0.2
        : wetDistance(w, s.x, s.z, shore) < 0.15
    ) {
      toast(
        w.boat
          ? "Face the water at the bank to launch"
          : "Move onto dry ground",
      );
      return;
    }
    if (
      !w.river &&
      !w.basin &&
      w.boat &&
      Math.abs(s.z - w.gates[0].p.z - 4.1) < 1.2
    ) {
      toast("Move to the edge of the dock");
      return;
    }
    const floor = ground(w, s.x, s.z, false);
    const x = s.x,
      z = s.z,
      yaw = s.yaw;
    s = { ...reset(w), x, z, yaw, height: floor, support: floor, low: s.low };
    carrying = null;
    clearTape();
    keys.clear();
    requireNeutral = true;
    particles = [];
  }
}
function rightVehicle() {
  if (carrying) return;
  if (!cleared) practice = false;
  if (cfg.timed) restart();
  else {
    recover(s, w);
    snap = true;
  }
}
function lowRange() {
  if (cfg.boat) return;
  if (Math.abs(s.v) > 1.5) {
    toast("Slow below 5 km/h to shift");
    return;
  }
  s.low = !s.low;
  toast(s.low ? "Crawl range" : "Drive range");
}
function returnToStand() {
  if (lesson) lesson.returned = true;
  const origin = operator.home ?? operator;
  operator = {
    ...origin,
    feet: origin.base.clone(),
    walking: false,
    amount: 0,
  };
  operator.feet.y += origin.rise;
  placeStand(w, operator);
  cfg.cam = 5;
  snap = true;
}
function moveStand() {
  const home = operator.home ?? operator;
  operator = positionDriver(w, s, cfg.timed, true);
  operator.home = home;
  placeStand(w, operator);
  stand.set(
    s.x + Math.cos(s.yaw) * 4,
    s.height + 1.7,
    s.z - Math.sin(s.yaw) * 4,
  );
  stand.copy(operator.feet);
  stand.y += 1.66;
  cfg.cam = 1;
  snap = true;
  save();
}
onkeydown = (e) => {
  if (review) {
    review.key(e);
    return;
  }
  if (tour >= 0) {
    if (e.code === "ArrowLeft") visit(tour - 1);
    if (e.code === "ArrowRight") visit(tour + 1);
    if (e.code === "Escape") show();
    return;
  }
  if (e.repeat) return;
  if (pointers) {
    if (e.code === "Escape") pointers.end();
    else if (e.code === "Enter") pointers.advance();
    return;
  }
  if (lesson && e.code === "Enter") {
    lesson.advance();
    return;
  }
  if (e.code === "Escape") {
    running ? pause() : back();
    return;
  }
  if (
    e.code === "Enter" &&
    menu === "Drive" &&
    document.activeElement === document.body
  )
    restart();
  if (
    !running &&
    menu === "Drive" &&
    tour < 0 &&
    !e.repeat &&
    document.activeElement.tagName !== "SELECT"
  ) {
    if (e.code === "KeyY") nextSeason();
    if (["ArrowUp", "ArrowDown"].includes(e.code)) {
      e.preventDefault();
      moveMap(e.code === "ArrowDown" ? 1 : -1);
    }
    if (["ArrowLeft", "ArrowRight"].includes(e.code)) {
      e.preventDefault();
      cycle(e.code === "ArrowRight" ? 1 : -1);
    }
  }
  if (!running && menu !== "Radio") return;
  if (!audio && running) sound();
  keys.add(e.code);
  if (running && isWalking() && !useDriver() && cfg.cam !== 1) {
    cfg.cam = 5;
    snap = true;
  }
  if (
    running &&
    !cfg.boat &&
    (e.code === "ArrowDown" || (!isWalking() && e.code === "KeyS"))
  )
    transmission(s, -1, cfg.immediate, 0);
  if (running) {
    e.preventDefault();
    if (
      e.code === "KeyT" &&
      cfg.boat &&
      !cfg.timed &&
      !s.crash &&
      !s.beach &&
      !s.air
    ) {
      s.started = true;
      s.roll = 1.5;
      s.tip = "roll";
      s.sign = 1;
      s.crash = "Capsized";
      s.rescue = 0;
    }
    if (e.code === "KeyL") lowRange();
    if (
      e.code === "KeyP" &&
      !w.river &&
      !w.site &&
      !cfg.boat &&
      !cfg.timed &&
      !w.indoor
    ) {
      restart();
      s.low = true;
      s.x = -22 * w.extent;
      s.z = 0;
      s.yaw = -Math.PI / 2;
      stand.set(-17 * w.extent, 1.8, 4);
      operator = positionDriver(w, s, false);
      placeStand(w, operator);
    }
    if (e.code === "KeyF") rightVehicle();
    if (!carrying && e.code === "KeyO") {
      cfg.cam = cfg.cam === 4 ? 5 : 4;
      snap = true;
      save();
    }
    if (e.code === "KeyE") grab();
    if (e.code === "KeyH" && !carrying) returnToStand();
    if (e.code === "KeyV" && !carrying) moveStand();
    if (e.code === "Digit0") zoom(0);
    if (
      e.code === "KeyG" &&
      !cfg.boat &&
      !cfg.timed &&
      (cfg.layout === 5 || cfg.layout === 6)
    ) {
      cfg.layout = cfg.layout === 5 ? 6 : 5;
      save();
      load();
      restart();
      return;
    }
    if (e.code === "KeyR") restart();
    if (!carrying && e.code === "KeyC") {
      cfg.cam = (cfg.cam + 1) % cams.length;
      save();
      snap = true;
    }
  }
};
onkeyup = (e) => {
  keys.delete(e.code);
  if (e.code.startsWith("Shift") && !isWalking())
    for (let k of ["KeyW", "KeyA", "KeyS", "KeyD"]) keys.delete(k);
  if (
    running &&
    !cfg.boat &&
    (e.code === "ArrowDown" || (!isWalking() && e.code === "KeyS")) &&
    !keys.has("KeyS") &&
    !keys.has("ArrowDown") &&
    !current()
  )
    transmission(s, 0, cfg.immediate, 0);
};
window.addEventListener("blur", () => {
  keys.clear();
  if (!lesson) pause();
});
function syncDevice() {
  const was = current();
  if (!was) {
    const next = defaultDevice();
    connect(next);
    buttons = [];
    if (next && running) requireNeutral = Math.abs(read()[1]) > 0.1;
  }
  if (!running && !review) {
    if (tour >= 0) visit(tour);
    else show(menu);
  }
  toast(
    xbox()
      ? "Controller ready · RT throttle · LT brake"
      : current()
        ? "Radio ready"
        : "Choose input in Radio",
  );
}
window.addEventListener("gamepadconnected", syncDevice);
window.addEventListener("gamepaddisconnected", () => {
  if (!current()) {
    connect();
    buttons = [];
    if (running) pause();
  }
  syncDevice();
});
function finish() {
  running = false;
  s.t += s.penalty;
  record = !best || s.t < best.t;
  if (record) {
    best = { t: s.t, trace: s.t < 900 ? s.trace : [], splits: s.splits };
    try {
      localStorage.setItem(bestKey(), JSON.stringify(best));
    } catch {
      toast("Storage full • Best saved for this session");
    }
  }
  show("Finish");
}
function hudUpdate() {
  const padMode = xbox(),
    radioMode = !!current() && !padMode;
  const pauseText = padMode ? "Ⅱ　Pause　 Menu" : "Ⅱ　Pause　 Esc";
  if ($("pause").textContent !== pauseText) $("pause").textContent = pauseText;
  let ref = rival();
  let g = w.gates[s.next % w.gates.length],
    dx = g.p.x - s.x,
    dz = g.p.z - s.z,
    angle = Math.atan2(dx, -dz) + s.yaw;
  $("timer").textContent = fmt(s.t + s.penalty);
  $("speed").textContent = Math.round(Math.hypot(s.v, s.side) * 3.6);
  $("cam").textContent = cams[cfg.cam];
  $("progress").innerHTML =
    cfg.timed || w.indoor
      ? "<small>Gate　" +
        s.next +
        " / " +
        w.gates.length +
        "</small><strong>" +
        Math.round(Math.hypot(dx, dz)) +
        " m</strong>"
      : "<small>Practice</small>" +
        (cleared
          ? "Complete ✓"
          : practice
            ? "Stop upright"
            : [
                "Hold a wheelie for 0.2 s",
                "Reach 26 km/h in a straight line",
                "Cross the rock trail",
                "Jump a launch ramp",
              ][cfg.kind]);
  $("hint").hidden = !!(s.started && !cfg.timed && !w.indoor && !w.meeting);
  $("hint").innerHTML = !s.started
    ? current()
      ? padMode
        ? "RT　Throttle　 •　 LT　Brake　 •　 Left stick　Steer"
        : "Apply throttle to start"
      : "Accelerate to start　 •　 W or ↑"
    : '<span style="display:inline-block;color:#ffb34c;transform:rotate(' +
      angle +
      'rad)">▲</span>　' +
      (s.next === w.gates.length ? "Finish" : "Gate " + s.next) +
      (ref && s.next > 1
        ? "　 " +
          (s.splits[s.next - 2] - ref.splits[s.next - 2] >= 0 ? "+" : "") +
          (s.splits[s.next - 2] - ref.splits[s.next - 2]).toFixed(2) +
          " s"
        : "");
  if (!w.indoor && !cfg.timed && cfg.kind === 0 && cfg.pack === 0 && !practice)
    $("progress").innerHTML =
      "<small>Practice</small>Reach 26 km/h in a straight line";
  let feedback =
    s.tumble > 0 || s.landingAngle != null
      ? "Tumbling…"
      : s.crash
        ? cfg.boat && tune().auto && !s.beach
          ? s.rescue
            ? "Self-righting…"
            : "Release throttle to self-right"
          : s.crash +
            (padMode ? "　 •　 B to " : "　 •　 F to ") +
            (cfg.timed ? "restart" : "recover")
        : s.beach
          ? padMode
            ? "Grounded　 •　 LT reverse or B recover"
            : "Grounded　 •　 Reverse or press F"
          : s.air
            ? "Airborne　 " + s.hang.toFixed(2) + " s"
            : s.stunt
              ? "Wheelie　 " + s.stunt.toFixed(2) + " s"
              : null;
  if (s.low && !w.indoor && !cfg.timed)
    $("progress").innerHTML =
      "<small>Crawl</small>" +
      (s.x > 18 * w.extent && Math.abs(s.z) < 3 * w.extent
        ? "Trail complete"
        : padMode
          ? "Feather RT"
          : radioMode
            ? "Feather throttle"
            : "Q　Fine control");
  if (w.indoor)
    $("progress").innerHTML =
      "<small>Gate " +
      s.next +
      " / " +
      w.gates.length +
      "</small>" +
      (s.laps ? "Lap " + (s.laps + 1) + "　" : "") +
      "+" +
      s.penalty +
      " s";
  if (!cfg.boat && !feedback && s.gear === "Brake")
    feedback = padMode
      ? "Brake　 •　 Release LT and squeeze again to reverse"
      : "Brake　 •　 Release and press again to reverse";
  if (!cfg.boat && !feedback && s.slip > 0.28 && s.low)
    feedback = "Wheelspin　 •　 Ease off the throttle";
  if (w.site && !w.boat) {
    let grade = Math.round(Math.tan(s.grade) * 100);
    $("progress").innerHTML =
      "<small>" +
      ["Lawn", "Pavers", "Asphalt", "Desert", "Dirt"][
        s.surface ?? (cfg.layout === 8 ? 2 : cfg.layout === 7 ? 4 : 1)
      ] +
      "　" +
      (grade > 0 ? "+" : "") +
      grade +
      "%</small>" +
      (cfg.timed || w.meeting
        ? "Gate " +
          s.next +
          " / " +
          w.gates.length +
          "　" +
          Math.round(Math.hypot(dx, dz)) +
          " m"
        : cfg.layout === 5 || cfg.layout === 6
          ? padMode
            ? "D-pad →　Switch route"
            : "G　Switch route"
          : w.site.label);
  }
  if (w.river && !cfg.timed)
    $("progress").innerHTML =
      "<small>" +
      names[w.layout] +
      "</small>" +
      (cfg.boat
        ? w.spec.jet
          ? "Jet drive"
          : "Prop drive"
        : materials[s.surface ?? 0]);
  if (!cfg.timed && !lesson && (carrying || canGrab()))
    feedback = carrying
      ? padMode
        ? "Right stick　Carry　 •　 RS　Set down"
        : "WASD　Carry　 •　 E　Set down"
      : padMode
        ? "RS　Pick up"
        : "E　Pick up";
  if (w.basin && w.boat)
    $("progress").textContent =
      w.basin.name + "  •  Gate " + s.next + "/" + w.gates.length;
  if (shortcut === "skip" && !s.started && !w.boat)
    feedback =
      "Water skip  •  " +
      (padMode ? "Hold RT" : "Hold W") +
      " straight  •  " +
      Math.ceil(3.6 * planingSpeed(w.spec, tune().ballast)) +
      " km/h entry";
  if (s.skimming) feedback = "Skimming  •  " + s.skimMeters.toFixed(1) + " m";
  if (s.sunk)
    feedback =
      "Lost lift  •  " +
      (padMode ? "B" : "F") +
      (cfg.timed ? " restart" : " recover on land");
  if (feedback) {
    $("hint").hidden = false;
    $("hint").textContent = feedback;
  }
  $("cam").textContent =
    cams[cfg.cam] + "　" + cfg.zoom[cfg.cam].toFixed(1) + "×";
  $("hudKeys").innerHTML =
    "<small>" +
    vehicleName() +
    " " +
    w.spec.cells +
    "S　 •　 Pitch " +
    Math.round(s.pitch * 57.296) +
    "°　 Roll " +
    Math.round(s.roll * 57.296) +
    "°　 " +
    (cfg.boat ? "" : "Slip " + Math.round(100 * s.slip) + "%　 ") +
    "Peak " +
    Math.round(s.peak * 3.6) +
    ' km/h</small><div style="margin-top:7px">' +
    (current()?.mapping === "standard"
      ? "Y　Camera　 D-pad　Zoom　 B　Recover"
      : cfg.boat
        ? "C　Camera　 Scroll　Zoom　 V　Stand　 F　Recover　 R　Reset"
        : "L　Gear　 Q　Fine　 " +
          (w.indoor || cfg.timed || w.site || w.river ? "" : "P　Trail　 ") +
          "C　View　 F　Recover　 R　Reset") +
    "</div>";

  if (useDriver() || isWalking()) {
    let dist = Math.hypot(operator.feet.x - s.x, operator.feet.z - s.z);
    $("cam").textContent =
      cams[cfg.cam] +
      (cfg.cam === 5 &&
      operator.rise &&
      Math.abs(operator.feet.y - operator.base.y - operator.rise) < 0.03
        ? " · Stand"
        : "") +
      "　" +
      dist.toFixed(1) +
      " m";
    $("hudKeys").lastElementChild.textContent = isWalking()
      ? "Walking　 •　 WASD move　 •　 Arrows drive　 •　 Release Shift to drive"
      : "Shift + WASD　Walk　 H　Stand　 Scroll　Zoom　 O　Shoulder　 C　View";
    if (isWalking() && !s.started) {
      $("hint").hidden = false;
      $("hint").textContent =
        "Walking　 •　 " +
        (cfg.boat ? "Stay on the dock" : "Release Shift to drive");
    }
  }
  if (padMode) {
    const walking = current()?.buttons[5]?.pressed;
    $("hudKeys").lastElementChild.textContent = walking
      ? "Right stick　Walk　 •　 Release RB to stop　 •　 View　Stand"
      : (cfg.boat ? "RT / LT　Drive" : "RT / LT　Drive　 LB　Gear") +
        "　 Y　View　 RB + RS　Walk　 ↑↓　Zoom　 B　Recover";
    if (walking && !s.started) {
      $("hint").hidden = false;
      $("hint").textContent = "Walking　 •　 Right stick to move";
    }
  } else if (radioMode)
    $("hudKeys").lastElementChild.textContent =
      "Radio　 •　 Steering and throttle active　 •　 Radio setup to calibrate";
  $("channels").textContent =
    (cfg.boat ? "" : (s.low ? "LOW " : "") + (s.gear || "N") + "　") +
    "THR " +
    Math.round(inputs[1] * 100) +
    "%　 STR " +
    Math.round(inputs[0] * 100) +
    "%";
  let c = $("map").getContext("2d");
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, 480, 320);
  let scale = Math.min(
    w.indoor ? 17 : 3.55 / w.extent,
    217 / (Math.abs(s.x) + 1),
    143 / (Math.abs(s.z) + 1),
  );
  c.translate(240, 160);
  if (w.site || w.basin) {
    let [a, b, z1, z2] =
      w.meeting && s.x > -34 && s.x < -5 && s.z > -18 && s.z < 22
        ? [-37, -2, -18, 22]
        : w.basin?.bounds || w.site.bounds;
    scale = Math.min(437 / (b - a), 289 / (z2 - z1));
    c.translate((-scale * (a + b)) / 2, (-scale * (z1 + z2)) / 2);
  }
  c.scale(scale, scale);
  if (w.river) {
    c.fillStyle = "#62744c";
    c.fillRect(-90, -88, 180, 176);
    c.fillStyle = c.strokeStyle = "#4194b5";
    if (w.layout === 10) {
      c.beginPath();
      c.ellipse(0, 0, 56.25, 36, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#62744c";
      for (const [x, z, r] of islands) {
        c.beginPath();
        c.arc(x, z, r, 0, Math.PI * 2);
        c.fill();
      }
    } else {
      c.beginPath();
      for (let x = -48; x <= 48; x++) c.lineTo(x, channel(x));
      c.lineWidth = 12;
      c.stroke();
      for (let [x, z, r] of pools) {
        c.beginPath();
        c.arc(x, z, r, 0, Math.PI * 2);
        c.fill();
      }
    }
  } else if (!cfg.timed && !w.indoor && !w.site) {
    if (cfg.boat) {
      c.beginPath();
      c.ellipse(0, 0, 80 * w.extent, 73 * w.extent, 0, 0, 7);
      c.fillStyle = "#35768688";
      c.fill();
    } else {
      c.fillStyle = "#b18a56";
      c.fillRect(-21 * w.extent, -3 * w.extent, 42 * w.extent, 6 * w.extent);
    }
    c.fillStyle = "#ffa73d";
    for (let j of w.jumps) c.fillRect(j.x - 1.7, j.z - 1.7, 3.4, 3.4);
  }
  if (w.site) {
    if (cfg.layout === 5 || cfg.layout === 6) {
      c.fillStyle = "#426b4a";
      c.fillRect(-70, -51, 57, 100);
      c.fillRect(2, -24, 18, 48);
      c.fillStyle = "#aa9374";

      c.fillRect(-2, -24, 4, 48);
      c.fillStyle = "#97553c";
      for (let k of [-35, 35]) c.fillRect(0, k - 10, 20, 20);
      c.fillStyle = "#56a9c5";
      c.beginPath();
      c.arc(11.5, 2, 2.25, 0, 7);
      c.fill();
    } else if (cfg.layout === 8) {
      c.fillStyle = "#475663";
      c.fillRect(-39, -23, 78, 46);
      c.fillStyle = "#9e7947";
      c.fillRect(-5, -23, 22, 46);
    }
  }
  if (!w.boat && w.layout < 4) {
    c.fillStyle = "#288ea9";
    c.beginPath();
    c.ellipse(
      160 * w.extent,
      0,
      80 * w.extent,
      73 * w.extent,
      0,
      0,
      Math.PI * 2,
    );
    c.fill();
  }
  if (w.basin) {
    const { x, z, a, b } = w.basin;
    c.fillStyle = "#288ea9";
    c.fillRect(x - a, z - b, 2 * a, 2 * b);
  }
  if (campus()) {
    drawWalk(c);
  }
  c.beginPath();
  for (let { p } of w.road) c.lineTo(p.x, p.z);
  c.closePath();
  c.lineWidth = w.site ? w.width : w.indoor ? 0.42 : 2.7 * w.extent;
  c.strokeStyle = w.site ? "#ddd4bb" : "#667784";
  c.stroke();
  if (cfg.line) {
    c.save();
    c.shadowBlur = 7;
    c.shadowColor = "#00faf0";
    c.lineWidth = 3 / scale;
    c.strokeStyle = "#49fff1";
    c.stroke();
    c.restore();
  }
  for (let a of w.gates) {
    if (w.meeting && a !== g) continue;
    c.beginPath();
    c.arc(
      a.p.x,
      a.p.z,
      (a === g && (cfg.timed || w.indoor || w.meeting) ? 6 : 2) / scale,
      0,
      7,
    );
    c.fillStyle =
      a === g && (cfg.timed || w.indoor || w.meeting) ? "#ff7228" : "#dee7ee";
    c.fill();
  }
  c.translate(s.x, s.z);
  c.scale(9 / scale, 9 / scale);
  c.rotate(-s.yaw);
  c.beginPath();
  c.moveTo(0, -1.6);
  c.lineTo(1, 1);
  c.lineTo(0, 0.6);
  c.lineTo(-1, 1);
  c.fillStyle = "white";
  c.fill();
}

let aim = new V(),
  dummy = new T.Object3D(),
  last = performance.now(),
  nextHud = 0;
function draw(dt, input) {
  const display = !running && tour < 0 && !active && !review;
  const slot = models.indexOf(selected);
  if (display && !cfg.boat && menu !== "Drive") {
    w.preview(slot).render(
      renderer,
      camera.aspect,
      elapsed,
      menu === "Garage" ? orbit : 0,
      w.car.paint.color,
    );
    snap = true;
    return;
  }

  let { car, ghost, sun, time, target, dust, scene } = w,
    b = cfg.boat,
    spd = Math.abs(s.v),
    sn = Math.sin(s.yaw),
    cs = Math.cos(s.yaw);
  if (b || s.skimming || w.wake)
    (w.wake ??= createWake(scene))(s, tape, w.spec);
  const crowns = scene.userData.crowns;
  if (crowns) {
    const overhead = (tour === 0 && w.meeting) || (running && cfg.cam === 3);
    for (const mesh of crowns.children) {
      mesh.material.opacity = overhead ? 0.095 : 1;
      mesh.material.depthWrite = !overhead;
    }
  }
  w.guide.visible = !!(cfg.line && (running || tour >= 0) && !lesson);
  if (w.boards) w.boards.visible = !!cfg.timed || w.indoor;
  w.ramps.visible = !cfg.timed;
  w.decor.visible = !b || !!cfg.timed;
  let unit = w.spec.scale,
    Z = cfg.zoom[cfg.cam];
  let pos = new V(
      s.x,
      s.height + (b ? 0.009 * unit * Math.sin(5 * elapsed + s.x) : 0),
      s.z,
    ),
    fw = new V(-sn, 0, -cs),
    right = new V(cs, 0, -sn);
  if (display && !b) {
    const pt = w.gates[0].p;
    pos.set(pt.x, ground(w, pt.x, pt.z, true), pt.z);
    if (w.indoor) pos.set(-9, 0, 4);
    if (w.meeting) pos.copy(w.gates[0].p);
  }
  if (display && b) {
    // Open water, well clear of the free-drive launch ramps.
    pos.set(
      w.basin ? w.basin.x : w.river ? 0 : -5 + (slot % 6),
      unit * (0.008 + 0.002 * Math.sin(elapsed * 2)),
      w.basin
        ? w.basin.z
        : w.layout === 10
          ? 20
          : w.river
            ? 0
            : 18 + (slot % 4),
    );
  }
  time.value = b && running ? s.t : elapsed;
  if (w.drift) w.drift(s.started && active ? s.t : elapsed, pos);
  w.chop.value = b ? (tune().chop ?? 20) * 0.01 : 0.2;
  if (b && running && !s.air && !s.beach && !carrying)
    pos.y +=
      w.chop.value *
      0.035 *
      (Math.sin(2.1 * s.x + 1.1 * s.z + s.t * 3.2) +
        0.56 * Math.sin(1.5 * s.z - 1.3 * s.x - s.t * 2.7));
  car.root.position.copy(pos);
  car.root.rotation.set(
    s.pitch,
    display ? (b ? 0.35 * Math.sin(slot) : w.meeting ? 0.62 : 0.12) : s.yaw,
    s.roll,
    "YXZ",
  );
  let lift = b
    ? 0.027 * (1 - Math.cos(s.roll) * Math.cos(s.pitch))
    : Math.max(
        0,
        Math.abs(Math.sin(s.pitch - s.grade)) * 0.197 +
          Math.abs(Math.sin(s.roll - s.bank)) * 0.15 +
          0.135 * (1 - Math.cos(s.pitch) * Math.cos(s.roll)),
      );
  car.root.position.y += lift * unit;
  car.body.position.y = car.body.userData.y + s.compression;
  let wheelIndex = 0;
  for (let { pivot, wheel, f } of car.wheels) {
    pivot.position.y =
      w.spec.radius / unit + (s.air ? -0.016 : s.travel[wheelIndex++] / unit);
    // Use the same steering limit as the tire model, with Ackermann geometry.
    let angle = s.steer * tune().lock * 0.005 * (w.spec.crawl ? 1.5 : 1);
    if (s.v > 1.8)
      angle /= 1 + 0.004 * s.v * s.v * clamp((s.v - 1.8) / 2.3, 0, 1);
    pivot.rotation.y =
      f < 0
        ? -Math.atan2(
            Math.tan(angle),
            1 - (pivot.position.x * unit * Math.tan(angle)) / w.spec.wb,
          )
        : 0;
    wheel.rotation.x = s.spin - (w.spec.rwd && f < 0 ? s.extraSpin || 0 : 0);
  }
  if (display && !b) {
    if (w.clearance == null) {
      car.root.position.y = 0;
      w.clearance = -new T.Box3().setFromObject(car.root, true).min.y + 0.002;
    }
    car.root.position.y = pos.y + w.clearance;
    if (w.layout === 7 || w.relief) {
      const dx = 0.2 * unit,
        dz = 0.22 * unit;
      car.root.rotation.set(
        Math.atan(
          (ground(w, pos.x, pos.z + dz, true) -
            ground(w, pos.x, pos.z - dz, true)) /
            (2 * dz),
        ),
        0.18,
        Math.atan(
          (ground(w, pos.x + dx, pos.z, true) -
            ground(w, pos.x - dx, pos.z, true)) /
            (2 * dx),
        ),
        "ZXY",
      );
    }
  }
  sun.position.copy(pos).add(new V(6, 9, 4));
  sun.target.position.copy(pos);
  target.visible = !!(running && (cfg.timed || w.indoor || w.meeting));
  target.position.copy(w.gates[s.next % w.gates.length].p);
  target.position.y = w.meeting
    ? ground(w, target.position.x, target.position.z, true) +
      0.49 +
      0.03 * Math.cos(elapsed * 4)
    : (w.indoor && !b
        ? indoorFloor(target.position.x, target.position.z) + 0.45
        : (b
            ? 0
            : elevation(
                cfg.layout,
                target.position.x,
                target.position.z,
                w.extent,
              )) + (cfg.layout === 6 ? 0.62 : 1)) +
      0.04 * Math.cos(elapsed * 4);
  target.quaternion.copy(camera.quaternion);
  let j = s.t * 20,
    i = Math.floor(j),
    a = rival()?.trace[i],
    z = rival()?.trace[i + 1];
  ghost.root.visible = !!(
    running &&
    cfg.timed &&
    a &&
    z &&
    s.t > 0.15 &&
    Math.hypot(a[0] - s.x, a[1] - s.z) > 0.43
  );
  if (ghost.root.visible) {
    ghost.root.position.set(
      mix(a[0], z[0], j - i),
      w.relief
        ? elevation(cfg.layout, a[0], a[1], w.extent)
        : mix(a[3] || 0, z[3] || 0, j - i),
      mix(a[1], z[1], j - i),
    );
    ghost.root.rotation.set(
      a[4] || 0,
      mix(a[2], z[2], j - i),
      a[5] || 0,
      "YXZ",
    );
  }
  if (
    running &&
    !review &&
    (spd > 1 || s.slip > 0.35) &&
    !s.air &&
    !s.crash &&
    (!w.indoor || s.z < -3.5) &&
    (!w.site || s.surface === 0 || s.surface >= 3)
  ) {
    for (let k of [-1, 1]) {
      let p = pos
        .clone()
        .addScaledVector(fw, b ? -0.42 * unit : -w.spec.wb * 0.5)
        .addScaledVector(right, k * w.spec.track * (b ? 0.34 : 0.5));
      particles.push({
        p,
        v: right
          .clone()
          .multiplyScalar(k * (b ? 0.9 : 0.24) * Math.random())
          .addScaledVector(fw, -Math.random() * (spd + s.slip * 6) * 0.23),
        life: 0,
        size: 0.016 + 0.033 * Math.random(),
      });
    }
  }
  particles = particles.filter((o) => o.life < 0.55).slice(-120);
  dust.count = particles.length;
  particles.forEach(({ p, v, size }, i) => {
    let o = particles[i],
      t = o.life;
    if (running) o.life += dt;
    dummy.position.copy(p).addScaledVector(v, t);
    dummy.position.y = b
      ? 0.022 + Math.max(0, t * (1.2 - 4 * t))
      : p.y + size + t * 0.37;
    dummy.scale.setScalar(size * (1 - t / 0.55) * (b ? 1.2 : 2));
    dummy.updateMatrix();
    dust.setMatrixAt(i, dummy.matrix);
  });
  dust.instanceMatrix.needsUpdate = true;
  let eye = pos.clone(),
    look = pos.clone(),
    fov = cfg.fov;
  w.avatar.root.visible = false;
  // Keep the platform out of the driver's sightline during close passes.
  if (w.platform)
    w.platform.visible = running && !!operator.rise && cfg.cam === 4 && !review;
  if (w.pier) w.pier.visible = running && cfg.cam === 4;
  if (tour >= 0) {
    fov = courseView(cfg.layout, tour, eye, look, elapsed, w.meeting);
  } else if (!running) {
    let offset = new V(
      0.76 + 0.04 * Math.sin(elapsed * 0.19),
      0.31,
      0.81,
    ).multiplyScalar(unit * (b ? 1.24 : 1) * Math.max(1, 1.64 / camera.aspect));
    if ((cfg.layout === 5 || cfg.layout === 6) && menu !== "Garage")
      offset.set(-1.16 * unit, 0.26 * unit, 0.28 * unit);
    if (display && b) {
      offset.z *= -1;
      offset.multiplyScalar(1.16);
    }
    if (display && !b) {
      offset
        .set(-0.84, 0.31, 0.85)
        .multiplyScalar(
          Math.max(w.spec.wb * 2.9, unit * 0.87) *
            Math.max(1, 1.6 / camera.aspect),
        );
      if (w.meeting)
        offset
          .set(-1.15, 0.42, 0.71)
          .multiplyScalar(unit * Math.max(1, 1.65 / camera.aspect));
      else offset.multiplyScalar(1.16);
    }
    if (menu === "Garage") offset.applyAxisAngle(new V(0, 1, 0), orbit);
    eye.add(offset);
    look.y += unit * (b ? 0.068 : 0.125);
    look.addScaledVector(new V(-offset.z, 0, offset.x), 0.17 * camera.aspect);
    fov = 36;
  } else if (useDriver()) {
    let person =
      review && s.person
        ? { ...s.person, feet: new V(...s.person.feet) }
        : operator;
    fov = driverView(
      person,
      w.avatar,
      w,
      s,
      eye,
      look,
      Z,
      camera.aspect,
      cfg,
      input,
    );
  } else if (cfg.cam === 0) {
    // Smooth the camera boom relative to the chassis instead of chasing
    // a moving world-space point. Never rotate the horizon with the body.
    const delta = s.yaw - chase.yaw;
    chase.yaw = snap
      ? s.yaw
      : chase.yaw +
        Math.atan2(Math.sin(delta), Math.cos(delta)) *
          (1 - Math.exp(-dt * (6 + 0.11 * cfg.tracking)));
    fw.set(-Math.sin(chase.yaw), 0, -Math.cos(chase.yaw));
    const distance = (unit * (b ? 2.7 : 2.25) + spd * 0.045) / Z;
    chase.boom = snap
      ? distance
      : mix(chase.boom, distance, 1 - Math.exp(-dt * 6));
    const dist = chase.boom;
    const smoothed = snap
      ? pos.y
      : mix(chase.level, pos.y, 1 - Math.exp(-dt * (s.air ? 14 : 8)));
    chase.level = clamp(smoothed, pos.y - dist * 0.16, pos.y + dist * 0.16);
    eye.y = look.y = chase.level;
    eye.addScaledVector(fw, -dist);
    eye.y += unit * 0.2 + dist * 0.44;
    look.addScaledVector(fw, dist * 0.35);
    look.y += unit * 0.12;
  } else if (cfg.cam === 1) {
    eye.copy(stand);
    look.y += unit * 0.13;
    fov = clamp(
      114.59 *
        Math.atan(
          ((b ? 1.68 : 1.25) * unit * cfg.fov) / 59 / eye.distanceTo(pos) / Z,
        ),
      0.35,
      106,
    );
    if (cfg.fixedStand) fov = clamp(cfg.fov / Z, 3, 105);
  } else if (cfg.cam === 2) {
    eye.addScaledVector(fw, 0.065 * unit);
    eye.y += (b ? 0.25 : 0.39) * unit + lift * unit;
    look.addScaledVector(fw, 3);
    look.y = eye.y - 0.16;
    fov = clamp(cfg.fov / Z, 16, 115);
  } else {
    eye.y +=
      cfg.layout === 8
        ? Math.min(4.5, 4 / Z)
        : cfg.layout === 6
          ? Math.min(4, 3.8 / Z)
          : w.indoor
            ? Math.min(4.4, 3.2 / Z)
            : 18 / Z;
    eye.z += 0.01;
  }
  if (running && cfg.cam === 4) {
    // Filter the shoulder orbit, preserving responsive aim for quick passes.
    if (snap || shoulderEye.distanceTo(eye) > 3) {
      shoulderEye.copy(eye);
      shoulderAim.copy(look);
    }
    const alpha = 1 - Math.exp(-dt * 16);
    shoulderEye.lerp(eye, alpha);
    shoulderAim.lerp(look, alpha);
    eye.copy(shoulderEye);
    look.lerp(shoulderAim, 0.65);
  }
  if (running && !b && w.river && cfg.cam === 0)
    eye.y = Math.max(eye.y, land(eye.x, eye.z, w.river(eye.x, eye.z)) + 0.23);
  if (running && !b && (w.site || w.relief) && cfg.cam === 0) {
    const h = (x, z) =>
      campus() ? ground(w, x, z, true) : elevation(cfg.layout, x, z, w.extent);
    eye.y = Math.max(
      h(eye.x, eye.z) + 0.23,
      eye.y + h(eye.x, eye.z) - h(s.x, s.z),
    );
    look.y += h(look.x, look.z) - h(s.x, s.z);
  }
  camera.position.copy(eye);
  aim.copy(look);
  if (running && !b && w.site && (cfg.cam === 0 || cfg.cam === 3)) {
    // Keep the chase view clear of pillars and low overhead structures.
    if (
      (cfg.layout === 5 || cfg.layout === 6) &&
      Math.abs(pos.x) < 3 &&
      Math.abs(pos.z) < 25 &&
      cfg.cam === 3
    )
      camera.position.y = Math.min(camera.position.y, 3.5);
    if (cfg.cam === 0)
      for (let o of w.objects) {
        if (o.bottom && pos.y < o.bottom - 0.18) {
          if (
            Math.abs(pos.x - o.x) < (o.r || o.a) + 0.35 &&
            Math.abs(pos.z - o.z) < (o.r || o.b) + 0.35
          )
            camera.position.y = Math.min(camera.position.y, o.bottom - 0.07);
          continue;
        }
        let x = camera.position.x - pos.x,
          z = camera.position.z - pos.z;
        let r = o.r || Math.min(o.a, o.b),
          t = clamp(
            ((o.x - pos.x) * x + (o.z - pos.z) * z) / (x * x + z * z + 0.001),
            0,
            1,
          );
        if (
          t > 0.05 &&
          Math.hypot(pos.x + t * x - o.x, pos.z + t * z - o.z) < r + 0.14
        ) {
          let f = Math.max(
            0.18,
            t - (r + 0.16) / Math.max(0.1, Math.hypot(x, z)),
          );
          camera.position.x = pos.x + x * f;
          camera.position.z = pos.z + z * f;
          camera.position.y = Math.max(camera.position.y, pos.y + 0.55);
          aim.copy(pos);
          aim.y += 0.09 * unit;
        }
      }
  }
  if (running && cfg.cam === 0) {
    let delta = camera.position.clone().sub(pos);
    if (delta.length() < 0.55 * unit) camera.position.copy(eye);
    camera.position.y = Math.max(
      camera.position.y,
      (!b && (w.site || w.relief)
        ? campus()
          ? ground(w, camera.position.x, camera.position.z, true)
          : elevation(
              cfg.layout,
              camera.position.x,
              camera.position.z,
              w.extent,
            )
        : pos.y) +
        0.18 * unit,
    );
  }
  if (display && menu === "Drive") {
    aim.copy(pos);
    aim.y += unit * (b ? 0.075 : 0.115);
    camera.setViewOffset(
      innerWidth,
      innerHeight,
      camera.aspect > 1.1 ? -innerWidth * 0.185 : 0,
      innerHeight * 0.055,
      innerWidth,
      innerHeight,
    );
  } else if (camera.view?.enabled) camera.clearViewOffset();
  w.globe.position.copy(camera.position);
  camera.lookAt(aim);
  camera.fov =
    running && cfg.cam === 5 && !snap && !review && !cfg.fixedStand
      ? mix(camera.fov, fov, 1 - Math.exp(-dt * (fov > camera.fov ? 20 : 9)))
      : fov;
  camera.updateProjectionMatrix();
  snap = false;
  renderer.render(scene, camera);
  if (gain) {
    let t = audio.currentTime;
    gain.gain.setTargetAtTime(
      running && !review
        ? cfg.volume *
            0.002 *
            clamp(spd * 0.15 + Math.abs(input[1]) * 0.52, 0, 1)
        : 0,
      t,
      0.044,
    );
    osc.frequency.setTargetAtTime(
      110 + (spd + s.slip * 4) * (b ? 36 : 55) + Math.abs(input[1]) * 80,
      t,
      0.04,
    );
    filter.frequency.value = 320 + spd * 90;
    noiseGain.gain.value = b ? 3 : 1.8;
  }
}
function loop(now) {
  let dt = Math.max(0, Math.min(0.5, (now - last) * 0.001));
  last = now;
  elapsed += dt;
  if (review) {
    const live = s;
    s = review.update(dt);
    running = true;
    snap = true;
    try {
      draw(dt, s.input);
    } finally {
      s = live;
      running = false;
    }
    requestAnimationFrame(loop);
    return;
  }
  let walking = running && (isWalking() || !!carrying),
    input = read(walking);
  if (!cfg.boat && running && keys.has("KeyQ")) {
    if (
      keys.has("KeyW") ||
      keys.has("ArrowUp") ||
      keys.has("KeyS") ||
      keys.has("ArrowDown")
    )
      input[1] *= 0.55;
    if (
      keys.has("KeyA") ||
      keys.has("KeyD") ||
      keys.has("ArrowLeft") ||
      keys.has("ArrowRight")
    )
      input[0] *= 0.65;
  }
  inputs = input;
  if (menu === "Radio") meters(input);
  let pad = current();
  const edge = (i) =>
    pad?.mapping === "standard" && pad.buttons[i]?.pressed && !buttons[i];
  if (pointers && pad?.mapping === "standard") {
    if (edge(0) || edge(9)) pointers.advance();
    else if (edge(1)) pointers.end();
    buttons = pad.buttons.map((b) => b.pressed);
  } else if (pad?.mapping === "standard") {
    let down = pad.buttons.map((o) => o.pressed),
      pressed = (i) => down[i] && !buttons[i];
    if (lesson && pressed(1)) lesson.end(true);
    else if (lesson && pressed(9)) lesson.advance();
    else if (menu === "Help") {
      if (pressed(0) || pressed(9)) nextGuide();
      else if (pressed(1)) closeGuide();
      else if (pressed(3)) openGuide(guidePage === 3 ? 0 : 3);
    } else if (
      tour < 0 &&
      !running &&
      menu === "Drive" &&
      (pressed(4) || pressed(5))
    )
      cycle(pressed(5) ? 1 : -1);
    else if (!running && menu === "Drive" && tour < 0 && pressed(3))
      nextSeason();
    else if (tour >= 0) {
      if (pressed(14) || pressed(15)) visit(tour + (pressed(15) ? 1 : -1));
      if (pressed(0) || pressed(9)) {
        tour = -1;
        restart();
      } else if (pressed(1)) show();
    } else if (!running && pressed(1) && menu !== "Drive") back();
    else if (running && pressed(11)) grab();
    else if (running && pressed(8) && !carrying) returnToStand();
    else if (
      running &&
      pressed(15) &&
      !cfg.boat &&
      !cfg.timed &&
      [5, 6].includes(cfg.layout)
    ) {
      cfg.layout = 11 - cfg.layout;
      save();
      load();
      restart();
    } else if (pressed(9)) {
      if (running) pause();
      else if (menu === "Paused") play();
      else if (menu === "Drive" || menu === "Finish") restart();
    } else if (running && !carrying && pressed(3)) {
      cfg.cam = (cfg.cam + 1) % cams.length;
      save();
      snap = true;
    } else if (running && pressed(2)) restart();
    else if (running && pressed(1)) rightVehicle();
    if (running && pressed(4)) lowRange();
    if (
      tour < 0 &&
      !running &&
      menu === "Drive" &&
      (pressed(14) || pressed(15))
    ) {
      const n = routes().length;
      changeTrack((routeIndex() + (pressed(15) ? 1 : n - 1)) % n);
    }
    if (
      !running &&
      tour < 0 &&
      menu === "Drive" &&
      (pressed(12) || pressed(13))
    )
      moveMap(pressed(13) ? 1 : -1);
    buttons = down;
  }
  if (running) {
    if (keys.has("Equal") || keys.has("NumpadAdd") || pad?.buttons[12]?.pressed)
      zoom(Math.exp(dt * 1.45));
    if (
      keys.has("Minus") ||
      keys.has("NumpadSubtract") ||
      pad?.buttons[13]?.pressed
    )
      zoom(Math.exp(-dt * 1.45));
    let dx = walking ? Number(keys.has("KeyD")) - Number(keys.has("KeyA")) : 0,
      dy = walking ? Number(keys.has("KeyW")) - Number(keys.has("KeyS")) : 0;
    if (
      pad?.mapping === "standard" &&
      (pad.buttons[5]?.pressed || (carrying && !dx && !dy))
    ) {
      if (!useDriver() && cfg.cam !== 1) cfg.cam = 5;
      dx = Math.abs(pad.axes[2]) > 0.13 ? pad.axes[2] : 0;
      dy = Math.abs(pad.axes[3]) > 0.13 ? -pad.axes[3] : 0;
    }
    if (carrying) {
      operator.walking = true;
      operator.heading = Math.atan2(carrying.dx, carrying.dz);
      moveDriver(operator, w, { x: 1e4, z: 1e4 }, dy, dx, dt, false);
      s.x = operator.feet.x + carrying.dx * 1.08;
      s.z = operator.feet.z + carrying.dz * 1.08;
      s.height = operator.feet.y + 0.92;
      s.yaw = Math.atan2(-carrying.dx, -carrying.dz);
      hudUpdate();
      draw(dt, [0, 0, false]);
      requestAnimationFrame(loop);
      return;
    }
    moveDriver(operator, w, s, dy, dx, dt, cfg.timed);
    if (operator.walking) {
      stand.copy(operator.feet);
      stand.y += 1.66;
    }
    if (requireNeutral) {
      if (Math.abs(input[1]) < 0.1) requireNeutral = false;
      else {
        input[1] = 0;
        $("hint").hidden = false;
        $("hint").textContent = "Return throttle to neutral";
      }
    }
    if (lesson) {
      // Beginner throttle limit keeps the first turns within sight of the stand.
      input[1] = Math.min(0.31, input[1]);
      if (s.v > 4.3 && input[1] > 0) input[1] = 0;
    }
    acc += dt;
    while (acc >= 1 / 120) {
      step(
        s,
        w,
        cfg.boat,
        { ...tune(), immediate: cfg.immediate },
        input,
        1 / 120,
        cfg.timed,
      );
      s.person = {
        feet: operator.feet.toArray(),
        rise: operator.rise,
        phase: operator.phase,
        amount: operator.amount,
        right: operator.right,
        forward: operator.forward,
      };
      sample(s, input);
      if (!cfg.timed) coach();
      acc -= 1 / 120;
      if (s.finish) {
        finish();
        break;
      }
    }
    if (!requireNeutral && (now >= nextHud || snap)) {
      hudUpdate();
      nextHud = now + 32;
    }
  }
  if (lesson && running) {
    $("hint").hidden = true;
    lesson.update(
      s,
      pad,
      keys,
      input,
      operator,
      cfg.cam,
      cfg.zoom[cfg.cam],
      null,
    );
  }
  draw(dt, input);
  requestAnimationFrame(loop);
}
onresize();
load();
connect(defaultDevice());
show();
if (["brophy", "chapel", "ridge", "garage"].includes(shortcut)) visit(0);
else if (["willow", "keys", "campus-river", "skip"].includes(shortcut))
  restart();
else if (!localStorage.getItem("inCarGuide")) beginDrive();
requestAnimationFrame(loop);
