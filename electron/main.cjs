const { app, BrowserWindow, screen, globalShortcut, Menu, ipcMain } = require('electron');
const path = require('path');

let mainWindow = null;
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
    skipTaskbar: false, // Show in dock during development
    resizable: false,
    movable: false,
    minimizable: false,
    maximizable: false,
    closable: true,
    focusable: true, // Make it focusable during development
    hasShadow: false,
    enableLargerThanScreen: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.cjs')
    }
  });

  // Set window to cover entire screen, including menu bar area on macOS
  mainWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  mainWindow.setFullScreenable(false);

  // Load the React app
  const devUrl = process.env.VITE_DEV_URL || 'http://localhost:5173';
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL(devUrl);
    console.log('Loading development URL:', devUrl);
    mainWindow.webContents.openDevTools(); // Enable dev tools to debug
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  // Make window clickable initially for development
  mainWindow.setIgnoreMouseEvents(false);

  // Show the overlay initially in development mode
  if (process.env.NODE_ENV === 'development') {
    mainWindow.show();
    mainWindow.focus();
    isOverlayVisible = true;
    console.log('Overlay shown - ready for drawing!');
    console.log('Press Cmd+Shift+D to toggle on/off');
  } else {
    mainWindow.hide();
    isOverlayVisible = false;
  }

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

  // Remove IPC handler for now to debug
  // ipcMain.on('set-click-through', (event, clickThrough) => {
  //   if (mainWindow) {
  //     mainWindow.setIgnoreMouseEvents(clickThrough, { forward: true });
  //   }
  // });

  // Register global hotkey to toggle overlay (Cmd+Shift+D)
  globalShortcut.register('CommandOrControl+Shift+D', () => {
    toggleOverlay();
  });

  // Create menu bar (minimal)
  const template = [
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
