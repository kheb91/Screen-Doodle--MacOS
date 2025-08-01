"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
// Expose APIs to renderer process
electron_1.contextBridge.exposeInMainWorld('electronAPI', {
    // Add any APIs you need to communicate between main and renderer
    platform: process.platform,
    isElectron: true
});
