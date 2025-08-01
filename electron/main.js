const { app, BrowserWindow, screen, globalShortcut, Menu } = require('electron');
const path = require('path');

let mainWindow = null;
let isOverlayVisible = false;

const createOverlayWindow = () => {
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width, height } = primaryDisplay.bounds; // Use bounds instead of workAreaSize to cover entire screen including menu bar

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
    focusable: true, // Allow focus so we can draw
    hasShadow: false,
    enableLargerThanScreen: true,
    fullscreen: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      backgroundThrottling: false
    }
  });

  // Set window to cover entire screen, including menu bar area on macOS
  mainWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  mainWindow.setFullScreenable(false);
  mainWindow.setLevel('screen-saver'); // Higher level to stay on top of everything

  // Load the React app
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
    // Uncomment for debugging: mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  // Initially hide the window
  mainWindow.hide();
  isOverlayVisible = false;

  // Handle window events
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  mainWindow.on('blur', () => {
    // Keep window on top even when it loses focus
    if (isOverlayVisible) {
      mainWindow.setAlwaysOnTop(true);
    }
  });

  mainWindow.webContents.on('did-finish-load', () => {
    console.log('Screen Doodle loaded. Press Cmd+Shift+D to toggle overlay.');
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
    console.log('Screen Doodle hidden');
  } else {
    mainWindow.show();
    mainWindow.focus();
    mainWindow.setAlwaysOnTop(true);
    isOverlayVisible = true;
    console.log('Screen Doodle visible - start drawing!');
  }
};

app.whenReady().then(() => {
  // Create the overlay window
  createOverlayWindow();

  // Register global hotkey to toggle overlay (Cmd+Shift+D)
  globalShortcut.register('CommandOrControl+Shift+D', () => {
    toggleOverlay();
  });

  // Create minimal menu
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

// Handle app activation
app.on('before-quit', () => {
  globalShortcut.unregisterAll();
});
