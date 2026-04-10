const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("leafboundApi", {
  loadSave: () => ipcRenderer.invoke("leafbound:load"),
  saveGame: (payload) => ipcRenderer.invoke("leafbound:save", payload),
  resetSave: () => ipcRenderer.invoke("leafbound:reset"),
  getSavePath: () => ipcRenderer.invoke("leafbound:path")
});
