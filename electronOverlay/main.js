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

  overlayServer.post('/overlay_input', async (req, res) => {
    const { text } = req.body;

    try {
      // Send this input to your Flask backend
      const response = await fetch("http://127.0.0.1:5000/api/receiveFromOverlay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
      });

      const data = await response.json();
      res.json(data); // send Flask response back to overlay.html
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Failed to send input to backend" });
    }
  });

  overlayServer.listen(5001, () => console.log('Overlay server running on port 5001'));
});
