const { test } = require('node:test');
const assert = require('node:assert/strict');
const { resolveWindowPosition } = require('../app/window-bounds.cjs');

const primaryWorkArea = { x: 0, y: 25, width: 1440, height: 875 };
const displays = [{ workArea: primaryWorkArea }];

test('resolveWindowPosition keeps valid on-screen coordinates', () => {
  const pos = resolveWindowPosition({
    saved: { x: 120, y: 300 },
    width: 420,
    height: 360,
    displays,
    primaryWorkArea,
  });
  assert.deepEqual(pos, { x: 120, y: 300 });
});

test('resolveWindowPosition recovers off-screen coordinates to bottom-left', () => {
  const pos = resolveWindowPosition({
    saved: { x: 4000, y: 200 },
    width: 420,
    height: 360,
    displays,
    primaryWorkArea,
  });
  assert.deepEqual(pos, { x: 18, y: 522 });
});

test('resolveWindowPosition keeps secondary monitor position when connected', () => {
  const dualDisplays = [
    { workArea: primaryWorkArea },
    { workArea: { x: 1440, y: 0, width: 1920, height: 1080 } },
  ];
  const pos = resolveWindowPosition({
    saved: { x: 1600, y: 400 },
    width: 420,
    height: 360,
    displays: dualDisplays,
    primaryWorkArea,
  });
  assert.deepEqual(pos, { x: 1600, y: 400 });
});

test('resolveWindowPosition falls back to bottom-left when saved is missing or NaN', () => {
  const expected = { x: 18, y: 522 };
  assert.deepEqual(resolveWindowPosition({ saved: null, width: 420, height: 360, displays, primaryWorkArea }), expected);
  assert.deepEqual(resolveWindowPosition({ saved: { x: NaN, y: 100 }, width: 420, height: 360, displays, primaryWorkArea }), expected);
  assert.deepEqual(resolveWindowPosition({ saved: { x: 100 }, width: 420, height: 360, displays, primaryWorkArea }), expected);
});
