// The native listener lives in the authorized app process, not a separate helper.
const { keyActivity } = require('./activity.cjs');
const { scancodeToKeyCode } = require('./keycodes.cjs');

const MODIFIER_GROUPS = [
  ['shiftKey', [42, 54]],
  ['ctrlKey', [29, 3613]],
  ['altKey', [56, 3640]],
];
const MODIFIER_KEYCODES = new Set(MODIFIER_GROUPS.flatMap(([, codes]) => codes));

function createMacInput(native, emit, options = {}) {
  let active = false;
  const heldPrecise = new Set();
  const heldModifiers = new Set();
  const isPrecise = () => !!options.preciseKeys && !(typeof options.isPrivacy === 'function' && options.isPrivacy());

  const makeKeyMsg = (type, keycode, forceCode = false) => {
    const base = keyActivity(keycode);
    if (type !== 'key') base.type = type;
    if (forceCode || isPrecise()) {
      const mapped = scancodeToKeyCode(keycode);
      if (mapped) base.code = mapped;
    }
    return base;
  };

  const releaseHeldKey = keycode => {
    heldModifiers.delete(keycode);
    const wasHeldPrecise = heldPrecise.delete(keycode);
    if (!isPrecise() && !wasHeldPrecise) return;
    const msg = makeKeyMsg('keyup', keycode, wasHeldPrecise);
    if (msg.code) emit(msg);
  };

  const reconcileModifiers = (e, skipKeycode = null) => {
    if (!e || typeof e !== 'object') return;
    for (const [flag, codes] of MODIFIER_GROUPS) {
      if (e[flag] !== false) continue;
      for (const kc of codes) {
        if (kc !== skipKeycode && heldModifiers.has(kc)) releaseHeldKey(kc);
      }
    }
  };

  const mapButton = b => (b === 2 ? 'right' : b === 3 ? 'middle' : 'left');
  const handlers = {
    keydown: e => {
      reconcileModifiers(e, e?.keycode);
      const msg = makeKeyMsg('key', e?.keycode);
      if (msg.code && e?.keycode != null) {
        heldPrecise.add(e.keycode);
        if (MODIFIER_KEYCODES.has(e.keycode)) heldModifiers.add(e.keycode);
      }
      emit(msg);
    },
    keyup: e => {
      releaseHeldKey(e?.keycode);
      reconcileModifiers(e, e?.keycode);
    },
    mousedown: e => {
      reconcileModifiers(e);
      emit(options.preciseKeys ? { type: 'click', button: mapButton(e?.button) } : { type: 'click' });
    },
    mouseup: e => {
      reconcileModifiers(e);
      if (options.preciseKeys) emit({ type: 'mouseup', button: mapButton(e?.button) });
    },
    wheel: e => {
      reconcileModifiers(e);
      emit({ type: 'scroll', delta: e?.rotation || 1 });
    },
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
      heldPrecise.clear();
      heldModifiers.clear();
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
