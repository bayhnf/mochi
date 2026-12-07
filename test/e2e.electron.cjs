const { app, BrowserWindow, ipcMain } = require('electron');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const REPO_ROOT = path.resolve(__dirname, '..');
const tmpUserData = fs.mkdtempSync(path.join(os.tmpdir(), 'mochi-e2e-'));
app.setPath('userData', tmpUserData);
app.on('window-all-closed', () => {});

const COATS = ['calico', 'tuxedo', 'orange', 'siamese', 'tabby', 'white', 'black', 'blue', 'cream', 'silver', 'orange-white', 'tortie'];
const KEY_THEMES = ['cream', 'matcha', 'sakura', 'midnight'];

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function waitUntil(fn, timeoutMs = 4000, intervalMs = 50, label = 'condition') {
  const start = Date.now();
  let lastVal;
  while (Date.now() - start < timeoutMs) {
    lastVal = await fn();
    if (lastVal) return lastVal;
    await sleep(intervalMs);
  }
  throw new Error(`Timed out after ${timeoutMs}ms waiting for: ${label}`);
}

function assertFiniteCoords(st, label) {
  for (const side of ['left', 'right']) {
    for (const axis of ['x', 'y', 'z']) {
      const val = st.paws[side][axis];
      assert.ok(Number.isFinite(val) && Math.abs(val) < 5, `${label}: invalid paws.${side}.${axis}=${val}`);
    }
  }
  for (const k of ['x', 'y', 'rotX', 'rotY', 'rotZ']) {
    const val = st.torso[k];
    assert.ok(Number.isFinite(val) && Math.abs(val) < 5, `${label}: invalid torso.${k}=${val}`);
  }
}

function attachErrorCollectors(win, errors, tag) {
  win.webContents.on('console-message', details => {
    const lvl = details?.level === 'error' ? 3 : details?.level === 'warning' ? 2 : 1;
    const msg = details?.message ?? String(details);
    if (lvl >= 2) errors.push(`[${tag} console:${lvl}] ${msg}`);
  });
  win.webContents.on('did-fail-load', (_e, code, desc, url) => {
    errors.push(`[${tag} did-fail-load] ${code} ${desc} (${url})`);
  });
  win.webContents.on('render-process-gone', (_e, details) => {
    errors.push(`[${tag} render-process-gone] ${details?.reason || 'unknown'}`);
  });
}

async function runDesktopRendererSuite() {
  const errors = [];
  let readyReceived = false;
  ipcMain.once('ready', () => { readyReceived = true; });

  const win = new BrowserWindow({
    width: 420,
    height: 360,
    show: false,
    paintWhenInitiallyHidden: true,
    webPreferences: {
      preload: path.join(REPO_ROOT, 'app/preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      backgroundThrottling: false,
    },
  });
  attachErrorCollectors(win, errors, 'desktop');

  try {
    await win.loadFile(path.join(REPO_ROOT, 'app/index.html'), { search: '?e2e=1' });
    await waitUntil(() => readyReceived, 5000, 30, 'preload ready IPC');

    const getState = () => win.webContents.executeJavaScript('window.__mochi.getState()');
    const getDom = () => win.webContents.executeJavaScript(`(() => ({
      noticeHidden: document.querySelector('#notice').hidden,
      message: document.querySelector('#message').textContent,
      enableHidden: document.querySelector('#enable').hidden,
      enableText: document.querySelector('#enable').textContent,
      privacyHidden: document.querySelector('#privacy-pill').hidden,
      canvasW: document.querySelector('#stage canvas')?.width || 0,
      canvasH: document.querySelector('#stage canvas')?.height || 0,
      chips: [...document.querySelectorAll('.mochi-key-chip')].map(el => el.textContent),
    }))()`);
    const sendState = patch => win.webContents.send('state', {
      status: 'global',
      paused: false,
      privacy: false,
      coat: 'calico',
      keyTheme: 'cream',
      sleep: 30,
      showKeyboard: true,
      showMouse: true,
      secureInput: null,
      ...patch,
    });
    const sendActivity = a => win.webContents.send('activity', a);
    const sendCmd = cmd => win.webContents.send('command', cmd);

    // Ensure WebGL rAF ticks; fall back to showInactive if hidden rAF is throttled
    try {
      await waitUntil(async () => (await getState()).renderedFrames >= 5, 800, 40, 'initial hidden rAF');
    } catch {
      win.showInactive();
      await waitUntil(async () => (await getState()).renderedFrames >= 5, 4000, 40, 'shown rAF');
    }

    const dom0 = await getDom();
    assert.ok(dom0.canvasW > 0 && dom0.canvasH > 0, `Canvas dimensions invalid: ${dom0.canvasW}x${dom0.canvasH}`);
    const snap = await win.webContents.capturePage();
    assert.ok(snap.toPNG().length > 1000, `Captured PNG too small: ${snap.toPNG().length}`);

    // IPC State & Notices
    sendState({ status: 'permission', coat: 'orange' });
    await waitUntil(async () => (await getState()).coat === 'orange', 1500, 30, 'coat orange');
    let d = await getDom();
    let s = await getState();
    assert.equal(d.noticeHidden, false);
    assert.ok(d.message.includes('waiting for keyboard permission'), `Unexpected message: ${d.message}`);
    assert.equal(d.enableText, 'Grant access');
    assert.equal(s.interactive, true);

    sendActivity({ type: 'key', hand: 'left', code: 'KeyA' });
    await waitUntil(async () => (await getState()).heldKeys.includes('KeyA'), 1000, 20, 'hold KeyA');
    sendState({ status: 'global', secureInput: { pid: 1234, app: 'Google Chrome' } });
    await waitUntil(async () => (await getState()).heldKeys.length === 0, 1500, 25, 'clear on Secure Input');
    d = await getDom();
    assert.equal(d.message, 'Keyboard blocked by macOS Secure Input (Google Chrome)');
    assert.equal(d.enableText, 'Check');

    sendState({ status: 'global', secureInput: null });
    await waitUntil(async () => (await getDom()).noticeHidden === true, 1500, 25, 'notice hidden when global active');
    assert.equal((await getState()).interactive, false);

    sendActivity({ type: 'key', hand: 'left', code: 'KeyS' });
    sendActivity({ type: 'click', button: 'left' });
    await waitUntil(async () => {
      const st = await getState();
      return st.heldKeys.includes('KeyS') && st.mouseDown;
    }, 1000, 20, 'hold KeyS + click');
    sendState({ paused: true });
    await waitUntil(async () => {
      const st = await getState();
      return st.heldKeys.length === 0 && !st.mouseDown;
    }, 1500, 25, 'clear on paused');
    d = await getDom();
    assert.equal(d.noticeHidden, false);
    assert.equal(d.message, 'Mochi is taking a break.');
    assert.equal(d.enableHidden, true);

    sendState({ paused: false, privacy: false });
    sendActivity({ type: 'key', hand: 'left', code: 'KeyA' });
    await waitUntil(async () => (await getState()).heldKeys.includes('KeyA'), 1000, 20, 'hold KeyA before privacy');
    sendState({ privacy: true });
    await waitUntil(async () => {
      const st = await getState();
      const dm = await getDom();
      return !dm.privacyHidden && st.heldKeys.length === 0 && st.depressedKeys.length === 0 && st.activeChips === 0;
    }, 1500, 25, 'clear on privacy');
    sendState({ privacy: false });

    sendActivity({ type: 'key', hand: 'left', code: 'KeyD' });
    sendActivity({ type: 'click', button: 'left' });
    await waitUntil(async () => (await getState()).heldKeys.includes('KeyD') && (await getState()).mouseDown, 1000, 20);
    sendState({ showKeyboard: false, showMouse: false });
    await waitUntil(async () => {
      const st = await getState();
      return st.heldKeys.length === 0 && !st.mouseDown;
    }, 1500, 25, 'clear on hide keyboard & mouse');
    sendState({ showKeyboard: true, showMouse: true });
    await waitUntil(async () => (await getState()).showKeyboard && (await getState()).showMouse, 1000, 20);

    // Sticky Modifier Key & Floating Chip Auto-Recovery
    sendActivity({ type: 'key', hand: 'left', code: 'ShiftLeft' });
    await waitUntil(async () => {
      const st = await getState();
      const dm = await getDom();
      return st.heldKeys.includes('ShiftLeft') && st.depressedKeys.includes('ShiftLeft') && dm.chips.includes('⇧');
    }, 1500, 25, 'ShiftLeft held + chip visible');

    const shiftDeadline = Date.now() + 3600;
    let shiftRecovered = false;
    while (Date.now() < shiftDeadline) {
      sendActivity({ type: 'move', x: 0.2, y: 0.1 });
      await sleep(80);
      const st = await getState();
      const dm = await getDom();
      if (st.heldKeys.length === 0 && st.depressedKeys.length === 0 && !st.paws.right.held && st.activeChips === 0 && dm.chips.length === 0) {
        shiftRecovered = true;
        break;
      }
    }
    assert.ok(shiftRecovered, 'ShiftLeft / floating chip did not auto-recover within 3.6s while mouse moved');

    // Unmapped Fallback Key (MetaLeft) Release
    await win.webContents.executeJavaScript(`(() => {
      window.__mochi.pressKey('MetaLeft');
      window.__mochi.releaseKey('MetaLeft');
      return window.__mochi.getState().depressedKeys;
    })()`).then(deps => {
      assert.deepEqual(deps, [], `MetaLeft fallback left key depressed: ${JSON.stringify(deps)}`);
    });

    // Sticky Mouse Click Auto-Recovery
    sendActivity({ type: 'click', button: 'left' });
    await waitUntil(async () => {
      const st = await getState();
      return st.mouseLeftDown && st.mouseDown;
    }, 1000, 20, 'left mouseDown active');

    const mouseDeadline = Date.now() + 5400;
    let mouseRecovered = false;
    while (Date.now() < mouseDeadline) {
      sendActivity({ type: 'move', x: -0.25, y: 0.2 });
      await sleep(90);
      const st = await getState();
      if (!st.mouseLeftDown && !st.mouseDown) {
        mouseRecovered = true;
        break;
      }
    }
    assert.ok(mouseRecovered, 'Left mouseDown did not auto-recover within 5.4s while mouse moved');

    sendActivity({ type: 'click', button: 'right' });
    await waitUntil(async () => (await getState()).mouseRightDown, 1000, 20, 'right mouseDown');
    sendActivity({ type: 'mouseup', button: 'right' });
    await waitUntil(async () => !(await getState()).mouseRightDown, 1000, 20, 'right mouseup');

    sendActivity({ type: 'click', button: 'middle' });
    await waitUntil(async () => (await getState()).mouseMidDown, 1000, 20, 'mid mouseDown');
    sendActivity({ type: 'mouseup', button: 'middle' });
    await waitUntil(async () => !(await getState()).mouseMidDown, 1000, 20, 'mid mouseup');

    // Rapid 2-Hand Typing Stress Test
    const rapidKeys = [
      ['KeyA', 'left'], ['KeyJ', 'right'], ['KeyS', 'left'], ['KeyK', 'right'],
      ['KeyD', 'left'], ['KeyL', 'right'], ['KeyF', 'left'], ['KeyH', 'right'],
      ['Space', 'right'], ['KeyW', 'left'], ['KeyO', 'right'], ['KeyE', 'left'],
      ['KeyI', 'right'], ['KeyQ', 'left'], ['KeyP', 'right'], ['KeyR', 'left'],
      ['KeyU', 'right'], ['KeyT', 'left'], ['KeyY', 'right'], ['KeyC', 'left'],
      ['KeyN', 'right'], ['KeyV', 'left'], ['KeyM', 'right'], ['Enter', 'right'],
    ];
    for (let i = 0; i < rapidKeys.length; i++) {
      const [code, hand] = rapidKeys[i];
      sendActivity({ type: 'key', hand, code });
      await sleep(24);
      if (i > 0) {
        const [prevCode, prevHand] = rapidKeys[i - 1];
        sendActivity({ type: 'keyup', hand: prevHand, code: prevCode });
      }
      if (i % 6 === 0) assertFiniteCoords(await getState(), `rapid-typing-${i}`);
    }
    const [lastCode, lastHand] = rapidKeys[rapidKeys.length - 1];
    sendActivity({ type: 'keyup', hand: lastHand, code: lastCode });
    await waitUntil(async () => {
      const st = await getState();
      return st.heldKeys.length === 0 && st.depressedKeys.length === 0;
    }, 1500, 25, 'rapid typing release');

    // WASD + Mouse Combo Test
    sendActivity({ type: 'key', hand: 'left', code: 'KeyW' });
    sendActivity({ type: 'move', x: 0.35, y: 0.25 });
    sendActivity({ type: 'click', button: 'left' });
    sendActivity({ type: 'key', hand: 'left', code: 'Space' });
    sendActivity({ type: 'scroll', delta: 1 });
    await waitUntil(async () => {
      const st = await getState();
      return st.comboBlend > 0.05 && st.mouseBlend > 0.05;
    }, 2000, 30, 'WASD + Mouse combo active');
    assertFiniteCoords(await getState(), 'combo');
    sendActivity({ type: 'keyup', hand: 'left', code: 'KeyW' });
    sendActivity({ type: 'keyup', hand: 'left', code: 'Space' });
    sendActivity({ type: 'mouseup', button: 'left' });
    await waitUntil(async () => {
      const st = await getState();
      return st.heldKeys.length === 0 && !st.mouseDown;
    }, 1500, 25, 'combo release');

    // Sleep <-> Wake Smoothness Test
    sendCmd('nap');
    const napSamples = [];
    for (let i = 0; i < 22; i++) {
      await sleep(40);
      const st = await getState();
      assertFiniteCoords(st, `nap-${i}`);
      napSamples.push(st);
    }
    assert.equal(napSamples[napSamples.length - 1].sleeping, true);
    assert.ok(napSamples[napSamples.length - 1].sleepBlend > 0.35, `Expected sleepBlend > 0.35, got ${napSamples[napSamples.length - 1].sleepBlend}`);

    sendCmd('wake');
    const wakeSamples = [];
    for (let i = 0; i < 22; i++) {
      await sleep(40);
      const st = await getState();
      assertFiniteCoords(st, `wake-${i}`);
      wakeSamples.push(st);
    }
    assert.equal(wakeSamples[wakeSamples.length - 1].sleeping, false);
    assert.ok(wakeSamples[wakeSamples.length - 1].sleepBlend < napSamples[napSamples.length - 1].sleepBlend, 'sleepBlend did not decrease on wake');

    const allSamples = [...napSamples, ...wakeSamples];
    for (let i = 1; i < allSamples.length; i++) {
      const dy = Math.abs(allSamples[i].torso.y - allSamples[i - 1].torso.y);
      const drot = Math.abs(allSamples[i].torso.rotX - allSamples[i - 1].torso.rotX);
      assert.ok(dy < 0.15, `Torso Y spike at step ${i}: ${dy}`);
      assert.ok(drot < 0.25, `Torso rotX spike at step ${i}: ${drot}`);
    }

    // Quick Actions & Clear Command
    sendCmd('groom');
    await waitUntil(async () => (await getState()).idleMode === 'groom', 1000, 20, 'groom command');
    sendCmd('daydream');
    await waitUntil(async () => (await getState()).idleMode === 'daydream', 1000, 20, 'daydream command');
    sendCmd('demo');
    await sleep(220);
    sendCmd('combo');
    await sleep(220);
    sendCmd('wake');
    sendActivity({ type: 'key', hand: 'left', code: 'KeyD' });
    sendActivity({ type: 'click', button: 'left' });
    await waitUntil(async () => (await getState()).heldKeys.includes('KeyD') && (await getState()).mouseDown, 1000, 20);
    sendCmd('clear');
    await waitUntil(async () => {
      const st = await getState();
      return st.heldKeys.length === 0 && st.depressedKeys.length === 0 && !st.mouseDown;
    }, 1000, 20, 'clear command');

    // All 12 Coats & All 4 Desk Themes
    for (const coat of COATS) {
      sendState({ coat });
      await waitUntil(async () => (await getState()).coat === coat, 1500, 25, `coat ${coat}`);
    }
    for (const keyTheme of KEY_THEMES) {
      sendState({ keyTheme });
      await waitUntil(async () => (await getState()).keyTheme === keyTheme, 1500, 25, `theme ${keyTheme}`);
    }

    assert.deepEqual(errors, [], `Desktop renderer errors: ${errors.join(' | ')}`);
    console.log('PASS: Suite 1 — Desktop Renderer E2E');
  } finally {
    if (!win.isDestroyed()) win.destroy();
  }
}

async function runPreviewBundleSuite() {
  const errors = [];
  const win = new BrowserWindow({
    width: 960,
    height: 760,
    show: false,
    paintWhenInitiallyHidden: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      backgroundThrottling: false,
    },
  });
  attachErrorCollectors(win, errors, 'preview');

  try {
    await win.loadFile(path.join(REPO_ROOT, 'preview/index.html'));
    const getState = () => win.webContents.executeJavaScript('window.__mochi.getState()');
    try {
      await waitUntil(async () => (await getState()).renderedFrames >= 3, 800, 40, 'preview hidden rAF');
    } catch {
      win.showInactive();
      await waitUntil(async () => (await getState()).renderedFrames >= 3, 4000, 40, 'preview shown rAF');
    }

    await win.webContents.executeJavaScript(`(() => {
      document.querySelector('#privacy').click();
      window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyA', bubbles: true }));
    })()`);
    await sleep(160);
    const privRes = await win.webContents.executeJavaScript(`(() => {
      const st = window.__mochi.getState();
      const chips = document.querySelectorAll('.mochi-key-chip').length;
      window.dispatchEvent(new KeyboardEvent('keyup', { code: 'KeyA', bubbles: true }));
      return { held: st.heldKeys, chips, pressed: document.querySelector('#privacy').getAttribute('aria-pressed') };
    })()`);
    assert.equal(privRes.pressed, 'true');
    assert.deepEqual(privRes.held, []);
    assert.equal(privRes.chips, 0);

    await win.webContents.executeJavaScript(`(() => {
      document.querySelector('#demo').click();
    })()`);
    await sleep(200);
    await win.webContents.executeJavaScript(`document.querySelector('#nap').click()`);
    await waitUntil(async () => (await getState()).sleeping === true, 1200, 25, 'preview nap');
    await win.webContents.executeJavaScript(`document.querySelector('#wake').click()`);
    await waitUntil(async () => (await getState()).sleeping === false, 1200, 25, 'preview wake');
    await win.webContents.executeJavaScript(`window.__mochi.dispose()`);

    assert.deepEqual(errors, [], `Preview bundle errors: ${errors.join(' | ')}`);
    console.log('PASS: Suite 2 — Preview Web Bundle E2E');
  } finally {
    if (!win.isDestroyed()) win.destroy();
  }
}

async function runColdBootCase(prefsContent, label) {
  const bootTmp = fs.mkdtempSync(path.join(os.tmpdir(), `mochi-boot-${label}-`));
  const diagPath = path.join(bootTmp, 'diagnostics.json');
  fs.writeFileSync(path.join(bootTmp, 'preferences.json'), prefsContent);

  const childEnv = { ...process.env };
  delete childEnv.ELECTRON_RUN_AS_NODE;
  const child = spawn(process.execPath, [REPO_ROOT, `--user-data-dir=${bootTmp}`, '--diagnostics'], {
    env: childEnv,
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  let stderr = '';
  child.stderr.on('data', chunk => { stderr += chunk.toString(); });

  try {
    await waitUntil(() => fs.existsSync(diagPath) && fs.statSync(diagPath).size > 2, 10000, 100, `diagnostics.json (${label})`);
    const diag = JSON.parse(fs.readFileSync(diagPath, 'utf8'));
    assert.equal(diag.version, '1.0.0', `${label}: version mismatch`);
    return { diag, stderr };
  } finally {
    if (!child.killed) child.kill('SIGTERM');
    await new Promise(resolve => {
      const t = setTimeout(() => { try { child.kill('SIGKILL'); } catch {} resolve(); }, 1500);
      child.once('exit', () => { clearTimeout(t); resolve(); });
    });
    fs.rmSync(bootTmp, { recursive: true, force: true });
  }
}

async function runColdBootSuite() {
  const offScreen = await runColdBootCase(JSON.stringify({ coat: 'orange', x: 99999, y: 99999 }), 'offscreen');
  assert.equal(offScreen.diag.coat, 'orange');
  assert.ok(offScreen.diag.bounds && offScreen.diag.bounds.x < 5000 && offScreen.diag.bounds.y < 5000,
    `Off-screen bounds did not recover: ${JSON.stringify(offScreen.diag.bounds)}`);

  const corrupt = await runColdBootCase('{not valid json', 'corrupt');
  assert.equal(corrupt.diag.coat, 'calico');
  assert.ok(corrupt.diag.bounds && Number.isFinite(corrupt.diag.bounds.x),
    `Corrupt boot missing bounds: ${JSON.stringify(corrupt.diag.bounds)}`);

  console.log('PASS: Suite 3 — Real Cold Boot & Preferences Recovery E2E');
}

app.whenReady().then(async () => {
  try {
    await runDesktopRendererSuite();
    await runPreviewBundleSuite();
    await runColdBootSuite();
    console.log('ALL E2E SUITES PASSED');
    app.exit(0);
  } catch (err) {
    console.error('E2E FAILURE:', err);
    app.exit(1);
  } finally {
    fs.rmSync(tmpUserData, { recursive: true, force: true });
  }
});
