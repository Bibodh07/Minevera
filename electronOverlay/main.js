const { app, BrowserWindow, ipcMain } = require('electron');
const express = require('express');
const bodyParser = require('body-parser');

let overlayWindow;

function createWindow() {
  overlayWindow = new BrowserWindow({
    width: 400,
    height: 200,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  overlayWindow.loadFile('overlay.html');
}

app.whenReady().then(() => {
  createWindow();

  // Express server to receive data from Flask
  const overlayServer = express();
  overlayServer.use(bodyParser.json());

  overlayServer.post('/update_overlay', (req, res) => {
    overlayWindow.webContents.send('update', req.body);
    res.json({ status: 'ok' });
  });

  overlayServer.listen(5001, () => console.log('Overlay server running on port 5001'));
});
