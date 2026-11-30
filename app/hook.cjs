const { uIOhook } = require('uiohook-napi');
const { keyActivity } = require('./activity.cjs');
const { scancodeToKeyCode } = require('./keycodes.cjs');

let privacy = process.env.MOCHI_PRIVACY === '1';
const send = a => process.send?.(a);
const mapButton = b => (b === 2 ? 'right' : b === 3 ? 'middle' : 'left');

function makeKeyMsg(type, keycode) {
  const base = keyActivity(keycode);
  if (type !== 'key') base.type = type;
  if (!privacy) {
    const mapped = scancodeToKeyCode(keycode);
    if (mapped) base.code = mapped;
  }
  return base;
}

uIOhook.on('keydown', e => send(makeKeyMsg('key', e.keycode)));
uIOhook.on('keyup', e => { if (!privacy) send(makeKeyMsg('keyup', e.keycode)); });
uIOhook.on('mousedown', e => send({ type: 'click', button: mapButton(e?.button) }));
uIOhook.on('mouseup', e => send({ type: 'mouseup', button: mapButton(e?.button) }));
uIOhook.on('wheel', e => send({ type: 'scroll', delta: e?.rotation || 1 }));

process.on('message', m => {
  if (m && m.type === 'privacy') privacy = !!m.value;
});
process.on('disconnect', () => {
  try { uIOhook.stop(); } catch {}
  process.exit(0);
});

try {
  uIOhook.start();
  send({ type: 'ready' });
} catch {
  send({ type: 'error' });
  process.exit(1);
}
