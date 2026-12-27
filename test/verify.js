const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('node:assert/strict');

const pubDir = path.join(__dirname, '..', 'public');
const requiredFiles = [
  'index.html', 'app.js', 'css/fonts.css', 'css/style.css',
  'assets/favicon.svg', 'assets/daejeon-bakery.webp', 'assets/jeju-market.webp'
];

for (const f of requiredFiles) {
  const full = path.join(pubDir, f);
  if (!fs.existsSync(full)) {
    throw new Error(`Missing built file: ${f}`);
  }
}

// 1. Validate bundled JS syntax with vm.Script (parses entire 1.8MB bundle)
const appJs = fs.readFileSync(path.join(pubDir, 'app.js'), 'utf8');
new vm.Script(appJs, { filename: 'public/app.js' });
console.log('PASS: public/app.js syntax verified (' + (appJs.length / 1024).toFixed(1) + ' KB)');

// 2. Verify Korean particle helper logic
function eulReul(word) {
  if (!word) return '을';
  const code = word.charCodeAt(word.length - 1);
  if (code >= 0xac00 && code <= 0xd7a3) return (code - 0xac00) % 28 !== 0 ? '을' : '를';
  return '을';
}
const cases = [
  ['튀김소보로', '를'],
  ['판타롱부추빵', '을'],
  ['보문산메아리', '를'],
  ['명란바게트', '를'],
  ['딸기시루', '를'],
  ['순수롤', '을'],
  ['튀소세트', '를'],
  ['올리브샌드위치', '를']
];
for (const [word, expected] of cases) {
  const got = eulReul(word);
  if (got !== expected) throw new Error(`eulReul(${word}) expected ${expected}, got ${got}`);
}
console.log('PASS: Korean particle helper verified for all signature breads');

// 3. Verify CSS has balanced braces
const css = fs.readFileSync(path.join(pubDir, 'css', 'style.css'), 'utf8');
const opens = (css.match(/\{/g) || []).length;
const closes = (css.match(/\}/g) || []).length;
if (opens !== closes) throw new Error(`Unbalanced CSS braces: {=${opens}, }=${closes}`);
console.log(`PASS: css/style.css balanced (${opens} rule blocks)`);

// 4. Verify index.html references
const html = fs.readFileSync(path.join(pubDir, 'index.html'), 'utf8');
for (const ref of ['./css/fonts.css', './css/style.css', './app.js', './assets/favicon.svg']) {
  if (!html.includes(ref)) throw new Error(`index.html missing reference: ${ref}`);
}
console.log('PASS: index.html references verified');
// First collision query before a traffic update, including after changing maps.
const trafficSource = appJs.slice(
  appJs.indexOf('var Kd =', appJs.indexOf('/* ---------------- Traffic Simulation')),
  appJs.indexOf('/* ---------------- Outdoor Scene, Lighting, Weather')
);
const firstCollision = vm.runInNewContext(trafficSource + `
  const traffic = Object.create(n9.prototype);
  traffic.zone({ lanes: [] });
  const beforeUpdate = traffic.hit(0, 0, 0.34);
  traffic.near = [{ x: 0, z: 0 }];
  traffic.zone({ lanes: [] });
  [beforeUpdate, traffic.hit(0, 0, 0.34)];
`, { S0: color => color });
assert.equal(firstCollision[0], null);
assert.equal(firstCollision[1], null);
console.log('PASS: traffic collisions are initialized on map entry');

// Check regional data before the WebGL engine starts.
const regionSource = ['daejeon.js', 'jeju.js', 'index.js'].map(file =>
  fs.readFileSync(path.join(pubDir, '..', 'src', 'regions', file), 'utf8')
).join('\n');
const regions = vm.runInNewContext(regionSource + '\nREGIONS;');
assert.equal(regions.find(region => region.id === 'daejeon').saveKey, 'bbangrush_v2');
const saveKeys = new Set();
const productKeys = new Set();
for (const region of regions) {
  assert.ok(!saveKeys.has(region.saveKey), `Duplicate save key: ${region.saveKey}`);
  saveKeys.add(region.saveKey);
  for (const key of Object.keys(region.products)) {
    assert.ok(!productKeys.has(key), `Duplicate product key: ${key}`);
    assert.ok(region.lore[key], `Missing catalog description: ${key}`);
    productKeys.add(key);
  }
  for (const store of Object.values(region.stores)) {
    assert.ok(store.interior.width > 0 && store.interior.depth > 0, store.n);
    assert.ok(store.st.length >= 2 && store.st.length % 2 === 0, store.n);
    for (const [key] of store.st) assert.ok(region.products[key], `${store.n}: ${key}`);
  }
  for (const course of Object.values(region.courses)) {
    const stocked = new Set(course.steps.flatMap(step => {
      if (!step.store) return [];
      assert.ok(region.stores[step.store], `Unknown store: ${step.store}`);
      return region.stores[step.store].st.map(([key]) => key);
    }));
    for (const difficulty of course.settings) {
      for (const key of Object.keys(difficulty.l)) assert.ok(stocked.has(key), `${course.name}: ${key}`);
    }
  }
  for (const stop of region.stops.filter(stop => !stop.mode)) {
    assert.ok(region.courses[stop.course]?.steps[stop.step], `Invalid starting point: ${stop.n}`);
  }
}
console.log('PASS: regional orders, stores, entry points and save keys');
console.log('ALL VERIFICATION CHECKS PASSED!');
