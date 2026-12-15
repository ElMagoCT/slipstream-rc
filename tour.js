import { meetingViews } from "./meeting";
import { elevation } from "./sites";
export const views = {
  5: [
    ["Front lawn", [-87, 23, 20], [3, 8, -3]],
    ["Palm walk", [-60, 1.5, 2], [-1, 5, 0]],
    ["Chapel arcade", [-16, 2.4, -3], [12, 8, -6]],
    ["Garden fountain", [6.6, 1.38, 7.7], [14, 3, -6]],
    ["South parking", [-44, 8, 69], [-15, 3, 19]],
  ],
  6: [
    ["Chapel garden", [5, 4, 21], [13, 4, -4]],
    ["Belfry", [3, 2.5, 16], [23, 18, -18]],
    ["Fountain", [16, 1.48, 7], [4, 2, -5]],
    ["Arcade", [0, 1.42, 19], [0, 2.44, -14]],
    ["Front lawn", [7, 3.7, 0], [-58, 1.8, 2]],
  ],
  7: [
    ["Ridge panorama", [-121, 73, 123], [7, 8, -2]],
    ["Long climb", [-2, 8, 32], [50, 1, 14]],
    ["North switchback", [87, 16, -77], [25, 0, -70]],
  ],
  8: [
    ["Lower bays", [-35, 2.4, 14], [-9, 1.2, 15]],
    ["Up ramp", [-6, 1.7, 16], [24, 1.1, 16]],
    ["Top deck", [30, 1.65, -14], [10, 1.1, -16]],
  ],
};
export function courseView(layout, i, eye, look, elapsed, meeting = false) {
  let [, from, to] = (meeting ? meetingViews : views[layout])[i];
  eye.set(...from);
  look.set(...to);
  if (layout >= 7) {
    eye.y += elevation(layout, eye.x, eye.z);
    look.y += elevation(layout, look.x, look.z);
  }
  eye.z += Math.sin(elapsed * 0.32) * 0.26;
  return layout === 6 && i === 1 ? 63 : layout === 5 && i === 0 ? 54 : 61;
}
