const { test } = require('node:test');
const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const { scancodeToKeyCode, isValidKeyCode } = require('../app/keycodes.cjs');
const { validActivity } = require('../app/activity.cjs');
const { createMacInput } = require('../app/mac-input.cjs');

test('scancodes map to expected keycap codes and reject arbitrary text', () => {
  assert.equal(scancodeToKeyCode(30), 'KeyA');
  assert.equal(scancodeToKeyCode(57), 'Space');
  assert.equal(scancodeToKeyCode(28), 'Enter');
  assert.equal(isValidKeyCode('KeyA'), true);
  assert.equal(isValidKeyCode('secret-password'), false);
  assert.equal(validActivity({ type: 'key', hand: 'left', code: 'KeyA' }), true);
  assert.equal(validActivity({ type: 'key', hand: 'left', code: 'secret' }), false);
});

test('privacy mode omits keycap codes even when preciseKeys is enabled', () => {
  const hook = new EventEmitter();
  hook.start = () => {};
  hook.stop = () => {};
  let privacy = false;
  const messages = [];
  const adapter = createMacInput(hook, a => messages.push(a), {
    preciseKeys: true,
    isPrivacy: () => privacy,
  });
  adapter.start();
  hook.emit('keydown', { keycode: 30 });
  assert.deepEqual(messages[0], { type: 'key', hand: 'left', code: 'KeyA' });
  privacy = true;
  hook.emit('keydown', { keycode: 30 });
  assert.deepEqual(messages[1], { type: 'key', hand: 'left' });
  hook.emit('mousedown', { button: 1 });
  hook.emit('mouseup', { button: 1 });
  hook.emit('mousedown', { button: 2 });
  hook.emit('mouseup', { button: 2 });
  assert.deepEqual(messages[2], { type: 'click', button: 'left' });
  assert.deepEqual(messages[3], { type: 'mouseup', button: 'left' });
  assert.deepEqual(messages[4], { type: 'click', button: 'right' });
  assert.deepEqual(messages[5], { type: 'mouseup', button: 'right' });
  assert.equal(validActivity({ type: 'mouseup', button: 'right' }), true);
  assert.equal(validActivity({ type: 'click', button: 'invalid' }), false);
  adapter.stop();
});
