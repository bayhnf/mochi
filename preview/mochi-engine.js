// Mochi 3D Companion Engine — 100% original procedural 3D character, materials, and spring animations.
// Three.js is MIT-licensed (see vendor/LICENSE).
import * as THREE from './vendor/three.module.js';

export const COATS = [
  {
    id: 'calico',
    name: 'Calico',
    swatch: ['#fbf7ef', '#eb9438', '#2c2927'],
    eyeTop: '#b07b16', eyeMid: '#dfa834', eyeBot: '#f8d774',
    nose: '#eb9e9a', pad: '#f2a9ad',
    base: '#faf6ee', belly: '#fffdf8', muzzle: '#fffcf6',
    earLeft: '#2f2c2a', earRight: '#eb9438', earInner: '#f4bab4',
    armLeft: '#faf6ee', armRight: '#faf6ee', pawLeft: '#fffdf8', pawRight: '#fffdf8',
    tailMode: 'calico', headMode: 'calico', bodyMode: 'calico',
    whisker: '#8b8378', line: '#3e332d',
  },
  {
    id: 'tuxedo',
    name: 'Tuxedo',
    swatch: ['#232428', '#faf8f2'],
    eyeTop: '#4e8a45', eyeMid: '#88c057', eyeBot: '#d3eb88',
    nose: '#3a3436', pad: '#e9a5ad',
    base: '#25272c', belly: '#faf8f2', muzzle: '#faf8f2',
    earLeft: '#25272c', earRight: '#25272c', earInner: '#d89fa1',
    armLeft: '#27292e', armRight: '#27292e', pawLeft: '#faf8f2', pawRight: '#faf8f2',
    tailMode: 'white-tip', headMode: 'tuxedo', bodyMode: 'tuxedo',
    whisker: '#e9e6df', line: '#191a1d',
  },
  {
    id: 'orange',
    name: 'Oyen',
    swatch: ['#ef9c43', '#fce7c4'],
    eyeTop: '#9c6c18', eyeMid: '#d99e2e', eyeBot: '#f6d471',
    nose: '#e6948c', pad: '#f2a8a5',
    base: '#efa14a', belly: '#fdf1dc', muzzle: '#fdf4e4',
    stripe: '#c46a1c',
    earLeft: '#ea943a', earRight: '#ea943a', earInner: '#f3b7ae',
    armLeft: '#efa14a', armRight: '#efa14a', pawLeft: '#fdf4e4', pawRight: '#fdf4e4',
    tailMode: 'ringed', headMode: 'tabby', bodyMode: 'tabby',
    whisker: '#b69c84', line: '#563924',
  },
  {
    id: 'siamese',
    name: 'Siamese',
    swatch: ['#f4ead8', '#463831'],
    eyeTop: '#2f6ea8', eyeMid: '#59a6e0', eyeBot: '#b5e3ff',
    nose: '#3b2f29', pad: '#705850',
    base: '#f3ead9', belly: '#faf4e8', muzzle: '#4a3b33',
    point: '#463730',
    earLeft: '#44352e', earRight: '#44352e', earInner: '#8a6c64',
    armLeft: '#7e695d', armRight: '#7e695d', pawLeft: '#463730', pawRight: '#463730',
    tailMode: 'siamese', headMode: 'siamese', bodyMode: 'siamese',
    whisker: '#a69686', line: '#2d221d',
  },
  {
    id: 'tabby',
    name: 'Tabby',
    swatch: ['#b39878', '#564536'],
    eyeTop: '#5b7e3c', eyeMid: '#92b358', eyeBot: '#d9e58b',
    nose: '#c57d76', pad: '#7d615c',
    base: '#b99f80', belly: '#efe4d2', muzzle: '#f3ead9',
    stripe: '#544334',
    earLeft: '#a68b6c', earRight: '#a68b6c', earInner: '#e0aba4',
    armLeft: '#b99f80', armRight: '#b99f80', pawLeft: '#eee4d3', pawRight: '#eee4d3',
    tailMode: 'ringed', headMode: 'tabby', bodyMode: 'tabby',
    whisker: '#d9cebe', line: '#3e3026',
  },
  {
    id: 'white',
    name: 'Snow',
    swatch: ['#fcfbf7', '#f3c2be'],
    eyeTop: '#3e84b8', eyeMid: '#72b8e8', eyeBot: '#c6ecff',
    nose: '#f0a6a6', pad: '#f7b6bc',
    base: '#faf8f2', belly: '#ffffff', muzzle: '#ffffff',
    earLeft: '#faf8f2', earRight: '#faf8f2', earInner: '#f7c2c0',
    armLeft: '#faf8f2', armRight: '#faf8f2', pawLeft: '#ffffff', pawRight: '#ffffff',
    tailMode: 'solid', headMode: 'solid', bodyMode: 'solid',
    whisker: '#b6b0a6', line: '#5f554f',
  },
  {
    id: 'black',
    name: 'Midnight',
    swatch: ['#1e1f24', '#e8af38'],
    eyeTop: '#b07b12', eyeMid: '#e6ae2d', eyeBot: '#ffe278',
    nose: '#2d2b30', pad: '#534a4e',
    base: '#222329', belly: '#2a2c33', muzzle: '#26282e',
    earLeft: '#222329', earRight: '#222329', earInner: '#6e5c62',
    armLeft: '#222329', armRight: '#222329', pawLeft: '#282a31', pawRight: '#282a31',
    tailMode: 'solid', headMode: 'solid', bodyMode: 'solid',
    whisker: '#686b75', line: '#101114',
  },
  {
    id: 'blue',
    name: 'British Blue',
    swatch: ['#7d8a99', '#d69738'],
    eyeTop: '#a66d18', eyeMid: '#da9832', eyeBot: '#f8cb70',
    nose: '#555e6a', pad: '#797279',
    base: '#8290a0', belly: '#9ba8b6', muzzle: '#9aa7b5',
    earLeft: '#7a8898', earRight: '#7a8898', earInner: '#c8a5aa',
    armLeft: '#8290a0', armRight: '#8290a0', pawLeft: '#919fae', pawRight: '#919fae',
    tailMode: 'solid', headMode: 'solid', bodyMode: 'solid',
    whisker: '#c8d0d8', line: '#3e4652',
  },
  {
    id: 'cream',
    name: 'Vanilla',
    swatch: ['#f5dfb8', '#fff8ea'],
    eyeTop: '#9c7120', eyeMid: '#cfa042', eyeBot: '#f5d98a',
    nose: '#e69f99', pad: '#f4b3b3',
    base: '#f3dcba', belly: '#fff7e8', muzzle: '#fff9ed',
    stripe: '#d8b482',
    earLeft: '#ebd0a5', earRight: '#ebd0a5', earInner: '#f4c0ba',
    armLeft: '#f3dcba', armRight: '#f3dcba', pawLeft: '#fff8ea', pawRight: '#fff8ea',
    tailMode: 'ringed', headMode: 'tabby', bodyMode: 'tabby',
    whisker: '#bfa98d', line: '#685440',
  },
  {
    id: 'silver',
    name: 'Silver',
    swatch: ['#e0e5e9', '#8c969e'],
    eyeTop: '#3e8c6e', eyeMid: '#6fc49f', eyeBot: '#bff2d8',
    nose: '#d69596', pad: '#6c686d',
    base: '#dde2e7', belly: '#f7f9fb', muzzle: '#f8fafc',
    stripe: '#8d969f',
    earLeft: '#cdd4db', earRight: '#cdd4db', earInner: '#e7b5b9',
    armLeft: '#dce1e6', armRight: '#dce1e6', pawLeft: '#f5f7f9', pawRight: '#f5f7f9',
    tailMode: 'ringed', headMode: 'silver', bodyMode: 'silver',
    whisker: '#9da6ae', line: '#495057',
  },
  {
    id: 'orange-white',
    name: 'Oyen & White',
    swatch: ['#ef9a42', '#fbf8f1'],
    eyeTop: '#9b6c17', eyeMid: '#d89d30', eyeBot: '#f7d574',
    nose: '#ec9f98', pad: '#f4aeb0',
    base: '#faf6ee', belly: '#fffdf9', muzzle: '#fffdf9',
    patchA: '#ee983e', stripe: '#c96f20',
    earLeft: '#ee983e', earRight: '#ee983e', earInner: '#f5beb8',
    armLeft: '#faf6ee', armRight: '#faf6ee', pawLeft: '#fffdf9', pawRight: '#fffdf9',
    tailMode: 'orange-tip', headMode: 'orange-white', bodyMode: 'orange-white',
    whisker: '#a69888', line: '#513d2e',
  },
  {
    id: 'tortie',
    name: 'Tortie',
    swatch: ['#332924', '#d88234', '#f0be67'],
    eyeTop: '#9e6d14', eyeMid: '#dca02c', eyeBot: '#fae078',
    nose: '#46342c', pad: '#7a5c54',
    base: '#332a25', belly: '#5e4432', muzzle: '#cf833c',
    patchA: '#d98332', patchB: '#f0be68',
    earLeft: '#332a25', earRight: '#c9762e', earInner: '#bd8a83',
    armLeft: '#3c302a', armRight: '#c87c38', pawLeft: '#e3a554', pawRight: '#3c302a',
    tailMode: 'tortie', headMode: 'tortie', bodyMode: 'tortie',
    whisker: '#c8b49c', line: '#1f1916',
  },
];

export const KEY_THEMES = {
  cream: {
    name: 'Retro Cream',
    case: '#34363c',
    caseRim: '#4a4d55',
    keyTop: '#f8f3e8',
    keySide: '#d7cebe',
    accentTop: '#ee9d47',
    accentSide: '#c97b28',
    activeTop: '#ffbe61',
    activeEmissive: '#f59a28',
    legend: '#4c463f',
    accentLegend: '#ffffff',
    mouseBody: '#f8f4ec',
    mouseBase: '#d4ccc0',
    wheel: '#ee9d47',
    leftClick: '#ffaa3b',
    rightClick: '#5cc4e8',
    pad: '#2a2c31',
  },
  matcha: {
    name: 'Matcha',
    case: '#3e4a41',
    caseRim: '#556659',
    keyTop: '#f3f6ec',
    keySide: '#c9d4be',
    accentTop: '#7ea874',
    accentSide: '#5b8252',
    activeTop: '#a4d48e',
    activeEmissive: '#6cb25c',
    legend: '#3c4a3e',
    accentLegend: '#ffffff',
    mouseBody: '#f2f5eb',
    mouseBase: '#c6d1bc',
    wheel: '#7ea874',
    leftClick: '#84d46e',
    rightClick: '#f2a463',
    pad: '#2f3932',
  },
  sakura: {
    name: 'Sakura',
    case: '#5e4b52',
    caseRim: '#7a636c',
    keyTop: '#fff5f7',
    keySide: '#e4cdd3',
    accentTop: '#ee95ab',
    accentSide: '#cc6f87',
    activeTop: '#ffb3c7',
    activeEmissive: '#ec7998',
    legend: '#5c434b',
    accentLegend: '#ffffff',
    mouseBody: '#fff5f7',
    mouseBase: '#e0c6cd',
    wheel: '#ee95ab',
    leftClick: '#ff85a8',
    rightClick: '#8fa0f7',
    pad: '#44353b',
  },
  midnight: {
    name: 'Midnight',
    case: '#1b1d23',
    caseRim: '#2e323c',
    keyTop: '#313540',
    keySide: '#20232b',
    accentTop: '#5e8ef7',
    accentSide: '#3f69c9',
    activeTop: '#78a6ff',
    activeEmissive: '#4d84ff',
    legend: '#c8d0df',
    accentLegend: '#ffffff',
    mouseBody: '#2d313c',
    mouseBase: '#1d2028',
    wheel: '#5e8ef7',
    leftClick: '#63a0ff',
    rightClick: '#d37dff',
    pad: '#181a20',
  },
};

const KEY_ROWS = [
  ['Escape', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Backspace'],
  ['Tab', 'KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP', 'BracketLeft'],
  ['CapsLock', 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon', 'Enter'],
  ['ShiftLeft', 'KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN', 'KeyM', 'Comma', 'Period', 'Slash', 'ShiftRight'],
];

const LEFT_HAND_CODES = new Set([
  'Escape', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5',
  'Tab', 'KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT',
  'CapsLock', 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG',
  'ShiftLeft', 'KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB',
  'ControlLeft', 'AltLeft', 'MetaLeft',
]);

const MODIFIER_CODES = new Set([
  'ShiftLeft', 'ShiftRight', 'ControlLeft', 'ControlRight', 'AltLeft', 'AltRight',
  'MetaLeft', 'MetaRight', 'CapsLock',
]);

const LEFT_POOL = ['KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyZ', 'KeyX', 'KeyC', 'KeyV'];
const RIGHT_POOL = ['KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'KeyN', 'KeyM', 'Comma', 'Period'];

function keyLabel(code) {
  const map = {
    Space: '␣', Enter: '↵', Backspace: '⌫', Escape: 'ESC', Tab: '⇥',
    ShiftLeft: '⇧', ShiftRight: '⇧', CapsLock: '⇪',
    ControlLeft: 'Ctrl', ControlRight: 'Ctrl', AltLeft: 'Alt', AltRight: 'Alt',
    BracketLeft: '[', Semicolon: ';', Comma: ',', Period: '.', Slash: '/',
  };
  return map[code] || code.replace(/^Key|^Digit/, '');
}

const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const lerp = (a, b, t) => a + (b - a) * t;
const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

function springStep(state, target, stiffness, damping, dt) {
  const force = (target - state.val) * stiffness;
  state.vel = (state.vel + force * dt) * Math.exp(-damping * dt);
  state.val += state.vel * dt;
  return state.val;
}

// --- Procedural Texture Generators (Canvas2D, soft fur grain, anti-aliased) ---

function addFurGrain(ctx, w, h, alpha = 0.04) {
  ctx.save();
  for (let i = 0; i < 1600; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const len = 4 + Math.random() * 10;
    ctx.strokeStyle = i % 2 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(30,22,18,${alpha * 0.7})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 3, y + len);
    ctx.stroke();
  }
  ctx.restore();
}

function makeCanvasTexture(w, h, drawFn) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function drawSoftPatch(ctx, cx, cy, rx, ry, rot, color, blur = 18) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.filter = `blur(${blur}px)`;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Spherical UV in Three.js SphereGeometry:
// u = 0.25 -> +Z (front of face!), u = 0.0 / 1.0 -> -X, u = 0.5 -> +X, u = 0.75 -> -Z (back of head)
// Wait: let's verify SphereGeometry UV!
// In Three.js SphereGeometry:
// x = -r * cos(phi) * sin(theta), y = r * cos(theta), z = r * sin(phi) * sin(theta) where phi = u * 2*PI, theta = (1 - v) * PI.
// So u = 0.25 -> phi = PI/2 -> x = 0, z = +r (FRONT FACE!).
// u = 0.0 -> x = -r (screen-left / cat's right cheek), u = 0.5 -> x = +r (screen-right / cat's left cheek).
// Canvas y = 0 is top of image = v = 1 = theta = 0 = +Y (TOP OF HEAD!).
// Canvas y = h is bottom = v = 0 = theta = PI = -Y (CHIN!).

function buildHeadTexture(coat) {
  return makeCanvasTexture(1024, 512, (ctx, w, h) => {
    const frontX = w * 0.25;
    ctx.fillStyle = coat.base;
    ctx.fillRect(0, 0, w, h);

    if (coat.headMode === 'calico') {
      // Right forehead/cheek orange patch (screen-left -> u ~ 0.12)
      drawSoftPatch(ctx, w * 0.14, h * 0.34, 155, 160, -0.25, '#ec953b', 10);
      drawSoftPatch(ctx, w * 0.08, h * 0.48, 120, 110, 0.2, '#e88b31', 12);
      // Left crown/ear charcoal patch (screen-right -> u ~ 0.37)
      drawSoftPatch(ctx, w * 0.39, h * 0.28, 160, 130, 0.22, '#2d2a28', 10);
      drawSoftPatch(ctx, w * 0.45, h * 0.42, 110, 95, -0.15, '#2b2826', 12);
      // Back of head soft patch
      drawSoftPatch(ctx, w * 0.72, h * 0.36, 165, 130, 0.1, '#2f2c2a', 14);
      drawSoftPatch(ctx, w * 0.85, h * 0.46, 130, 110, -0.2, '#ea9237', 14);
      // Clean creamy muzzle diamond
      drawSoftPatch(ctx, frontX, h * 0.65, 118, 92, 0, coat.muzzle, 14);
    } else if (coat.headMode === 'tuxedo') {
      // Crisp cute inverted-V white blaze & muzzle
      drawSoftPatch(ctx, frontX, h * 0.68, 138, 102, 0, coat.muzzle, 8);
      ctx.save();
      ctx.filter = 'blur(5px)';
      ctx.fillStyle = coat.muzzle;
      ctx.beginPath();
      ctx.moveTo(frontX, h * 0.40);
      ctx.lineTo(frontX - 110, h * 0.68);
      ctx.lineTo(frontX + 110, h * 0.68);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else if (coat.headMode === 'siamese') {
      // Airbrushed dark chocolate seal mask around face center & eyes
      drawSoftPatch(ctx, frontX, h * 0.52, 165, 120, 0, coat.point, 26);
      drawSoftPatch(ctx, frontX, h * 0.56, 120, 88, 0, '#3a2d27', 18);
      // Soft dark tint around ear bases
      drawSoftPatch(ctx, w * 0.14, h * 0.18, 85, 60, 0, coat.point, 22);
      drawSoftPatch(ctx, w * 0.36, h * 0.18, 85, 60, 0, coat.point, 22);
    } else if (coat.headMode === 'tabby' || coat.headMode === 'silver') {
      // Soft light muzzle & chin
      drawSoftPatch(ctx, frontX, h * 0.66, 118, 88, 0, coat.muzzle, 18);
      // Soft curved classic feline "M" forehead tabby marks
      ctx.save();
      ctx.filter = 'blur(6px)';
      ctx.strokeStyle = coat.stripe;
      ctx.lineCap = 'round';
      ctx.lineWidth = 11;
      // Center teardrop mark
      ctx.beginPath();
      ctx.moveTo(frontX, h * 0.14);
      ctx.lineTo(frontX, h * 0.30);
      ctx.stroke();
      // Left & right gently arched brow stripes
      for (const side of [-1, 1]) {
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(frontX + side * 26, h * 0.15);
        ctx.quadraticCurveTo(frontX + side * 42, h * 0.24, frontX + side * 22, h * 0.33);
        ctx.stroke();
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(frontX + side * 56, h * 0.19);
        ctx.quadraticCurveTo(frontX + side * 72, h * 0.27, frontX + side * 52, h * 0.35);
        ctx.stroke();
      }
      // Cheek stripes
      ctx.lineWidth = 8;
      for (const side of [-1, 1]) {
        for (let i = 0; i < 2; i++) {
          ctx.beginPath();
          ctx.moveTo(frontX + side * 130, h * (0.51 + i * 0.08));
          ctx.quadraticCurveTo(frontX + side * 172, h * (0.53 + i * 0.08), frontX + side * 212, h * (0.49 + i * 0.09));
          ctx.stroke();
        }
      }
      ctx.restore();
      if (coat.headMode === 'silver') {
        drawSoftPatch(ctx, frontX, h * 0.14, 240, 85, 0, 'rgba(135,145,155,0.45)', 24);
      }
    } else if (coat.headMode === 'orange-white') {
      drawSoftPatch(ctx, w * 0.25, h * 0.18, 250, 125, 0, coat.patchA, 12);
      drawSoftPatch(ctx, w * 0.75, h * 0.24, 270, 140, 0, coat.patchA, 14);
      drawSoftPatch(ctx, frontX, h * 0.62, 130, 115, 0, coat.muzzle, 12);
      // Soft stripes on cap
      ctx.save();
      ctx.filter = 'blur(4px)';
      ctx.strokeStyle = coat.stripe;
      ctx.lineWidth = 12;
      ctx.lineCap = 'round';
      for (const offset of [-28, 0, 28]) {
        ctx.beginPath();
        ctx.moveTo(frontX + offset, h * 0.12);
        ctx.lineTo(frontX + offset * 0.7, h * 0.29);
        ctx.stroke();
      }
      ctx.restore();
    } else if (coat.headMode === 'tortie') {
      drawSoftPatch(ctx, w * 0.16, h * 0.42, 125, 110, -0.3, coat.patchA, 18);
      drawSoftPatch(ctx, w * 0.34, h * 0.28, 95, 85, 0.2, coat.patchB, 18);
      drawSoftPatch(ctx, frontX + 45, h * 0.62, 90, 75, 0.1, coat.patchA, 16);
      drawSoftPatch(ctx, w * 0.74, h * 0.42, 145, 110, 0.2, coat.patchA, 20);
      drawSoftPatch(ctx, w * 0.82, h * 0.30, 80, 70, -0.2, coat.patchB, 16);
    }

    // Subtle soft crown warmth & under-chin ambient shading baked softly
    const chinGrad = ctx.createLinearGradient(0, h * 0.76, 0, h);
    chinGrad.addColorStop(0, 'rgba(70,45,35,0)');
    chinGrad.addColorStop(1, 'rgba(70,45,35,0.12)');
    ctx.fillStyle = chinGrad;
    ctx.fillRect(0, h * 0.76, w, h * 0.24);

    // Delicate rosy blush on cheeks
    drawSoftPatch(ctx, frontX - 102, h * 0.59, 40, 22, 0, 'rgba(240,136,136,0.22)', 12);
    drawSoftPatch(ctx, frontX + 102, h * 0.59, 40, 22, 0, 'rgba(240,136,136,0.22)', 12);

    addFurGrain(ctx, w, h, 0.032);
  });
}

// LatheGeometry UV:
// phi = u * 2*PI -> x = r*sin(phi), z = r*cos(phi).
// So front (+Z) is u = 0.0 and u = 1.0! Back (-Z) is u = 0.5!
// Right (+X, screen-right) is u = 0.25, Left (-X, screen-left) is u = 0.75.
// v = 0 is bottom (y=0), v = 1 is top (neck), so canvas y = 0 is neck, canvas y = h is bottom.
function buildBodyTexture(coat) {
  return makeCanvasTexture(1024, 512, (ctx, w, h) => {
    ctx.fillStyle = coat.base;
    ctx.fillRect(0, 0, w, h);

    // Belly cream bib wraps across u=0 and u=1
    const drawFrontOval = (ry, rx, cy, color, blur = 14) => {
      drawSoftPatch(ctx, 0, cy, rx, ry, 0, color, blur);
      drawSoftPatch(ctx, w, cy, rx, ry, 0, color, blur);
    };

    if (coat.bodyMode === 'calico') {
      drawSoftPatch(ctx, w * 0.26, h * 0.45, 165, 150, 0.15, '#ec953b', 12);
      drawSoftPatch(ctx, w * 0.72, h * 0.52, 170, 145, -0.15, '#2d2a28', 12);
      drawSoftPatch(ctx, w * 0.50, h * 0.42, 180, 140, 0.05, '#ec953b', 14);
      drawSoftPatch(ctx, w * 0.58, h * 0.65, 140, 110, -0.1, '#2f2c2a', 14);
      drawFrontOval(210, 185, h * 0.54, coat.belly, 16);
    } else if (coat.bodyMode === 'tuxedo') {
      drawFrontOval(205, 155, h * 0.52, coat.belly, 10);
    } else if (coat.bodyMode === 'siamese') {
      drawSoftPatch(ctx, w * 0.5, h * 0.48, 280, 180, 0, 'rgba(130,104,88,0.22)', 32);
      drawFrontOval(190, 175, h * 0.55, coat.belly, 24);
    } else if (coat.bodyMode === 'tabby' || coat.bodyMode === 'silver') {
      // Soft back/side tabby stripes
      ctx.save();
      ctx.filter = 'blur(8px)';
      ctx.strokeStyle = coat.stripe;
      ctx.lineWidth = 20;
      ctx.lineCap = 'round';
      for (let i = 0; i < 4; i++) {
        const y = h * (0.28 + i * 0.15);
        ctx.beginPath();
        ctx.moveTo(w * 0.18, y);
        ctx.quadraticCurveTo(w * 0.5, y - 28, w * 0.82, y);
        ctx.stroke();
      }
      ctx.restore();
      drawFrontOval(200, 175, h * 0.55, coat.belly, 20);
    } else if (coat.bodyMode === 'orange-white') {
      drawSoftPatch(ctx, w * 0.5, h * 0.46, 330, 195, 0, coat.patchA, 16);
      drawFrontOval(225, 220, h * 0.54, coat.belly, 16);
    } else if (coat.bodyMode === 'tortie') {
      drawSoftPatch(ctx, w * 0.25, h * 0.48, 150, 130, 0.2, coat.patchA, 18);
      drawSoftPatch(ctx, w * 0.68, h * 0.42, 160, 120, -0.2, coat.patchB, 18);
      drawSoftPatch(ctx, w * 0.52, h * 0.64, 150, 115, 0.1, coat.patchA, 18);
      drawFrontOval(165, 130, h * 0.54, coat.belly, 24);
    } else {
      drawFrontOval(195, 170, h * 0.55, coat.belly, 22);
    }

    // Subtle neck shadow AO baked under head
    const neckAO = ctx.createLinearGradient(0, 0, 0, h * 0.22);
    neckAO.addColorStop(0, 'rgba(60,42,32,0.16)');
    neckAO.addColorStop(1, 'rgba(60,42,32,0)');
    ctx.fillStyle = neckAO;
    ctx.fillRect(0, 0, w, h * 0.22);

    addFurGrain(ctx, w, h, 0.032);
  });
}

function buildTailTexture(coat) {
  // u along length 0 (root) -> 1 (tip)
  return makeCanvasTexture(512, 128, (ctx, w, h) => {
    ctx.fillStyle = coat.tailMode === 'calico' ? '#2c2927' : coat.base;
    ctx.fillRect(0, 0, w, h);

    if (coat.tailMode === 'calico') {
      drawSoftPatch(ctx, w * 0.18, h * 0.5, 95, 80, 0, '#ec953b', 10);
      drawSoftPatch(ctx, w * 0.55, h * 0.5, 90, 80, 0, '#faf6ee', 10);
      drawSoftPatch(ctx, w * 0.88, h * 0.5, 85, 80, 0, '#2c2927', 10);
    } else if (coat.tailMode === 'white-tip') {
      drawSoftPatch(ctx, w * 0.92, h * 0.5, 85, 95, 0, '#faf8f2', 10);
    } else if (coat.tailMode === 'siamese') {
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, coat.base);
      grad.addColorStop(0.32, '#7d685c');
      grad.addColorStop(0.68, coat.point);
      grad.addColorStop(1, '#322620');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    } else if (coat.tailMode === 'ringed') {
      ctx.fillStyle = coat.stripe;
      ctx.filter = 'blur(5px)';
      for (let i = 0; i < 6; i++) {
        ctx.fillRect(w * (0.14 + i * 0.14), 0, w * 0.055, h);
      }
      ctx.filter = 'none';
    } else if (coat.tailMode === 'orange-tip') {
      ctx.fillStyle = coat.patchA;
      ctx.fillRect(0, 0, w, h);
      drawSoftPatch(ctx, w * 0.94, h * 0.5, 70, 90, 0, '#faf6ee', 12);
    } else if (coat.tailMode === 'tortie') {
      drawSoftPatch(ctx, w * 0.28, h * 0.5, 90, 80, 0, coat.patchA, 12);
      drawSoftPatch(ctx, w * 0.65, h * 0.5, 75, 80, 0, coat.patchB, 12);
    }
    addFurGrain(ctx, w, h, 0.03);
  });
}

function buildIrisTexture(coat) {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    const cx = w / 2, cy = h / 2, r = w * 0.5;
    // Base rich vertical iris gradient (darker top from upper lash shadow, luminous bottom glow!)
    const vGrad = ctx.createLinearGradient(0, 0, 0, h);
    vGrad.addColorStop(0, coat.eyeTop);
    vGrad.addColorStop(0.48, coat.eyeMid);
    vGrad.addColorStop(0.86, coat.eyeBot);
    vGrad.addColorStop(1, coat.eyeMid);
    ctx.fillStyle = vGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle radial iris fibers
    ctx.save();
    ctx.translate(cx, cy);
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(255,255,255,0.09)' : 'rgba(20,14,10,0.08)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r * 0.25, Math.sin(a) * r * 0.25);
      ctx.lineTo(Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95);
      ctx.stroke();
    }
    ctx.restore();

    // Soft glowing lower crescent inside iris
    const glow = ctx.createRadialGradient(cx, cy + r * 0.36, 4, cx, cy + r * 0.36, r * 0.56);
    glow.addColorStop(0, 'rgba(255,255,240,0.42)');
    glow.addColorStop(1, 'rgba(255,255,240,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Subtle dark outer limbal ring
    const ring = ctx.createRadialGradient(cx, cy, r * 0.65, cx, cy, r * 1.0);
    ring.addColorStop(0, 'rgba(20,16,14,0)');
    ring.addColorStop(0.82, 'rgba(20,16,14,0.12)');
    ring.addColorStop(1, 'rgba(20,16,14,0.45)');
    ctx.fillStyle = ring;
    ctx.fillRect(0, 0, w, h);
  });
}

function buildKeycapTopTexture(label, bgHex, textHex) {
  return makeCanvasTexture(128, 128, (ctx, w, h) => {
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, w, h);

    // Subtle concave dish shading on keycap top
    const dish = ctx.createRadialGradient(w * 0.5, h * 0.45, 8, w * 0.5, h * 0.5, w * 0.62);
    dish.addColorStop(0, 'rgba(255,255,255,0.14)');
    dish.addColorStop(0.7, 'rgba(0,0,0,0)');
    dish.addColorStop(1, 'rgba(0,0,0,0.10)');
    ctx.fillStyle = dish;
    ctx.fillRect(0, 0, w, h);

    if (label) {
      ctx.fillStyle = textHex;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const fontSize = label.length > 2 ? 32 : label.length === 2 ? 40 : 50;
      ctx.font = `700 ${fontSize}px -apple-system, BlinkMacSystemFont, "SF Pro Rounded", "Segoe UI", sans-serif`;
      // Rotate 180° because keyboard is rotated Math.PI on Y so it faces the cat,
      // wait — keeping legends readable to the USER looks even cleaner and cuter!
      ctx.save();
      ctx.translate(w / 2, h / 2 + 2);
      ctx.rotate(Math.PI);
      ctx.fillText(label, 0, 0);
      ctx.restore();
    }
  });
}

function buildSoftShadowTexture() {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, w * 0.08, w / 2, h / 2, w * 0.48);
    g.addColorStop(0, 'rgba(18, 14, 12, 0.34)');
    g.addColorStop(0.55, 'rgba(18, 14, 12, 0.14)');
    g.addColorStop(1, 'rgba(18, 14, 12, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

// --- Sculpted Procedural Geometry Builders ---

function createSculptedHeadGeometry() {
  const geo = new THREE.SphereGeometry(1, 64, 48);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Chubby lower cheeks (adorable soft pear-squish silhouette!)
    const cheekFactor = Math.exp(-Math.pow((y + 0.24) / 0.45, 2));
    x *= 1 + 0.13 * cheekFactor;

    // Gentle taper toward upper crown
    if (y > 0.15) {
      const crown = (y - 0.15) / 0.85;
      x *= 1 - 0.06 * crown * crown;
    }

    // Soft forward muzzle prominence
    if (z > 0.2) {
      const muzzleBulge = Math.exp(-Math.pow(x / 0.42, 2)) * Math.exp(-Math.pow((y + 0.22) / 0.34, 2));
      z += 0.10 * muzzleBulge * z;
    }

    // Gentle flattening under chin & slight softness at back
    if (y < -0.55) {
      y = -0.55 + (y + 0.55) * 0.78;
    }
    if (z < -0.3) {
      z = -0.3 + (z + 0.3) * 0.90;
    }

    pos.setXYZ(i, x * 0.78, y * 0.63, z * 0.58);
  }
  geo.computeVertexNormals();
  return geo;
}

function createSculptedEarGeometry() {
  // Smooth organic 3D rounded-triangle cat ear shell (solid back, slightly flattened front for clean inner ear!)
  const geo = new THREE.SphereGeometry(1, 28, 24);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i); // -1..+1
    let z = pos.getZ(i);

    const t = (y + 1) * 0.5;
    const widthProfile = Math.pow(1 - t * 0.85, 0.72);
    const depthProfile = Math.pow(1 - t * 0.74, 0.78);
    // Flatten front (+z) slightly so inner-ear shell sits cleanly in front with zero z-fighting!
    const zShaped = z > 0 ? z * 0.35 : z * 1.05;
    const tipBack = -t * t * 0.10;

    const nx = x * 0.25 * widthProfile;
    const ny = t * 0.54;
    const nz = zShaped * 0.15 * depthProfile + tipBack * 0.20;

    pos.setXYZ(i, nx, ny, nz);
  }
  geo.computeVertexNormals();
  return geo;
}

function createInnerEarGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.115, 0.05);
  shape.quadraticCurveTo(-0.115, 0.25, -0.018, 0.39);
  shape.quadraticCurveTo(0.0, 0.415, 0.018, 0.39);
  shape.quadraticCurveTo(0.115, 0.25, 0.115, 0.05);
  shape.quadraticCurveTo(0, 0.025, -0.115, 0.05);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.018,
    bevelEnabled: true,
    bevelSize: 0.010,
    bevelThickness: 0.010,
    bevelSegments: 3,
    curveSegments: 18,
  });
  geo.computeVertexNormals();
  return geo;
}

function createRoundedBoxGeometry(w, h, d, r = 0.06) {
  const shape = new THREE.Shape();
  const hw = w / 2 - r;
  const hd = d / 2 - r;
  shape.moveTo(-hw, -d / 2);
  shape.lineTo(hw, -d / 2);
  shape.quadraticCurveTo(w / 2, -d / 2, w / 2, -hd);
  shape.lineTo(w / 2, hd);
  shape.quadraticCurveTo(w / 2, d / 2, hw, d / 2);
  shape.lineTo(-hw, d / 2);
  shape.quadraticCurveTo(-w / 2, d / 2, -w / 2, hd);
  shape.lineTo(-w / 2, -hd);
  shape.quadraticCurveTo(-w / 2, -d / 2, -hw, -d / 2);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, h - r * 0.6),
    bevelEnabled: true,
    bevelThickness: r * 0.35,
    bevelSize: r * 0.35,
    bevelSegments: 3,
    curveSegments: 10,
  });
  geo.rotateX(-Math.PI / 2);
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

// Smooth flexible tube with UVs and seamless cosine-capped tip (for tail & plush arms!)
function createFlexibleTube(material, segments = 36, rings = 14, capEnd = false) {
  const count = (segments + 1) * (rings + 1);
  const positions = new Float32Array(count * 3);
  const normals = new Float32Array(count * 3);
  const uvs = new Float32Array(count * 2);
  const indices = [];

  for (let i = 0; i <= segments; i++) {
    for (let j = 0; j <= rings; j++) {
      const idx = (i * (rings + 1) + j) * 2;
      uvs[idx] = i / segments;
      uvs[idx + 1] = j / rings;
    }
  }
  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < rings; j++) {
      const a = i * (rings + 1) + j;
      const b = a + rings + 1;
      indices.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);

  const mesh = new THREE.Mesh(geo, material);
  mesh.frustumCulled = false;
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  const pt = v(), tan = v(), norm = v(), binorm = v(), up = v(0, 0, 1);

  return {
    mesh,
    update(curve, radiusFn) {
      let pi = 0, ni = 0;
      for (let i = 0; i <= segments; i++) {
        const u = i / segments;
        curve.getPoint(u, pt);
        curve.getTangent(u, tan).normalize();
        norm.crossVectors(tan, up);
        if (norm.lengthSq() < 0.0005) norm.set(1, 0, 0);
        norm.normalize();
        binorm.crossVectors(tan, norm).normalize();

        let r = typeof radiusFn === 'function' ? radiusFn(u) : radiusFn;
        if (capEnd && u > 0.90) {
          const capT = (u - 0.90) / 0.10;
          r *= Math.sqrt(Math.max(0.0001, 1 - capT * capT));
        }

        for (let j = 0; j <= rings; j++) {
          const ang = (j / rings) * Math.PI * 2;
          const ca = Math.cos(ang), sa = Math.sin(ang);
          const nx = norm.x * ca + binorm.x * sa;
          const ny = norm.y * ca + binorm.y * sa;
          const nz = norm.z * ca + binorm.z * sa;
          positions[pi++] = pt.x + nx * r;
          positions[pi++] = pt.y + ny * r;
          positions[pi++] = pt.z + nz * r;
          normals[ni++] = nx;
          normals[ni++] = ny;
          normals[ni++] = nz;
        }
      }
      geo.attributes.position.needsUpdate = true;
      geo.attributes.normal.needsUpdate = true;
    },
  };
}

// --- Main Mochi 3D Companion Factory ---

export function createMochiCat(container, initialOptions = {}) {
  const opts = {
    coat: 'calico',
    keyTheme: 'cream',
    sleepSeconds: 30,
    privacyMode: false,
    showKeyboard: true,
    showMouse: true,
    showKeyChips: true,
    interactive: true,
    onStatus: null,
    ...initialOptions,
  };

  const coatMap = new Map(COATS.map(c => [c.id, c]));
  let currentCoat = coatMap.get(opts.coat) || COATS[0];
  let currentKeyTheme = KEY_THEMES[opts.keyTheme] || KEY_THEMES.cream;

  // WebGL Renderer
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(27, 1, 0.1, 100);

  // Soft Studio 3-Point + Warm Hemisphere Lighting
  const hemiLight = new THREE.HemisphereLight(0xfff9f1, 0xd8c6b8, 1.38);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff5e6, 1.12);
  keyLight.position.set(3.4, 7.6, 5.8);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 18;
  keyLight.shadow.camera.left = -3.6;
  keyLight.shadow.camera.right = 3.6;
  keyLight.shadow.camera.top = 4.0;
  keyLight.shadow.camera.bottom = -2.5;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.radius = 4;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xeef5ff, 0.42);
  fillLight.position.set(-4.5, 3.2, 4.2);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffeede, 0.72);
  rimLight.position.set(-0.6, 4.2, -5.2);
  scene.add(rimLight);

  // Desk Contact Shadow Catcher + Ambient Occlusion Decals
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 8),
    new THREE.ShadowMaterial({ opacity: 0.18 })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.005;
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  const aoTex = buildSoftShadowTexture();
  const makeAO = (x, z, sx, sz, opacity = 0.48) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(sx, sz),
      new THREE.MeshBasicMaterial({ map: aoTex, transparent: true, opacity, depthWrite: false })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.008, z);
    scene.add(m);
    return m;
  };
  const bodyAO = makeAO(0, -0.06, 2.35, 1.95, 0.52);
  const kbAO = makeAO(0.20, 1.34, 3.25, 1.48, 0.44);
  const mouseAO = makeAO(-1.46, 1.32, 0.88, 1.10, 0.36);

  // Helper for Plush Fur Material
  const furMat = (color, extra = {}) => new THREE.MeshStandardMaterial({
    color,
    roughness: 0.86,
    metalness: 0.0,
    ...extra,
  });

  // Dynamic Coat Materials
  const headMat = furMat(0xffffff);
  const bodyMat = furMat(0xffffff);
  const tailMat = furMat(0xffffff);
  const earLeftMat = furMat(currentCoat.earLeft);
  const earRightMat = furMat(currentCoat.earRight);
  const earInnerMat = furMat(currentCoat.earInner, { roughness: 0.92 });
  const muzzleMat = furMat(currentCoat.muzzle);
  const chestMat = furMat(currentCoat.belly);
  const armLeftMat = furMat(currentCoat.armLeft);
  const armRightMat = furMat(currentCoat.armRight);
  const pawLeftMat = furMat(currentCoat.pawLeft);
  const pawRightMat = furMat(currentCoat.pawRight);
  const noseMat = new THREE.MeshStandardMaterial({ color: currentCoat.nose, roughness: 0.35, metalness: 0.05 });
  const padMat = furMat(currentCoat.pad, { roughness: 0.65 });
  const lineMat = new THREE.MeshStandardMaterial({ color: currentCoat.line, roughness: 0.65 });
  const whiskerMat = new THREE.MeshStandardMaterial({ color: currentCoat.whisker, roughness: 0.5 });
  const irisMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.14, metalness: 0.02 });
  const pupilMat = new THREE.MeshStandardMaterial({ color: 0x151417, roughness: 0.08, metalness: 0.05 });
  const catchlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const tongueMat = new THREE.MeshStandardMaterial({ color: 0xf4989d, roughness: 0.38 });
  const blushMat = new THREE.MeshBasicMaterial({ color: 0xf6898e, transparent: true, opacity: 0.0, depthWrite: false });

  // --- Cat Assembly ---
  const catRoot = new THREE.Group();
  scene.add(catRoot);

  const torso = new THREE.Group();
  catRoot.add(torso);

  // Sculpted Cozy Chibi Seated Body (plump, rounded, seamless chest!)
  const bodyProfile = [
    [0.04, 0.40], [0.12, 0.68], [0.34, 0.78], [0.64, 0.75],
    [0.96, 0.65], [1.26, 0.54], [1.50, 0.46], [1.68, 0.40],
    [1.80, 0.34], [1.88, 0.24],
  ];
  const bodyCurve = new THREE.SplineCurve(bodyProfile.map(([y, r]) => new THREE.Vector2(r, y)));
  const bodyGeo = new THREE.LatheGeometry(bodyCurve.getPoints(56), 72);
  bodyGeo.scale(1.03, 1.0, 0.92);
  bodyGeo.translate(0, 0, -0.10);
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  torso.add(bodyMesh);

  // Subtle Integrated Chest Collar Fluff (no sticking-out ball!)
  const sphereGeo = new THREE.SphereGeometry(1, 36, 28);
  const chestFluff = new THREE.Mesh(sphereGeo, chestMat);
  chestFluff.position.set(0, 1.48, 0.22);
  chestFluff.scale.set(0.28, 0.16, 0.11);
  chestFluff.receiveShadow = true;
  torso.add(chestFluff);

  // Seated Tucked Hind Feet
  for (const side of [-1, 1]) {
    const foot = new THREE.Mesh(sphereGeo, side < 0 ? pawRightMat : pawLeftMat);
    foot.position.set(side * 0.45, 0.14, 0.28);
    foot.scale.set(0.22, 0.135, 0.30);
    foot.rotation.y = side * 0.22;
    foot.castShadow = true;
    foot.receiveShadow = true;
    torso.add(foot);
  }

  // Head Pivot at Cozy Neck Joint (adorable compact chibi proportions!)
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.66, -0.03);
  torso.add(headPivot);

  const head = new THREE.Group();
  head.position.set(0, 0.42, 0.06);
  headPivot.add(head);

  const headMesh = new THREE.Mesh(createSculptedHeadGeometry(), headMat);
  headMesh.castShadow = true;
  headMesh.receiveShadow = true;
  head.add(headMesh);

  // Twin Muzzle Cushions (:3) & Soft Chin
  for (const side of [-1, 1]) {
    const cushion = new THREE.Mesh(sphereGeo, muzzleMat);
    cushion.position.set(side * 0.115, -0.155, 0.51);
    cushion.scale.set(0.145, 0.112, 0.105);
    cushion.castShadow = true;
    cushion.receiveShadow = true;
    head.add(cushion);
  }
  const chin = new THREE.Mesh(sphereGeo, muzzleMat);
  chin.position.set(0, -0.255, 0.47);
  chin.scale.set(0.105, 0.07, 0.085);
  head.add(chin);

  // Cute Sculpted Heart-Triangle Nose
  const noseShape = new THREE.Shape();
  noseShape.moveTo(0, -0.036);
  noseShape.quadraticCurveTo(0.056, 0.008, 0.042, 0.034);
  noseShape.quadraticCurveTo(0, 0.044, -0.042, 0.034);
  noseShape.quadraticCurveTo(-0.056, 0.008, 0, -0.036);
  const noseGeo = new THREE.ExtrudeGeometry(noseShape, {
    depth: 0.024, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3, curveSegments: 12,
  });
  noseGeo.center();
  const nose = new THREE.Mesh(noseGeo, noseMat);
  nose.position.set(0, -0.092, 0.624);
  nose.scale.setScalar(1.08);
  nose.rotation.x = 0.14;
  head.add(nose);

  // Sweet Cat Smile (ω)
  const makeStaticTube = (pts, radius, mat, parent) => {
    const m = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 18, radius, 8, false),
      mat
    );
    parent.add(m);
    return m;
  };
  for (const side of [-1, 1]) {
    makeStaticTube([
      v(0, -0.128, 0.620),
      v(side * 0.048, -0.184, 0.622),
      v(side * 0.112, -0.172, 0.606),
      v(side * 0.145, -0.144, 0.580),
    ], 0.0115, lineMat, head);
  }

  // Animated Tongue (Grooming / Blep)
  const tongue = new THREE.Mesh(sphereGeo, tongueMat);
  tongue.position.set(0.015, -0.215, 0.618);
  tongue.scale.set(0.055, 0.098, 0.028);
  tongue.rotation.x = -0.25;
  tongue.visible = false;
  head.add(tongue);

  // Extra Petting Blush Glow
  const blushes = [];
  for (const side of [-1, 1]) {
    const b = new THREE.Mesh(sphereGeo, blushMat);
    b.position.set(side * 0.38, -0.145, 0.445);
    b.scale.set(0.115, 0.062, 0.03);
    b.rotation.y = side * 0.52;
    head.add(b);
    blushes.push(b);
  }

  // Sculpted 3D Cat Ears with Independent Twitch Pivots
  const earGeo = createSculptedEarGeometry();
  const innerEarGeo = createInnerEarGeometry();
  const earPivots = [];
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.46, 0.38, -0.01);
    pivot.rotation.set(0.08, side * 0.18, -side * 0.24);
    head.add(pivot);

    const outer = new THREE.Mesh(earGeo, side < 0 ? earRightMat : earLeftMat);
    outer.castShadow = true;
    outer.receiveShadow = true;
    pivot.add(outer);

    const inner = new THREE.Mesh(innerEarGeo, earInnerMat);
    inner.position.set(0, 0.035, 0.056);
    inner.rotation.x = -0.08;
    pivot.add(inner);

    // Tiny soft inner-ear fluff tuft
    const tuft = new THREE.Mesh(sphereGeo, chestMat);
    tuft.position.set(-side * 0.055, 0.09, 0.088);
    tuft.scale.set(0.048, 0.025, 0.022);
    tuft.rotation.z = side * 0.4;
    pivot.add(tuft);

    earPivots.push(pivot);
  }

  // Glossy Multi-Layered Eyes + 3 Expression States (Open, Happy ^ ^, Sleepy u u)
  const eyeGroups = [];
  const pupilGroups = [];
  const happyLids = [];
  const sleepyLids = [];
  const upperLashes = [];

  for (const side of [-1, 1]) {
    const socket = new THREE.Group();
    socket.position.set(side * 0.315, 0.03, 0.525);
    socket.rotation.set(-0.04, side * 0.26, -side * 0.05);
    head.add(socket);

    const openGroup = new THREE.Group();
    socket.add(openGroup);

    // Glossy Iris Dome
    const iris = new THREE.Mesh(sphereGeo, irisMat);
    iris.scale.set(0.188, 0.212, 0.072);
    openGroup.add(iris);

    // Dynamic Pupil + Catchlights Group
    const pupilGroup = new THREE.Group();
    pupilGroup.position.set(0, 0, 0.064);
    openGroup.add(pupilGroup);

    const pupil = new THREE.Mesh(sphereGeo, pupilMat);
    pupil.scale.set(0.098, 0.144, 0.026);
    pupilGroup.add(pupil);

    // Primary & Secondary Glossy Catchlight Sparkles (proud of pupil!)
    const hl1 = new THREE.Mesh(sphereGeo, catchlightMat);
    hl1.position.set(-0.054, 0.082, 0.086);
    hl1.scale.set(0.042, 0.048, 0.014);
    openGroup.add(hl1);

    const hl2 = new THREE.Mesh(sphereGeo, catchlightMat);
    hl2.position.set(0.052, -0.064, 0.084);
    hl2.scale.set(0.020, 0.020, 0.012);
    openGroup.add(hl2);

    // Delicate Upper Lash Arc
    const lash = makeStaticTube([
      v(-0.180, 0.052, 0.046),
      v(-0.082, 0.184, 0.066),
      v(0.082, 0.184, 0.066),
      v(0.180, 0.052, 0.046),
    ], 0.0115, lineMat, openGroup);
    upperLashes.push(lash);

    // Happy Petting Squint (^ ^)
    const happy = makeStaticTube([
      v(-0.165, -0.035, 0.068),
      v(-0.065, 0.075, 0.085),
      v(0.065, 0.075, 0.085),
      v(0.165, -0.035, 0.068),
    ], 0.018, lineMat, socket);
    happy.visible = false;
    happyLids.push(happy);

    // Peaceful Sleepy / Blinking Closed Lid (u u)
    const sleepy = makeStaticTube([
      v(-0.165, 0.025, 0.068),
      v(-0.065, -0.068, 0.085),
      v(0.065, -0.068, 0.085),
      v(0.165, 0.025, 0.068),
    ], 0.016, lineMat, socket);
    sleepy.visible = false;
    sleepyLids.push(sleepy);

    eyeGroups.push(openGroup);
    pupilGroups.push({ group: pupilGroup, mesh: pupil });
  }

  // Delicate Whiskers with Cheek Pivots
  const whiskerGroups = [];
  for (const side of [-1, 1]) {
    const wg = new THREE.Group();
    wg.position.set(side * 0.34, -0.15, 0.45);
    head.add(wg);
    for (let i = 0; i < 3; i++) {
      const spreadY = (1 - i) * 0.055;
      makeStaticTube([
        v(0, spreadY * 0.45, 0),
        v(side * 0.22, spreadY * 0.65 - 0.01, 0.04),
        v(side * 0.44, spreadY * 1.15 - 0.045, -0.02),
      ], 0.0055, whiskerMat, wg);
    }
    whiskerGroups.push(wg);
  }

  // Fluid Tapered Multi-Segment Tail (seamless rounded tip!)
  const tailPts = [
    v(0.16, 0.26, -0.56),
    v(0.68, 0.20, -0.60),
    v(1.12, 0.34, -0.52),
    v(1.42, 0.72, -0.44),
    v(1.64, 1.06, -0.36),
  ];
  const tailCurve = new THREE.CatmullRomCurve3(tailPts);
  const tailTube = createFlexibleTube(tailMat, 48, 14, true);
  catRoot.add(tailTube.mesh);

  // --- Tactile 65% Mechanical Keyboard ---
  const keyboard = new THREE.Group();
  keyboard.position.set(0.20, 0.085, 1.34);
  keyboard.rotation.y = Math.PI;
  keyboard.rotation.x = -0.055; // gently tilted toward the cat!
  scene.add(keyboard);

  const kbCaseMat = new THREE.MeshStandardMaterial({ color: currentKeyTheme.case, roughness: 0.58, metalness: 0.12 });
  const kbRimMat = new THREE.MeshStandardMaterial({ color: currentKeyTheme.caseRim, roughness: 0.48, metalness: 0.18 });

  const kbBase = new THREE.Mesh(createRoundedBoxGeometry(2.74, 0.145, 1.06, 0.09), kbCaseMat);
  kbBase.castShadow = true;
  kbBase.receiveShadow = true;
  keyboard.add(kbBase);

  const kbPlate = new THREE.Mesh(createRoundedBoxGeometry(2.62, 0.03, 0.96, 0.06), kbRimMat);
  kbPlate.position.y = 0.065;
  kbPlate.receiveShadow = true;
  keyboard.add(kbPlate);

  const keyByCode = new Map();
  const keyList = [];
  const keycapTextures = [];

  function createKeycapMaterial(code, isAccent, isActive) {
    const topColor = isActive ? currentKeyTheme.activeTop : isAccent ? currentKeyTheme.accentTop : currentKeyTheme.keyTop;
    const sideColor = isAccent ? currentKeyTheme.accentSide : currentKeyTheme.keySide;
    const textColor = isAccent ? currentKeyTheme.accentLegend : currentKeyTheme.legend;
    const topTex = buildKeycapTopTexture(code === 'Space' ? '' : keyLabel(code), topColor, textColor);
    keycapTextures.push(topTex);

    const sideMat = new THREE.MeshStandardMaterial({ color: sideColor, roughness: 0.52 });
    const topMat = new THREE.MeshStandardMaterial({
      map: topTex,
      roughness: 0.42,
      emissive: isActive ? new THREE.Color(currentKeyTheme.activeEmissive) : new THREE.Color(0x000000),
      emissiveIntensity: isActive ? 0.45 : 0,
    });
    return [sideMat, sideMat, topMat, sideMat, sideMat, sideMat];
  }

  function buildKeyboardCaps() {
    // Dispose previous keycaps if theme changed
    for (const k of keyList) {
      keyboard.remove(k.cap);
      k.cap.geometry.dispose();
    }
    keyList.length = 0;
    keyByCode.clear();
    while (keycapTextures.length) keycapTextures.pop().dispose();

    const makeCap = (code, w, d, x, z, isAccent = false) => {
      const geo = new THREE.BoxGeometry(w, 0.072, d);
      const baseMat = createKeycapMaterial(code, isAccent, false);
      const activeMat = createKeycapMaterial(code, isAccent, true);
      const cap = new THREE.Mesh(geo, baseMat);
      cap.position.set(x, 0.115, z);
      cap.castShadow = true;
      cap.receiveShadow = true;
      keyboard.add(cap);
      const entry = {
        code, cap, p: v(), baseMat, activeMat,
        down: false, glow: 0, yRest: 0.115,
      };
      keyByCode.set(code, entry);
      keyList.push(entry);
    };

    KEY_ROWS.forEach((row, r) => {
      row.forEach((code, c) => {
        const isAccent = (r === 0 && c === 0) || code === 'Enter';
        const x = -1.16 + c * 0.211 + r * 0.012;
        const z = -0.355 + r * 0.195;
        makeCap(code, 0.182, 0.158, x, z, isAccent);
      });
    });

    // Bottom row: Ctrl, Alt, Space, Alt, Ctrl
    makeCap('ControlLeft', 0.24, 0.152, -1.04, 0.405, false);
    makeCap('AltLeft', 0.22, 0.152, -0.76, 0.405, false);
    makeCap('Space', 1.02, 0.152, 0.0, 0.405, true);
    makeCap('AltRight', 0.22, 0.152, 0.76, 0.405, false);
    makeCap('ControlRight', 0.24, 0.152, 1.04, 0.405, false);

    keyboard.updateMatrixWorld(true);
    for (const k of keyList) k.cap.getWorldPosition(k.p);
  }
  buildKeyboardCaps();

  // --- Sculpted Ergonomic Mouse + Mousepad ---
  const mousePad = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.44, 0.016, 36),
    new THREE.MeshStandardMaterial({ color: currentKeyTheme.pad, roughness: 0.92 })
  );
  mousePad.position.set(-1.46, 0.012, 1.32);
  mousePad.scale.set(0.95, 1, 1.15);
  mousePad.receiveShadow = true;
  scene.add(mousePad);

  const mouseGroup = new THREE.Group();
  mouseGroup.position.set(-1.46, 0.105, 1.32);
  scene.add(mouseGroup);

  const mouseBodyMat = new THREE.MeshStandardMaterial({ color: currentKeyTheme.mouseBody, roughness: 0.34, metalness: 0.05 });
  const mouseBaseMat = new THREE.MeshStandardMaterial({ color: currentKeyTheme.mouseBase, roughness: 0.65 });
  const mouseBtnLeftMat = new THREE.MeshStandardMaterial({ color: currentKeyTheme.mouseBody, roughness: 0.32, metalness: 0.05, emissive: new THREE.Color(currentKeyTheme.leftClick), emissiveIntensity: 0 });
  const mouseBtnRightMat = new THREE.MeshStandardMaterial({ color: currentKeyTheme.mouseBody, roughness: 0.32, metalness: 0.05, emissive: new THREE.Color(currentKeyTheme.rightClick), emissiveIntensity: 0 });
  const wheelMat = new THREE.MeshStandardMaterial({ color: currentKeyTheme.wheel, roughness: 0.38, emissive: new THREE.Color(currentKeyTheme.wheel), emissiveIntensity: 0 });

  const mouseBase = new THREE.Mesh(sphereGeo, mouseBaseMat);
  mouseBase.position.set(0, -0.045, 0);
  mouseBase.scale.set(0.225, 0.065, 0.335);
  mouseBase.castShadow = true;
  mouseBase.receiveShadow = true;
  mouseGroup.add(mouseBase);

  const mouseShell = new THREE.Mesh(sphereGeo, mouseBodyMat);
  mouseShell.scale.set(0.215, 0.105, 0.32);
  mouseShell.castShadow = true;
  mouseShell.receiveShadow = true;
  mouseGroup.add(mouseShell);

  // Separate sculpted Left-Click (+X, inner index-finger side) and Right-Click (-X, outer middle-finger side) front caps (+Z)
  const mouseBtnLeft = new THREE.Mesh(sphereGeo, mouseBtnLeftMat);
  mouseBtnLeft.position.set(0.074, 0.052, 0.142);
  mouseBtnLeft.scale.set(0.108, 0.062, 0.172);
  mouseBtnLeft.rotation.y = 0.09;
  mouseGroup.add(mouseBtnLeft);

  const mouseBtnRight = new THREE.Mesh(sphereGeo, mouseBtnRightMat);
  mouseBtnRight.position.set(-0.074, 0.052, 0.142);
  mouseBtnRight.scale.set(0.108, 0.062, 0.172);
  mouseBtnRight.rotation.y = -0.09;
  mouseGroup.add(mouseBtnRight);

  // Delicate center split seam between L/R mouse buttons on front (+Z)
  makeStaticTube([
    v(0, 0.106, 0.02),
    v(0, 0.098, 0.145),
    v(0, 0.064, 0.272),
  ], 0.005, mouseBaseMat, mouseGroup);

  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.036, 16), wheelMat);
  wheel.rotation.z = Math.PI / 2;
  wheel.position.set(0, 0.088, 0.122);
  mouseGroup.add(wheel);

  // --- Articulated Plush Arms & Toe-Bean Paws ---
  const paws = {};
  for (const side of ['left', 'right']) {
    // Note: 'left' is screen-left (-X, cat's right hand -> mouse & right-half keys)
    // 'right' is screen-right (+X, cat's left hand -> left-half keys & grooming paw!)
    const sign = side === 'left' ? -1 : 1;
    const armMat = side === 'left' ? armRightMat : armLeftMat;
    const pawMat = side === 'left' ? pawRightMat : pawLeftMat;

    const pawGroup = new THREE.Group();
    pawGroup.position.set(sign * 0.45, 0.25, 0.68);
    catRoot.add(pawGroup);

    const pawMain = new THREE.Mesh(sphereGeo, pawMat);
    pawMain.scale.set(0.158, 0.098, 0.205);
    pawMain.castShadow = true;
    pawMain.receiveShadow = true;
    pawGroup.add(pawMain);

    // 3 Cute Front Toe Lobes
    for (const tx of [-0.068, 0, 0.068]) {
      const toe = new THREE.Mesh(sphereGeo, pawMat);
      toe.position.set(tx, -0.015, 0.155 - Math.abs(tx) * 0.32);
      toe.scale.set(0.052, 0.054, 0.068);
      toe.castShadow = true;
      pawGroup.add(toe);
    }

    // Adorable Pink Toe Beans Underneath (visible when paw lifts or grooms!)
    const mainPad = new THREE.Mesh(sphereGeo, padMat);
    mainPad.position.set(0, -0.088, 0.02);
    mainPad.scale.set(0.068, 0.022, 0.064);
    pawGroup.add(mainPad);

    for (const [bx, bz] of [[-0.062, 0.115], [0, 0.14], [0.062, 0.115]]) {
      const bean = new THREE.Mesh(sphereGeo, padMat);
      bean.position.set(bx, -0.086, bz);
      bean.scale.set(0.028, 0.018, 0.032);
      pawGroup.add(bean);
    }

    const tube = createFlexibleTube(armMat, 26, 12, false);
    catRoot.add(tube.mesh);

    // Seamless rounded shoulder cap tucked inside torso (eliminates flat tube top!)
    const shoulderCap = new THREE.Mesh(sphereGeo, armMat);
    shoulderCap.scale.set(0.175, 0.185, 0.175);
    shoulderCap.castShadow = true;
    shoulderCap.receiveShadow = true;
    catRoot.add(shoulderCap);

    paws[side] = {
      group: pawGroup,
      tube,
      shoulderCap,
      curve: new THREE.QuadraticBezierCurve3(v(), v(), v()),
      pos: pawGroup.position.clone(),
      vel: v(),
      from: pawGroup.position.clone(),
      goal: pawGroup.position.clone(),
      tapAt: -10000,
      key: null,
      held: false,
      pendingChip: null,
      squash: 0,
    };
  }

  // --- Coat & Theme Application ---
  let headTex = null, bodyTex = null, tailTex = null, irisTex = null;

  function applyCoat(coatId) {
    currentCoat = coatMap.get(coatId) || COATS[0];
    if (headTex) headTex.dispose();
    if (bodyTex) bodyTex.dispose();
    if (tailTex) tailTex.dispose();
    if (irisTex) irisTex.dispose();

    headTex = buildHeadTexture(currentCoat);
    bodyTex = buildBodyTexture(currentCoat);
    tailTex = buildTailTexture(currentCoat);
    irisTex = buildIrisTexture(currentCoat);

    headMat.map = headTex; headMat.needsUpdate = true;
    bodyMat.map = bodyTex; bodyMat.needsUpdate = true;
    tailMat.map = tailTex; tailMat.needsUpdate = true;
    irisMat.map = irisTex; irisMat.needsUpdate = true;

    earLeftMat.color.set(currentCoat.earLeft);
    earRightMat.color.set(currentCoat.earRight);
    earInnerMat.color.set(currentCoat.earInner);
    muzzleMat.color.set(currentCoat.muzzle);
    chestMat.color.set(currentCoat.belly);
    armLeftMat.color.set(currentCoat.armLeft);
    armRightMat.color.set(currentCoat.armRight);
    pawLeftMat.color.set(currentCoat.pawLeft);
    pawRightMat.color.set(currentCoat.pawRight);
    noseMat.color.set(currentCoat.nose);
    padMat.color.set(currentCoat.pad);
    lineMat.color.set(currentCoat.line);
    whiskerMat.color.set(currentCoat.whisker);
  }

  const mouseBaseColorObj = new THREE.Color(currentKeyTheme.mouseBody);
  const leftClickColorObj = new THREE.Color(currentKeyTheme.leftClick);
  const rightClickColorObj = new THREE.Color(currentKeyTheme.rightClick);

  function applyKeyTheme(themeId) {
    currentKeyTheme = KEY_THEMES[themeId] || KEY_THEMES.cream;
    kbCaseMat.color.set(currentKeyTheme.case);
    kbRimMat.color.set(currentKeyTheme.caseRim);
    mouseBodyMat.color.set(currentKeyTheme.mouseBody);
    mouseBaseMat.color.set(currentKeyTheme.mouseBase);
    mouseBaseColorObj.set(currentKeyTheme.mouseBody);
    leftClickColorObj.set(currentKeyTheme.leftClick);
    rightClickColorObj.set(currentKeyTheme.rightClick);
    mouseBtnLeftMat.emissive.set(currentKeyTheme.leftClick);
    mouseBtnRightMat.emissive.set(currentKeyTheme.rightClick);
    wheelMat.color.set(currentKeyTheme.wheel);
    wheelMat.emissive.set(currentKeyTheme.wheel);
    mousePad.material.color.set(currentKeyTheme.pad);
    buildKeyboardCaps();
  }

  applyCoat(currentCoat.id);

  // --- Floating Overlay Particles (Hearts, Sleep zZz, Key Chips) ---
  const fxLayer = document.createElement('div');
  fxLayer.className = 'mochi-fx-layer';
  fxLayer.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden;';
  container.appendChild(fxLayer);

  const particles = [];
  const keyChips = [];

  function spawnParticle(kind, worldPos, text) {
    const el = document.createElement('span');
    el.className = `mochi-fx mochi-fx-${kind}`;
    el.textContent = text;
    el.setAttribute('aria-hidden', 'true');
    fxLayer.appendChild(el);
    particles.push({
      kind, el,
      origin: worldPos.clone(),
      born: performance.now(),
      life: kind === 'heart' ? 1400 + Math.random() * 450 : 2100,
      driftX: (Math.random() - 0.5) * 34,
      phase: Math.random() * Math.PI * 2,
      scale: kind === 'heart' ? 0.78 + Math.random() * 0.45 : 0.85 + Math.random() * 0.45,
    });
    if (particles.length > 26) particles.shift().el.remove();
  }

  function spawnKeyChip(code, keyObj) {
    if (!opts.showKeyChips || opts.privacyMode || !opts.showKeyboard) return;
    const now = performance.now();
    const el = document.createElement('span');
    el.className = 'mochi-key-chip';
    el.textContent = keyLabel(code);
    el.setAttribute('aria-hidden', 'true');
    fxLayer.appendChild(el);
    keyChips.push({
      el, code, key: keyObj, born: now, release: heldKeys.has(code) ? 0 : now + 150,
    });
    if (keyChips.length > 20) keyChips.shift().el.remove();
  }

  // --- Animation & Interaction State ---
  const state = {
    last: performance.now(),
    lastInput: performance.now(),
    mouseAt: -10000,
    typingAt: -10000,
    leftHandTypingAt: -10000,  // user's left hand (screen-right 'right' paw)
    rightHandTypingAt: -10000, // user's right hand (screen-left 'left' paw)
    scrollAt: -10000,
    clickAt: -10000,
    leftClickAt: -10000,
    rightClickAt: -10000,
    midClickAt: -10000,
    leftClickGlow: 0,
    rightClickGlow: 0,
    midClickGlow: 0,
    wakeShakeAt: -10000,
    wasSleeping: false,
    forceSleep: false,
    petting: false,
    petRubX: 0,
    mouseDown: false,
    mouseDownAt: -10000,
    mouseLeftDown: false,
    mouseRightDown: false,
    mouseMidDown: false,
    demo: false,
    typingEnergy: 0,
    typingSideBias: 0,
    gaze: v(),
    target: v(),
    lastKeyGaze: v(0, -0.48, 0),
    mouseMovedAt: -10000,
    gazePhaseAt: performance.now(),
    cursorProximity: 0,
    sleepBlend: 0,
    drowsyBlend: 0,
    petBlend: 0,
    groomBlend: 0,
    daydreamBlend: 0,
    comboBlend: 0,
    mouseBlend: 0,
    lean: { val: 0, vel: 0 },
    torsoYaw: { val: 0, vel: 0 },
    headTilt: { val: 0, vel: 0 },
    headNod: { val: 0, vel: 0 },
    headYaw: { val: 0, vel: 0 },
    bounce: { val: 0, vel: 0 },
    mouseX: 0,
    mouseZ: 0,
    wheelAngle: 0,
    breathPhase: 0,
    tailPhase: 0,
    wagFreq: 1.45,
    wagAmp: 0.105,
    blinkAt: performance.now() + 2500,
    blinkStart: -10000,
    doubleBlink: false,
    earTwitchAt: performance.now() + 4200,
    earTwitchSide: 0,
    idleMode: 'none', // 'none' | 'groom' | 'daydream'
    idleStart: 0,
    nextIdleAt: performance.now() + 8500,
    lastHeartAt: 0,
    lastZzzAt: 0,
    zzzStep: 0,
    statusText: '',
  };

  const heldKeys = new Map();
  const heldBySide = { left: [], right: [] }; // screen sides: 'right' = user left hand, 'left' = user right hand
  let demoTimers = [];

  function isKeyObjHeld(keyObj) {
    if (!keyObj) return false;
    for (const info of heldKeys.values()) {
      if (info.keyObj === keyObj) return true;
    }
    return false;
  }

  function setStatus(msg) {
    if (msg !== state.statusText) {
      state.statusText = msg;
      opts.onStatus?.(msg);
    }
  }

  function wake(silent = false) {
    const now = performance.now();
    if (state.sleepBlend > 0.35) {
      state.wakeShakeAt = now;
      if (!silent) setStatus('Yaaawn… wide awake!');
    }
    state.lastInput = now;
    state.forceSleep = false;
    state.idleMode = 'none';
    state.idleStart = 0;
    state.nextIdleAt = now + 9000 + Math.random() * 4000;
  }

  function pressKey(code, explicitHand = null) {
    const now = performance.now();
    if (code && heldKeys.has(code)) {
      const held = heldKeys.get(code);
      // Refresh non-modifier keys on OS repeat; keep fixed age on modifiers because macOS FlagsChanged drops keyup on shortcuts.
      if (!held.isModifier) held.touchedAt = now;
      return;
    }
    wake(true);
    state.typingAt = now;
    state.typingEnergy = Math.min(1, state.typingEnergy + 0.28);

    // Determine paw: screen-right ('right') = cat's left hand; screen-left ('left') = cat's right hand
    const mouseEngaged = state.mouseDown || (now - state.mouseAt < 2200);
    let screenSide;
    let resolvedCode = code;
    if (explicitHand) {
      screenSide = explicitHand === 'left' ? 'right' : 'left';
      if (!resolvedCode || !keyByCode.has(resolvedCode)) {
        const pool = explicitHand === 'left' ? LEFT_POOL : RIGHT_POOL;
        resolvedCode = pool[Math.floor(Math.random() * pool.length)];
      }
    } else {
      if (code === 'Space' && (mouseEngaged || heldBySide.right.length > 0)) {
        screenSide = 'right';
      } else {
        screenSide = LEFT_HAND_CODES.has(code) ? 'right' : 'left';
      }
    }

    if (screenSide === 'right') state.leftHandTypingAt = now;
    else {
      state.rightHandTypingAt = now;
      // Right hand moved to the keyboard, so clear any lingering held mouse state
      state.mouseDown = state.mouseLeftDown = state.mouseRightDown = state.mouseMidDown = false;
    }

    const keyObj = keyByCode.get(resolvedCode) || keyByCode.get(screenSide === 'right' ? 'KeyF' : 'KeyJ');
    if (code) {
      heldKeys.set(code, {
        heldAt: now,
        touchedAt: now,
        isModifier: MODIFIER_CODES.has(code),
        keyObj,
        screenSide,
      });
    }
    const p = paws[screenSide];
    p.from.copy(p.pos);
    p.goal.copy(keyObj.p);
    // When pressing Space with the left paw while the right paw is on the mouse, aim at the left half of Spacebar
    if (resolvedCode === 'Space' && screenSide === 'right') {
      p.goal.x += 0.24;
    }
    p.goal.y += 0.135;
    p.tapAt = now;
    p.key = keyObj;
    p.held = !!code;
    p.pendingChip = code || null;
    keyObj.down = true;
    keyObj.downAt = now;
    keyObj.glow = 1;

    if (code) {
      const stack = heldBySide[screenSide];
      const idx = stack.indexOf(code);
      if (idx !== -1) stack.splice(idx, 1);
      stack.push(code);
    }

    // Slight torso lean, bounce impulse, and key-tracking eye glance target!
    // Smoothly balance typingSideBias when both hands are typing rapidly so torso doesn't whip left-right
    const bothHandsActive = (now - state.leftHandTypingAt < 260) && (now - state.rightHandTypingAt < 260);
    state.typingSideBias = bothHandsActive ? 0 : (screenSide === 'right' ? 1 : -1);
    state.lastKeyGaze.set(clamp(keyObj.p.x * 0.72, -0.88, 0.88), clamp(-0.52 + (keyObj.p.z - 1.32) * 0.28, -0.72, -0.28), 0);
    state.bounce.vel -= 0.24;
    if (screenSide === 'right' && mouseEngaged && opts.showMouse) {
      setStatus('WASD + Mouse combo mode 🎮');
    } else {
      setStatus('Typing along with you ✨');
    }

    // If tap came from privacy/hand-only signal without keyup, auto-release cleanly
    if (!code) {
      setTimeout(() => {
        if (!isKeyObjHeld(keyObj)) keyObj.down = false;
        if (p.key === keyObj && heldBySide[screenSide].length === 0) p.held = false;
      }, 115);
    }
  }

  function releaseKey(code) {
    const heldInfo = heldKeys.get(code);
    heldKeys.delete(code);
    const now = performance.now();
    for (const chip of keyChips) {
      if (chip.code === code && !chip.release) chip.release = now;
    }
    const keyObj = heldInfo?.keyObj || keyByCode.get(code);
    if (keyObj && !isKeyObjHeld(keyObj)) keyObj.down = false;

    for (const side of ['left', 'right']) {
      const stack = heldBySide[side];
      const idx = stack.indexOf(code);
      if (idx !== -1) stack.splice(idx, 1);
      const p = paws[side];
      if (stack.length > 0) {
        // Still holding another key on this hand (e.g. holding W while releasing D) -> smoothly keep pressing it!
        const fallbackCode = stack[stack.length - 1];
        const fallbackKey = (heldKeys.get(fallbackCode)?.keyObj) || keyByCode.get(fallbackCode);
        if (fallbackKey) {
          p.key = fallbackKey;
          p.goal.copy(fallbackKey.p);
          if (fallbackCode === 'Space' && side === 'right') p.goal.x += 0.24;
          p.goal.y += 0.135;
          p.held = true;
        }
      } else {
        p.held = false;
      }
    }
  }

  function clearInputs() {
    for (const code of [...heldKeys.keys()]) releaseKey(code);
    heldBySide.left.length = 0;
    heldBySide.right.length = 0;
    paws.left.held = false;
    paws.right.held = false;
    paws.left.pendingChip = null;
    paws.right.pendingChip = null;
    for (const k of keyList) k.down = false;
    const now = performance.now();
    for (const chip of keyChips) {
      if (!chip.release) chip.release = now;
    }
    state.mouseDown = false;
    state.mouseLeftDown = false;
    state.mouseRightDown = false;
    state.mouseMidDown = false;
    state.petting = false;
  }

  function setMouseDown(down, button = 'left') {
    const now = performance.now();
    const isDown = !!down;
    if (button === 'right') state.mouseRightDown = isDown;
    else if (button === 'middle') state.mouseMidDown = isDown;
    else state.mouseLeftDown = isDown;
    state.mouseDown = state.mouseLeftDown || state.mouseRightDown || state.mouseMidDown;
    if (isDown) {
      wake(true);
      state.mouseAt = now;
      state.mouseDownAt = now;
      state.clickAt = now;
      if (button === 'right') { state.rightClickAt = now; state.rightClickGlow = 1; }
      else if (button === 'middle') { state.midClickAt = now; state.midClickGlow = 1; }
      else { state.leftClickAt = now; state.leftClickGlow = 1; }
    }
  }

  function setPointerNormalized(nx, ny, isRemote = false) {
    const now = performance.now();
    state.target.set(clamp(nx, -1, 1), clamp(ny, -1, 1), 0);
    // Proximity to cat face center (around nx=0, ny=0.15) dilates pupils!
    const dist = Math.hypot(nx, ny - 0.12);
    state.cursorProximity = clamp(1 - dist * 1.15, 0, 1);
    if (state.petting) {
      state.petRubX = clamp(nx * 1.6, -1, 1);
    }
    wake(true);
    state.mouseAt = now;
    state.mouseMovedAt = now;
    if (!state.petting && !state.demo && !isRemote && now - state.typingAt > 900) {
      setStatus('Eyes & paw following your mouse');
    }
  }

  function triggerClick(button = 'left') {
    wake(true);
    const now = performance.now();
    state.mouseAt = now;
    state.clickAt = now;
    if (button === 'right') { state.rightClickAt = now; state.rightClickGlow = 1; }
    else if (button === 'middle') { state.midClickAt = now; state.midClickGlow = 1; }
    else { state.leftClickAt = now; state.leftClickGlow = 1; }
  }

  function triggerScroll(delta = 1) {
    wake(true);
    const now = performance.now();
    state.mouseAt = now;
    state.scrollAt = now;
    state.wheelAngle += Math.sign(delta || 1) * 0.85;
  }

  function stopDemo() {
    demoTimers.forEach(clearTimeout);
    demoTimers = [];
    state.demo = false;
    clearInputs();
  }

  function triggerDemo() {
    stopDemo();
    wake(true);
    state.demo = true;
    setStatus('Watch Mochi type!');
    const seq = ['KeyH', 'KeyE', 'KeyL', 'KeyL', 'KeyO', 'Space', 'KeyM', 'KeyO', 'KeyC', 'KeyH', 'KeyI', 'Enter'];
    seq.forEach((code, idx) => {
      demoTimers.push(setTimeout(() => pressKey(code), idx * 145));
      demoTimers.push(setTimeout(() => releaseKey(code), idx * 145 + 95));
    });
    demoTimers.push(setTimeout(() => {
      state.demo = false;
      setStatus('Now it’s your turn to type!');
    }, seq.length * 145 + 320));
  }

  function triggerComboDemo() {
    stopDemo();
    wake(true);
    state.demo = true;
    setStatus('WASD + Mouse combo mode 🎮');
    // Simulate natural WASD + Space on left hand while aiming & clicking mouse with right hand!
    const steps = [
      [0, () => { setPointerNormalized(-0.35, 0.15, true); pressKey('KeyW'); }],
      [180, () => { setPointerNormalized(-0.10, 0.25, true); setMouseDown(true, 'left'); }],
      [340, () => { setMouseDown(false, 'left'); pressKey('KeyD'); setPointerNormalized(0.28, 0.18, true); }],
      [560, () => { releaseKey('KeyD'); setPointerNormalized(0.45, -0.05, true); triggerClick('right'); }],
      [760, () => { pressKey('KeyA'); setPointerNormalized(0.05, 0.10, true); }],
      [980, () => { pressKey('Space'); setMouseDown(true, 'left'); setPointerNormalized(-0.30, 0.28, true); }],
      [1180, () => { releaseKey('Space'); releaseKey('KeyA'); setMouseDown(false, 'left'); setPointerNormalized(-0.48, 0.05, true); }],
      [1380, () => { pressKey('KeyS'); triggerScroll(1); setPointerNormalized(-0.15, -0.10, true); }],
      [1620, () => { releaseKey('KeyW'); releaseKey('KeyS'); pressKey('KeyE'); triggerClick('right'); setPointerNormalized(0.22, 0.14, true); }],
      [1840, () => { releaseKey('KeyE'); }],
      [2150, () => { state.demo = false; setStatus('Try holding W/A/S/D while moving & clicking your mouse!'); }],
    ];
    for (const [delay, fn] of steps) {
      demoTimers.push(setTimeout(fn, delay));
    }
  }

  function triggerGroom() {
    stopDemo();
    wake(true);
    state.mouseAt = -10000;
    state.idleMode = 'groom';
    state.idleStart = performance.now();
    setStatus('Grooming paw…');
  }

  function triggerDaydream() {
    stopDemo();
    wake(true);
    state.mouseAt = -10000;
    state.idleMode = 'daydream';
    state.idleStart = performance.now();
    setStatus('Daydreaming…');
  }

  function triggerNap() {
    stopDemo();
    state.idleMode = 'none';
    state.forceSleep = true;
    setStatus('Zzz… taking a cozy nap.');
  }

  function triggerWake() {
    wake(false);
  }

  // --- Interactive DOM Events (when running in browser/preview or local window petting) ---
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();

  function hitHead(event) {
    const rect = renderer.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    ndc.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    );
    raycaster.setFromCamera(ndc, camera);
    return raycaster.intersectObject(headMesh, false).length > 0;
  }

  const onKeyDown = e => {
    if (!opts.interactive) return;
    const isModifierSelf = e.code === 'ControlLeft' || e.code === 'ControlRight' || e.code === 'AltLeft' || e.code === 'AltRight' || e.code === 'ShiftLeft' || e.code === 'ShiftRight';
    if (!isModifierSelf && (e.metaKey || e.ctrlKey || e.altKey)) return;
    if (e.target && e.target.closest && e.target.closest('button,input,select,textarea') && (e.code === 'Space' || e.code === 'Enter')) return;
    if (e.code === 'Space') e.preventDefault();
    if (state.demo) stopDemo();
    if (opts.privacyMode) {
      pressKey(null, LEFT_HAND_CODES.has(e.code) ? 'left' : 'right');
    } else {
      pressKey(e.code);
    }
  };
  const onKeyUp = e => {
    if (!opts.interactive && !heldKeys.has(e.code)) return;
    releaseKey(e.code);
  };
  const onPointerMove = e => {
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left - rect.width / 2) / (rect.width * 0.42);
    const ny = -(e.clientY - rect.top - rect.height * 0.42) / (rect.height * 0.42);
    renderer.domElement.style.cursor = hitHead(e) ? (state.petting ? 'grabbing' : 'grab') : 'default';
    if (opts.interactive || state.petting) {
      setPointerNormalized(nx, ny, false);
    }
  };
  const domButtonName = b => (b === 2 ? 'right' : b === 1 ? 'middle' : 'left');
  const onPointerDown = e => {
    if (e.button === 0 && hitHead(e)) {
      wake(true);
      state.petting = true;
      state.idleMode = 'none';
      renderer.domElement.style.cursor = 'grabbing';
      try { renderer.domElement.setPointerCapture(e.pointerId); } catch {}
      setStatus('Purrrr… loves head pats ♥');
      const headWorld = v(0, 0.55, 0.2).applyMatrix4(head.matrixWorld);
      spawnParticle('heart', headWorld, '♥');
      state.lastHeartAt = performance.now();
    } else if (opts.interactive) {
      const btn = domButtonName(e.button);
      setMouseDown(true, btn);
      if (!state.demo && nowOrPerf() - state.typingAt > 900) {
        setStatus(btn === 'right' ? 'Right click 🖱️' : btn === 'middle' ? 'Middle click 🖱️' : 'Left click 🖱️');
      }
    }
  };
  const nowOrPerf = () => performance.now();
  const onPointerUp = e => {
    if (state.petting) {
      state.petting = false;
      state.petRubX = 0;
      renderer.domElement.style.cursor = 'default';
    }
    if (e && typeof e.button === 'number') {
      setMouseDown(false, domButtonName(e.button));
    } else {
      state.mouseDown = state.mouseLeftDown = state.mouseRightDown = state.mouseMidDown = false;
    }
  };
  const onCanvasContextMenu = e => {
    if (opts.interactive) e.preventDefault();
  };
  const onWheel = e => {
    if (!opts.interactive) return;
    triggerScroll(e.deltaY);
  };

  const onVisibilityChange = () => {
    if (document.hidden) clearInputs();
  };

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', clearInputs);
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('pointermove', onPointerMove);
  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  renderer.domElement.addEventListener('contextmenu', onCanvasContextMenu);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', clearInputs);
  renderer.domElement.addEventListener('wheel', onWheel, { passive: true });

  // --- Responsive Framing ---
  let width = 1, height = 1;
  function resize() {
    width = Math.max(1, container.clientWidth);
    height = Math.max(1, container.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const dist = Math.max(8.0, 7.4 / Math.min(camera.aspect, 1.35));
    camera.position.set(-0.08, 3.85, dist);
    camera.lookAt(-0.10, 1.15, 0.36);
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  // --- Animation Loop ---
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shoulder = v(), tmp = v(), proj = v();
  let rafId = 0;
  let frameCount = 0;
  let disposed = false;

  function projectToPx(worldPt) {
    proj.copy(worldPt).project(camera);
    return {
      x: ((proj.x + 1) * 0.5) * width,
      y: ((1 - proj.y) * 0.5) * height,
    };
  }

  function frame(now) {
    if (disposed) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - state.last) / 1000));
    state.last = now;
    const ease = rate => 1 - Math.exp(-rate * dt);

    // Visibility options
    keyboard.visible = opts.showKeyboard;
    kbAO.visible = opts.showKeyboard;
    mouseGroup.visible = opts.showMouse;
    mousePad.visible = opts.showMouse;
    mouseAO.visible = opts.showMouse;

    // Sleep & Drowsy state machine
    const idleMs = now - state.lastInput;
    const sleepThreshold = opts.sleepSeconds * 1000;
    const sleeping = state.forceSleep || idleMs > sleepThreshold;
    const drowsy = !sleeping && !state.forceSleep && idleMs > Math.max(4000, sleepThreshold - 5500);

    // Natural Idle behaviors (Grooming / Daydreaming)
    if (!reducedMotion && state.idleMode === 'none' && now > state.nextIdleAt && idleMs > 6500 && !sleeping && !drowsy && !heldKeys.size && !state.petting) {
      state.idleMode = Math.random() < 0.62 ? 'groom' : 'daydream';
      state.idleStart = now;
      setStatus(state.idleMode === 'groom' ? 'Grooming paw…' : 'Daydreaming…');
    }
    if (state.idleMode === 'groom' && (now - state.idleStart > 4500 || sleeping)) {
      state.idleMode = 'none';
      state.nextIdleAt = now + 9500 + Math.random() * 4500;
    }
    if (state.idleMode === 'daydream' && (now - state.idleStart > 6500 || sleeping)) {
      state.idleMode = 'none';
      state.nextIdleAt = now + 8500 + Math.random() * 4500;
    }

    const grooming = state.idleMode === 'groom';
    const daydreaming = state.idleMode === 'daydream';
    const groomAge = grooming ? (now - state.idleStart) / 1000 : 0;
    const licking = grooming && groomAge > 0.65 && groomAge < 3.85;
    const lickWave = licking ? Math.max(0, Math.sin((groomAge - 0.65) * Math.PI * 4.6)) : 0;

    // Auto-expire missed keyups (e.g., macOS shortcuts, Secure Input, focus loss)
    for (const [code, info] of [...heldKeys.entries()]) {
      const staleMs = info.isModifier ? 2200 : 8000;
      if (now - info.touchedAt > staleMs) releaseKey(code);
    }

    // Auto-clear stale mouse button states if a system menu/drag swallowed mouseup
    if (state.mouseLeftDown && (now - state.leftClickAt) > 4000) state.mouseLeftDown = false;
    if (state.mouseRightDown && (now - state.rightClickAt) > 4000) state.mouseRightDown = false;
    if (state.mouseMidDown && (now - state.midClickAt) > 4000) state.mouseMidDown = false;
    state.mouseDown = state.mouseLeftDown || state.mouseRightDown || state.mouseMidDown;

    const rightHandHoldingKey = heldBySide.left.length > 0; // screen-left = user's right hand
    const leftHandHoldingKey = heldBySide.right.length > 0; // screen-right = user's left hand
    // Release mouse cleanly ~1.35s after last mouse movement/click/scroll, AND never snap back to mouse
    // while the right hand is actively typing unless a mouse button is actually pressed!
    const mouseRecent = (now - state.mouseAt < 1350) || state.mouseDown;
    const mouseAfterRightKey = state.mouseDown || (state.mouseAt >= state.rightHandTypingAt && (now - state.rightHandTypingAt > 650));
    const mouseActive = opts.showMouse && mouseRecent && mouseAfterRightKey && !rightHandHoldingKey && !sleeping && !state.petting && !grooming;
    const leftTypingRecent = leftHandHoldingKey || (now - state.leftHandTypingAt < 1150 && !sleeping);
    const comboActive = mouseActive && leftTypingRecent && opts.showKeyboard;
    const typingRecent = !sleeping && (now - state.typingAt < 750 || heldKeys.size > 0);
    state.typingEnergy *= Math.exp(-2.2 * dt);

    // Smooth Emotional & Posture Blends
    state.sleepBlend += ((sleeping ? 1 : 0) - state.sleepBlend) * ease(2.8);
    state.drowsyBlend += ((drowsy ? 1 : 0) - state.drowsyBlend) * ease(3.0);
    state.petBlend += ((state.petting ? 1 : 0) - state.petBlend) * ease(7.5);
    state.groomBlend += ((grooming ? 1 : 0) - state.groomBlend) * ease(6.0);
    state.daydreamBlend += ((daydreaming ? 1 : 0) - state.daydreamBlend) * ease(3.5);
    state.comboBlend += ((comboActive ? 1 : 0) - state.comboBlend) * ease(7.5);
    state.mouseBlend += ((mouseActive ? 1 : 0) - state.mouseBlend) * ease(10.0);

    // Wake-up cute gentle head shake (smooth sine-in/out envelope, never jerky!)
    const wakeAge = (now - state.wakeShakeAt) / 1000;
    const wakeU = clamp(wakeAge / 0.52, 0, 1);
    const wakeShake = !reducedMotion && wakeAge >= 0 && wakeAge < 0.52
      ? Math.sin(wakeU * Math.PI * 4) * Math.sin(wakeU * Math.PI) * 0.16
      : 0;

    // Lifelike Dynamic Gaze: shifts naturally between pressed keys and moving mouse!
    const dreamX = Math.sin(now / 2100) * 0.45;
    const dreamY = 0.35 + Math.cos(now / 1700) * 0.14;
    const keyJustPressed = (now - state.typingAt) < 950;
    const mouseJustMoved = (now - state.mouseMovedAt) < 950 || state.mouseDown;
    let desiredGaze = state.target;
    if (grooming) {
      desiredGaze = v(0.18, -0.42, 0);
    } else if (daydreaming) {
      desiredGaze = v(dreamX, dreamY, 0);
    } else if (keyJustPressed && mouseJustMoved) {
      // Both typing AND moving/clicking mouse: alternate crisp glances between key & mouse!
      const recentKeyFresh = (now - state.typingAt) < 280;
      const recentClickFresh = (now - state.clickAt) < 260;
      const alternateToKey = Math.sin(now / 420) > -0.1;
      if (recentClickFresh) {
        desiredGaze = v(clamp(state.target.x * 0.65 - 0.32, -0.9, 0.9), clamp(state.target.y * 0.5 - 0.22, -0.75, 0.65), 0);
      } else if (recentKeyFresh && alternateToKey) {
        desiredGaze = state.lastKeyGaze;
      } else {
        desiredGaze = state.target;
      }
    } else if (keyJustPressed) {
      // Typing only: glance crisply at pressed keys, periodically checking slightly up at screen
      const checkScreen = Math.sin(now / 650) > 0.62;
      desiredGaze = checkScreen
        ? v(state.lastKeyGaze.x * 0.45, 0.10, 0)
        : state.lastKeyGaze;
    } else if ((now - state.clickAt) < 240 && mouseActive) {
      // Brief glance toward the clicked mouse button
      desiredGaze = v(clamp(state.target.x * 0.6 - 0.36, -0.9, 0.9), -0.34, 0);
    }
    // Crisp eye saccade speed so eyes lead and head follows gently behind!
    state.gaze.lerp(desiredGaze, ease(16));

    // Spring-Physics Torso & Head Pose (distinct split-hand combo posture vs mouse-only vs two-hand typing!)
    const typingSway = typingRecent && !comboActive ? state.typingSideBias * 0.055 * state.typingEnergy : 0;
    const wantLean = state.petting
      ? (0.10 + state.petRubX * 0.07)
      : grooming
        ? -0.05
        : mouseActive
          ? lerp(0.16, 0.075, state.comboBlend) // mouse-only leans sideways; split-hand braces balanced!
          : typingSway;
    const wantTorsoYaw = state.petting
      ? 0
      : grooming
        ? -0.08
        : comboActive
          ? 0.12 + state.gaze.x * 0.04 // ergonomic angled gaming/power-user stance!
          : mouseActive
            ? -0.04
            : 0;
    const wantTilt = state.petting
      ? (0.18 - state.petRubX * 0.10)
      : grooming
        ? -0.15
        : daydreaming
          ? Math.sin(now / 2200) * 0.11
          : comboActive
            ? -state.gaze.x * 0.12 - 0.045 + wakeShake // intense cute focused head tilt!
            : -state.gaze.x * 0.095 + wakeShake;
    const awakeNod = grooming
      ? (0.20 + lickWave * 0.08)
      : state.petting
        ? -0.12
        : daydreaming
          ? -0.13
          : comboActive
            ? 0.085 - state.gaze.y * 0.065 // leaning in focused on screen/pointer
            : typingRecent
              ? (0.10 + state.typingEnergy * 0.06)
              : -state.gaze.y * 0.085;
    const drowsyNod = lerp(awakeNod, 0.16 + Math.sin(state.breathPhase * 1.4) * 0.025, state.drowsyBlend);
    const wantNod = lerp(drowsyNod, 0.36, state.sleepBlend);
    const wantYaw = lerp(
      grooming ? 0.14 : state.petting ? state.petRubX * 0.16 : state.gaze.x * (comboActive ? 0.26 : 0.22) + wakeShake * 0.55,
      0.06,
      state.sleepBlend
    );

    const leanVal = springStep(state.lean, wantLean, 42, 8.5, dt);
    const torsoYawVal = springStep(state.torsoYaw, wantTorsoYaw, 38, 8.5, dt);
    const tiltVal = springStep(state.headTilt, wantTilt, 58, 9.5, dt);
    const nodVal = springStep(state.headNod, wantNod, 48, 9.2, dt);
    const yawVal = springStep(state.headYaw, wantYaw, 62, 9.5, dt);
    const bounceVal = reducedMotion ? 0 : springStep(state.bounce, 0, 140, 12, dt);

    // Phase-Integrated Organic Breathing (zero phase-jump twitching on sleep <-> wake!) + Purring
    const breathOmega = lerp(1.05, 0.69, state.sleepBlend);
    if (!reducedMotion) state.breathPhase = (state.breathPhase + dt * breathOmega) % (Math.PI * 200);
    const breathAmp = lerp(0.015, 0.030, state.sleepBlend);
    const breath = reducedMotion ? 0 : Math.sin(state.breathPhase) * breathAmp;
    const purr = !reducedMotion && state.petting ? Math.sin(now * 0.075) * 0.0055 : 0;

    torso.rotation.z = leanVal;
    torso.rotation.y = torsoYawVal;
    torso.rotation.x = state.sleepBlend * 0.11 + state.typingEnergy * 0.045 + state.comboBlend * 0.065;
    // Gently scoot toward the mouse so the arm bends naturally instead of over-stretching!
    const wantShiftX = mouseActive ? lerp(-0.24, -0.14, state.comboBlend) : 0;
    torso.position.x += (wantShiftX - torso.position.x) * ease(7.5);
    bodyAO.position.x = torso.position.x;
    torso.position.y = Math.max(-0.04, bounceVal * 0.08) + breath * 0.5;
    torso.scale.set(1 + breath * 0.9, 1 + breath * 0.6, 1 + breath * 1.1);

    headPivot.position.y = 1.66 - state.sleepBlend * 0.18 - state.groomBlend * 0.05 + state.daydreamBlend * 0.05 + purr;
    headPivot.rotation.set(nodVal, yawVal, tiltVal);

    // Tongue during grooming
    tongue.visible = licking && lickWave > 0.08;
    tongue.scale.set(0.052, 0.045 + lickWave * 0.095, 0.028);
    tongue.position.y = -0.195 - lickWave * 0.05;
    tongue.position.z = 0.59 + lickWave * 0.02;

    // Rosy Blush Intensifies when Petted
    blushMat.opacity = state.petBlend * 0.42;

    // Expressive Ear Physics (Independent Twitches + Mood Ears + Alert Combo Perk!)
    if (now > state.earTwitchAt + 380) {
      state.earTwitchAt = now + 3500 + Math.random() * 4800;
      state.earTwitchSide = Math.random() < 0.5 ? 0 : 1;
    }
    const earPhase = (now - state.earTwitchAt) / 380;
    const twitch = !reducedMotion && earPhase > 0 && earPhase < 1 ? Math.sin(earPhase * Math.PI * 3) * (1 - earPhase) * 0.24 : 0;
    const moodEarDroop = state.sleepBlend * 0.22 + state.petBlend * 0.26;
    const perkForward = state.typingEnergy * 0.08 + state.comboBlend * 0.11;

    earPivots.forEach((ep, i) => {
      const side = i === 0 ? -1 : 1;
      const tVal = i === state.earTwitchSide ? twitch : twitch * 0.2;
      ep.rotation.z = -side * (0.24 + moodEarDroop - perkForward) + side * (tVal + wakeShake * 0.5);
      ep.rotation.x = 0.08 + state.sleepBlend * 0.14 - perkForward * 0.9;
    });

    // Whisker subtle bounce
    whiskerGroups.forEach((wg, i) => {
      const side = i === 0 ? -1 : 1;
      wg.rotation.z = side * (breath * 1.6 + purr * 5);
    });

    // Natural Blink + Double-Blink + Pupil Tracking & Dilation
    if (now > state.blinkAt) {
      state.blinkStart = now;
      if (!state.doubleBlink && Math.random() < 0.22) {
        state.doubleBlink = true;
        state.blinkAt = now + 260;
      } else {
        state.doubleBlink = false;
        state.blinkAt = now + 2600 + Math.random() * 3800;
      }
    }
    const blinkAge = (now - state.blinkStart) / 1000;
    const blinkVal = blinkAge >= 0 && blinkAge < 0.17 ? Math.sin((blinkAge / 0.17) * Math.PI) : 0;

    const showHappy = state.petBlend > 0.42;
    const showSleepy = !showHappy && (state.sleepBlend > 0.52 || (grooming && groomAge > 0.48 && groomAge < 4.0) || blinkVal > 0.84);
    const showOpen = !showHappy && !showSleepy;

    // Pupil dilation when cursor is close, typing excitedly, or locked into split-hand combo!
    const dilation = clamp(state.cursorProximity * 0.60 + state.typingEnergy * 0.30 + state.comboBlend * 0.24 + state.daydreamBlend * 0.25, 0, 1);
    const pupilW = lerp(0.082, 0.125, dilation);
    const pupilH = lerp(0.132, 0.146, dilation);
    const eyeSquashY = Math.max(0.08, (1 - blinkVal * 0.92) * (1 - state.drowsyBlend * 0.34));

    eyeGroups.forEach((eg, i) => {
      eg.visible = showOpen;
      eg.scale.y = eyeSquashY;
      const pg = pupilGroups[i];
      pg.group.position.x = clamp(state.gaze.x * 0.064, -0.066, 0.066);
      pg.group.position.y = clamp(state.gaze.y * 0.052, -0.056, 0.052);
      pg.mesh.scale.set(pupilW, pupilH, 0.025);
    });
    happyLids.forEach(l => { l.visible = showHappy; });
    sleepyLids.forEach(l => { l.visible = showSleepy; });

    // Mouse Glide, Click Button Depression & Scroll Wheel Spin
    state.mouseX += ((mouseActive ? state.target.x * 0.14 : 0) - state.mouseX) * ease(12);
    state.mouseZ += ((mouseActive ? -state.target.y * 0.09 : 0) - state.mouseZ) * ease(12);
    mouseGroup.position.x = -1.46 + state.mouseX;
    mouseGroup.position.z = 1.32 + state.mouseZ;
    mouseAO.position.x = mouseGroup.position.x;
    mouseAO.position.z = mouseGroup.position.z;

    // Smooth Left-Click, Right-Click & Wheel Color Glow + Depression
    const leftPulse = Math.max(0, 1 - (now - state.leftClickAt) / 170);
    const rightPulse = Math.max(0, 1 - (now - state.rightClickAt) / 170);
    const midPulse = Math.max(0, 1 - (now - state.midClickAt) / 170);
    const scrollPulse = Math.max(0, 1 - (now - state.scrollAt) / 220);

    const leftDepress = state.mouseLeftDown ? 1 : leftPulse;
    const rightDepress = state.mouseRightDown ? 1 : rightPulse;
    const midDepress = state.mouseMidDown ? 1 : midPulse;
    const clickDepress = Math.max(leftDepress, rightDepress, midDepress);

    state.leftClickGlow = state.mouseLeftDown ? 1 : Math.max(leftPulse, state.leftClickGlow * Math.exp(-8.5 * dt));
    state.rightClickGlow = state.mouseRightDown ? 1 : Math.max(rightPulse, state.rightClickGlow * Math.exp(-8.5 * dt));
    state.midClickGlow = state.mouseMidDown ? 1 : Math.max(midPulse, scrollPulse * 0.85, state.midClickGlow * Math.exp(-8.5 * dt));

    mouseBtnLeft.position.y = 0.050 - leftDepress * 0.018;
    mouseBtnRight.position.y = 0.050 - rightDepress * 0.018;
    mouseBtnLeftMat.color.copy(mouseBaseColorObj).lerp(leftClickColorObj, state.leftClickGlow * 0.92);
    mouseBtnLeftMat.emissiveIntensity = state.leftClickGlow * 0.65;
    mouseBtnRightMat.color.copy(mouseBaseColorObj).lerp(rightClickColorObj, state.rightClickGlow * 0.92);
    mouseBtnRightMat.emissiveIntensity = state.rightClickGlow * 0.65;

    wheel.position.y = 0.088 - midDepress * 0.012;
    wheelMat.emissiveIntensity = state.midClickGlow * 0.72;
    wheel.rotation.x += (state.wheelAngle - wheel.rotation.x) * ease(14);

    // Update Matrices before Arm/Paw IK
    catRoot.updateMatrixWorld(true);

    // Paws & Plush Flexible Arms
    for (const [side, p] of Object.entries(paws)) {
      const sign = side === 'left' ? -1 : 1;
      const age = (now - p.tapAt) / 1000;
      const tapDur = 0.095;
      const isTap = age >= 0 && age < tapDur;

      if (p.pendingChip && age >= tapDur * 0.65) {
        spawnKeyChip(p.pendingChip, p.key);
        p.pendingChip = null;
      }

      const sideHoldingKey = heldBySide[side].length > 0;
      if (isTap && opts.showKeyboard) {
        const u = clamp(age / tapDur, 0, 1);
        const smooth = 1 - Math.pow(1 - u, 3);
        p.pos.lerpVectors(p.from, p.goal, smooth);
        // Grounded snappy hop: scale down arc if paw is already elevated from rapid typing so it never flails!
        const baseArc = comboActive ? 0.22 : 0.26;
        const elevPenalty = Math.max(0, p.from.y - 0.36) * 0.55;
        const hop = Math.max(0.08, baseArc - elevPenalty);
        p.pos.y += Math.sin(u * Math.PI) * hop;
        p.squash = u > 0.70 ? Math.sin(((u - 0.70) / 0.30) * Math.PI) * 0.16 : 0;
      } else if ((sideHoldingKey || (p.held && now - state.typingAt < 200)) && opts.showKeyboard) {
        p.pos.lerp(p.goal, ease(24));
        p.squash += (0.09 - p.squash) * ease(18);
      } else if (side === 'right' && grooming) {
        // Bring right paw up to mouth & tilt so pink toe beans show!
        tmp.set(0.10, -0.24 - lickWave * 0.03, 0.66).applyMatrix4(head.matrixWorld);
        p.pos.lerp(tmp, ease(8.5));
        p.squash += (0 - p.squash) * ease(12);
      } else if (side === 'left' && mouseActive) {
        tmp.copy(mouseGroup.position);
        tmp.y = 0.232 - clickDepress * 0.036;
        tmp.z -= 0.07;
        if (now - state.scrollAt < 240) {
          tmp.y += Math.sin((now - state.scrollAt) / 55) * 0.025;
        }
        p.pos.lerp(tmp, ease(16));
        p.squash += (clickDepress * 0.13 - p.squash) * ease(18);
      } else if (side === 'right' && comboActive) {
        // Split-hand combo ready stance: cat's left paw stays poised low & snappy over WASD cluster!
        tmp.set(0.66, 0.44, 1.24);
        p.pos.lerp(tmp, ease(13));
        p.squash += (0 - p.squash) * ease(12);
      } else {
        const readyHover = typingRecent && opts.showKeyboard && (side === 'right' || !mouseActive);
        const restX = sign * (readyHover ? 0.44 : 0.45);
        const restY = readyHover ? 0.50 : 0.23;
        const restZ = readyHover ? 1.20 : lerp(0.68, 0.74, state.sleepBlend);
        tmp.set(restX, restY, restZ);
        p.pos.lerp(tmp, ease(10.5));
        p.squash += (0 - p.squash) * ease(12);
      }

      p.group.position.copy(p.pos);
      // Squash-and-stretch on key press!
      p.group.scale.set(1 + p.squash * 0.55, 1 - p.squash * 0.7, 1 + p.squash * 0.35);

      // Rotate paw upward during grooming to show cute pink toe beans!
      const groomPitch = side === 'right' ? -state.groomBlend * 1.15 : 0;
      const groomRoll = side === 'right' ? state.groomBlend * 0.38 : 0;
      const clickRoll = side === 'left' ? state.mouseBlend * (rightDepress * 0.16 - leftDepress * 0.16) : 0;
      const tapPitch = isTap ? Math.sin((age / tapDur) * Math.PI) * 0.24 : 0;
      const pawYaw = side === 'left' ? state.mouseBlend * -0.16 : state.comboBlend * 0.12;
      p.group.rotation.set(groomPitch + tapPitch, pawYaw, groomRoll + clickRoll);

      // Smooth IK-like Arm Tube from Shoulder tucked inside Torso to Wrist
      shoulder.set(sign * 0.36, 1.30, 0.06).applyMatrix4(torso.matrixWorld);
      p.shoulderCap.position.copy(shoulder);
      p.curve.v0.copy(shoulder);
      p.curve.v2.copy(p.pos);
      p.curve.v2.y += 0.03;
      p.curve.v2.z -= 0.08;
      p.curve.v1.lerpVectors(shoulder, p.curve.v2, 0.52);
      p.curve.v1.x += sign * 0.14;
      p.curve.v1.y -= 0.04;
      p.curve.v1.z += 0.16;
      if (side === 'left' && state.mouseBlend > 0.01 && !isTap && !sideHoldingKey) {
        // Smoothly blended ergonomic elbow arc onto the mouse (zero sudden jump!)
        p.curve.v1.x -= state.mouseBlend * (0.18 + state.comboBlend * 0.04);
        p.curve.v1.y -= state.mouseBlend * 0.22;
        p.curve.v1.z += state.mouseBlend * 0.16;
      }
      if (side === 'right' && state.comboBlend > 0.01) {
        // Alert bent elbow over WASD keys in combo mode
        p.curve.v1.x += state.comboBlend * 0.10;
        p.curve.v1.y += state.comboBlend * 0.05;
        p.curve.v1.z += state.comboBlend * 0.08;
      }
      if (side === 'right' && state.groomBlend > 0.01) {
        p.curve.v1.x += state.groomBlend * 0.42;
        p.curve.v1.y -= state.groomBlend * 0.52;
        p.curve.v1.z += state.groomBlend * 0.20;
      }
      p.tube.update(p.curve, u => lerp(0.168, 0.106, u));
    }

    // Keycap Spring Depression & Emissive Backlight Glow
    for (const k of keyList) {
      if (k.down && now - (k.downAt || 0) > 160 && !isKeyObjHeld(k)) k.down = false;
      const targetY = k.down ? k.yRest - 0.042 : k.yRest;
      k.cap.position.y += (targetY - k.cap.position.y) * ease(30);
      k.glow = k.down ? 1 : k.glow * Math.exp(-9 * dt);
      k.cap.material = k.glow > 0.18 ? k.activeMat : k.baseMat;
    }

    // Phase-Integrated Fluid Traveling-Wave Tail Physics (zero snapping across sleep/wake/typing/pet!)
    const wantWagFreq = state.petting ? 4.2 : comboActive ? 3.1 : state.typingEnergy > 0.25 ? 2.6 : sleeping ? 0.65 : 1.45;
    const wantWagAmp = state.petting ? 0.21 : comboActive ? 0.15 : sleeping ? 0.04 : state.daydreamBlend > 0.3 ? 0.15 : 0.105;
    state.wagFreq += (wantWagFreq - state.wagFreq) * ease(4.5);
    state.wagAmp += (wantWagAmp - state.wagAmp) * ease(4.5);
    if (!reducedMotion) state.tailPhase = (state.tailPhase + dt * state.wagFreq) % (Math.PI * 200);
    const tp = state.tailPhase;
    const wagAmp = state.wagAmp;
    const sleepDrop = state.sleepBlend;
    const happyLift = state.petBlend * 0.32 + state.typingEnergy * 0.12 + state.comboBlend * 0.18;

    const tx = torso.position.x;
    tailPts[0].set(0.18 + tx, 0.24, -0.54);
    tailPts[1].set(0.72 + tx * 0.85, 0.22 + happyLift * 0.15, -0.58 + Math.sin(tp) * wagAmp * 0.35);
    tailPts[2].set(1.18 + tx * 0.70, 0.38 - sleepDrop * 0.16 + happyLift * 0.35 + Math.sin(tp - 0.7) * wagAmp * 0.6, -0.50 + Math.cos(tp * 0.8) * wagAmp * 0.5);
    tailPts[3].set(1.46 + tx * 0.55 + Math.sin(tp - 1.3) * wagAmp * 0.8, 0.82 - sleepDrop * 0.54 + happyLift * 0.45 + Math.sin(tp - 1.2) * wagAmp, -0.40 + Math.cos(tp - 1.0) * wagAmp * 0.7);
    tailPts[4].set(1.62 + tx * 0.45 + Math.sin(tp - 2.0) * wagAmp * 1.4, 1.20 - sleepDrop * 0.88 + happyLift * 0.52 + Math.cos(tp - 1.8) * wagAmp * 0.9, -0.32 + Math.sin(tp * 0.7) * wagAmp * 0.9);
    tailTube.update(tailCurve, u => lerp(0.132, 0.102, u));

    // Spawn Floating Hearts while Petting
    if (state.petting && now - state.lastHeartAt > 420) {
      state.lastHeartAt = now;
      const headWorld = v((Math.random() - 0.5) * 0.45, 0.62, 0.15).applyMatrix4(head.matrixWorld);
      spawnParticle('heart', headWorld, Math.random() < 0.75 ? '♥' : '♡');
    }

    // Spawn Floating Staggered z Z Z while Sleeping
    if (state.sleepBlend > 0.75 && now - state.lastZzzAt > 820) {
      state.lastZzzAt = now;
      const glyphs = ['z', 'z', 'Z'];
      const glyph = glyphs[state.zzzStep++ % glyphs.length];
      const sleepWorld = v(0.45, 0.52, 0.20).applyMatrix4(head.matrixWorld);
      spawnParticle('zzz', sleepWorld, glyph);
    }

    // Update Floating Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      const u = (now - pt.born) / pt.life;
      if (u >= 1) {
        pt.el.remove();
        particles.splice(i, 1);
        continue;
      }
      const screenPos = projectToPx(pt.origin);
      const rise = u * (pt.kind === 'heart' ? 68 : 76);
      const sway = Math.sin(u * Math.PI * 2.5 + pt.phase) * (pt.kind === 'heart' ? 10 : 12) + pt.driftX * u;
      const fadeIn = clamp(u / 0.18, 0, 1);
      const fadeOut = clamp((1 - u) / 0.35, 0, 1);
      const sc = pt.scale * (0.65 + fadeIn * 0.35 + u * 0.2);
      pt.el.style.transform = `translate3d(${(screenPos.x + sway).toFixed(1)}px, ${(screenPos.y - rise).toFixed(1)}px, 0) translate(-50%, -50%) scale(${sc.toFixed(2)})`;
      pt.el.style.opacity = String((fadeIn * fadeOut * 0.92).toFixed(2));
    }

    // Update Floating Keycap Chips
    for (let i = keyChips.length - 1; i >= 0; i--) {
      const chip = keyChips[i];
      if (!chip.release && (!heldKeys.has(chip.code) || (now - chip.born > 1800) || opts.privacyMode || !opts.showKeyboard || !opts.showKeyChips)) {
        chip.release = now;
      }
      const fade = chip.release ? clamp((now - chip.release) / 260, 0, 1) : 0;
      if (fade >= 1) {
        chip.el.remove();
        keyChips.splice(i, 1);
        continue;
      }
      const p3 = chip.key.p.clone();
      p3.y += 0.44;
      const sp = projectToPx(p3);
      const pop = clamp((now - chip.born) / 90, 0, 1);
      chip.el.style.transform = `translate3d(${sp.x.toFixed(1)}px, ${(sp.y - fade * 14 - pop * 4).toFixed(1)}px, 0) translate(-50%, -100%) scale(${(0.82 + pop * 0.18).toFixed(2)})`;
      chip.el.style.opacity = String((pop * (1 - fade)).toFixed(2));
    }

    // Idle status reset
    if (!state.demo && !state.petting && !sleeping && state.idleMode === 'none' && now - state.lastInput > 2800) {
      setStatus('Type anything, move your mouse, or pet Mochi’s head');
    }

    frameCount++;
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(frame);
  }

  rafId = requestAnimationFrame(frame);

  return {
    setCoat(coatId) { applyCoat(coatId); },
    setKeyTheme(themeId) { applyKeyTheme(themeId); },
    setOptions(patch = {}) {
      const prevPrivacy = opts.privacyMode;
      const prevKeyboard = opts.showKeyboard;
      const prevMouse = opts.showMouse;
      Object.assign(opts, patch);
      if (patch.coat) applyCoat(patch.coat);
      if (patch.keyTheme) applyKeyTheme(patch.keyTheme);
      if ((!prevPrivacy && opts.privacyMode) || (prevKeyboard && !opts.showKeyboard)) {
        for (const code of [...heldKeys.keys()]) releaseKey(code);
        heldBySide.left.length = 0;
        heldBySide.right.length = 0;
        for (const k of keyList) k.down = false;
      }
      if (prevMouse && !opts.showMouse) {
        state.mouseDown = state.mouseLeftDown = state.mouseRightDown = state.mouseMidDown = false;
      }
    },
    pressKey,
    releaseKey,
    setPointer: setPointerNormalized,
    setMouseDown,
    triggerClick,
    triggerScroll,
    triggerDemo,
    triggerComboDemo,
    triggerGroom,
    triggerDaydream,
    triggerNap,
    triggerWake,
    setPetting(on) {
      if (on) {
        wake(true);
        state.petting = true;
        state.idleMode = 'none';
        setStatus('Purrrr… loves head pats ♥');
        const headWorld = v(0, 0.55, 0.2).applyMatrix4(head.matrixWorld);
        spawnParticle('heart', headWorld, '♥');
        state.lastHeartAt = performance.now();
      } else {
        state.petting = false;
      }
    },
    clearInputs,
    getCoat: () => currentCoat.id,
    getKeyTheme: () => Object.keys(KEY_THEMES).find(k => KEY_THEMES[k] === currentKeyTheme) || 'cream',
    getState() {
      return {
        coat: currentCoat.id,
        keyTheme: Object.keys(KEY_THEMES).find(k => KEY_THEMES[k] === currentKeyTheme) || 'cream',
        heldKeys: [...heldKeys.keys()],
        heldBySide: { left: [...heldBySide.left], right: [...heldBySide.right] },
        depressedKeys: keyList.filter(k => k.down).map(k => k.code),
        activeChips: keyChips.length,
        mouseDown: state.mouseDown,
        mouseLeftDown: state.mouseLeftDown,
        mouseRightDown: state.mouseRightDown,
        mouseMidDown: state.mouseMidDown,
        mouseBlend: state.mouseBlend,
        comboBlend: state.comboBlend,
        sleepBlend: state.sleepBlend,
        drowsyBlend: state.drowsyBlend,
        groomBlend: state.groomBlend,
        daydreamBlend: state.daydreamBlend,
        petBlend: state.petBlend,
        idleMode: state.idleMode,
        sleeping: state.forceSleep || (performance.now() - state.lastInput) > opts.sleepSeconds * 1000,
        privacyMode: !!opts.privacyMode,
        showKeyboard: !!opts.showKeyboard,
        showMouse: !!opts.showMouse,
        interactive: !!opts.interactive,
        paws: {
          left: { x: paws.left.pos.x, y: paws.left.pos.y, z: paws.left.pos.z, held: paws.left.held },
          right: { x: paws.right.pos.x, y: paws.right.pos.y, z: paws.right.pos.z, held: paws.right.held },
        },
        torso: {
          x: torso.position.x,
          y: torso.position.y,
          rotX: torso.rotation.x,
          rotY: torso.rotation.y,
          rotZ: torso.rotation.z,
        },
        canvasSize: { width, height },
        renderedFrames: frameCount,
      };
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(rafId);
      stopDemo();
      ro.disconnect();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearInputs);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('contextmenu', onCanvasContextMenu);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', clearInputs);
      renderer.domElement.removeEventListener('wheel', onWheel);
      renderer.dispose();
      renderer.domElement.remove();
      fxLayer.remove();
    },
  };
}
