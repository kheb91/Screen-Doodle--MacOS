import { app, BrowserWindow, screen, globalShortcut, Menu } from 'electron';
import * as path from 'path';

let mainWindow: BrowserWindow | null = null;
let isOverlayVisible = false;

const createOverlayWindow = () => {
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width, height } = primaryDisplay.workAreaSize;

  mainWindow = new BrowserWindow({
    width: width,
    height: height,
    x: 0,
    y: 0,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: false,
    movable: false,
    minimizable: false,
    maximizable: false,
    closable: true,
    focusable: false,
    hasShadow: false,
    enableLargerThanScreen: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  // Set window to cover entire screen, including menu bar area on macOS
  mainWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  mainWindow.setFullScreenable(false);

  // Load the React app
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5174');
    // mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  // Make window click-through when not actively drawing
  mainWindow.setIgnoreMouseEvents(false);

  // Hide initially
  mainWindow.hide();
  isOverlayVisible = false;

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
};

const toggleOverlay = () => {
  if (!mainWindow) {
    createOverlayWindow();
    return;
  }

  if (isOverlayVisible) {
    mainWindow.hide();
    isOverlayVisible = false;
  } else {
    mainWindow.show();
    mainWindow.focus();
    isOverlayVisible = true;
  }
};

app.whenReady().then(() => {
  // Create the overlay window
  createOverlayWindow();

  // Register global hotkey to toggle overlay (Cmd+Shift+D)
  globalShortcut.register('CommandOrControl+Shift+D', () => {
    toggleOverlay();
  });

  // Create menu bar (minimal)
  const template: Electron.MenuItemConstructorOptions[] = [
    {
      label: 'Screen Doodle',
      submenu: [
        {
          label: 'Toggle Overlay',
          accelerator: 'CommandOrControl+Shift+D',
          click: toggleOverlay
        },
        {
          label: 'Quit',
          accelerator: 'CommandOrControl+Q',
          click: () => {
            app.quit();
          }
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createOverlayWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('will-quit', () => {
  // Unregister all shortcuts
  globalShortcut.unregisterAll();
});

// Handle requests from renderer process
app.on('before-quit', () => {
  globalShortcut.unregisterAll();
});
