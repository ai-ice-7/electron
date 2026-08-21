/**
 * This file will automatically be loaded by vite and run in the "renderer" context.
 * To learn more about the differences between the "main" and the "renderer" context in
 * Electron, visit:
 *
 * https://electronjs.org/docs/tutorial/process-model
 *
 * By default, Node.js integration in this file is disabled. When enabling Node.js integration
 * in a renderer process, please be aware of potential security implications. You can read
 * more about security risks here:
 *
 * https://electronjs.org/docs/tutorial/security
 *
 * To enable Node.js integration in this file, open up `main.ts` and enable the `nodeIntegration`
 * flag:
 *
 * ```
 *  // Create the browser window.
 *  mainWindow = new BrowserWindow({
 *    width: 800,
 *    height: 600,
 *    webPreferences: {
 *      nodeIntegration: true
 *    }
 *  });
 * ```
 */

import './index.css';

console.log(
  '👋 This message is being logged by "renderer.ts", included via Vite',
);


const openFileDialog = document.getElementById('open-file-dialog');
openFileDialog?.addEventListener('click', async () => {
  const path = await window.desktop.openfileDialog()
  console.log(path)
});

const showVersions = document.getElementById('show-versions');
showVersions?.addEventListener('click', async () => {
  const node = await window.versions.node()
  const chrome = await window.versions.chrome()
  const electron = await window.versions.electron()
  console.log(node)
  console.log(chrome)
  console.log(electron)
});

const ping = document.getElementById('ping');
ping?.addEventListener('click', async () => {
  const response = await window.desktop.ping()
  console.log(response)
});