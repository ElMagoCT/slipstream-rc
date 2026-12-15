// Lessons watch real inputs and rendered state. No scripted vehicle motion.
const hint = document.createElement("aside");
hint.id = "lesson";
hint.hidden = true;
document.body.append(hint);
export function instructor(done) {
  let i = 0,
    mode = "",
    prev = "",
    lastWalk = null;
  function card(title, buttons, description, target) {
    const id = i + ":" + mode + ":" + title;
    if (prev === id) return;
    prev = id;
    const el = document.querySelector(target);
    document.querySelector(".lessonFocus")?.classList.remove("lessonFocus");
    el?.classList.add("lessonFocus");
    hint.hidden = false;
    hint.innerHTML =
      '<div class="row between"><small>DRIVING SCHOOL　' +
      (i + 1) +
      ' / 8</small><button id="skipHelp">Skip</button></div><strong>' +
      title +
      '</strong><div class="keycaps">' +
      buttons
        .map(
          (s) =>
            '<kbd class="' +
            (mode === "pad" ? "padKey" : "") +
            '">' +
            s +
            "</kbd>",
        )
        .join("") +
      "</div><p>" +
      description +
      '</p><button id="guideNext">' +
      (i === 7 ? "Finish" : "Next →") +
      "</button>";
    document.getElementById("skipHelp").onclick = () => end(true);
    document.getElementById("guideNext").onclick = advance;
  }
  function end(skip) {
    hint.hidden = true;
    hint.replaceChildren();
    document.querySelector(".lessonFocus")?.classList.remove("lessonFocus");
    done(skip);
  }
  function advance() {
    if (i === 7) return end(false);
    i++;
    if (!mode) mode = "keys";
  }
  return {
    end,
    advance,
    update(s, pad, keys, input, person, camera, zoom, pressed) {
      const keyboard = [
        "KeyW",
        "KeyA",
        "KeyS",
        "KeyD",
        "ArrowUp",
        "ArrowLeft",
        "ArrowDown",
        "ArrowRight",
      ].some((k) => keys.has(k));
      const used =
        pad &&
        (pad.buttons.some((b) => b.pressed) ||
          Math.abs(input[0]) > 0.15 ||
          Math.abs(input[1]) > 0.12);
      if (
        (!mode || (keyboard && mode !== "keys" && i === 1)) &&
        (keyboard || used)
      ) {
        mode = keyboard ? "keys" : pad.mapping === "standard" ? "pad" : "radio";
        i = 1;
      }
      if (mode !== "keys" && mode && !pad) {
        mode = "keys";
      }
      const xbox = mode === "pad",
        radio = mode === "radio";
      if (pressed?.(1)) {
        end(true);
        return;
      }
      if (pressed?.(3)) {
        advance();
        return;
      }
      if (i === 0) {
        card(
          "Choose your controls",
          ["W", "A", "S", "D"],
          "Press a driving key or connect a controller and move its stick or trigger.",
          "#channels",
        );
        return;
      }
      const pedal = xbox ? ["RT"] : radio ? ["Throttle"] : ["W"];
      const turn = xbox ? ["Left stick"] : radio ? ["Steering"] : ["A", "D"];
      const brake = xbox ? ["LT"] : radio ? ["Brake"] : ["S"];
      const walk = xbox ? ["RB", "Right stick"] : ["Shift", "W A S D"];
      const steps = [
        null,
        [
          "Ease into the throttle",
          pedal,
          "Watch your speed at the bottom left. Try a short burst.",
          "#speed",
          input[1] > 0.08 && s.v > 0.38,
        ],
        [
          "Make a turn",
          turn,
          "Steer while rolling. The map shows which way you’re pointing.",
          "#map",
          Math.abs(input[0]) > 0.16 && Math.abs(s.v) > 0.15,
        ],
        [
          "Slow to a stop",
          brake,
          "Brake until you stop. For reverse, release and press again.",
          "#channels",
          input[1] < -0.1 && Math.abs(s.v) < 0.35,
        ],
        [
          "Walk alongside",
          walk,
          radio
            ? "Use the keyboard to walk while the transmitter drives."
            : "Move sideways to get a clearer angle. Release to drive again.",
          "#cam",
          lastWalk && lastWalk.distanceTo(person.feet) > 0.22,
        ],
        [
          "Zoom in or out",
          xbox ? ["D-pad ↑ ↓"] : ["Scroll", "+", "−"],
          "Adjust the frame while the camera tracks your vehicle.",
          "#cam",
          zoom !== this.startZoom,
        ],
        [
          "Try chase view",
          xbox ? ["Y"] : ["C"],
          "Change cameras. The view name appears above your speed.",
          "#cam",
          camera !== this.startCamera,
        ],
        [
          "Return to the stand",
          xbox ? ["View"] : ["H"],
          "Return without moving your vehicle. Next, explore the home screen.",
          "#cam",
          camera === 5 && this.returned,
        ],
      ];
      if (i === 4 && !lastWalk) lastWalk = person.feet.clone();
      if (i === 5 && this.startZoom == null) {
        this.startZoom = zoom;
        steps[i][4] = false;
      }
      if (i === 6 && this.startCamera == null) {
        this.startCamera = camera;
        steps[i][4] = false;
      }
      const [title, buttons, desc, target, ok] = steps[i];
      card(
        title,
        buttons,
        desc + (xbox ? "  Menu advances. B skips." : ""),
        target,
      );
      if (ok) advance();
    },
  };
}

export function pointOut(onExit) {
  const steps = [
    [
      "vehicle",
      "Pick a ride",
      "Browse with the arrows or open the list. The scale comes with the model.",
    ],
    [
      "venue",
      "Find a spot",
      "Choose your environment. Willow Run has both water and land.",
    ],
    [
      "track",
      "Pick a line",
      "Try a shorter course or reverse the circuit. Your best laps stay separate.",
    ],
    [
      "Radio",
      "Check your inputs",
      "Open Radio to see live steering and throttle and calibrate a transmitter.",
    ],
    [
      "go",
      "Ready to drive",
      "Select Drive or Launch. Open ? any time to replay this tour.",
    ],
  ];
  let i = 0,
    focus;
  function end() {
    focus?.classList.remove("lessonFocus");
    hint.hidden = true;
    hint.replaceChildren();
    window.removeEventListener("resize", place);
    onExit();
  }
  function place() {
    if (!focus?.isConnected) {
      end();
      return;
    }
    let r = focus.getBoundingClientRect(),
      width = hint.offsetWidth,
      h = hint.offsetHeight;
    let x = Math.min(innerWidth - width - 12, r.right + 24);
    let y = Math.max(8, Math.min(innerHeight - h - 8, r.top - h * 0.42));
    if (x < r.right + 8 && x + width > r.left - 8)
      y =
        r.bottom + 12 + h < innerHeight
          ? r.bottom + 12
          : Math.max(6, r.top - h - 12);
    hint.style.left = Math.max(6, x) + "px";
    hint.style.top = y + "px";
  }
  function show() {
    focus?.classList.remove("lessonFocus");
    const [id, title, desc] = steps[i];
    focus = document.getElementById(id);
    if (!focus) return end();
    focus.scrollIntoView({ block: "nearest" });
    focus.classList.add("lessonFocus");
    hint.hidden = false;
    hint.innerHTML =
      '<div class="row between"><small>SETUP　' +
      (i + 1) +
      ' / 5</small><button id="skipHelp">Close</button></div><strong>' +
      title +
      "</strong><p>" +
      desc +
      '</p><button id="guideNext">' +
      (i === steps.length - 1 ? "Done" : "Next →") +
      "</button>";
    document.getElementById("skipHelp").onclick = end;
    document.getElementById("guideNext").onclick = advance;
    place();
  }
  function advance() {
    if (++i === steps.length) end();
    else show();
  }
  window.addEventListener("resize", place);
  show();
  return { end, advance };
}
export function clearGuidePosition() {
  hint.style.left = hint.style.top = "";
}
