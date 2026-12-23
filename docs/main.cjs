const { app, BrowserWindow, Menu, ipcMain } = require("electron");
const os = require("node:os"),
  path = require("node:path");
// Hosting a race opens a port on this computer, only while someone hosts.
let race;
const local = process.env.SLIP_RACE_LOCAL === "1";
function address() {
  if (local) return "127.0.0.1";
  const list = Object.entries(os.networkInterfaces()).flatMap(([name, a]) =>
    a.filter((x) => x.family === "IPv4" && !x.internal && /^(10|192\.168|172\.(1[6-9]|2\d|3[01]))\./.test(x.address)).map((x) => [name, x.address]),
  );
  const real = list.filter(([n]) => !/vEthernet|virtual|vmware|docker|wsl/i.test(n));
  return (real.find(([n]) => /wi-?fi|ethernet|wlan|^en/i.test(n)) || real[0] || list[0])?.[1];
}
ipcMain.handle("race-host", async () => {
  try {
    const ip = address();
    if (!ip) return { error: "This computer isn't on a network." };
    race ??= await require("./race-server.cjs").raceServer({ host: local ? "127.0.0.1" : "0.0.0.0", port: +(process.env.SLIP_RACE_PORT || 47800), single: true });
    return { ip, port: race.port };
  } catch (e) {
    return { error: e.code === "EADDRINUSE" ? "Another copy on this computer is already hosting." : "Couldn't start the race." };
  }
});
ipcMain.handle("race-stop", async () => {
  const r = race;
  race = null;
  await r?.close();
});
// Development copies keep their own settings and lap records.
app.setName(/-dev/.test(require("./package.json").version) ? "Slipstream RC Dev" : "Slipstream RC");
app.commandLine.appendSwitch("force_high_performance_gpu");
app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  let w = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 900,
    minHeight: 600,
    backgroundColor: "#121920",
    show: false,
    webPreferences: {
      backgroundThrottling: !process.argv.includes("--test-only"),
      sandbox: true,
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  w.webContents.setWindowOpenHandler(({ url }) => {
    if (
      /^https:\/\/www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}(&t=[0-9]+s)?$/.test(
        url,
      )
    )
      require("electron").shell.openExternal(url);
    return { action: "deny" };
  });
  w.webContents.on("will-navigate", (e) => e.preventDefault());
  w.webContents.on("before-input-event", (e, k) => {
    if (k.key === "F11" && k.type === "keyDown")
      w.setFullScreen(!w.isFullScreen());
  });
  w.loadFile("index.html", process.env.SLIP_QUERY ? { search: process.env.SLIP_QUERY } : {});
  w.once("ready-to-show", () => {
    if (!process.argv.includes("--test-only")) {
      w.maximize();
      w.show();
    }
  });
});
app.on("window-all-closed", () => app.quit());
