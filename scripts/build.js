const fs = require('node:fs');
const path = require('node:path');

const distDir = path.join(__dirname, '..', 'dist');
fs.mkdirSync(distDir, { recursive: true });
fs.copyFileSync(path.join(__dirname, '..', 'public', 'index.html'), path.join(distDir, 'index.html'));
console.log('Built dist/index.html');
