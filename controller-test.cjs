// Exercise the actual browser UI with a synthetic standard Gamepad. No driver
// installation, OS input, or changes to the user's Chrome profile.
const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({
    channel: "chrome",
    headless: true,
    args: ["--mute-audio", "--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 720 },
    });
    page.setDefaultTimeout(60000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 150));
    });
    await page.addInitScript(() => {
      const pad = {
        id: "Virtual Xbox test",
        index: 0,
        connected: true,
        mapping: "standard",
        axes: [0, 0, 0, 0],
        buttons: Array.from({ length: 17 }, () => ({
          pressed: false,
          value: 0,
        })),
      };
      let online = false;
      Object.defineProperty(navigator, "getGamepads", {
        value: () => (online ? [pad] : []),
      });
      window.inputTest = (type, i, v) => {
        if (type === "plug") {
          online = !!v;
          window.dispatchEvent(
            Object.assign(
              new Event(online ? "gamepadconnected" : "gamepaddisconnected"),
              { gamepad: pad },
            ),
          );
        } else if (type === "axis") pad.axes[i] = v;
        else pad.buttons[i] = { pressed: v > 0.5, value: v };
      };
    });
    const input = (...args) =>
      page.evaluate((a) => window.inputTest(...a), args);
    const contains = (id, s) =>
      page.waitForFunction(
        ([id, s]) => document.getElementById(id)?.textContent.includes(s),
        [id, s],
      );
    if (!process.argv[2])
      await page.route("https://slipstream.test/**", (route) => {
        const name =
          new URL(route.request().url()).pathname.slice(1) || "index.html";
        if (!/^[a-zA-Z0-9_.-]+$/.test(name) || name === "favicon.ico")
          return route.fulfill({ status: 204 });
        return route.fulfill({ path: require("path").resolve("docs", name) });
      });
    await page.goto(process.argv[2] || "https://slipstream.test/");
    // The start screen works from the controller alone.
    await page.waitForSelector("#startCar");
    await input("plug", 0, 1);
    await contains("ui", "Controller ready");
    await input("button", 15, 1);
    await page.waitForFunction(() => document.activeElement.id === "startBoat");
    await input("button", 15, 0);
    await page.click("#startSchool");
    await page.waitForSelector("#skipHelp");
    await page.waitForFunction(() => document.getElementById("loading").hidden);
    await input("axis", 0, 0.65);
    await contains("lesson", "RT");
    await input("axis", 0, 0);
    await page.click("#skipHelp");
    await contains("ui", "RT / LT");
    await input("button", 3, 1);
    await page.waitForFunction(
      () => document.getElementById("season")?.value === "spring",
    );
    await input("button", 3, 0);
    await page.selectOption("#venue", "5");
    await page.selectOption("#track", "3");
    assert.equal(await page.inputValue("#track"), "3");
    await page.click("#go");
    await contains("hint", "RT");
    await contains("hudKeys", "RB");
    assert(!/WASD|Shift|Esc/.test(await page.innerText("#hud")));
    await input("button", 7, 0.5);
    await page.waitForFunction(() =>
      /THR (3[5-9]|4[0-5])%/.test(
        document.getElementById("channels").innerText,
      ),
    );
    console.log("Half trigger", await page.innerText("#channels"));
    await input("button", 7, 1);
    await contains("channels", "THR 100%");
    await input("button", 7, 0);
    await input("button", 6, 1);
    await contains("channels", "THR -100%");
    await input("button", 6, 0);
    await contains("channels", "THR 0%");
    await input("button", 6, 1);
    await contains("channels", "R　THR");
    await input("button", 6, 0);
    await input("axis", 0, 0.7);
    await contains("channels", "STR 6");
    await input("button", 3, 1);
    await contains("cam", "Chase");
    await input("button", 3, 0);
    await input("plug", 0, 0);
    await contains("ui", "Paused");
    assert.equal(errors.length, 0, JSON.stringify(errors));
    console.log(
      "Chrome passed: hotplug, campus track, analog throttle, brake, reverse, steering, camera, pause on disconnect",
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
