const { app, BrowserWindow, ipcMain } = require("electron");
const fs = require("node:fs/promises");
const path = require("node:path");

const SAVE_FILE = "leafbound-save.json";
const SAVE_DIR = "saves";

function getSaveDir() {
  return path.join(app.getPath("userData"), SAVE_DIR);
}

function getSavePath() {
  return path.join(getSaveDir(), SAVE_FILE);
}

function getLegacySavePath() {
  return path.join(app.getAppPath(), SAVE_DIR, SAVE_FILE);
}

async function ensureSaveDir() {
  await fs.mkdir(getSaveDir(), { recursive: true });
}

async function loadSaveFile() {
  try {
    const raw = await fs.readFile(getSavePath(), "utf8");
    return JSON.parse(raw);
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }
  }

  try {
    const raw = await fs.readFile(getLegacySavePath(), "utf8");
    return JSON.parse(raw);
  } catch (error) {
    if (error.code === "ENOENT") {
      return null;
    }
    throw error;
  }
}

async function writeSaveFile(payload) {
  await ensureSaveDir();
  await fs.writeFile(getSavePath(), JSON.stringify(payload, null, 2), "utf8");
  return { ok: true, path: getSavePath() };
}

async function resetSaveFile() {
  const targets = [getSavePath(), getLegacySavePath()];
  await Promise.all(targets.map(async (target) => {
    try {
      await fs.unlink(target);
    } catch (error) {
      if (error.code !== "ENOENT") {
        throw error;
      }
    }
  }));
  return { ok: true };
}

function createWindow() {
  const window = new BrowserWindow({
    width: 1500,
    height: 980,
    minWidth: 1180,
    minHeight: 760,
    backgroundColor: "#101913",
    title: "Leafbound",
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });

  window.loadFile(path.join(__dirname, "src", "index.html"));
}

app.whenReady().then(() => {
  ipcMain.handle("leafbound:load", async () => ({
    save: await loadSaveFile(),
    path: getSavePath()
  }));
  ipcMain.handle("leafbound:save", async (_event, payload) => writeSaveFile(payload));
  ipcMain.handle("leafbound:reset", async () => resetSaveFile());
  ipcMain.handle("leafbound:path", async () => ({ path: getSavePath() }));

  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
