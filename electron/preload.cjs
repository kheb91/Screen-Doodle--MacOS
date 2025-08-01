const { contextBridge, ipcRenderer } = require('electron');

// Expose APIs to renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  // Add any APIs you need to communicate between main and renderer
  platform: process.platform,
  isElectron: true,
  setClickThrough: (clickThrough) => {
    ipcRenderer.send('set-click-through', clickThrough);
  },
  onToggleDrawing: (callback) => {
    ipcRenderer.on('toggle-drawing', callback);
  }
});
