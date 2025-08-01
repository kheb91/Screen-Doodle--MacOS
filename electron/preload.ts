import { contextBridge } from 'electron';

// Expose APIs to renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  // Add any APIs you need to communicate between main and renderer
  platform: process.platform,
  isElectron: true
});
