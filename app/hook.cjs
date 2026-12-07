const { uIOhook } = require('uiohook-napi');
const { createMacInput } = require('./mac-input.cjs');

let privacy = process.env.MOCHI_PRIVACY === '1';
const send = a => process.send?.(a);
const adapter = createMacInput(uIOhook, send, {
  preciseKeys: true,
  isPrivacy: () => privacy,
});

process.on('message', m => {
  if (m && m.type === 'privacy') privacy = !!m.value;
});
process.on('disconnect', () => {
  try { adapter.stop(); } catch {}
  process.exit(0);
});

try {
  adapter.start();
  send({ type: 'ready' });
} catch {
  send({ type: 'error' });
  process.exit(1);
}
