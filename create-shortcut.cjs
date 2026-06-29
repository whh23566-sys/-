const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const desktop = path.join(require('os').homedir(), 'Desktop');
const shortcutName = '镭元素';
const shortcutPath = path.join(desktop, shortcutName + '.lnk');
const targetPath = path.join(__dirname, 'start.bat');
const workingDir = __dirname;

const vbs = [
  'Set WshShell = CreateObject("WScript.Shell")',
  'Set shortcut = WshShell.CreateShortcut("' + shortcutPath.replace(/\\/g, '\\\\') + '")',
  'shortcut.TargetPath = "' + targetPath.replace(/\\/g, '\\\\') + '"',
  'shortcut.WorkingDirectory = "' + workingDir.replace(/\\/g, '\\\\') + '"',
  'shortcut.WindowStyle = 7',
  'shortcut.Save',
].join('\r\n');

const vbsPath = path.join(__dirname, '_tmp_shortcut.vbs');
fs.writeFileSync(vbsPath, '﻿' + vbs, 'utf16le');

try {
  execSync('cscript //Nologo "' + vbsPath + '"', { stdio: 'inherit' });
  console.log('Shortcut created: ' + shortcutPath);
} finally {
  fs.unlinkSync(vbsPath);
}
