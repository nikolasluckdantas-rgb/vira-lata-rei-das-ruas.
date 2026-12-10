const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const source = path.join(root, 'index.html');
const webDir = path.join(root, 'www');
fs.mkdirSync(webDir, { recursive: true });
fs.copyFileSync(source, path.join(webDir, 'index.html'));
console.log('Jogo copiado para www/.');
