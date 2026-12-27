const fs = require('fs');
const path = require('path');

const root = __dirname;
const outDir = path.join(root, 'public');

fs.mkdirSync(path.join(outDir, 'css'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'assets'), { recursive: true });

// Bundle engine-core + upgraded game logic into public/app.js
const engineCore = fs.readFileSync(path.join(root, 'src', 'engine-core.js'), 'utf8');
const gameLogic = fs.readFileSync(path.join(root, 'src', 'game.js'), 'utf8');
const bundled = engineCore + '\n' + gameLogic;
fs.writeFileSync(path.join(outDir, 'app.js'), bundled, 'utf8');

// Copy static files
fs.copyFileSync(path.join(root, 'index.html'), path.join(outDir, 'index.html'));
fs.copyFileSync(path.join(root, 'css', 'fonts.css'), path.join(outDir, 'css', 'fonts.css'));
fs.copyFileSync(path.join(root, 'css', 'style.css'), path.join(outDir, 'css', 'style.css'));

for (const file of fs.readdirSync(path.join(root, 'assets'))) {
  fs.copyFileSync(path.join(root, 'assets', file), path.join(outDir, 'assets', file));
}

console.log(`Built public/ successfully: app.js (${(bundled.length / 1024).toFixed(1)} KB)`);
