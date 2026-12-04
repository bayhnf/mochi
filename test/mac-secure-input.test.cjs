const { test } = require('node:test');
const assert = require('node:assert/strict');
const { parseSecureInputPid, parseAppName, detectMacSecureInput } = require('../app/mac-secure-input.cjs');

test('parseSecureInputPid extracts positive PID and ignores absent or zero', () => {
  assert.equal(parseSecureInputPid('"kCGSSessionSecureInputPID"=25440'), 25440);
  assert.equal(parseSecureInputPid('"IOConsoleUsers" = ({"kCGSSessionSecureInputPID" = 0})'), null);
  assert.equal(parseSecureInputPid('no secure input key here'), null);
});

test('parseAppName resolves .app bundle names cleanly', () => {
  assert.equal(parseAppName('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome\n'), 'Google Chrome');
  assert.equal(parseAppName('/usr/bin/loginwindow'), 'loginwindow');
  assert.equal(parseAppName('   '), null);
});

test('detectMacSecureInput returns owning app when locked and null when clear', async () => {
  const lockedExec = (cmd, _args, _opts, cb) => {
    if (cmd === 'ioreg') cb(null, '"IOConsoleUsers"=({"kCGSSessionSecureInputPID"=25440})');
    else cb(null, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome\n');
  };
  assert.deepEqual(await detectMacSecureInput(lockedExec), { pid: 25440, app: 'Google Chrome' });

  const clearExec = (_cmd, _args, _opts, cb) => cb(null, '"IOConsoleUsers"=({"kCGSSessionIDKey"=257})');
  assert.equal(await detectMacSecureInput(clearExec), null);
});
