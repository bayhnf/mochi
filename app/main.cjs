const { app, BrowserWindow, Menu, Tray, nativeImage, ipcMain, screen, systemPreferences, shell, globalShortcut, powerMonitor } = require('electron');
const { fork, spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const readline = require('node:readline');
const { validActivity } = require('./activity.cjs');
const { createMacInput, permissionAction } = require('./mac-input.cjs');
const { detectMacSecureInput } = require('./mac-secure-input.cjs');
const { resolveWindowPosition } = require('./window-bounds.cjs');

// Use XWayland for the transparent floating window; Linux input uses evdev independently.
if (process.platform === 'linux') app.commandLine.appendSwitch('ozone-platform', 'x11');
app.setName('Mochi');

const COAT_OPTIONS = [
  ['calico', 'Calico'],
  ['tuxedo', 'Tuxedo'],
  ['orange', 'Oyen'],
  ['siamese', 'Siamese'],
  ['tabby', 'Tabby'],
  ['white', 'Snow'],
  ['black', 'Midnight'],
  ['blue', 'British Blue'],
  ['cream', 'Vanilla'],
  ['silver', 'Silver'],
  ['orange-white', 'Oyen & White'],
  ['tortie', 'Tortie'],
];

const KEY_THEME_OPTIONS = [
  ['cream', 'Retro Cream'],
  ['matcha', 'Matcha'],
  ['sakura', 'Sakura'],
  ['midnight', 'Midnight'],
];

const VALID_COATS = new Set(COAT_OPTIONS.map(([id]) => id));
const VALID_KEY_THEMES = new Set(KEY_THEME_OPTIONS.map(([id]) => id));

let win, tray, hook, settings, paused = false, locked = false, status = 'local', quitting = false;
let lastMoveSend = 0, macInput = null, permissionTimer = null, cursorTimer = null, secureTimer = null, lastCursor = null;
let secureInput = null;

const config = () => path.join(app.getPath('userData'), 'preferences.json');
function save() {
  try { fs.writeFileSync(config(), JSON.stringify(settings)); } catch {}
}

function state() {
  if (process.argv.includes('--diagnostics')) {
    try {
      fs.mkdirSync(app.getPath('userData'), { recursive: true });
      fs.writeFileSync(
        path.join(app.getPath('userData'), 'diagnostics.json'),
        JSON.stringify({
          status,
          paused,
          platform: process.platform,
          version: app.getVersion(),
          coat: settings.coat,
          secureInput,
          bounds: win && !win.isDestroyed() ? win.getBounds() : null,
        })
      );
    } catch {}
  }
  if (win && !win.isDestroyed()) {
    win.webContents.send('state', { ...settings, status, paused, locked, secureInput, platform: process.platform });
  }
}

async function refreshSecureInput() {
  if (process.platform !== 'darwin' || paused || status !== 'global') {
    if (secureInput !== null) { secureInput = null; state(); }
    return;
  }
  const next = await detectMacSecureInput();
  if (quitting || paused || status !== 'global') return;
  const changed = (next?.pid || null) !== (secureInput?.pid || null) || (next?.app || null) !== (secureInput?.app || null);
  if (changed) {
    const wasBlocked = !!secureInput;
    secureInput = next;
    if (!wasBlocked && secureInput) sendCommand('clear');
    state();
  }
}

function sendCommand(cmd) {
  if (win && !win.isDestroyed()) win.webContents.send('command', cmd);
}

function activity(a) {
  if (paused || !validActivity(a)) return;
  if (a.type === 'move') {
    const now = Date.now();
    if (now - lastMoveSend < 25) return;
    lastMoveSend = now;
  }
  if (win && !win.isDestroyed()) win.webContents.send('activity', a);
}

function stop() {
  if (macInput) { macInput.stop(); macInput = null; }
  if (hook) { hook.removeAllListeners('exit'); hook.kill(); hook = null; }
  status = 'local';
  sendCommand('clear');
  state();
}

function start() {
  if (hook || macInput || paused) return;
  if (process.platform === 'darwin' && !systemPreferences.isTrustedAccessibilityClient(false)) {
    status = 'permission';
    state();
    return;
  }
  status = 'starting';
  state();
  if (process.platform === 'darwin') {
    try {
      macInput = createMacInput(require('uiohook-napi').uIOhook, activity, {
        preciseKeys: true,
        isPrivacy: () => !!settings.privacy,
      });
      macInput.start();
      status = 'global';
    } catch {
      macInput = null;
      status = 'unavailable';
    }
    state();
    return;
  }
  if (process.platform === 'linux') {
    hook = spawn(
      'python3',
      [(app.isPackaged ? path.join(process.resourcesPath, 'helpers/linux-input.py') : path.join(__dirname, '../helpers/linux-input.py'))],
      { stdio: ['ignore', 'pipe', 'ignore'] }
    );
    readline.createInterface({ input: hook.stdout }).on('line', line => {
      try { receive(JSON.parse(line)); } catch {}
    });
  } else {
    hook = fork(path.join(__dirname, 'hook.cjs'), [], {
      env: { ...process.env, ELECTRON_RUN_AS_NODE: '1', MOCHI_PRIVACY: settings.privacy ? '1' : '0' },
      stdio: ['ignore', 'ignore', 'ignore', 'ipc'],
    });
    hook.on('message', receive);
  }
  hook.on('error', () => { status = 'unavailable'; state(); });
  hook.on('exit', () => { hook = null; if (!quitting) { status = 'unavailable'; state(); } });
}

function receive(a) {
  if (a.type === 'ready') { status = 'global'; state(); }
  else if (a.type === 'error') { status = 'unavailable'; state(); }
  else activity(a);
}

function toggleLock() {
  locked = !locked;
  if (win && !win.isDestroyed()) win.setIgnoreMouseEvents(locked, { forward: true });
  state();
}

function togglePrivacy() {
  settings.privacy = !settings.privacy;
  if (hook && hook.connected) {
    try { hook.send({ type: 'privacy', value: !!settings.privacy }); } catch {}
  }
  if (settings.privacy) sendCommand('clear');
  save();
  state();
}

function menu() {
  return Menu.buildFromTemplate([
    { label: 'Mochi 3D · your desk companion', enabled: false },
    {
      label: status !== 'global'
        ? 'Desktop input not active'
        : secureInput
          ? `Keyboard blocked by Secure Input (${secureInput.app})`
          : 'Desktop input active',
      enabled: false,
    },
    { type: 'separator' },
    {
      label: 'Cat Coat',
      submenu: COAT_OPTIONS.map(([coat, label]) => ({
        label,
        type: 'radio',
        checked: settings.coat === coat,
        click: () => { settings.coat = coat; save(); state(); },
      })),
    },
    {
      label: 'Keyboard & Mouse Theme',
      submenu: KEY_THEME_OPTIONS.map(([id, label]) => ({
        label,
        type: 'radio',
        checked: settings.keyTheme === id,
        click: () => { settings.keyTheme = id; save(); state(); },
      })),
    },
    {
      label: 'Size',
      submenu: [['Mini', 0.78], ['Medium', 1], ['Large', 1.28]].map(([label, scale]) => ({
        label,
        type: 'radio',
        checked: settings.scale === scale,
        click: () => {
          settings.scale = scale;
          if (win && !win.isDestroyed()) win.setSize(Math.round(420 * scale), Math.round(360 * scale));
          save();
          state();
        },
      })),
    },
    {
      label: 'Quick Actions',
      submenu: [
        { label: 'Watch Mochi type', click: () => sendCommand('demo') },
        { label: 'WASD + Mouse combo', click: () => sendCommand('combo') },
        { label: 'Groom paw', click: () => sendCommand('groom') },
        { label: 'Daydream', click: () => sendCommand('daydream') },
        { label: 'Take a nap', click: () => sendCommand('nap') },
        { label: 'Wake up', click: () => sendCommand('wake') },
      ],
    },
    {
      label: 'Sleep After',
      submenu: [15, 30, 60, 120].map(n => ({
        label: n + ' seconds',
        type: 'radio',
        checked: settings.sleep === n,
        click: () => { settings.sleep = n; save(); state(); },
      })),
    },
    { type: 'separator' },
    { label: process.platform === 'darwin' ? 'Privacy Mode (⌘⌥P)' : 'Privacy Mode (Ctrl+Alt+P)', type: 'checkbox', checked: !!settings.privacy, click: togglePrivacy },
    { label: process.platform === 'darwin' ? 'Click-Through Lock (⌘⌥L)' : 'Click-Through Lock (Ctrl+Alt+L)', type: 'checkbox', checked: locked, click: toggleLock },
    { label: 'Show Keyboard', type: 'checkbox', checked: settings.showKeyboard !== false, click: () => { settings.showKeyboard = !settings.showKeyboard; save(); state(); } },
    { label: 'Show Mouse', type: 'checkbox', checked: settings.showMouse !== false, click: () => { settings.showMouse = !settings.showMouse; save(); state(); } },
    { label: 'Pause Input', type: 'checkbox', checked: paused, click: () => { paused = !paused; paused ? stop() : start(); state(); } },
    { type: 'separator' },
    {
      label: 'Reset to Bottom-Left',
      click: () => {
        if (!win || win.isDestroyed()) return;
        const a = screen.getPrimaryDisplay().workArea;
        const [w, h] = win.getSize();
        const x = a.x + 18;
        const y = a.y + a.height - h - 18;
        win.setPosition(x, y);
        settings.x = x;
        settings.y = y;
        save();
        win.show();
      },
    },
    { label: 'Retry Desktop Input', click: () => { stop(); start(); } },
    { label: 'Restart Mochi', click: () => { app.relaunch(); app.quit(); } },
    { type: 'separator' },
    { label: 'Quit', click: () => app.quit() },
  ]);
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (win && !win.isDestroyed()) win.show();
  });
  app.whenReady().then(() => {
    settings = {
      coat: 'calico',
      keyTheme: 'cream',
      scale: 1,
      sleep: 30,
      privacy: false,
      showKeyboard: true,
      showMouse: true,
    };
    try {
      const s = JSON.parse(fs.readFileSync(config(), 'utf8'));
      if (VALID_COATS.has(s.coat)) settings.coat = s.coat;
      if (VALID_KEY_THEMES.has(s.keyTheme)) settings.keyTheme = s.keyTheme;
      if ([0.78, 0.8, 1, 1.28, 1.3].includes(s.scale)) settings.scale = s.scale === 0.8 ? 0.78 : s.scale === 1.3 ? 1.28 : s.scale;
      if ([15, 30, 60, 120].includes(s.sleep)) settings.sleep = s.sleep;
      if (typeof s.privacy === 'boolean') settings.privacy = s.privacy;
      if (typeof s.showKeyboard === 'boolean') settings.showKeyboard = s.showKeyboard;
      if (typeof s.showMouse === 'boolean') settings.showMouse = s.showMouse;
      if (Number.isFinite(s.x) && Number.isFinite(s.y)) { settings.x = s.x; settings.y = s.y; }
    } catch {}

    const a = screen.getPrimaryDisplay().workArea;
    const w = Math.round(420 * settings.scale);
    const h = Math.round(360 * settings.scale);
    const { x: startX, y: startY } = resolveWindowPosition({
      saved: settings,
      width: w,
      height: h,
      displays: screen.getAllDisplays(),
      primaryWorkArea: a,
    });

    win = new BrowserWindow({
      width: w,
      height: h,
      x: startX,
      y: startY,
      transparent: true,
      frame: false,
      resizable: false,
      hasShadow: false,
      alwaysOnTop: true,
      skipTaskbar: true,
      title: 'Mochi',
      webPreferences: {
        preload: path.join(__dirname, 'preload.cjs'),
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
      },
    });
    win.setAlwaysOnTop(true, 'floating');
    win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
    win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    win.webContents.on('will-navigate', e => e.preventDefault());
    win.on('moved', () => {
      if (!win || win.isDestroyed()) return;
      const [x, y] = win.getPosition();
      settings.x = x;
      settings.y = y;
      save();
    });
    win.loadFile(path.join(__dirname, 'index.html'));

    const trayIconPath = path.join(__dirname, process.platform === 'darwin' ? 'trayTemplate.png' : 'tray.png');
    const trayImg = nativeImage.createFromPath(trayIconPath);
    if (process.platform === 'darwin') trayImg.setTemplateImage(true);
    tray = new Tray(trayImg);
    tray.setToolTip('Mochi 3D — your desk companion');
    tray.on('click', () => { sendCommand('clear'); tray.popUpContextMenu(menu()); });
    tray.on('right-click', () => { sendCommand('clear'); tray.popUpContextMenu(menu()); });

    try {
      globalShortcut.register('CommandOrControl+Alt+L', toggleLock);
      globalShortcut.register('CommandOrControl+Alt+P', togglePrivacy);
    } catch {}

    ipcMain.on('ready', () => { state(); start(); refreshSecureInput(); });

    if (process.platform === 'darwin') {
      permissionTimer = setInterval(() => {
        const action = permissionAction({
          trusted: systemPreferences.isTrustedAccessibilityClient(false),
          active: !!macInput,
          paused,
        });
        if (action === 'start') start();
        else if (action === 'stop') { stop(); if (!paused) { status = 'permission'; state(); } }
        else if (action === 'permission' && status !== 'permission') { status = 'permission'; state(); }
      }, 1800);

      secureTimer = setInterval(() => { refreshSecureInput(); }, 2500);

      const recoverHookAfterWake = () => {
        if (paused || !systemPreferences.isTrustedAccessibilityClient(false)) return;
        stop();
        start();
        refreshSecureInput();
      };
      powerMonitor.on('resume', recoverHookAfterWake);
      powerMonitor.on('unlock-screen', recoverHookAfterWake);
    }

    if (process.platform === 'darwin' || process.platform === 'win32') {
      cursorTimer = setInterval(() => {
        if (paused || !win || win.isDestroyed()) return;
        const p = screen.getCursorScreenPoint();
        // Ignore tiny 1-3px optical sensor jitter so Mochi cleanly releases the mouse when idle.
        if (lastCursor && Math.hypot(p.x - lastCursor.x, p.y - lastCursor.y) < 4) return;
        const b = win.getBounds();
        const clamp = n => Math.max(-1, Math.min(1, n));
        const move = {
          type: 'move',
          x: clamp((p.x - b.x - b.width / 2) / 360),
          y: clamp((p.y - b.y - b.height / 2) / 280),
        };
        lastCursor = p;
        activity(move);
      }, 36);
    }

    ipcMain.on('menu', () => {
      if (!win || win.isDestroyed()) return;
      sendCommand('clear');
      menu().popup({ window: win });
    });
    ipcMain.on('enable', () => {
      if (process.platform === 'darwin' && !systemPreferences.isTrustedAccessibilityClient(false)) {
        systemPreferences.isTrustedAccessibilityClient(true);
        shell.openExternal('x-apple.systempreferences:com.apple.preference.security?Privacy_Accessibility');
      } else {
        stop();
        start();
        refreshSecureInput();
      }
    });
    if (process.platform === 'darwin') app.dock.hide();
  });

  app.on('will-quit', () => {
    try { globalShortcut.unregisterAll(); } catch {}
  });
  app.on('before-quit', () => {
    quitting = true;
    clearInterval(permissionTimer);
    clearInterval(cursorTimer);
    clearInterval(secureTimer);
    stop();
  });
  app.on('window-all-closed', () => app.quit());
}
