// Only coarse animation signals leave the input adapter by default.
// Optional keycap slot code is strictly allowlisted and only attached outside Privacy Mode.
const { isValidKeyCode } = require('./keycodes.cjs');
const left = new Set([1, 2, 3, 4, 5, 6, 15, 16, 17, 18, 19, 20, 29, 30, 31, 32, 33, 34, 42, 44, 45, 46, 47, 48, 56, 57, 58]);

function keyActivity(code) {
  return { type: 'key', hand: left.has(code) ? 'left' : 'right' };
}

function validActivity(a) {
  if (!a || typeof a !== 'object') return false;
  if (a.type === 'key' || a.type === 'keyup') {
    if (!['left', 'right'].includes(a.hand)) return false;
    if (a.code !== undefined && !isValidKeyCode(a.code)) return false;
    return true;
  }
  if (a.type === 'click' || a.type === 'mouseup') {
    if (a.button !== undefined && !['left', 'right', 'middle'].includes(a.button)) return false;
    return true;
  }
  return ['move', 'scroll'].includes(a.type);
}

module.exports = { keyActivity, validActivity };
