const { app, BrowserWindow, Menu } = require("electron");
app.setName("Slipstream RC");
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
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  w.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  w.webContents.on("will-navigate", (e) => e.preventDefault());
  w.webContents.on("before-input-event", (e, k) => {
    if (k.key === "F11" && k.type === "keyDown")
      w.setFullScreen(!w.isFullScreen());
  });
  w.loadFile("index.html");
  w.once("ready-to-show", () => {
    if (!process.argv.includes("--test-only")) {
      w.maximize();
      w.show();
    }
  });
});
app.on("window-all-closed", () => app.quit());
