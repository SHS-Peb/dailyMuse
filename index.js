const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 600,
    height: 850,
    resizable: false,
    frame: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  win.loadFile('renderer/index.html');
}

app.whenReady().then(() => {
  createWindow();

  ipcMain.handle('load-songs', async () => {
    const songsFile = path.join(app.getPath('userData'), 'songs.json');
    if (!fs.existsSync(songsFile)) return {};
    return JSON.parse(fs.readFileSync(songsFile));
  });

  ipcMain.on('save-songs', (event, songs) => {
    const songsFile = path.join(app.getPath('userData'), 'songs.json');
    fs.writeFileSync(songsFile, JSON.stringify(songs, null, 2));
  });

  // Listen for minimize and close events from renderer
  ipcMain.on('window-minimize', () => {
    if (win) win.minimize();
  });

  ipcMain.on('window-close', () => {
    if (win) win.close();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
