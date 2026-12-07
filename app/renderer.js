(() => {
  const $ = s => document.querySelector(s);
  const stage = $('#stage');
  const notice = $('#notice');
  const message = $('#message');
  const enableBtn = $('#enable');
  const privacyPill = $('#privacy-pill');
  const bridge = window.mochi;

  let paused = false;
  let globalInput = false;

  const cat = window.Mochi3D.createMochiCat(stage, {
    coat: 'calico',
    keyTheme: 'cream',
    sleepSeconds: 30,
    privacyMode: false,
    showKeyboard: true,
    showMouse: true,
    showKeyChips: true,
    interactive: true,
  });
  if (new URLSearchParams(location.search).has('e2e')) window.__mochi = cat;

  function handleActivity(a) {
    if (paused || !a) return;
    if (a.type === 'key') {
      cat.pressKey(a.code || null, a.code ? null : a.hand);
    } else if (a.type === 'keyup') {
      if (a.code) cat.releaseKey(a.code);
    } else if (a.type === 'move') {
      if (Number.isFinite(a.x) && Number.isFinite(a.y)) {
        cat.setPointer(a.x, -a.y, true);
      }
    } else if (a.type === 'click') {
      cat.setMouseDown(true, a.button || 'left');
    } else if (a.type === 'mouseup') {
      cat.setMouseDown(false, a.button || 'left');
    } else if (a.type === 'scroll') {
      cat.triggerScroll(a.delta || 1);
    }
  }

  $('#menu').addEventListener('click', () => bridge?.menu());
  window.addEventListener('contextmenu', e => {
    e.preventDefault();
    bridge?.menu();
  });
  enableBtn.addEventListener('click', () => bridge?.enable());

  bridge?.onActivity(handleActivity);

  bridge?.onCommand(cmd => {
    if (cmd === 'groom') cat.triggerGroom();
    else if (cmd === 'daydream') cat.triggerDaydream();
    else if (cmd === 'nap') cat.triggerNap();
    else if (cmd === 'wake') cat.triggerWake();
    else if (cmd === 'demo') cat.triggerDemo();
    else if (cmd === 'combo') cat.triggerComboDemo();
    else if (cmd === 'clear') cat.clearInputs();
  });

  bridge?.onState(s => {
    paused = !!s.paused;
    globalInput = s.status === 'global';
    const secureApp = !paused && globalInput && s.secureInput ? (s.secureInput.app || 'another app') : null;
    cat.setOptions({
      coat: s.coat || 'calico',
      keyTheme: s.keyTheme || 'cream',
      sleepSeconds: s.sleep || 30,
      privacyMode: !!s.privacy,
      showKeyboard: s.showKeyboard !== false,
      showMouse: s.showMouse !== false,
      showKeyChips: !s.privacy,
      interactive: !globalInput || !!secureApp,
    });

    privacyPill.hidden = !s.privacy;
    notice.hidden = globalInput && !paused && !secureApp;
    enableBtn.hidden = paused;
    message.textContent = paused
      ? 'Mochi is taking a break.'
      : secureApp
        ? `Keyboard blocked by macOS Secure Input (${secureApp})`
        : s.status === 'permission'
          ? 'Mouse active · waiting for keyboard permission'
          : s.status === 'starting'
            ? 'Connecting keyboard input…'
            : s.status === 'unavailable'
              ? 'Keyboard input unavailable.'
              : 'Starting Mochi…';
    enableBtn.textContent = secureApp ? 'Check' : s.status === 'permission' ? 'Grant access' : 'Retry';

    if (paused || secureApp) cat.clearInputs();
  });

  bridge?.ready();
  if (!bridge) {
    notice.hidden = true;
  }
})();
