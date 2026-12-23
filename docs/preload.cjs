const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("slipHost", {
  start: () => ipcRenderer.invoke("race-host"),
  stop: () => ipcRenderer.invoke("race-stop"),
});
