const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('mochi', {
  onActivity: fn => ipcRenderer.on('activity', (_, a) => fn(a)),
  onState: fn => ipcRenderer.on('state', (_, s) => fn(s)),
  onCommand: fn => ipcRenderer.on('command', (_, c) => fn(c)),
  menu: () => ipcRenderer.send('menu'),
  enable: () => ipcRenderer.send('enable'),
  ready: () => ipcRenderer.send('ready'),
});
