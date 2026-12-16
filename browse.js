import { photo, studio, stockPaint } from "./studio";
import { models } from "./catalog";
import { resolveSeason } from "./seasons";

const layer = document.createElement("div");
layer.id = "selectionScene";
layer.hidden = true;
layer.setAttribute("aria-hidden", "true");
layer.innerHTML =
  '<div class="venuePhoto"></div><div class="vehicleStand"><img alt="" decoding="async"><canvas hidden></canvas></div>';
document.getElementById("ui").before(layer);
const backdrop = layer.firstElementChild,
  stand = layer.lastElementChild,
  picture = stand.firstElementChild,
  output = stand.lastElementChild;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let viewer,
  paintFrame = 0,
  lastMap,
  lastModel,
  custom,
  angle = 0;
const shots = new Map(),
  paintCache = new Map();
function warm(src) {
  if (!src || shots.has(src)) return;
  const img = new Image();
  img.decoding = "async";
  img.src = src;
  shots.set(src, img);
  if (shots.size > 6) shots.delete(shots.keys().next().value);
}
function appear(node, direction) {
  if (reduced.matches) return;
  node.getAnimations().forEach((a) => a.cancel());
  node.animate(
    [
      { opacity: 0.5, translate: direction * 16 + "px 0" },
      { opacity: 1, translate: "0 0" },
    ],
    { duration: 135, easing: "ease-out" },
  );
}
function paint() {
  paintFrame = 0;
  if (!custom || layer.hidden) return;
  viewer ??= studio(704);
  const { m, p, color } = custom,
    key = m.id + color;
  let src = angle === 0 && paintCache.get(key);
  if (!src) src = viewer.render(m, p, color, angle);
  if (output.width !== src.width) {
    output.width = src.width;
    output.height = src.height;
  }
  const ctx = output.getContext("2d");
  ctx.clearRect(0, 0, src.width, src.height);
  ctx.drawImage(src, 0, 0);
  if (!angle && !paintCache.has(key)) {
    const copy = document.createElement("canvas");
    copy.width = src.width;
    copy.height = src.height;
    copy.getContext("2d").drawImage(output, 0, 0);
    paintCache.set(key, copy);
    if (paintCache.size > 5) paintCache.delete(paintCache.keys().next().value);
  }
  picture.hidden = true;
  output.hidden = false;
}
export function rotatePreview(a) {
  angle = a;
  if (custom && !paintFrame) paintFrame = requestAnimationFrame(paint);
}
export function hidePreview() {
  layer.hidden = true;
  if (paintFrame) cancelAnimationFrame(paintFrame);
  paintFrame = 0;
  custom = null;
}
export function displayPreview(layout, m, p, color, season, garage, orbit) {
  const index = models.indexOf(m);
  const map = layout === 6 ? 5 : layout;
  const src = photo(m, color);
  layer.hidden = false;
  layer.dataset.season = resolveSeason(season);
  layer.classList.toggle("editing", garage);
  if (map !== lastMap) {
    backdrop.style.backgroundImage = "url(venue" + map + ".webp)";
    appear(backdrop, lastMap > map ? -1 : 1);
    lastMap = map;
  }
  if (lastModel !== index) {
    appear(stand, index < lastModel ? -1 : 1);
    lastModel = index;
    for (const d of [-1, 1]) {
      const neighbor = models[(index + d + models.length) % models.length];
      warm(photo(neighbor, stockPaint(neighbor)));
    }
  }
  if (!garage && src) {
    if (picture.getAttribute("src") !== src) picture.src = src;
    picture.hidden = false;
    output.hidden = true;
    custom = null;
  } else {
    const nextAngle = garage ? orbit : 0;
    if (
      custom?.m === m &&
      custom.color === color &&
      angle === nextAngle &&
      !output.hidden
    )
      return;
    custom = { m, p, color };
    rotatePreview(nextAngle);
  }
}
