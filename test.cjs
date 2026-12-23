const { _electron } = require("playwright-core"),
  assert = require("node:assert");
(async () => {
  let app = await _electron.launch({
    executablePath: process.env.BINARY || require("electron"),
    args: [
      ...(process.env.BINARY ? [] : ["docs"]),
      "--mute-audio",
      "--disable-gpu-vsync",
      "--disable-frame-rate-limit",
      "--test-only",
      "--user-data-dir=" + require("path").resolve("testdata" + Date.now()),
      "--disable-backgrounding-occluded-windows",
      "--disable-renderer-backgrounding",
    ],
  });
  try {
    let p = await app.firstWindow(),
      errors = [];
    p.setDefaultTimeout(70000);
    p.on("pageerror", (e) => {
      errors.push(e);
      console.log(e.message);
    });
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
      console.log(m.text().slice(0, 1000));
    });
    await app.evaluate(({ BrowserWindow }) =>
      BrowserWindow.getAllWindows()[0].webContents.setBackgroundThrottling(
        false,
      ),
    );
    await p.waitForSelector("#startCar");
    await p.click("#startSchool");
    await p.waitForSelector("#skipHelp");
    await p.waitForFunction(() => document.getElementById("loading").hidden);
    // Another window opening can steal focus and drop a held key. Press again.
    for (let i = 0; i < 20; i++) {
      await p.keyboard.up("w");
      await p.keyboard.down("w");
      const seen = await p
        .waitForFunction(() => document.getElementById("lesson").innerText.includes("W"), null, { timeout: 1500 })
        .catch(() => null);
      if (seen) break;
      assert(i < 19, "lesson sees the W key");
    }
    await p.keyboard.up("w");
    await p.click("#skipHelp");
    await p.click("#help");
    await p.click("#beginTour");
    for (let i = 0; i < 8; i++) await p.click("#guideNext");
    await p.waitForSelector("#vehicle.lessonFocus");
    await p.click("#skipHelp");
    await p.waitForSelector("#go");
    await p.waitForTimeout(1200);
    console.log(
      await p.evaluate(() => [
        navigator.getGamepads().map((p) => p?.id),
        document.querySelector("body>canvas").width,
        document.body.innerText,
      ]),
    );
    let click = (id) =>
      p.evaluate((id) => document.getElementById(id).click(), id);
    assert.equal(await p.inputValue("#venue"), "5");
    assert.equal(await p.inputValue("#track"), "4");
    await click("nextMap");
    assert.equal(await p.inputValue("#venue"), "7");
    await click("prevMap");
    assert.equal(await p.inputValue("#venue"), "5");
    await click("nextVehicle");
    assert.equal(await p.inputValue("#vehicle"), "car1");
    await click("prevVehicle");
    await p.selectOption("#venue", "5");
    assert.equal(await p.locator("#venue option[value='6']").count(), 0);
    await p.selectOption("#track", "4");
    await click("tour");
    assert(
      (await p.innerText(".panorama")).includes("Club loop") ||
        (await p.innerText(".panorama")).includes("CLUB LOOP"),
    );
    await click("runTour");
    await p.waitForFunction(() =>
      document.getElementById("course").textContent.includes("Dec 9"),
    );
    await click("pause");
    await click("exit");
    await p.selectOption("#track", "0");
    await p.selectOption("#venue", "9");
    for (let id of ["car0", "boat7", "boat8"]) {
      await p.selectOption("#vehicle", id);
      assert.equal(await p.inputValue("#venue"), "9");
      await click("go");
      await p.keyboard.down("w");
      await p.waitForFunction(
        () => Number(document.getElementById("speed").textContent) > 2,
      );
      await p.keyboard.up("w");
      console.log("Shared map", id, await p.innerText("#progress"));
      await click("pause");
      await click("exit");
    }
    await p.selectOption("#vehicle", "car0");
    await click("nextVehicle");
    assert((await p.innerText("#home")).includes("Rustler"));
    await click("prevVehicle");
    await p.selectOption("#venue", "10");
    await click("go");
    await p.keyboard.down("Shift");
    await p.keyboard.down("w");
    await p.waitForFunction(
      () =>
        parseFloat(
          document.getElementById("cam").innerText.split("　").at(-1),
        ) < 1.1,
    );
    await p.keyboard.up("w");
    await p.keyboard.up("Shift");
    await p.keyboard.press("e");
    await p.waitForFunction(() =>
      document.getElementById("hint").textContent.includes("Set down"),
    );
    await p.keyboard.press("e");
    await p.waitForFunction(
      () => !document.getElementById("hint").textContent.includes("Set down"),
    );
    console.log("Vehicle carry and set down passed");
    await click("pause");
    await click("exit");
    for (let i of [5, 6, 7, 8]) {
      await p.selectOption("#venue", String(i === 6 ? 5 : i));
      if (i === 6) await p.selectOption("#track", "5");
      await click("tour");
      assert(await p.locator(".panorama").isVisible());
      await click("next");
      await p.keyboard.press("ArrowLeft");
      await click("returnMap");
      await p.waitForFunction(
        () => document.querySelector("body>canvas").width > 0,
      );
      await click("go");

      if (i === 5) {
        await p.waitForFunction(() =>
          document
            .getElementById("cam")
            .textContent.includes("First person · Stand"),
        );
        const start = await p.innerText("#cam");
        await p.keyboard.down("Shift");
        await p.keyboard.down("w");
        await p.waitForFunction(
          (start) => document.getElementById("cam").innerText !== start,
          start,
        );
        await p.waitForFunction(() =>
          document.getElementById("hint").textContent.includes("Walking"),
        );
        console.log("Walk", start, await p.innerText("#cam"));
        await p.keyboard.up("Shift");
        await p.waitForTimeout(380);
        assert.equal(+(await p.innerText("#speed")), 0);
        await p.keyboard.up("w");
        await p.keyboard.press("h");
        await p.waitForFunction(
          (start) => document.getElementById("cam").innerText === start,
          start,
        );
        await p.keyboard.press("o");
        await p.waitForFunction(() =>
          document.getElementById("cam").textContent.includes("Third person"),
        );
        await p.keyboard.press("o");
        await p.waitForFunction(() =>
          document.getElementById("cam").textContent.includes("First person"),
        );
      }
      await p.keyboard.down("w");
      await p.waitForFunction(
        () => Number(document.getElementById("speed").textContent) > 5,
      );
      await p.keyboard.up("w");
      console.log(await p.innerText("#course"), await p.innerText("#progress"));
      assert((await p.innerText("#progress")).includes("%"));
      if (i === 5) {
        await p.keyboard.press("g");
        await p.waitForFunction(() =>
          document.getElementById("course").textContent.includes("Garden"),
        );
      }
      await click("pause");
      await click("exit");
    }
    await p.selectOption("#vehicle", "sim010");
    await click("cell3");
    await p.selectOption("#venue", "0");
    await click("Radio");
    await p.evaluate(() => {
      let pad = {
        index: 0,
        mapping: "",
        id: "Test Radio",
        axes: [0, 0, 0, 0],
        buttons: [],
      };
      navigator.getGamepads = () => [pad];
      window.pad = pad;
      window.dispatchEvent(
        Object.assign(new Event("gamepadconnected"), { gamepad: pad }),
      );
    });
    await click("Radio");
    await p.selectOption("#dev", "0");
    await click("capture");
    await click("capture");
    for (let axes of [
      [0, 0, -0.9, 0],
      [0, 0, 0.95, 0],
      [0.85, 0, 0, 0],
      [-0.9, 0, 0, 0],
    ]) {
      await p.evaluate((a) => (window.pad.axes = a), axes);
      await click("capture");
    }
    await click("capture");
    await p.waitForFunction(() => document.getElementById("out1").textContent);
    console.log("reverse", await p.innerText("#out1"));
    assert.equal(await p.innerText("#out1"), "-100%");
    await p.evaluate(() => (window.pad.axes = [0.85, 0, -0.9, 0]));
    await p.waitForFunction(
      () => document.getElementById("out0").textContent === "100%",
    );
    assert.equal(await p.innerText("#out0"), "100%");
    assert.equal(await p.innerText("#out1"), "100%");
    await p.selectOption("#dev", "-1");
    await click("Garage");
    await click("stock");
    await p.evaluate(() => {
      const a = document.querySelector("#power");
      a.value = "65";
      a.dispatchEvent(new Event("input"));
    });
    await click("measure");
    const results = await p
      .locator("#compare tbody tr")
      .first()
      .locator("td")
      .allInnerTexts();
    assert(parseFloat(results[1]) > parseFloat(results[2]));
    await click("editSetup");
    await click("stock");
    await click("Settings");
    await click("cam0");
    await click("Drive");
    for (let b = 0; b < 2; b++) {
      await p.selectOption("#vehicle", b ? "boat0" : "sim010");
      for (let l = 0; l < 2; l++) {
        await p.selectOption("#venue", String(l));
        await click("go");
        await p.keyboard.press("v");
        await p.mouse.wheel(0, -170);
        await p.waitForFunction(
          () =>
            document.getElementById("cam").textContent.includes("Stand") ||
            document.getElementById("cam").textContent.includes("stand"),
        );
        await p.keyboard.press("0");
        await p.keyboard.down("w");
        await p.waitForFunction(
          () => +document.getElementById("speed").textContent > 7,
        );
        await p.keyboard.up("w");
        console.log(await p.innerText("#hud"));
        if (l === 0) {
          await click("pause");
          await click("review");
          await p.waitForFunction(() =>
            document.getElementById("status").textContent.includes("km/h"),
          );
          await click("view");
          await p.keyboard.press("ArrowLeft");
          await p.selectOption("#rate", "0.25");
          await click("return");
          await click("resume");
        }
        for (let k of ["c", "c", "c", "c", "r", "Escape"]) {
          await p.keyboard.press(k);
          await p.waitForTimeout(70);
        }
        await click("resume");
        await click("pause");
        await click("exit");
      }
    }

    for (let i of [1, 2, 3, 4, 5, 6, 0]) {
      await p.selectOption("#vehicle", i === 6 ? "sim310" : "boat" + i);
      assert.equal(await p.isChecked("#assist"), [3, 4, 5].includes(i));
      assert.equal(await p.locator(".packRow button").count(), i === 6 ? 2 : 1);
      await p.waitForTimeout(120);
    }
    await click("Garage");
    await click("measure");
    assert.equal(await p.locator("#compare tbody tr").count(), 7);
    await click("editSetup");
    await click("Drive");
    await click("assist");
    await click("go");
    await p.keyboard.press("t");
    await p.waitForFunction(() =>
      document.getElementById("hint").textContent.includes("Self-righting"),
    );
    await p.waitForFunction(() => document.getElementById("hint").hidden);
    await click("pause");
    await click("exit");
    assert(await p.isChecked("#assist"));

    await p.selectOption("#vehicle", "car0");
    assert((await p.innerText("#home")).includes("MT14R"));
    for (let n of [2, 3, 4]) {
      await p.selectOption("#venue", String(n));
      await click("go");
      await p.keyboard.down("s");
      await p.waitForFunction(() =>
        document.getElementById("channels").textContent.includes("Brake"),
      );
      assert.equal(+(await p.innerText("#speed")), 0);
      await p.keyboard.up("s");
      await p.keyboard.down("s");
      await p.waitForFunction(
        () =>
          document.getElementById("channels").textContent.startsWith("R　") ||
          document.getElementById("channels").textContent.includes("LOW R"),
      );
      await p.keyboard.up("s");
      await click("pause");
      await click("exit");
    }
    await click("Settings");
    await p.selectOption("#esc", "1");
    await click("Drive");
    await p.selectOption("#vehicle", "car4");
    await click("go");
    await p.keyboard.down("s");
    await p.waitForFunction(() =>
      document.getElementById("channels").textContent.includes("LOW R"),
    );
    await p.keyboard.up("s");
    assert.equal(errors.length, 0);
    console.log("passed");
  } finally {
    await app.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
