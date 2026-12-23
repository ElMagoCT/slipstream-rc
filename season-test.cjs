// Run from the repo after bundling. Serve only the sim's own assets.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const path = require("node:path");
(async () => {
  const browser = await chromium.launch({
    channel: "chrome",
    headless: true,
    args: ["--mute-audio", "--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"],
  });
  try {
    const p = await browser.newPage({ viewport: { width: 1160, height: 720 } });
    const errors = [];
    p.on("pageerror", (e) => {
      errors.push(e.message);
      console.log(e.message);
    });
    p.on("console", (m) => {
      if (m.type() === "error") {
        errors.push(m.text().slice(0, 320));
        console.warn(errors.at(-1));
      }
    });
    await p.addInitScript(() => (localStorage.inCarGuide = "yes"));
    await p.route("https://season.test/**", (r) => {
      const file = new URL(r.request().url()).pathname.slice(1);
      return /^[a-z0-9_.-]+$/i.test(file) && file !== "favicon.ico"
        ? r.fulfill({ path: path.resolve("docs", file) })
        : r.fulfill({ status: 204 });
    });
    await p.goto("https://season.test/index.html");
    await p.waitForSelector("#season");
    const expected = await p.evaluate(
      () =>
        ["winter", "spring", "summer", "autumn"][
          Math.floor(((new Date().getMonth() + 1) % 12) / 3)
        ],
    );
    assert.ok(
      (await p.innerText("#season option[value=auto]"))
        .toLowerCase()
        .includes(expected),
    );
    assert.equal(await p.inputValue("#season"), "auto");
    await p.keyboard.press("y");
    assert.equal(await p.inputValue("#season"), "spring");
    await p.reload();
    await p.waitForSelector("#season");
    assert.equal(await p.inputValue("#season"), "spring");
    if (process.env.SHOTS)
      await p.screenshot({ path: process.env.SHOTS + "/menu34.jpg" });
    for (const i of [5, 0, 4, 7, 8, 1, 2, 3, 9, 10]) {
      await p.selectOption("#venue", String(i));
      await p.selectOption(
        "#vehicle",
        [1, 3, 9, 10].includes(i) ? "boat7" : "car0",
      );
      const track = await p.inputValue("#track");
      for (const season of [
        "spring",
        "summer",
        "autumn",
        "winter",
        "original",
      ]) {
        await p.selectOption("#season", season);
        await p.evaluate(
          () =>
            new Promise((resolve) =>
              requestAnimationFrame(() =>
                requestAnimationFrame(() => resolve(true)),
              ),
            ),
        );
        assert.equal(await p.inputValue("#season"), season);
        assert.equal(await p.inputValue("#track"), track);
        assert.equal(
          await p.inputValue("#vehicle"),
          [1, 3, 9, 10].includes(i) ? "boat7" : "car0",
        );
        assert.equal(await p.inputValue("#venue"), String(i));
        assert.deepEqual(errors, []);
      }
      console.log("Passed all five scenery choices", i);
    }
  } finally {
    await browser.close();
  }
})();
