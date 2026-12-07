const { execFileSync, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

function resolveElectronBinary() {
  try {
    const p = require('electron');
    if (typeof p === 'string' && fs.existsSync(p)) return p;
  } catch {}

  const installScript = path.join(__dirname, '../node_modules/electron/install.js');
  execFileSync(process.execPath, [installScript], { stdio: 'inherit' });
  delete require.cache[require.resolve('electron')];
  const binary = require('electron');
  if (typeof binary !== 'string' || !fs.existsSync(binary)) {
    throw new Error(`Electron binary unavailable after install at: ${binary}`);
  }
  return binary;
}

const electronBinary = resolveElectronBinary();
const env = { ...process.env };
delete env.ELECTRON_RUN_AS_NODE;

const res = spawnSync(electronBinary, [path.join(__dirname, 'e2e.electron.cjs')], {
  stdio: 'inherit',
  env,
});

if (res.error) throw res.error;
process.exit(res.status ?? 1);
