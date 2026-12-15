const lessons = [
  [
    "Pick your ride",
    "Use the arrows to browse the garage. Each vehicle has its own size and battery. Start on the lower pack for easier throttle control.",
    "Choose a map and a track. Free drive lets you explore. Time trial runs through numbered gates.",
  ],
  [
    "Drive out and back",
    "Start slowly and make a wide turn. Steer from the vehicle’s point of view, especially when it is coming toward you.",
    "Brake to a stop. Release the brake, then press again for reverse. Boats can reverse directly.",
  ],
  [
    "Read the ground",
    "The stand follows your vehicle and adjusts zoom. Walk sideways if a hill blocks your view.",
    "On the rock trail, use low range and ease off when the tires spin. Aim one front tire at the ledge before the other.",
  ],
];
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
  const listing = step === 3;
  const intro = pad
    ? [
        "LB / RB browses vehicles. Menu starts the run.",
        "Use RT to accelerate, LT to brake and the left stick to steer.",
        "LB changes range. RB + right stick walks. View returns to the stand.",
      ]
    : [
        "Select a vehicle, then choose Drive or Launch.",
        "Use W to accelerate, S to brake and A / D to steer.",
        "L changes range. Shift + WASD walks. H returns to the stand.",
      ];
  return (
    '<div class="guideTabs"><button id="beginTour">Quick tour</button><button id="allControls">Controls</button><button id="doneHelp" aria-label="Close guide">×</button></div>' +
    (listing
      ? '<h2>Controls</h2><p>In Chrome, press a controller button with the game focused. Open Radio to check the meters or map a USB transmitter.</p><div class="mapping">' +
        rows
          .map(
            (r) =>
              "<div><span>" +
              r[0] +
              "</span><b>" +
              r[pad ? 2 : 1] +
              "</b></div>",
          )
          .join("") +
        '</div><button id="otherInput">' +
        (pad ? "Keyboard" : "Xbox controller") +
        "</button>"
      : "<small>FIRST RUN　 /　 0" +
        (step + 1) +
        " OF 03</small><h2>" +
        lessons[step][0] +
        "</h2><p>" +
        lessons[step][1] +
        "</p><p>" +
        lessons[step][2] +
        '</p><p class="guideKey">' +
        intro[step] +
        '</p><div class="row"><button id="skipHelp">' +
        (pad ? "B　Skip" : "Skip") +
        '</button><button id="guideNext" class="cta">' +
        (pad ? "A　" : "") +
        (step === 2 ? "Choose vehicle" : "Next　→") +
        "</button></div>")
  );
}
