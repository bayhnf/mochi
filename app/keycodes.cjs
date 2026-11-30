// In-memory scancode-to-keycap slot mapping for visual keycap lighting only.
// Never logged, persisted, or transmitted; bypassed completely in Privacy Mode.
const UHOOK_TO_CODE = {
  1: 'Escape',
  2: 'Digit1', 3: 'Digit2', 4: 'Digit3', 5: 'Digit4', 6: 'Digit5',
  7: 'Digit6', 8: 'Digit7', 9: 'Digit8', 10: 'Digit9', 11: 'Digit0',
  14: 'Backspace', 15: 'Tab',
  16: 'KeyQ', 17: 'KeyW', 18: 'KeyE', 19: 'KeyR', 20: 'KeyT',
  21: 'KeyY', 22: 'KeyU', 23: 'KeyI', 24: 'KeyO', 25: 'KeyP', 26: 'BracketLeft',
  28: 'Enter', 29: 'ControlLeft',
  30: 'KeyA', 31: 'KeyS', 32: 'KeyD', 33: 'KeyF', 34: 'KeyG',
  35: 'KeyH', 36: 'KeyJ', 37: 'KeyK', 38: 'KeyL', 39: 'Semicolon',
  42: 'ShiftLeft',
  44: 'KeyZ', 45: 'KeyX', 46: 'KeyC', 47: 'KeyV', 48: 'KeyB',
  49: 'KeyN', 50: 'KeyM', 51: 'Comma', 52: 'Period', 53: 'Slash',
  54: 'ShiftRight', 56: 'AltLeft', 57: 'Space', 58: 'CapsLock',
  3613: 'ControlRight', 3640: 'AltRight',
};

const VALID_CODES = new Set(Object.values(UHOOK_TO_CODE));

function scancodeToKeyCode(keycode) {
  return UHOOK_TO_CODE[keycode] || null;
}

function isValidKeyCode(code) {
  return typeof code === 'string' && VALID_CODES.has(code);
}

module.exports = { scancodeToKeyCode, isValidKeyCode };
