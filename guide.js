const rows = [
  ["Vehicle", "‹ / › on home", "LB / RB on home"],
  ["Track", "Track menu", "D-pad ← / → on home"],
  ["Start / pause", "Enter / Esc", "Menu"],
  ["Accelerate", "W or ↑", "RT"],
  ["Steer", "A / D or ← / →", "Left stick"],
  ["Brake / reverse", "S or ↓", "LT"],
  ["Handbrake", "Space", "A"],
  ["Crawl range", "L", "LB"],
  ["Fine throttle", "Hold Q", "Partial RT"],
  ["Pick up / set down", "E near vehicle", "Press right stick"],
  ["Walk", "Shift + WASD", "RB + right stick"],
  ["Return to stand", "H", "View"],
  ["Cycle view", "C", "Y"],
  ["Zoom", "Scroll or + / −", "D-pad ↑ / ↓"],
  ["Recover / restart", "F / R", "B / X"],
  ["Switch campus", "G in free drive", "D-pad →"],
  ["Shoulder / eyes", "O", "Cycle with Y"],
  ["Reset zoom", "0", "—"],
  ["Move viewpoint", "V", "—"],
  ["Rock trail", "P in free drive", "—"],
  ["Capsize drill", "T in free drive", "—"],
  ["Replay", "Pause → Replay", "—"],
  ["Replay controls", "Space · ← → · C · Esc", "—"],
];
export function help(step, pad) {
  return (
    '<div class="guideTabs"><button id="beginTour">Driving school</button><button id="allControls">Controls</button><button id="doneHelp" aria-label="Close guide">×</button></div><h2>Controls</h2><p>Press a controller button while the game is focused. Open Radio to check or map its channels. In free drive, walk close to a stopped vehicle to carry it.</p><div class="mapping">' +
    rows
      .map(
        (r) =>
          "<div><span>" + r[0] + "</span><b>" + r[pad ? 2 : 1] + "</b></div>",
      )
      .join("") +
    '</div><button id="otherInput">' +
    (pad ? "Keyboard" : "Xbox controller") +
    "</button>"
  );
}
