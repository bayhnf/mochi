# Mochi 🐱

**A tiny 3D desktop cat companion for macOS and Windows that types, clicks, naps, and keeps you company while you work.**

100% open-source, 100% local, zero telemetry, built with Electron and Three.js.

<p align="center">
  <img src="assets/preview-calico.png" alt="Mochi Calico 3D" width="48%" />
  <img src="assets/preview-combo.png" alt="Mochi WASD + Mouse Combo" width="48%" />
</p>
<p align="center">
  <img src="assets/preview-oyen.png" alt="Mochi Oyen Coat" width="31%" />
  <img src="assets/preview-petting.png" alt="Petting Mochi" width="31%" />
  <img src="assets/preview-nap.png" alt="Mochi Taking a Nap" width="31%" />
</p>

## Features

- **Types Along With You:** Every key lights up on Mochi's 3D mechanical keyboard and moves the matching paw with spring physics and floating keycap chips.
- **Simultaneous WASD + Mouse Combo Mode:** Type or hold left-hand keys (`W/A/S/D`, `Shift`, `Space`, etc.) while aiming, dragging, scrolling, and clicking the mouse with your right hand—Mochi shifts into a focused split-hand stance and releases smoothly back to standby when you stop.
- **Color-Coded Mouse Clicks & Scroll:** Left click, right click, and middle click / scroll wheel each light up with distinct theme-matched colors on the 3D mouse.
- **Dynamic Eye Gaze:** Mochi's glossy eyes follow your cursor, dilate playfully when you move close, and glance dynamically between pressed keys and mouse movement.
- **Petting, Grooming, Daydreaming & Naps:** Click and hold Mochi's head for happy `^ ^` eyes, purring, and floating hearts. Step away and Mochi grooms its paw (showing tiny pink toe beans!), daydreams, or curls up for a cozy nap with floating `zZz`.
- **12 Cat Coats:** `Calico`, `Tuxedo`, **`Oyen`**, `Siamese`, `Tabby`, `Snow`, `Midnight`, `British Blue`, `Vanilla`, `Silver`, **`Oyen & White`**, and `Tortie`.
- **4 Keyboard & Mouse Themes:** `Retro Cream`, `Matcha`, `Sakura`, and `Midnight`.
- **Stays Out of Your Way:** Frameless transparent window, 3 sizes (`Mini`, `Medium`, `Large`), remembers its dragged position, **Click-Through Lock** (`⌘⌥L` on Mac / `Ctrl+Alt+L` on Windows), and **Privacy Mode** (`⌘⌥P` / `Ctrl+Alt+P`).

## Download & Install

Grab the latest installer from the [Releases](https://github.com/bayhnf/mochi/releases) page:

- **macOS (Apple Silicon):** Download `Mochi-1.0.0-arm64.dmg`, open it, and drag **Mochi** into **Applications**.
  - *First launch note:* Since personal releases are ad-hoc signed (not Apple-notarized), right-click **Mochi.app** → **Open** on first run if macOS Gatekeeper prompts.
  - *Cross-app typing:* Enable **Mochi** in **System Settings → Privacy & Security → Accessibility** (shown as *Device Control and Data Access* on newer macOS), then restart Mochi from the menu bar icon.
- **Windows (x64):** Download and run `Mochi-Setup-1.0.0-x64.exe` (installer with Desktop & Start Menu shortcuts) or `Mochi-Portable-1.0.0-x64.exe` (no installation needed).
  - *SmartScreen note:* Because the build is unsigned, Windows SmartScreen may show "Unknown publisher" — click **More info → Run anyway** if you trust the release.

## Shortcuts & Controls

| Action | macOS | Windows |
| --- | --- | --- |
| Move Mochi | Hover & drag **`⠿ Mochi`** | Hover & drag **`⠿ Mochi`** |
| Open Settings Menu | Right-click Mochi or Menu Bar cat icon | Right-click Mochi or System Tray icon |
| Pet Mochi | Click & hold Mochi's head | Click & hold Mochi's head |
| Toggle Click-Through Lock | `⌘⌥L` | `Ctrl+Alt+L` |
| Toggle Privacy Mode | `⌘⌥P` | `Ctrl+Alt+P` |

## Privacy

- **100% offline & local:** No backend, no analytics, no telemetry, no update pings, and CSP `connect-src 'none'`.
- **No keylogging:** Keystrokes are used strictly in memory to animate paws and light up the 3D keycap, then discarded immediately. Nothing you type is ever logged, saved to disk, or sent anywhere.
- **Privacy Mode (`⌘⌥P` / `Ctrl+Alt+P`):** Strips keycap identities completely so Mochi only knows "left hand" or "right hand" and hides floating key labels—ideal for passwords or screen sharing.

## Interactive Web Preview

Want to try Mochi in a browser before installing? Open [`preview/index.html`](preview/index.html) directly in Chrome, Safari, or Edge.

## Development & Building From Source

Requires **Node.js 22+**:

```bash
npm ci
npm run build:3d
npm test
npm start
```

Build installers locally:

```bash
# macOS (DMG + ZIP)
npm run dist:mac

# Windows (NSIS Setup + Portable EXE)
npm run dist:win
```

## License

[MIT](LICENSE) — Three.js is MIT-licensed ([`preview/vendor/LICENSE`](preview/vendor/LICENSE)).
