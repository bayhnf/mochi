// Mochi 3D Interactive Preview Entry
import { createMochiCat, COATS, KEY_THEMES } from './mochi-engine.js';

const stage = document.querySelector('#stage');
const statusEl = document.querySelector('#status');
const coatsEl = document.querySelector('#coats');
const keyThemesEl = document.querySelector('#key-themes');
const badgeEl = document.querySelector('#coat-badge');
const errorEl = document.querySelector('#error');
const privacyBtn = document.querySelector('#privacy');

let mochi;
try {
  mochi = createMochiCat(stage, {
    coat: 'calico',
    keyTheme: 'cream',
    sleepSeconds: 30,
    onStatus(text) {
      statusEl.textContent = text;
    },
  });
  window.__mochi = mochi;
} catch (err) {
  errorEl.hidden = false;
  errorEl.textContent = 'WebGL is not available in this browser. Try opening with Chrome or Safari.';
  throw err;
}

// Coat Swatch Chips
function swatchGradient(colors) {
  if (colors.length >= 3) {
    return `conic-gradient(${colors[0]} 0 40%, ${colors[1]} 0 70%, ${colors[2]} 0)`;
  }
  return `linear-gradient(135deg, ${colors[0]} 0 52%, ${colors[1]} 52%)`;
}

const coatButtons = COATS.map(coat => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'coat-chip';
  btn.dataset.coat = coat.id;
  const dot = document.createElement('span');
  dot.className = 'coat-dot';
  dot.style.background = swatchGradient(coat.swatch);
  btn.append(dot, document.createTextNode(coat.name));
  btn.addEventListener('click', () => selectCoat(coat.id));
  coatsEl.appendChild(btn);
  return btn;
});

function selectCoat(id) {
  mochi.setCoat(id);
  const info = COATS.find(c => c.id === id) || COATS[0];
  badgeEl.textContent = `${info.name.toUpperCase()} · 3D`;
  for (const btn of coatButtons) {
    const active = btn.dataset.coat === info.id;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  }
}
selectCoat('calico');

// Keyboard Theme Swatches
const keyThemeButtons = Object.entries(KEY_THEMES).map(([id, theme]) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'kb-chip';
  btn.dataset.theme = id;
  btn.title = `${theme.name} keyboard & mouse`;
  const dot = document.createElement('span');
  dot.className = 'kb-dot';
  dot.style.background = `linear-gradient(135deg, ${theme.keyTop} 0 54%, ${theme.accentTop} 54%)`;
  btn.append(dot, document.createTextNode(theme.name));
  btn.addEventListener('click', () => selectKeyTheme(id));
  keyThemesEl.appendChild(btn);
  return btn;
});

function selectKeyTheme(id) {
  mochi.setKeyTheme(id);
  for (const btn of keyThemeButtons) {
    const active = btn.dataset.theme === id;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  }
}
selectKeyTheme('cream');

// Action Controls
document.querySelector('#demo').addEventListener('click', () => mochi.triggerDemo());
document.querySelector('#combo').addEventListener('click', () => mochi.triggerComboDemo());
document.querySelector('#groom').addEventListener('click', () => mochi.triggerGroom());
document.querySelector('#daydream').addEventListener('click', () => mochi.triggerDaydream());
document.querySelector('#nap').addEventListener('click', () => mochi.triggerNap());
document.querySelector('#wake').addEventListener('click', () => mochi.triggerWake());

let privacyMode = false;
privacyBtn.addEventListener('click', () => {
  privacyMode = !privacyMode;
  mochi.setOptions({ privacyMode });
  privacyBtn.classList.toggle('active', privacyMode);
  privacyBtn.setAttribute('aria-pressed', String(privacyMode));
  statusEl.textContent = privacyMode
    ? 'Privacy Mode on · key labels hidden'
    : 'Privacy Mode off · keys light up live';
});

// Background Theme Swatches
const bgButtons = [...document.querySelectorAll('[data-bg]')];
for (const btn of bgButtons) {
  btn.addEventListener('click', () => {
    const theme = btn.dataset.bg;
    document.documentElement.className = theme === 'dark' ? '' : `${theme}-theme`;
    for (const b of bgButtons) {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    }
  });
}

// Support query param overrides for quick testing & visual QA
const params = new URLSearchParams(location.search);
if (params.get('coat')) selectCoat(params.get('coat'));
if (params.get('kb')) selectKeyTheme(params.get('kb'));
if (params.get('bg')) {
  const b = document.querySelector(`[data-bg="${params.get('bg')}"]`);
  if (b) b.click();
}
if (params.get('pose') === 'nap') mochi.triggerNap();
if (params.get('pose') === 'groom') mochi.triggerGroom();
if (params.get('pose') === 'daydream') mochi.triggerDaydream();
if (params.get('pose') === 'demo') mochi.triggerDemo();
if (params.get('pose') === 'combo') mochi.triggerComboDemo();
