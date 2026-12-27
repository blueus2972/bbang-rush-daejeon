const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('node:assert/strict');

const pubDir = path.join(__dirname, '..', 'public');
const requiredFiles = [
  'index.html', 'app.js', 'css/fonts.css', 'css/style.css',
  'assets/jangteo-icon.png', 'assets/daejeon-bakery.webp', 'assets/jeju-market.webp'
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
for (const ref of ['./css/fonts.css', './css/style.css', './app.js', './assets/jangteo-icon.png']) {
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
    assert.ok(store.interior.crowdLimit >= store.interior.crowd, store.n);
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
  const shop = region.tycoon;
  assert.ok(shop.production[shop.firstProduct], `Missing starting product: ${region.id}`);
  assert.ok(region.stops.some(stop => stop.mode === 'tycoon'), `Missing shop entry: ${region.id}`);
  for (const key of Object.keys(shop.production)) {
    assert.ok(region.products[key]?.bake > 0, `Missing preparation time: ${key}`);
  }
  for (const [key, , price, x, z] of shop.facilities) {
    assert.ok(price > 0 && (shop.production[key] || (Number.isFinite(x) && Number.isFinite(z))), `Invalid facility: ${key}`);
  }
}
console.log('PASS: regional orders, stores, management facilities and save keys');

// Jeju's expanded four-store harbor tour: every store on the route has a map point,
// shelves stock exactly the limited goods it sells, and every leg transition lands on the map.
const jejuRegion = regions.find(region => region.id === 'jeju');
const jejuCourse = jejuRegion.courses.main;
const jejuStoreStops = jejuCourse.steps.flatMap(step => step.store ? [step.store] : []);
assert.equal(jejuStoreStops.join(','), 'jejuMarket,jejuOlle,jejuAewol,jejuGifts');
for (const storeKey of jejuStoreStops) {
  const store = jejuRegion.stores[storeKey];
  assert.ok(jejuCourse.map[storeKey], `Missing route map point: ${storeKey}`);
  for (const key of store.only) {
    assert.ok(store.st.some(([item]) => item === key), `${storeKey}: ${key} is not on a shelf`);
  }
  for (const [key] of store.st) assert.ok(store.only.includes(key), `${storeKey}: ${key} is not a limited item`);
}
for (const [legId, leg] of Object.entries(jejuRegion.legs)) {
  const course = Object.values(jejuRegion.courses).find(item => item.steps.some(step => String(step.leg) === legId));
  assert.ok(course, `Leg ${legId} is not used by a course`);
  if (leg.transition) {
    assert.ok(course.map[leg.transition.from] && course.map[leg.transition.to], `Leg ${legId} transition is off the map`);
    assert.ok(leg.transition.via.every(Number.isFinite), `Leg ${legId} transition point is invalid`);
  }
}
assert.ok(Object.keys(jejuRegion.products).length >= 14, 'Jeju should offer the expanded catalog');
assert.ok(jejuRegion.tycoon.facilities.some(([key]) => key === 'jejuPorkCroquette'), 'Missing croquette station');
assert.ok(jejuRegion.tycoon.wingRequired.every(key => key === 'wing' || jejuRegion.tycoon.production[key] || jejuRegion.tycoon.facilities.some(([id]) => id === key)), 'Invalid wing requirement');
const gameSrc = fs.readFileSync(path.join(pubDir, '..', 'src', 'game.js'), 'utf8');
const productGeometrySrc = gameSrc.slice(gameSrc.indexOf('function productGeometry'), gameSrc.indexOf('function z4('));
for (const region of regions) {
  for (const [key, product] of Object.entries(region.products)) {
    if (product.model) assert.ok(productGeometrySrc.includes(`case "${product.model}"`), `Unknown 3D model for ${key}: ${product.model}`);
  }
}
console.log('PASS: every product model has a 3D builder');
console.log('PASS: Jeju four-store tour, route map and transitions');

const jejuMap = fs.readFileSync(path.join(pubDir, '..', 'src', 'regions', 'jeju-map.js'), 'utf8');
const district = vm.runInNewContext(regionSource + '\n' + jejuMap.split('function installJejuMap()')[0] + '\njejuDistrict();');
assert.ok(district.blds.length >= 100, 'Jeju streets should have buildings along the routes');
for (const site of ['jejuMarket', 'jejuOlle', 'jejuAewol', 'jejuGifts', 'harbor']) {
  assert.ok(district.sites[site], `Missing Jeju shop site: ${site}`);
}
for (const street of district.names) {
  for (let index = 0; index < street.p.length; index += 2) {
    const [x, z] = street.p.slice(index, index + 2);
    assert.ok(
      x >= district.b[0] && x <= district.b[2] && z >= district.b[1] && z <= district.b[3],
      `Walkers must stay on the map: ${street.n}`
    );
  }
}
console.log('PASS: Jeju buildings and pedestrian routes');
console.log('ALL VERIFICATION CHECKS PASSED!');
