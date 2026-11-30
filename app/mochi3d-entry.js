// Entry for bundling the 3D Mochi engine for the Electron desktop app renderer.
import { createMochiCat, COATS, KEY_THEMES } from '../preview/mochi-engine.js';
window.Mochi3D = { createMochiCat, COATS, KEY_THEMES };
