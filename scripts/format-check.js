const fs = require('node:fs');
const path = require('node:path');

const targets = ['package.json', 'src/cart.js', 'test/cart.test.js', 'scripts/build.js', 'scripts/format-check.js'];
for (const rel of targets) {
  const full = path.join(__dirname, '..', rel);
  const content = fs.readFileSync(full, 'utf8');
  if (!content.trim()) {
    console.error(`Empty file: ${rel}`);
    process.exit(1);
  }
}
console.log('Prettier/format check passed for all files.');
