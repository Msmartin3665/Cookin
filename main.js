const { app, BrowserWindow } = require('electron');
function createWindow() {
  const win = new BrowserWindow({ width: 1200, height: 800, title: 'Burger Chaos', backgroundColor:'#111827',
    webPreferences: { contextIsolation: true, sandbox: true } });
  win.loadFile('src/index.html');
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
