const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict"),
  path = require("node:path");
(async () => {
  const browser = await chromium.launch({
    channel: "chrome",
    headless: true,
    args: ["--mute-audio", "--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"],
  });
  try {
    const p = await browser.newPage({ viewport: { width: 1280, height: 720 } }),
      errors = [],
      textures = [];
    p.on("pageerror", (e) => {
      errors.push(e.message);
      console.error(e.message);
    });
    p.on("request", (r) => {
      if (r.url().endsWith(".jpg")) textures.push(r.url());
    });
    await p.addInitScript(() => {
      localStorage.inCarGuide = "yes";
      window.draws = 0;
      const gl = WebGL2RenderingContext.prototype;
      for (const k of [
        "drawElements",
        "drawArrays",
        "drawElementsInstanced",
        "drawArraysInstanced",
      ]) {
        const fn = gl[k];
        gl[k] = function (...args) {
          window.draws++;
          return fn.apply(this, args);
        };
      }
    });
    if (!process.argv[2])
      await p.route("https://sim.test/**", (r) => {
        const file = new URL(r.request().url()).pathname.slice(1);
        return /^[a-z0-9_.-]+$/i.test(file) && file !== "favicon.ico"
          ? r.fulfill({ path: path.resolve("docs", file) })
          : r.fulfill({ status: 204 });
      });
    await p.goto(process.argv[2] || "https://sim.test/index.html");
    await p.waitForSelector("#go");
    const results = await p.evaluate(async () => {
      const times = [];
      for (const [id, value] of [
        ["nextVehicle"],
        ["nextVehicle"],
        ["track", "2"],
        ["venue", "7"],
        ["venue", "4"],
        ["vehicle", "boat7"],
        ["venue", "5"],
        ["season", "autumn"],
        ["vehicle", "car0"],
        ["track", "4"],
      ]) {
        const el = document.getElementById(id),
          t = performance.now();
        if (value) {
          el.value = value;
          el.dispatchEvent(new Event("change"));
        } else el.click();
        times.push(+(performance.now() - t).toFixed(1));
        await new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        );
      }
      const img = document.querySelector(".vehicleStand img"),
        n = document.querySelector("#vehicle").options.length;
      for (let i = 0; i < n; i++) {
        document.getElementById("nextVehicle").click();
        await img.decode();
        if (!img.naturalWidth || img.hidden)
          throw Error("Missing preview " + i);
      }
      return { times, vehicles: n, draws };
    });
    console.log(results);
    assert.equal(results.draws, 0);
    assert.deepEqual(textures, []);
    await p.click("#Garage");
    await p.click('[data-paint="#99ef26"]');
    await p.waitForSelector(".vehicleStand canvas:visible");
    await p.mouse.move(941, 327);
    await p.mouse.down();
    await p.mouse.move(851, 322, { steps: 4 });
    await p.mouse.up();
    await p.click("#Drive");
    await p.waitForSelector(".vehicleStand canvas:visible");
    assert.ok(await p.evaluate(() => draws > 0));
    assert.deepEqual(textures, []);
    await p.selectOption("#vehicle", "boat7");
    await p.selectOption("#venue", "9");
    await p.click("#go");
    await p.waitForSelector("#hud:visible");
    await p.keyboard.down("w");
    await p.waitForFunction(
      () => Number(document.getElementById("speed").innerText) > 1,
    );
    await p.keyboard.up("w");
    assert.match(await p.innerText("#course"), /willow/i);
    await p.click("#pause");
    await p.click("#exit");
    await p.waitForSelector("#selectionScene:visible");
    await p.selectOption("#vehicle", "car0");
    await p.selectOption("#venue", "5");
    await p.click("#tour");
    await p.waitForSelector("#runTour");
    await p.click("#runTour");
    await p.waitForSelector("#hud:visible");
    assert.match(await p.innerText("#course"), /dec 9/i);
    assert.deepEqual(errors, []);
    console.log(
      "Static browsing, custom paint, launch, course change, Explore and drive passed.",
    );
  } finally {
    await browser.close();
  }
})();
