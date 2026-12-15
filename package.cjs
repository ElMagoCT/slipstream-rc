const fs = require("node:fs"),
  path = require("node:path");
const out = path.resolve(process.argv[2] || "dist/Slipstream RC");
fs.mkdirSync(out, { recursive: true });
const runtime = path.dirname(require("electron"));
for (let name of fs.readdirSync(runtime)) {
  if (name === "resources") continue;
  fs.cpSync(
    path.join(runtime, name),
    path.join(out, name === "electron.exe" ? "Slipstream RC.exe" : name),
    { recursive: true },
  );
}
fs.cpSync("docs", path.join(out, "resources/app"), {
  recursive: true,
  filter: (p) => !p.endsWith("check.js"),
});

