// The native listener lives in the authorized app process, not a separate helper.
const { keyActivity } = require('./activity.cjs');
const { scancodeToKeyCode } = require('./keycodes.cjs');

function createMacInput(native, emit, options = {}) {
  let active = false;
  const isPrecise = () => !!options.preciseKeys && !(typeof options.isPrivacy === 'function' && options.isPrivacy());

  const makeKeyMsg = (type, keycode) => {
    const base = keyActivity(keycode);
    if (type !== 'key') base.type = type;
    if (isPrecise()) {
      const mapped = scancodeToKeyCode(keycode);
      if (mapped) base.code = mapped;
    }
    return base;
  };

  const mapButton = b => (b === 2 ? 'right' : b === 3 ? 'middle' : 'left');
  const handlers = {
    keydown: e => emit(makeKeyMsg('key', e.keycode)),
    keyup: e => { if (isPrecise()) emit(makeKeyMsg('keyup', e.keycode)); },
    mousedown: e => emit(options.preciseKeys ? { type: 'click', button: mapButton(e?.button) } : { type: 'click' }),
    mouseup: e => { if (options.preciseKeys) emit({ type: 'mouseup', button: mapButton(e?.button) }); },
    wheel: e => emit({ type: 'scroll', delta: e?.rotation || 1 }),
  };

  return {
    start() {
      if (active) return;
      for (const [name, fn] of Object.entries(handlers)) native.on(name, fn);
      try {
        native.start();
        active = true;
      } catch (error) {
        for (const [name, fn] of Object.entries(handlers)) native.off(name, fn);
        throw error;
      }
    },
    stop() {
      if (!active) return;
      try {
        native.stop();
      } finally {
        for (const [name, fn] of Object.entries(handlers)) native.off(name, fn);
        active = false;
      }
    },
  };
}

// A permission change is detected without requiring a renderer button or app focus.
function permissionAction({ trusted, active, paused }) {
  if (paused) return active ? 'stop' : 'none';
  if (!trusted) return active ? 'stop' : 'permission';
  return active ? 'none' : 'start';
}

module.exports = { createMacInput, permissionAction };
