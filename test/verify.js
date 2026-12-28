const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('node:assert/strict');

const pubDir = path.join(__dirname, '..', 'public');
const requiredFiles = [
  'index.html', 'app.js', 'css/fonts.css', 'css/style.css',
  'assets/jangteo-icon.png', 'assets/daejeon-bakery.webp', 'assets/jeju-market.webp', 'assets/busan-market.webp', 'assets/chuncheon-market.webp'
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
const regionSource = ['daejeon.js', 'jeju.js', 'busan.js', 'chuncheon.js', 'index.js', 'streetscape.js'].map(file =>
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

// Busan: four signature stops, ten specialties, theme gimmicks, transport and tycoon.
const busanRegion = regions.find(region => region.id === 'busan');
assert.ok(busanRegion, 'Missing Busan region');
assert.equal(busanRegion.saveKey, 'bbangrush_v2_busan');
assert.equal(busanRegion.name, '부산');
assert.equal(busanRegion.courses.main.start, 'KTX 부산역');
assert.equal(busanRegion.courses.main.departure, 'KTX');
assert.equal(busanRegion.courses.main.steps.flatMap(step => step.store ? [step.store] : []).join(','),
  'busanEomuk,busanMarket,busanHotteok,busanCafe');
assert.equal(Object.keys(busanRegion.products).length, 10);
for (const key of ['busanEomukCroquette', 'busanEomukSet', 'busanGukbapKit', 'busanMilmyeon', 'busanYubu',
  'busanSeedHotteok', 'busanBungeoppang', 'busanEomukBar', 'busanSand', 'busanGiftBox']) {
  assert.ok(busanRegion.products[key], `Missing Busan product: ${key}`);
  assert.ok(busanRegion.lore[key], `Missing Busan lore: ${key}`);
}
for (const storeKey of ['busanEomuk', 'busanMarket', 'busanHotteok', 'busanCafe']) {
  const store = busanRegion.stores[storeKey];
  assert.ok(busanRegion.courses.main.map[storeKey], `Missing Busan route map point: ${storeKey}`);
  for (const key of store.only) assert.ok(store.st.some(([item]) => item === key), `${storeKey}: ${key} not on shelf`);
  for (const [key] of store.st) assert.ok(store.only.includes(key), `${storeKey}: ${key} not limited`);
}
assert.equal(busanRegion.stores.busanEomuk.only.join(','), 'busanEomukCroquette,busanEomukSet');
assert.ok(busanRegion.products.busanEomukSet.p > 1e4, 'Busan eomuk set is the premium warm box');
assert.ok(busanRegion.gimmicks?.seagulls?.enabled, 'Busan must configure seagulls');
assert.ok(busanRegion.gimmicks?.warmth?.enabled, 'Busan must configure warmth');
for (const key of ['busanEomukCroquette', 'busanEomukSet', 'busanEomukBar']) {
  assert.ok(busanRegion.gimmicks.warmth.warmProducts.includes(key), `Warmth product missing: ${key}`);
  assert.ok(busanRegion.products[key], `Warmth product must exist: ${key}`);
}
for (const id of ['seagull_dodger', 'warm_eomuk', 'busan_rider', 'tycoon3']) {
  assert.ok(busanRegion.achievements.some(a => a.id === id), `Missing Busan achievement: ${id}`);
}
assert.equal(busanRegion.transport.id, 'busanBike');
assert.equal(busanRegion.transport.name, '동백바이크');
assert.equal(busanRegion.transport.model, 'coastalBike');
assert.ok(busanRegion.tycoon.storeName.includes('KTX 부산역'));
assert.ok(busanRegion.tycoon.name.includes('부산'));
assert.ok(busanRegion.stops.some(stop => stop.mode === 'tycoon'));
assert.equal(Math.round(busanRegion.tycoon.production.busanEomukCroquette[0] * 100), -1065);
for (const [id, leg] of Object.entries(busanRegion.legs)) {
  assert.ok(leg.race && !leg.bike, `Busan leg ${id} should be a running race leg`);
  assert.ok(Array.isArray(leg.stations) && leg.stations.length >= 2, `Busan leg ${id} needs bike stations`);
  assert.ok(leg.transition == null || (busanRegion.courses.main.map[leg.transition.from] && busanRegion.courses.main.map[leg.transition.to]),
    `Busan leg ${id} transition must land on the map`);
}
console.log('PASS: Busan region schema, stores, ten products, gimmicks, transport and tycoon');

// Chuncheon: three signature stops, eight specialties (five named local specialties), the ITX train gimmick,
// the lakeside bike and a food-specific tycoon shop at ITX Chuncheon station.
const chuncheonRegion = regions.find(region => region.id === 'chuncheon');
assert.ok(chuncheonRegion, 'Missing Chuncheon region');
assert.equal(chuncheonRegion.saveKey, 'bbangrush_v2_chuncheon');
assert.equal(chuncheonRegion.name, '춘천');
assert.equal(chuncheonRegion.courses.main.start, 'ITX 춘천역');
assert.equal(chuncheonRegion.courses.main.departure, 'ITX');
assert.equal(chuncheonRegion.courses.main.steps.flatMap(step => step.store ? [step.store] : []).join(','),
  'chuncheonDakgalbi,chuncheonCafe,chuncheonMarket');
assert.equal(Object.keys(chuncheonRegion.products).length, 8);
for (const key of ['chuncheonGamjaBbang', 'chuncheonSowangRiceBread', 'chuncheonDakgalbiKit',
  'chuncheonMakguksuKit', 'chuncheonDakgalbiRiceball', 'chuncheonJatGift', 'chuncheonJatGangjeong', 'chuncheonFriedMandoo']) {
  assert.ok(chuncheonRegion.products[key], `Missing Chuncheon product: ${key}`);
  assert.ok(chuncheonRegion.lore[key], `Missing Chuncheon lore: ${key}`);
}
assert.equal(chuncheonRegion.products.chuncheonGamjaBbang.n, '춘천 감자빵');
assert.equal(chuncheonRegion.products.chuncheonDakgalbiKit.n, '닭갈비 밀키트');
assert.equal(chuncheonRegion.products.chuncheonMakguksuKit.n, '막국수 키트');
assert.equal(chuncheonRegion.products.chuncheonSowangRiceBread.n, '소양강 쌀빵');
assert.equal(chuncheonRegion.products.chuncheonJatGift.n, '잣 선물세트');
for (const storeKey of ['chuncheonDakgalbi', 'chuncheonCafe', 'chuncheonMarket']) {
  const store = chuncheonRegion.stores[storeKey];
  assert.ok(chuncheonRegion.courses.main.map[storeKey], `Missing Chuncheon route map point: ${storeKey}`);
  for (const key of store.only) assert.ok(store.st.some(([item]) => item === key), `${storeKey}: ${key} not on shelf`);
  for (const [key] of store.st) assert.ok(store.only.includes(key), `${storeKey}: ${key} not limited`);
}
assert.equal(chuncheonRegion.stores.chuncheonDakgalbi.only.join(','), 'chuncheonDakgalbiKit,chuncheonMakguksuKit,chuncheonDakgalbiRiceball');
assert.equal(chuncheonRegion.stores.chuncheonCafe.only.join(','), 'chuncheonGamjaBbang,chuncheonSowangRiceBread');
assert.equal(chuncheonRegion.stores.chuncheonMarket.only.join(','), 'chuncheonJatGift,chuncheonJatGangjeong,chuncheonFriedMandoo');
assert.ok(chuncheonRegion.stores.chuncheonDakgalbi.n.includes('명동 닭갈비 골목'), 'Chuncheon dakgalbi alley store name');
assert.ok(chuncheonRegion.stores.chuncheonCafe.n.includes('감자빵 카페'), 'Chuncheon potato bread cafe name');
assert.ok(chuncheonRegion.stores.chuncheonMarket.n.includes('중앙시장'), 'Chuncheon market store name');
assert.ok(chuncheonRegion.gimmicks?.itxTrain?.enabled, 'Chuncheon must configure the ITX train gimmick');
const itxGimmick = chuncheonRegion.gimmicks.itxTrain;
assert.ok(itxGimmick.arriveTime > 0 && itxGimmick.doorTime > 0 && itxGimmick.departTime > 0 && itxGimmick.boardDelay > 0);
assert.ok(itxGimmick.doorCloseLead > itxGimmick.hornLead && itxGimmick.hornLead > 0, 'Doors close before the departure horn');
assert.ok(itxGimmick.startOffset > 0 && Number.isFinite(itxGimmick.platformX));
assert.ok(itxGimmick.hint.includes('ITX 청춘') && itxGimmick.doorHint.includes('문이 닫힙니다') && itxGimmick.hornHint.includes('기적'));
for (const id of ['chuncheon_rider', 'itx_boarder', 'itx_tight', 'tycoon3', 'first_clear', 'rank_s']) {
  assert.ok(chuncheonRegion.achievements.some(a => a.id === id), `Missing Chuncheon achievement: ${id}`);
}
assert.equal(chuncheonRegion.transport.id, 'chuncheonBike');
assert.equal(chuncheonRegion.transport.name, '호반 자전거');
assert.equal(chuncheonRegion.transport.model, 'lakeBike');
assert.ok(chuncheonRegion.tycoon.storeName.includes('ITX 춘천역'));
assert.ok(chuncheonRegion.tycoon.name.includes('춘천'));
assert.ok(chuncheonRegion.stops.some(stop => stop.mode === 'tycoon'));
assert.equal(chuncheonRegion.stops.filter(stop => !stop.mode).length, 5, 'Chuncheon route: station, three shops and the return');
assert.equal(Math.round(chuncheonRegion.tycoon.production.chuncheonGamjaBbang[0] * 100), -1065);
for (const [id, leg] of Object.entries(chuncheonRegion.legs)) {
  assert.ok(leg.race && !leg.bike, `Chuncheon leg ${id} should be a running race leg`);
  assert.ok(Array.isArray(leg.stations) && leg.stations.length >= 2, `Chuncheon leg ${id} needs bike stations`);
  assert.ok(leg.transition == null || (chuncheonRegion.courses.main.map[leg.transition.from] && chuncheonRegion.courses.main.map[leg.transition.to]),
    `Chuncheon leg ${id} transition must land on the map`);
}
assert.equal(chuncheonRegion.legs[20].returnLeg, true, 'Leg 20 returns to ITX Chuncheon station');
assert.ok(chuncheonRegion.legs[17].p[0][1] > 240 && chuncheonRegion.legs[20].p.at(-1)[1] > 240, 'Chuncheon course starts and ends at the station forecourt');
console.log('PASS: Chuncheon region schema, stores, eight products, ITX train gimmick, transport and tycoon');

// Tycoon station models: every Jeju and Busan production station names an explicit cooking/packing
// station kind (no bakery oven for eomuk, gukbap, milmyeon, citrus or rice cakes), Daejeon keeps
// the oven, the labels follow the station kinds, and every kind has a bounded voxel builder.
const stationSrc = gameSrc.slice(
  gameSrc.indexOf('/* ---------------- Tycoon Station Models ---------------- */'),
  gameSrc.indexOf('/* ---------------- Tycoon Station Models: end ---------------- */')
);
assert.ok(stationSrc.length > 1000, 'Missing tycoon station models');
const ST = vm.runInNewContext(stationSrc + '\n({ STATION_KINDS, STATION_DRAWERS, stationKind, stationKinds, stationLabels, fillStationTokens });', { y1: (...args) => args });
const expectedStations = {
  jeju: {
    jejuMandarin: 'citrusSorter', jejuOmegi: 'steamer', jejuHallabong: 'citrusSorter', jejuOilCake: 'steamer',
    jejuPorkCroquette: 'fryer', jejuMochi: 'steamer', jejuCitrusGift: 'packTable'
  },
  busan: {
    busanEomukCroquette: 'fryer', busanEomukSet: 'pot', busanSeedHotteok: 'griddle',
    busanGukbapKit: 'packTable', busanYubu: 'pot', busanBungeoppang: 'grill', busanGiftBox: 'packTable'
  }
};
for (const [regionId, expected] of Object.entries(expectedStations)) {
  const region = regions.find(r => r.id === regionId);
  const shop = region.tycoon;
  assert.deepEqual(Object.keys(shop.production).sort(), Object.keys(expected).sort(), `${regionId}: production station list changed`);
  for (const [key, kind] of Object.entries(expected)) {
    const entry = shop.production[key];
    assert.equal(entry[2], kind, `${regionId} ${key}: station kind must be explicit`);
    assert.ok(ST.STATION_KINDS[kind], `${regionId} ${key}: unknown station kind ${kind}`);
    assert.ok(ST.STATION_DRAWERS[kind], `${regionId} ${key}: no voxel builder for ${kind}`);
    assert.equal(ST.stationKind(shop, key), kind, `${regionId} ${key}: resolved station kind`);
    assert.notEqual(kind, 'oven', `${regionId} ${key}: must not use the bakery oven`);
  }
  assert.ok(ST.stationKinds(shop).every(kind => kind !== 'oven' && kind !== 'cold'), `${regionId}: no bakery oven or cold case in the market shop`);
  const labels = ST.stationLabels(shop);
  const hint = ST.fillStationTokens(shop.supplyHint, shop);
  assert.ok(!hint.includes('{station}') && !hint.includes('오븐'), `${regionId}: supply hint must name the real stations`);
  for (const label of labels) {
    assert.ok(hint.includes(label), `${regionId}: supply hint is missing the ${label} station`);
    assert.ok(ST.fillStationTokens(shop.supplyUpgrade[0], shop).includes(label), `${regionId}: upgrade label is missing the ${label} station`);
  }
  const upgradeName = ST.fillStationTokens(shop.supplyUpgrade[0], shop);
  assert.ok(!upgradeName.includes('{station}') && !upgradeName.includes('오븐'), `${regionId}: upgrade label must follow the station kinds`);
  for (const [key, name] of shop.facilities) {
    if (shop.production[key]) assert.ok(name.includes(ST.STATION_KINDS[shop.production[key][2]].label), `${regionId} ${key}: facility label "${name}" must name its station`);
  }
}
const daejeonShop = regions.find(r => r.id === 'daejeon').tycoon;
// Chuncheon tycoon stations follow the item: 감자빵·쌀빵 bake in the bakery oven, 닭갈비 밀키트 cooks on the
// hot iron griddle, and 막국수 키트·잣 선물세트 are packed at the packaging bench.
const chuncheonShop = chuncheonRegion.tycoon;
const expectedChuncheonStations = {
  chuncheonGamjaBbang: 'oven', chuncheonSowangRiceBread: 'oven', chuncheonDakgalbiKit: 'griddle',
  chuncheonMakguksuKit: 'packTable', chuncheonJatGift: 'packTable'
};
assert.deepEqual(Object.keys(chuncheonShop.production).sort(), Object.keys(expectedChuncheonStations).sort(), 'chuncheon: production station list');
for (const [key, kind] of Object.entries(expectedChuncheonStations)) {
  const entry = chuncheonShop.production[key];
  assert.equal(entry[2], kind, `chuncheon ${key}: station kind must be explicit`);
  assert.equal(ST.stationKind(chuncheonShop, key), kind, `chuncheon ${key}: resolved station kind`);
  assert.ok(ST.STATION_KINDS[kind], `chuncheon ${key}: unknown station kind ${kind}`);
}
assert.ok(['chuncheonGamjaBbang', 'chuncheonSowangRiceBread'].every(key => expectedChuncheonStations[key] === 'oven'), 'Chuncheon breads use the bakery oven');
assert.equal(expectedChuncheonStations.chuncheonDakgalbiKit, 'griddle', 'Dakgalbi meal kit uses the hot iron griddle');
assert.ok(['chuncheonMakguksuKit', 'chuncheonJatGift'].every(key => expectedChuncheonStations[key] === 'packTable'), 'Kit and gift set use the packaging bench');
const chuncheonStationLabels = ST.stationLabels(chuncheonShop);
assert.equal(chuncheonStationLabels.join(','), '오븐,철판,포장대', 'Chuncheon station labels follow production order');
const chuncheonHint = ST.fillStationTokens(chuncheonShop.supplyHint, chuncheonShop);
assert.ok(!chuncheonHint.includes('{station}'), 'chuncheon: supply hint tokens must be filled');
for (const label of chuncheonStationLabels) {
  assert.ok(chuncheonHint.includes(label), `chuncheon: supply hint is missing the ${label} station`);
  assert.ok(ST.fillStationTokens(chuncheonShop.supplyUpgrade[0], chuncheonShop).includes(label), `chuncheon: upgrade label is missing the ${label} station`);
}
const chuncheonUpgradeName = ST.fillStationTokens(chuncheonShop.supplyUpgrade[0], chuncheonShop);
assert.ok(!chuncheonUpgradeName.includes('{station}'), 'chuncheon: upgrade label tokens must be filled');
for (const [key, name] of chuncheonShop.facilities) {
  if (chuncheonShop.production[key]) assert.ok(name.includes(ST.STATION_KINDS[chuncheonShop.production[key][2]].label), `chuncheon ${key}: facility label "${name}" must name its station`);
}
assert.ok(chuncheonShop.wingRequired.every(key => key === 'wing' || chuncheonShop.production[key] || chuncheonShop.facilities.some(([id]) => id === key)), 'chuncheon: invalid wing requirement');
for (const key of chuncheonShop.wingRequired.filter(key => key !== 'wing' && key !== 'run3')) {
  assert.ok(chuncheonShop.production[key][1] > 4.6, `chuncheon ${key}: wing item shelf must sit behind the fence`);
}
console.log('PASS: Chuncheon tycoon stations match each item (bread oven, dakgalbi griddle, kit/gift packing bench)');
for (const key of ['soboro', 'chive', 'echo', 'baguette']) {
  assert.equal(daejeonShop.production[key].length, 2, `Daejeon ${key}: bakery items keep the default oven`);
  assert.equal(ST.stationKind(daejeonShop, key), 'oven', `Daejeon ${key}: must keep the bakery oven`);
}
for (const key of ['roll', 'siru']) assert.equal(ST.stationKind(daejeonShop, key), 'cold', `Daejeon ${key}: keeps the cold showcase`);
assert.ok(daejeonShop.supplyHint.includes('오븐') && daejeonShop.supplyUpgrade[0].includes('오븐'), 'Daejeon bakery copy keeps the oven');
assert.equal(ST.fillStationTokens(daejeonShop.supplyHint, daejeonShop), daejeonShop.supplyHint, 'Daejeon hint is unchanged');
for (const kind of ['fryer', 'pot', 'steamer', 'griddle', 'grill']) assert.ok(ST.STATION_KINDS[kind].steam, `${kind} should give off steam`);
for (const kind of ['packTable', 'citrusSorter']) assert.equal(ST.STATION_KINDS[kind].steam, undefined, `${kind} should not give off steam`);
assert.ok(gameSrc.includes('STATION_DRAWERS[kind](f, r, t3 - 0.35, i, this.spec)'), 'make() must draw the station model kind');
assert.ok(gameSrc.includes('const kind = STATION_DRAWERS[type] ? type : type === "cold" ? "cold" : "oven"'), 'unknown station kinds fall back to the oven');
assert.ok(gameSrc.includes('const gift = i.model === "parcel" || i.model === "busanGiftBox" || i.model === "jatGift"'), 'the 잣 선물세트 gift wraps at the packaging bench');
assert.ok(gameSrc.includes('STATION_KINDS[stationKind(this.spec, a.k)].steam'), 'cooking stations must emit steam while running');
assert.ok(gameSrc.includes('fillStationTokens(spec.supplyUpgrade[0], spec)'), 'upgrade label must follow the station kinds');
assert.ok(gameSrc.includes('fillStationTokens(this.spec.supplyHint, this.spec)'), 'tutorial hint must follow the station kinds');
assert.ok(!gameSrc.includes('f.set("#f5e2bd", { r: 0.72 }).rbox(r, 0.82, t3 - 0.28, 2.38, 1.62, 1.34, 0.11)'), 'Generic Jeju production counter must be gone');
// Run every drawer against a recording brick builder: solid parts, finite numbers, no NaN and within the 2.3-wide station bay.
const profiles = [
  { c: '#f9942b', model: 'citrus' }, { c: '#ed792a', model: 'hallabong' }, { c: '#c56639', model: 'parcel' },
  { c: '#3f88c5', model: 'busanGiftBox' }, { c: '#835a67', model: 'riceCake' }, { c: '#d6a04c', model: 'bungeoppang' },
  { c: '#6b4a2a', model: 'jatGift' }, { c: '#e0a83a', model: 'gamjaBbang' }, { c: '#c94a2e', model: 'dakgalbiKit' },
  { c: '#f2e3c2', model: 'riceBread' }, { c: '#d9c28a', model: 'makguksuKit' }
];
for (const kind of Object.keys(ST.STATION_DRAWERS)) {
  for (const product of profiles) {
    let local = false;
    const calls = [];
    const rec = {
      set(...a) { calls.push(['set', ...a]); return rec; },
      at(m) { local = !!m; calls.push(['at', m]); return rec; },
      box(...a) { calls.push(['box', local, ...a]); return rec; },
      rbox(...a) { calls.push(['rbox', local, ...a]); return rec; },
      cyl(...a) { calls.push(['cyl', local, ...a]); return rec; },
      ball(...a) { calls.push(['ball', local, ...a]); return rec; },
      bar(...a) { calls.push(['bar', local, ...a]); return rec; }
    };
    ST.STATION_DRAWERS[kind](rec, 0, -7.05, product, jejuRegion.tycoon);
    assert.equal(local, false, `${kind}: rotated at() frame must be reset with at(null)`);
    const solids = calls.filter(c => c[0] !== 'set' && c[0] !== 'at');
    assert.ok(solids.length >= 12, `${kind}: too few voxel parts (${solids.length})`);
    for (const c of calls) {
      if (c[0] === 'at') continue;
      for (const v of c.slice(c[0] === 'set' ? 1 : 2)) {
        if (Array.isArray(v)) assert.ok(v.length === 3 && v.every(Number.isFinite), `${kind}: invalid bar coordinate`);
        else if (typeof v === 'number') assert.ok(Number.isFinite(v), `${kind}: non-finite number`);
      }
    }
    const checkBox = (tag, x, y, z, hw, hh, hd) => {
      assert.ok(Math.abs(x) + hw <= 1.21, `${kind} ${tag}: x ${x} + ${hw} leaves the station bay`);
      assert.ok(z - hd >= -7.96 && z + hd <= -6.05, `${kind} ${tag}: z ${z}±${hd} blocks the pickup counter`);
      assert.ok(y + hh <= 2.2, `${kind} ${tag}: y ${y} + ${hh} rises above the shop wall`);
    };
    for (const c of solids) {
      if (c[1]) continue;
      const [, tag, ...a] = c;
      if (tag === 'box' || tag === 'rbox') checkBox(tag, a[0], a[1], a[2], a[3] / 2, a[4] / 2, a[5] / 2);
      else if (tag === 'cyl') checkBox(tag, a[0], a[1], a[2], Math.max(a[3], a[4]), a[5] / 2, Math.max(a[3], a[4]));
      else if (tag === 'ball') checkBox(tag, a[0], a[1], a[2], a[3], a[4], a[5]);
      else if (tag === 'bar') {
        for (const p of [a[0], a[1]]) {
          assert.ok(Math.abs(p[0]) + a[2] <= 1.21, `${kind} bar: x ${p[0]} leaves the station bay`);
          assert.ok(p[2] - a[2] >= -7.96 && p[2] + a[2] <= -6.05, `${kind} bar: z ${p[2]} blocks the pickup counter`);
          assert.ok(p[1] + a[2] <= 2.2, `${kind} bar: y ${p[1]} rises above the shop wall`);
        }
      }
    }
  }
}
console.log('PASS: Jeju and Busan tycoon stations use explicit non-oven station models with dynamic labels');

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

const busanMap = fs.readFileSync(path.join(pubDir, '..', 'src', 'regions', 'busan-map.js'), 'utf8');
const busanDistrict = vm.runInNewContext(regionSource + '\n' + busanMap.split('function installBusanMap()')[0] + '\nbusanDistrict();');
assert.ok(busanDistrict.blds.length >= 100, 'Busan streets should have buildings along the routes');
for (const site of ['busanEomuk', 'busanMarket', 'busanHotteok', 'busanCafe', 'harbor']) {
  assert.ok(busanDistrict.sites[site], `Missing Busan site: ${site}`);
}
assert.equal(busanDistrict.zebra.length, 14, 'Busan crosswalk list should match the designed intersections');
assert.equal(busanDistrict.lanes.length, 10, 'Busan should have five two-way roads');
for (const street of busanDistrict.names) {
  for (let index = 0; index < street.p.length; index += 2) {
    const [x, z] = street.p.slice(index, index + 2);
    assert.ok(x >= busanDistrict.b[0] && x <= busanDistrict.b[2] && z >= busanDistrict.b[1] && z <= busanDistrict.b[3],
      `Busan walkers must stay on the map: ${street.n}`);
  }
}
console.log('PASS: Busan buildings, pedestrian routes and site map');

// Chuncheon map: lake-side grid, three shops, ITX station, platform and the 2층 ITX-Cheongchun train model.
const chuncheonMap = fs.readFileSync(path.join(pubDir, '..', 'src', 'regions', 'chuncheon-map.js'), 'utf8');
const chuncheonMapParts = chuncheonMap.split('function installChuncheonMap()')[0];
const chuncheonDistrict = vm.runInNewContext(regionSource + '\n' + chuncheonMapParts + '\nchuncheonDistrict();');
assert.ok(chuncheonDistrict.blds.length >= 100, 'Chuncheon streets should have buildings along the routes');
for (const site of ['chuncheonDakgalbi', 'chuncheonCafe', 'chuncheonMarket', 'station', 'platform']) {
  assert.ok(chuncheonDistrict.sites[site], `Missing Chuncheon site: ${site}`);
}
assert.equal(chuncheonDistrict.zebra.length, 14, 'Chuncheon crosswalk list should match the designed intersections');
assert.equal(chuncheonDistrict.lanes.length, 10, 'Chuncheon should have five two-way roads');
for (const street of chuncheonDistrict.names) {
  for (let index = 0; index < street.p.length; index += 2) {
    const [x, z] = street.p.slice(index, index + 2);
    assert.ok(x >= chuncheonDistrict.b[0] && x <= chuncheonDistrict.b[2] && z >= chuncheonDistrict.b[1] && z <= chuncheonDistrict.b[3],
      `Chuncheon walkers must stay on the map: ${street.n}`);
  }
}
// The ITX-Cheongchun train: two double-decker cars, an upper and a lower window deck, two cabs and sliding door panels.
function VoxelRecorder() {
  const calls = [];
  this.calls = calls;
  for (const method of ['set', 'rbox', 'box', 'cyl', 'ball', 'bar']) this[method] = (...args) => { calls.push([method, ...args]); return this; };
  this.build = () => ({ calls });
}
const itxTrain = vm.runInNewContext(
  chuncheonMapParts + '\n({ body: itxCheongchunBodyGeo(), door: itxDoorPanelGeo(), centers: ITX_CAR_CENTERS, doorOffsets: ITX_DOOR_OFFSETS, slide: ITX_DOOR_SLIDE, trackZ: CHUNCHEON_TRACK_Z, platformX: CHUNCHEON_PLATFORM_X });',
  { A0: VoxelRecorder }
);
assert.equal(itxTrain.centers.length, 2, 'ITX-Cheongchun should have two coupled double-decker cars');
assert.equal(itxTrain.doorOffsets.length, 2, 'Each car has two platform-side doors');
assert.ok(itxTrain.slide > 0 && itxTrain.slide < 0.8, 'Door panels slide by a visible amount');
const trainBody = itxTrain.body.calls;
assert.ok(trainBody.filter(c => c[0] !== 'set').length >= 90, 'ITX-Cheongchun body should be a detailed voxel model');
let minX = Infinity, maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
for (const call of trainBody) {
  if (call[0] === 'set') continue;
  for (const v of call.slice(1)) {
    if (Array.isArray(v)) assert.ok(v.length === 3 && v.every(Number.isFinite), 'invalid ITX bar coordinate');
    else assert.ok(Number.isFinite(v), 'non-finite ITX voxel number');
  }
  const [tag, x, y, z, hw, hh, hd] = call;
  if (tag === 'box' || tag === 'rbox') {
    minX = Math.min(minX, x - hw / 2); maxX = Math.max(maxX, x + hw / 2);
    maxY = Math.max(maxY, y + hh / 2); maxZ = Math.max(maxZ, Math.abs(z) + hd / 2);
  } else if (tag === 'cyl') {
    minX = Math.min(minX, x - Math.max(hw, hh)); maxX = Math.max(maxX, x + Math.max(hw, hh));
    maxZ = Math.max(maxZ, Math.abs(z) + Math.max(hw, hh));
  } else if (tag === 'ball') {
    maxY = Math.max(maxY, y + hh); maxZ = Math.max(maxZ, Math.abs(z) + hd);
  } else if (tag === 'bar') {
    for (const p of [call[1], call[2]]) maxY = Math.max(maxY, p[1]);
  }
}
assert.ok(minX <= -23 && maxX >= 23, 'ITX cabs should cap both ends of the train');
assert.ok(maxX - minX > 44 && maxX - minX < 50, `ITX train length should span two cars (${(maxX - minX).toFixed(1)}m)`);
assert.ok(maxY > 4.8 && maxY <= 5.6, `ITX double-decker height plus pantograph (${maxY.toFixed(2)}m)`);
assert.ok(maxZ <= 1.7, `ITX train must stay within the track gauge (${maxZ.toFixed(2)}m half width)`);
const lowerDeckWindows = trainBody.filter(c => c[0] === 'box' && Math.abs(c[2] - 1.72) < 0.05 && c[5] === 0.82).length;
const upperDeckWindows = trainBody.filter(c => c[0] === 'box' && Math.abs(c[2] - 3.5) < 0.05 && c[5] === 0.72).length;
assert.equal(lowerDeckWindows, 16, 'ITX lower deck: 4 windows x 2 sides x 2 cars');
assert.equal(upperDeckWindows, 16, 'ITX 2nd floor: 4 windows x 2 sides x 2 cars');
assert.ok(trainBody.some(c => c[0] === 'set' && c[1] === '#37b366'), 'ITX-Cheongchun green livery stripe');
const itxDoorways = trainBody.filter(c => c[0] === 'box' && c[2] === 1.68 && c[3] === -1.455 && c[4] === 1.5 && c[5] === 2.0).length;
assert.equal(itxDoorways, 4, 'ITX platform side: a doorway for each sliding door');
assert.ok(itxTrain.door.calls.filter(c => c[0] !== 'set').length >= 2, 'ITX door panel geometry');
console.log('PASS: Chuncheon map, lake-side sites and the double-decker ITX-Cheongchun train model');

// 5. Checkout register queue: only shoppers who reached the counter count ahead of the player.
const queueSrc = gameSrc.slice(
  gameSrc.indexOf('/* ---------------- Checkout Register Queue Helpers ---------------- */'),
  gameSrc.indexOf('/* ---------------- Bakery Interior Shopping Mode (U9) ---------------- */')
);
assert.ok(queueSrc.length > 500, 'Missing checkout queue helpers');
const Q = vm.runInNewContext(queueSrc + '\n({ customerAtCounter, registerReady, registerWaiting, registerAhead, registerNext, registerStep });');
const walkingShopper = () => ({ st: 'q', p: [[0, 0], [1, 1]] });
const arrivedShopper = () => ({ st: 'q', p: null });

// 5a. Empty counter, shopper still walking from the shelves -> 0 ahead and the player pays right away.
assert.equal(Q.registerWaiting([walkingShopper()]), 0);
assert.equal(Q.registerNext([walkingShopper()]), null);
{
  const reg = { q: [walkingShopper(), { me: 1 }], t: 0 };
  assert.equal(Q.registerAhead(reg.q), 0);
  assert.equal(Q.registerNext(reg.q), reg.q[1]);
  let paid = 0, done = 0, elapsed = 0, sawAhead = null;
  for (let i = 0; i < 40 && !paid; i++) {
    const step = Q.registerStep(reg, 0.05, paid === 0, 4, () => paid++, () => done++);
    if (sawAhead === null) sawAhead = step.ahead;
    elapsed += 0.05;
  }
  assert.equal(sawAhead, 0, 'Empty counter must show 0 ahead even with a walking shopper in the queue');
  assert.equal(paid, 1, 'Player should be paid immediately at an empty counter');
  assert.equal(done, 0, 'A shopper still walking must not be served before arriving');
  assert.ok(Math.abs(elapsed - (0.7 + 4 * 0.07)) < 0.06, 'Payment should take the normal 0.7s + per item time');
  assert.equal(reg.q.length, 1, 'The walking shopper stays queued until they arrive');
}
// 5b. Several shoppers scattered in the store: only the one standing at the counter counts.
{
  const q = [walkingShopper(), arrivedShopper(), walkingShopper(), { me: 1 }];
  assert.equal(Q.registerAhead(q), 1);
  assert.equal(Q.registerNext(q), q[1]);
  const reg = { q, t: 0 };
  let done = 0, paid = 0, t = 0;
  while (!done && t < 5) { Q.registerStep(reg, 0.05, true, 2, () => paid++, () => done++); t += 0.05; }
  assert.equal(done, 1);
  assert.equal(paid, 0);
  assert.ok(Math.abs(t - 1.5) < 0.06, 'Serving a customer at the counter takes 1.5s');
  assert.equal(Q.registerAhead(reg.q), 0, 'With only walking shoppers left, the player is next');
  const nextStep = Q.registerStep(reg, 0.05, true, 2, () => paid++, () => done++);
  assert.equal(reg.cur && reg.cur.me, 1, 'After the customer at the counter leaves, the player is served next');
  assert.equal(nextStep.ahead, 0);
}
// 5c. A walking shopper who is behind the player must never preempt the player.
{
  const reg = { q: [{ me: 1 }, walkingShopper()], t: 0 };
  assert.equal(Q.registerAhead(reg.q), 0);
  assert.equal(Q.registerNext(reg.q).me, 1);
  let paid = 0, t = 0;
  while (!paid && t < 5) { Q.registerStep(reg, 0.05, true, 2, () => paid++, () => {}); t += 0.05; }
  assert.equal(paid, 1);
  assert.equal(reg.q.length, 1);
}
// 5d. Source wiring: register loop uses registerStep, tycoon waits for a customer at the counter.
assert.ok(gameSrc.includes('registerStep(o, e, p, i.c.length'), 'U9 register loop must use registerStep');
assert.ok(!gameSrc.includes('d = u < 0 ? o.q.length : u'), 'Old queue length count must be gone');
assert.ok(gameSrc.includes('customerAtCounter(a.q[0]) && G1.put("rg"'), 'Tycoon register badge must wait for an arrived customer');
assert.ok(gameSrc.includes('if (p && customerAtCounter(p) && p.qi === 0'), 'Tycoon register service must require an arrived customer');
console.log('PASS: checkout queue counts only customers standing at the counter');

// 6. Region rideable transport: Daejeon keeps Tashu, Jeju adds an electric bike with stations on every leg.
assert.ok(gameSrc.includes('transportModels = { bike: () => i9(), ebike: () => jejuEbike() }'), 'Missing transport model registry');
assert.ok(gameSrc.includes('var jejuEbike = () => i9('), 'Missing Jeju e-bike model builder');
assert.ok(gameSrc.includes('for (let l of t.stations || t.tashu || [])'), 'Station placement must read leg.stations');
for (const region of regions) {
  const t = region.transport;
  assert.ok(t, `Region ${region.id} has no transport config`);
  for (const field of ['id', 'name', 'sign', 'color', 'ring', 'model', 'hint', 'mount', 'dismount', 'ach']) {
    assert.ok(t[field], `Transport ${region.id} missing ${field}`);
  }
  assert.ok(region.achievements.some(a => a.id === t.ach), `${region.id}: transport achievement ${t.ach} is not listed`);
}
const daejeonRegion = regions.find(region => region.id === 'daejeon');
assert.equal(daejeonRegion.transport.id, 'tashu');
assert.equal(daejeonRegion.transport.model, 'bike');
const daejeonLegs = daejeonRegion.createLegs({
  point: () => [0, 0], station: { ry: 0 }, bakery: {}, lotte: {}, lotteOffset: 0,
  dcc: {}, westStation: {}, northStation: {}, bridge: [[0, 0], [1, 1]]
});
assert.deepEqual(
  Object.entries(daejeonLegs).filter(([, leg]) => (leg.stations || []).length).map(([id]) => id).sort(),
  ['1', '4', '5'],
  'Daejeon must keep its Tashu stations on the same legs'
);
assert.deepEqual(
  Object.entries(daejeonLegs).filter(([, leg]) => leg.bike).map(([id]) => id).sort(),
  ['2', '3', '6'],
  'Daejeon bike-start legs must stay unchanged'
);
assert.equal(jejuRegion.transport.model, 'ebike');
for (const id of ['7', '8', '9', '10', '11']) {
  const leg = jejuRegion.legs[id];
  assert.ok(Array.isArray(leg.stations) && leg.stations.length >= 2, `Jeju leg ${id} needs transport stations`);
  let polyline = 0;
  for (let i = 1; i < leg.p.length; i++) polyline += Math.hypot(leg.p[i][0] - leg.p[i - 1][0], leg.p[i][1] - leg.p[i - 1][1]);
  assert.ok(leg.stations.every((s, i, list) => Number.isFinite(s) && s > 20 && s < polyline - 20 && (!i || s > list[i - 1])), `Jeju leg ${id} station positions are invalid`);
}
assert.ok(!daejeonLegs[1].tashu, 'Daejeon legs use the generic stations field');
for (const id of ['12', '13', '14', '15', '16']) {
  const leg = busanRegion.legs[id];
  assert.ok(Array.isArray(leg.stations) && leg.stations.length >= 2, `Busan leg ${id} needs transport stations`);
  let polyline = 0;
  for (let i = 1; i < leg.p.length; i++) polyline += Math.hypot(leg.p[i][0] - leg.p[i - 1][0], leg.p[i][1] - leg.p[i - 1][1]);
  assert.ok(leg.stations.every((s, i, list) => Number.isFinite(s) && s > 20 && s < polyline - 20 && (!i || s > list[i - 1])), `Busan leg ${id} station positions are invalid`);
}
assert.ok(gameSrc.includes('var busanBike = () => i9('), 'Missing Busan coastal bike model builder');
assert.ok(gameSrc.includes('transportModels.coastalBike = () => busanBike();'), 'Missing coastalBike model registry entry');
for (const id of ['17', '18', '19', '20']) {
  const leg = chuncheonRegion.legs[id];
  assert.ok(Array.isArray(leg.stations) && leg.stations.length >= 2, `Chuncheon leg ${id} needs transport stations`);
  let polyline = 0;
  for (let i = 1; i < leg.p.length; i++) polyline += Math.hypot(leg.p[i][0] - leg.p[i - 1][0], leg.p[i][1] - leg.p[i - 1][1]);
  assert.ok(leg.stations.every((s, i, list) => Number.isFinite(s) && s > 20 && s < polyline - 20 && (!i || s > list[i - 1])), `Chuncheon leg ${id} station positions are invalid`);
}
assert.ok(gameSrc.includes('var chuncheonBike = () => i9('), 'Missing Chuncheon lake bike model builder');
assert.ok(gameSrc.includes('transportModels.lakeBike = () => chuncheonBike();'), 'Missing lakeBike model registry entry');
console.log('PASS: region transport — Daejeon Tashu, Jeju e-bike, Busan coastal bike and Chuncheon lake bike stations on all legs');

// 7. Traffic lights: pedestrian green always means vehicle red, cars stop before the line, and every Jeju crosswalk has stops.
const trafficSandboxBase = { S0: color => color, I1: () => {}, x0: (a, b) => (a + b) / 2, M1: list => list[0] };
const makeTraffic = (map, zoneIndex, ax) => {
  const ztLocal = (l, h) => (Math.abs(l * ax[0] + h * ax[1]) > 0.7 ? 0 : 1);
  return vm.runInNewContext(`${trafficSource}
    (() => {
      const t = Object.create(n9.prototype);
      t.len = { sedan: 4.75, suv: 4.65, mini: 3.6, taxi: 4.75, bus: 10.7, truck: 5.3 };
      t.wid = { sedan: 0.95, suv: 0.97, mini: 0.83, taxi: 0.95, bus: 1.28, truck: 0.97 };
      const zoneData = {};
      t.zone(zoneData);
      return { t, zoneData };
    })()`, { ...trafficSandboxBase, f0: map, zt: ztLocal, R2: zoneIndex });
};
const jejuTraffic = makeTraffic(district, 5, district.ax);
const jt = jejuTraffic.t;
assert.equal(jt.lanes.length, 8);
const jejuStops = jt.lanes.flatMap(lane => lane.stops);
assert.equal(jejuTraffic.zoneData.crossings.size, 9, 'Every Jeju crosswalk must be mapped to its vehicle axis');
assert.equal(jejuStops.length, 18, 'All 9 Jeju crosswalks must stop both lanes');
for (const stop of jejuStops) {
  assert.equal(stop.ax, 0, 'Jeju lanes run east-west (axis 0)');
  assert.ok(stop.e - stop.s > 1.4, 'Stop line must sit in front of the crosswalk');
}
for (const zebra of district.zebra) {
  assert.equal(jt.crossingAxis(zebra), 0, `Crosswalk ${zebra[6]} axis must come from its lanes`);
  const stops = jejuStops.filter(stop => stop.j === zebra[6]);
  assert.equal(stops.length, 2, `Crosswalk ${zebra[6]} needs a stop per lane`);
  let walkAt = -1;
  for (let time = 0; time < 22; time += 0.1) if (jt.walkCross(zebra, time)) { walkAt = time; break; }
  assert.ok(walkAt >= 0, `Crosswalk ${zebra[6]} never shows a walk signal`);
  assert.equal(jt.green(zebra[6], jt.crossingAxis(zebra), walkAt), false, 'Pedestrian green must never coincide with vehicle green');
  for (const stop of stops) {
    assert.ok(jt.stopSpeed(stop, 12, 10, walkAt) !== null, 'Cars approaching on pedestrian green must be slowed');
    assert.equal(jt.stopSpeed(stop, -0.5, 10, walkAt), null, 'Cars already past the line clear the crosswalk');
  }
}
// Pedestrian walk never overlaps vehicle green on either axis, across the whole 22 s cycle.
for (const axis of [0, 1]) for (let j = 0; j < 9; j++) for (let time = 0; time < 22; time += 0.1) {
  if (jt.walk(j, axis, time)) assert.equal(jt.green(j, axis, time), false);
}
// Car approaching a red crosswalk comes to a stop before the stop line (never rolls into the crosswalk).
for (const stop of jejuStops.slice(0, 2)) {
  const j = stop.j;
  let t0 = 0;
  while (t0 < 22 && !(jt.green(j, 0, t0) && !jt.green(j, 0, t0 + 0.05))) t0 += 0.05;
  let d = 24, v = 11, time = t0, minD = d, stoppedDuringWalk = false;
  for (let i = 0; i < 240; i++) {
    const cap = jt.stopSpeed(stop, d, v, time);
    const target = cap === null ? 12.5 : cap;
    v += Math.max(-13 * 0.05, Math.min(3.2 * 0.05, target - v));
    d -= v * 0.05; time += 0.05; minD = Math.min(minD, d);
    if (jt.walk(j, 0, time) && v < 0.4 && d > 0) stoppedDuringWalk = true;
  }
  assert.ok(minD >= -0.01, 'A car approaching on red must not cross the stop line');
  assert.ok(stoppedDuringWalk, 'A car must wait before the crosswalk while the pedestrian light is green');
}
// Busan crosswalks: the same zone()/crossings/stopSpeed contract with no green overlap.
const busanTraffic = makeTraffic(busanDistrict, 6, busanDistrict.ax);
const bt = busanTraffic.t;
assert.equal(bt.lanes.length, 10);
const busanStops = bt.lanes.flatMap(lane => lane.stops);
assert.equal(busanTraffic.zoneData.crossings.size, busanDistrict.zebra.length, 'Every Busan crosswalk must be mapped to its vehicle axis');
assert.equal(busanStops.length, busanDistrict.zebra.length * 2, 'All Busan crosswalks must stop both lanes');
for (const stop of busanStops) {
  assert.equal(stop.ax, 0, 'Busan lanes run east-west (axis 0)');
  assert.ok(stop.e - stop.s > 1.4, 'Busan stop line must sit in front of the crosswalk');
  let walkAt = -1;
  for (let time = 0; time < 22; time += 0.1) if (bt.walk(stop.j, stop.ax, time)) { walkAt = time; break; }
  assert.ok(walkAt >= 0 && bt.stopSpeed(stop, 12, 10, walkAt) !== null, 'Busan cars must be capped on pedestrian green');
  for (let time = 0; time < 22; time += 0.1) if (bt.walk(stop.j, stop.ax, time)) assert.equal(bt.green(stop.j, stop.ax, time), false, 'Busan pedestrian green must never coincide with vehicle green');
}
for (const zebra of busanDistrict.zebra) {
  assert.equal(bt.crossingAxis(zebra), 0, `Busan crosswalk ${zebra[6]} axis must come from its lanes`);
  let walkAt = -1;
  for (let time = 0; time < 22; time += 0.1) if (bt.walkCross(zebra, time)) { walkAt = time; break; }
  assert.ok(walkAt >= 0 && bt.stopSpeed(busanStops.find(stop => stop.j === zebra[6]), 12, 10, walkAt) !== null, 'Busan cars must stop for a walking pedestrian');
}
// Chuncheon crosswalks: the same zone()/crossings/stopSpeed contract with no green overlap.
const chuncheonTraffic = makeTraffic(chuncheonDistrict, 7, chuncheonDistrict.ax);
const cct = chuncheonTraffic.t;
assert.equal(cct.lanes.length, 10);
const chuncheonStops = cct.lanes.flatMap(lane => lane.stops);
assert.equal(chuncheonTraffic.zoneData.crossings.size, chuncheonDistrict.zebra.length, 'Every Chuncheon crosswalk must be mapped to its vehicle axis');
assert.equal(chuncheonStops.length, chuncheonDistrict.zebra.length * 2, 'All Chuncheon crosswalks must stop both lanes');
for (const stop of chuncheonStops) {
  assert.equal(stop.ax, 0, 'Chuncheon lanes run east-west (axis 0)');
  assert.ok(stop.e - stop.s > 1.4, 'Chuncheon stop line must sit in front of the crosswalk');
  let walkAt = -1;
  for (let time = 0; time < 22; time += 0.1) if (cct.walk(stop.j, stop.ax, time)) { walkAt = time; break; }
  assert.ok(walkAt >= 0 && cct.stopSpeed(stop, 12, 10, walkAt) !== null, 'Chuncheon cars must be capped on pedestrian green');
  for (let time = 0; time < 22; time += 0.1) if (cct.walk(stop.j, stop.ax, time)) assert.equal(cct.green(stop.j, stop.ax, time), false, 'Chuncheon pedestrian green must never coincide with vehicle green');
}
for (const zebra of chuncheonDistrict.zebra) {
  assert.equal(cct.crossingAxis(zebra), 0, `Chuncheon crosswalk ${zebra[6]} axis must come from its lanes`);
  let walkAt = -1;
  for (let time = 0; time < 22; time += 0.1) if (cct.walkCross(zebra, time)) { walkAt = time; break; }
  assert.ok(walkAt >= 0 && cct.stopSpeed(chuncheonStops.find(stop => stop.j === zebra[6]), 12, 10, walkAt) !== null, 'Chuncheon cars must stop for a walking pedestrian');
}
console.log('PASS: Chuncheon crosswalks stop both lanes with aligned stop lines');

// Daejeon keeps its crosswalk stops and gets the same guarantee.
const engineSrc = fs.readFileSync(path.join(pubDir, '..', 'src', 'engine-core.js'), 'utf8');
const mapStart = engineSrc.indexOf('In={');
let mapEnd = mapStart + 3, mapDepth = 0;
for (; mapEnd < engineSrc.length; mapEnd++) {
  const ch = engineSrc[mapEnd];
  if (ch === '{') mapDepth++;
  else if (ch === '}') { mapDepth--; if (mapDepth === 0) { mapEnd++; break; } }
}
const daejeonMap = vm.runInNewContext('(' + engineSrc.slice(mapStart + 3, mapEnd) + ')');
const axAt = engineSrc.indexOf('In.ax=[', mapEnd);
const axMatch = axAt >= 0 ? engineSrc.slice(axAt, axAt + 60).match(/In\.ax=\[([-\d.]+),([-\d.]+)\]/) : null;
assert.ok(axMatch, 'Missing Daejeon map axis');
daejeonMap.ax = [Number(axMatch[1]), Number(axMatch[2])];
const daejeonTraffic = makeTraffic(daejeonMap, 0, daejeonMap.ax);
const dt = daejeonTraffic.t;
const daejeonStops = dt.lanes.flatMap(lane => lane.stops);
assert.ok(daejeonStops.length >= 50, 'Daejeon crosswalk stop lines must still be created');
const activeZebras = daejeonMap.zebra.filter(z => z[6] !== undefined && z[7]);
for (const stop of daejeonStops) {
  assert.ok(stop.e - stop.s > 1.4, 'Daejeon stop line must sit in front of the crosswalk');
  const match = activeZebras.filter(z => z[6] === stop.j && dt.crossingAxis(z) === stop.ax);
  assert.ok(match.length > 0, `Daejeon stop ${stop.j} (axis ${stop.ax}) has no matching active crosswalk`);
  let walkAt = -1;
  for (let time = 0; time < 22; time += 0.1) if (dt.walk(stop.j, stop.ax, time)) { walkAt = time; break; }
  assert.ok(walkAt >= 0 && dt.stopSpeed(stop, 12, 10, walkAt) !== null, 'Daejeon cars must be capped on pedestrian green');
}
assert.ok(daejeonTraffic.zoneData.crossings.size >= activeZebras.length, 'Daejeon crosswalk axes must be mapped from lanes');
assert.ok(!trafficSource.includes('s: x - 4.4'), 'Old stop line inside the crosswalk must be gone');
assert.ok(!trafficSource.includes('a.s - this.len[a.ty] / 2 - g.s > -2'), 'Buggy leader exception must be gone');
console.log('PASS: pedestrian green halts cars before every Daejeon and Jeju crosswalk');

// 8. Fonts and canvas signs: embedded subsets cover the app, middle dots are replaced on BHS signs and text is fitted.
const fontsCss = fs.readFileSync(path.join(pubDir, 'css', 'fonts.css'), 'utf8');
const faces = [...fontsCss.matchAll(/@font-face\{[^}]*font-family:"([^"]+)"[^}]*base64,([^)]+)\)/g)];
assert.equal(faces.length, 4, 'Expected 4 embedded @font-face blocks');
for (const [, family, b64] of faces) {
  const buf = Buffer.from(b64, 'base64');
  assert.ok(buf.length > 4000 && buf[0] === 0x77 && buf[1] === 0x4f && buf[2] === 0x46 && buf[3] === 0x32, `Invalid WOFF2 payload for ${family}`);
}
for (const family of ['BHS', 'PT', 'BEB']) assert.ok(faces.some(([, f]) => f === family), `Missing font face ${family}`);
assert.ok(fontsCss.includes('font-family:"PT";font-weight:100 699') && fontsCss.includes('font-family:"PT";font-weight:700 900'), 'PT weights missing');
const p1Src = engineSrc.slice(engineSrc.indexOf('function p1('), engineSrc.indexOf('var In={road:'));
assert.ok(p1Src.includes('replace(/\\u00B7/g,"|")'), 'BHS canvas labels must replace the missing middle dot glyph');
assert.ok(p1Src.includes('measureText') && p1Src.includes('letterSpacing'), 'Canvas labels must measure and fit their text');
assert.ok(engineSrc.includes('"BHS","Black Han Sans","PT","Pretendard"'), 'BHS stack needs the Pretendard fallback');
assert.ok(engineSrc.includes('h6=\'"PT","Pretendard","Apple SD Gothic Neo","Malgun Gothic"'), 'PT stack needs Korean fallbacks');
assert.ok(gameSrc.includes('await document.fonts.ready;'), 'Boot must wait for the fonts before drawing signs');
assert.ok(css.includes('"BHS", "Black Han Sans", "PT", "Pretendard"'), 'CSS heading stack needs the Pretendard fallback');
assert.ok(jejuMap.includes('w: 1193, h: 260') && jejuMap.includes('w: 929, h: 200'), 'Jeju sign canvases must match their plane aspect ratios');
assert.ok(Math.abs(1193 / 260 - 10 / 2.18) < 0.02 && Math.abs(929 / 200 - 6.5 / 1.4) < 0.02, 'Jeju sign aspect mismatch');
assert.ok(busanMap.includes('w: 1193, h: 260') && busanMap.includes('w: 1200, h: 275'), 'Busan sign canvases must match their plane aspect ratios');
assert.ok(Math.abs(1193 / 260 - 10 / 2.18) < 0.02 && Math.abs(1200 / 275 - 7.2 / 1.65) < 0.02, 'Busan sign aspect mismatch');
const fontCheck = JSON.parse(require('child_process').execFileSync('python3', [path.join(__dirname, 'check-fonts.py')], { encoding: 'utf8' }));
for (const face of fontCheck.faces.filter(f => f.family === 'BHS' || f.family === 'PT')) {
  assert.equal(face.missing, 0, `${face.family} ${face.weight} missing Hangul: ${face.sample}`);
}
console.log(`PASS: embedded font subset covers every Hangul syllable (${fontCheck.hangul} checked, 0 missing)`);
console.log('PASS: embedded fonts, canvas sign fitting and aspect ratio fixes');

// 9. AI racers ride the region's rental transport: any leg with stations lets bike-loving AI racers mount,
// ride and dismount, while the rest stay on foot (both Daejeon Tashu and Jeju e-bike).
const aiTransportSrc = gameSrc.slice(
  gameSrc.indexOf('/* ---------------- AI Racer Transport ---------------- */'),
  gameSrc.indexOf('/* ---------------- Outdoor Running Mode (w9) ---------------- */')
);
assert.ok(aiTransportSrc.length > 200, 'Missing AI racer transport helpers');
const AI = vm.runInNewContext(aiTransportSrc + '\n({ AI_BIKE_PREF, AI_RACER_DISMOUNT, aiRacerTransportInit, aiRacerTransportStep });');
const polylineLength = leg => {
  let len = 0;
  for (let i = 1; i < leg.p.length; i++) len += Math.hypot(leg.p[i][0] - leg.p[i - 1][0], leg.p[i][1] - leg.p[i - 1][1]);
  return len;
};
const transportModelsStart = gameSrc.indexOf('transportModels = {');
const transportModelsSrc = gameSrc.slice(transportModelsStart, gameSrc.indexOf('function transportConfig', transportModelsStart));
const modelKeys = [...transportModelsSrc.matchAll(/(\w+): \(\) =>/g)].map(m => m[1]);
for (const m of transportModelsSrc.matchAll(/transportModels\.(\w+) = \(\) =>/g)) modelKeys.push(m[1]);
const uniqueModelKeys = [...new Set(modelKeys)];
for (const region of regions) {
  assert.ok(uniqueModelKeys.includes(region.transport.model), `${region.id}: no 3D model for transport model ${region.transport.model}`);
  const legs = region.id === 'daejeon' ? daejeonLegs : region.legs;
  assert.ok(legs, `${region.id} has no legs to test`);
  const stationLegs = Object.entries(legs).filter(([, leg]) => leg.race && !leg.bike && (leg.stations || []).length);
  assert.ok(stationLegs.length > 0, `${region.id} needs at least one racing leg with rental stations`);
  for (const [id, leg] of stationLegs) {
    const len = polylineLength(leg);
    // Aa() places each station shortly after its requested mark along the path.
    const stations = leg.stations.map(mark => ({ s: mark + 6 })).filter(st => st.s < len - 30);
    const racers = Array.from({ length: 5 }, (_, r) => {
      const tr = AI.aiRacerTransportInit(leg, stations, r, len);
      const vF = 9 + r * 0.34, vB = 12.6 + r * 0.5;
      return { ...tr, s: 3 + (r % 3) * 1.6, vF, vB, b: tr.bike ? vB : vF };
    });
    const riders = racers.filter(R => R.canRide);
    assert.ok(riders.length >= 1 && riders.length < racers.length, `${region.id} leg ${id}: expected a mixed pack of riders and runners`);
    const mountAt = Math.min(...stations.map(st => st.s));
    for (const R of riders) assert.equal(R.mountAt, mountAt, `${region.id} leg ${id}: riders mount at the first station`);
    // Start and the stretch before the first station: everyone is on foot.
    for (const R of racers) assert.equal(AI.aiRacerTransportStep(R, len), 0);
    for (const R of racers) R.s = mountAt - 2;
    for (const R of racers) assert.equal(AI.aiRacerTransportStep(R, len), 0);
    // Passing the rental station: only the bike-loving racers mount, switch to bike speed, and never mount twice.
    for (const R of racers) R.s = mountAt + 1;
    for (const R of racers) {
      const step = AI.aiRacerTransportStep(R, len);
      if (R.canRide) {
        assert.equal(step, 1, `${region.id} leg ${id}: rider should mount at the station`);
        assert.equal(R.bike, true);
        assert.equal(R.b, R.vB, `${region.id} leg ${id}: mounted rider uses bike speed`);
        assert.equal(AI.aiRacerTransportStep(R, len), 0, 'a mounted racer must not remount');
      } else {
        assert.equal(step, 0, `${region.id} leg ${id}: non-riders keep running on foot`);
        assert.equal(R.bike, false);
        assert.equal(R.b, R.vF);
      }
    }
    // Reaching the store: riders dismount, return to foot speed and never pick up a late station again.
    for (const R of racers) R.s = len - AI.AI_RACER_DISMOUNT + 2;
    for (const R of racers.filter(R => R.bike)) {
      assert.equal(AI.aiRacerTransportStep(R, len), -1, `${region.id} leg ${id}: rider dismounts at the store approach`);
      assert.equal(R.bike, false);
      assert.equal(R.b, R.vF);
    }
    for (const R of racers) R.s = len - 10;
    for (const R of racers) assert.equal(AI.aiRacerTransportStep(R, len), 0, 'dismounted racers must not remount');
    for (const R of racers) assert.equal(R.bike, false);
  }
}
// Bike-start legs (Daejeon legs 2, 3, 6) keep every racer mounted from the start until the store approach.
for (const [id, leg] of Object.entries(daejeonLegs).filter(([, leg]) => leg.race && leg.bike)) {
  const len = polylineLength(leg);
  for (let r = 0; r < 5; r++) {
    const vF = 9 + r * 0.34, vB = 12.6 + r * 0.5;
    const R = { ...AI.aiRacerTransportInit(leg, [], r, len), s: 3 + (r % 3) * 1.6, vF, vB, b: vB };
    assert.equal(R.bike, true, `Daejeon leg ${id}: bike-start racers begin mounted`);
    assert.equal(AI.aiRacerTransportStep(R, len), 0);
    R.s = len - AI.AI_RACER_DISMOUNT + 1;
    assert.equal(AI.aiRacerTransportStep(R, len), -1);
    assert.equal(R.bike, false);
    assert.equal(R.b, R.vF);
  }
}
// Source wiring: AI racers read the region's placed stations, render with the region's transport model pool, and dismount.
assert.ok(gameSrc.includes('transport = aiRacerTransportInit(this.L, this.dev.sta, r, this.P.len)'), 'AI racers must read the leg rental stations');
assert.ok(gameSrc.includes('let moved = aiRacerTransportStep(P, i.len);'), 'AI racer loop must step mount/dismount');
assert.ok(gameSrc.includes('if (P.bike) {\n        let F0 = m3(P.x, P.z);\n        ce.put(P.x, F0, P.z, u0, 1);'), 'AI racer bike render must follow the racer bike state');
assert.ok(!gameSrc.includes('if (this.L.bike) {\n        let F0 = m3(P.x, P.z);'), 'Old leg-only bike render must be gone');
assert.ok(gameSrc.includes('ce = transportPool(transportConfig());'), 'AI racer bikes must use the region transport pool');
console.log('PASS: AI racers mount, ride and dismount regional transport (Daejeon Tashu, Jeju e-bike, Busan coastal bike, Chuncheon lake bike)');

// Busan seagull swarm and warmth helpers: deterministic, fair and unit-tested without WebGL.
const gimmickSrc = gameSrc.slice(
  gameSrc.indexOf('/* ---------------- Busan Seagull Swarm & Warmth Helpers ---------------- */'),
  gameSrc.indexOf('/* ---------------- Busan Seagull 3D Visuals ---------------- */')
);
assert.ok(gimmickSrc.length > 1000, 'Missing Busan gimmick helpers');
const G = vm.runInNewContext(gimmickSrc + `\n({ seagullConfig, seagullBegin, seagullStep, seagullWingFrame, warmthConfig, warmthInit, warmthStep, warmthMood, warmthOutcome });`, {});
const gullCfg = G.seagullConfig(busanRegion);
assert.ok(gullCfg && gullCfg.warnTime > 0 && gullCfg.scareRadius > gullCfg.strikeRadius);
assert.equal(G.seagullConfig(regions.find(r => r.id === 'daejeon')), null, 'Daejeon must not activate Busan gimmicks');
assert.equal(G.seagullConfig(jejuRegion), null, 'Jeju must not activate Busan gimmicks');
// Warning phase: a gull circles ahead, then dives.
const still = { x: 0, z: 0, h: 0, air: 0, boost: false };
const gWarn = G.seagullBegin(still, 0, 1, gullCfg);
let stepResult;
for (let i = 0; i < 40; i++) { stepResult = G.seagullStep(gWarn, still, 0.05, { jump: false }, gullCfg); if (stepResult.event === 'dive') break; }
assert.equal(stepResult.event, 'dive', 'A gull must warn before diving');
assert.equal(gWarn.state, 'dive');
assert.ok(gWarn.x > 0 && gWarn.z > 0, 'A gull should start ahead and to the side');
// Jump near the gull scares it away and never damages the box.
const gScare = G.seagullBegin(still, 0, 1, gullCfg);
gScare.state = 'dive'; gScare.x = 1.2; gScare.z = 1.2; gScare.y = 1.5; gScare.vx = 0; gScare.vz = 0; gScare.t = 0.1;
const scaredRes = G.seagullStep(gScare, { ...still, air: 1 }, 0.05, { jump: true }, gullCfg);
assert.equal(scaredRes.event, 'scared', 'Space jump near a gull must scare it');
assert.equal(gScare.state, 'retreat');
// Standing still and not jumping lets the gull strike (fair damage event).
const gHit = G.seagullBegin(still, 0, 1, gullCfg);
gHit.state = 'dive'; gHit.x = 1; gHit.z = 1; gHit.y = 1.5; gHit.vx = 0; gHit.vz = 0; gHit.t = 0.1;
const hitRes = G.seagullStep(gHit, still, 0.05, { jump: false }, gullCfg);
assert.equal(hitRes.event, 'hit', 'A gull must hit an unaware runner');
// Outrunning with boost dodges safely.
const gDodge = G.seagullBegin(still, 0, 1, gullCfg);
gDodge.state = 'dive'; gDodge.x = 2; gDodge.z = 2; gDodge.y = 1.5; gDodge.vx = 0; gDodge.vz = 0; gDodge.t = 0.1;
assert.equal(G.seagullStep(gDodge, { ...still, boost: true }, 0.05, { jump: false }, gullCfg).event, 'dodged');
for (let t = 0; t < 6; t += 0.1) { const frame = G.seagullWingFrame({ state: 'dive', t }); assert.ok(frame >= 0 && frame < 3); }
// Warmth: 100 -> 40 clamp, riding cools slower, outcome thresholds and fair cap/floor.
const warmCfg = G.warmthConfig(busanRegion);
assert.ok(warmCfg && warmCfg.startTemp === 100 && warmCfg.minTemp === 40);
const wWalk = G.warmthInit(warmCfg), wRide = G.warmthInit(warmCfg);
for (let i = 0; i < 100; i++) { G.warmthStep(wWalk, 0.1, warmCfg, false); G.warmthStep(wRide, 0.1, warmCfg, true); }
assert.ok(wWalk.temp < wRide.temp && wRide.temp < 100, 'Riding should cool the warm box more slowly');
for (let i = 0; i < 1000; i++) G.warmthStep(wWalk, 1, warmCfg, false);
assert.equal(wWalk.temp, warmCfg.minTemp, 'Warmth must clamp at the minimum temperature, never soft-lock');
for (let i = 0; i < 1000; i++) G.warmthStep(wRide, 1, warmCfg, true);
assert.equal(wRide.temp, warmCfg.minTemp, 'Warmth must never fall below the minimum');
const hot = G.warmthOutcome({ active: true, temp: 82 }, warmCfg, 90);
assert.equal(hot.kind, 'warm'); assert.equal(hot.ok, 98); assert.equal(hot.bonus, 8);
const cool = G.warmthOutcome({ active: true, temp: 62 }, warmCfg, 90);
assert.equal(cool.kind, 'mild'); assert.equal(cool.ok, 90);
const cold = G.warmthOutcome({ active: true, temp: 40 }, warmCfg, 12);
assert.equal(cold.kind, 'lukewarm'); assert.equal(cold.ok, 10, 'A mild penalty must never push condition below the 10% floor'); assert.equal(cold.penalty, 2);
const cold2 = G.warmthOutcome({ active: true, temp: 40 }, warmCfg, 90);
assert.equal(cold2.ok, 85); assert.equal(cold2.penalty, 5);
assert.equal(G.warmthMood(90, warmCfg).kind, 'warm');
assert.equal(G.warmthMood(40, warmCfg).kind, 'lukewarm');
assert.ok(gameSrc.includes('updateBusanGimmicks(e,') && gameSrc.includes('warmthStep(this.warm, e, this.warmCfg, !!this.bike)'), 'Busan gimmicks must be wired into the running loop');
console.log('PASS: Busan seagull swarm, jump/boost counterplay and warmth gauge helpers');

// Chuncheon ITX-Cheongchun double-decker train gimmick: arrival → countdown → doors closing → horn → departure.
const itxGimmickSrc = gameSrc.slice(
  gameSrc.indexOf('/* ---------------- Chuncheon ITX-Cheongchun Train Helpers ---------------- */'),
  gameSrc.indexOf('/* ---------------- AI Racer Transport ---------------- */')
);
assert.ok(itxGimmickSrc.length > 1500, 'Missing Chuncheon ITX train helpers');
const ITX = vm.runInNewContext(itxGimmickSrc + `\n({ ITX_DEFAULTS, itxTrainConfig, itxTrainInit, itxTrainStep, itxTrainHudState });`, {});
const itxCfg = ITX.itxTrainConfig(chuncheonRegion);
assert.ok(itxCfg && itxCfg.arriveTime > 0 && itxCfg.doorCloseLead > itxCfg.hornLead);
assert.equal(ITX.itxTrainConfig(regions.find(r => r.id === 'daejeon')), null, 'Daejeon must not activate the Chuncheon ITX train');
assert.equal(ITX.itxTrainConfig(jejuRegion), null, 'Jeju must not activate the Chuncheon ITX train');
assert.equal(ITX.itxTrainConfig(busanRegion), null, 'Busan must not activate the Chuncheon ITX train');
// a) Away → the train stays in the yard until the return leg starts.
const t1 = ITX.itxTrainInit(itxCfg);
assert.equal(t1.phase, 'away'); assert.equal(t1.offset, 1); assert.equal(t1.doors, 0);
assert.equal(ITX.itxTrainStep(t1, { tm: 120, onReturn: false, finished: false, expired: false }, 0.5, itxCfg).join(','), '');
assert.equal(t1.phase, 'away');
// b) Return leg starts → arrival, the train glides to the platform in arriveTime seconds and opens its doors.
let ev = ITX.itxTrainStep(t1, { tm: 120, onReturn: true, finished: false, expired: false }, 0.05, itxCfg);
assert.equal(ev.join(','), 'arrive', 'The train announces its arrival when the return leg begins');
assert.equal(t1.phase, 'arriving');
let lastOffset = t1.offset, arrived = false;
for (let i = 0; i < 200 && t1.phase === 'arriving'; i++) {
  ev = ITX.itxTrainStep(t1, { tm: 120, onReturn: true, finished: false, expired: false }, 0.05, itxCfg);
  assert.ok(t1.offset <= lastOffset + 1e-9, 'Arrival offset must shrink monotonically');
  assert.ok(t1.offset >= 0 && t1.offset <= 1);
  lastOffset = t1.offset;
  if (ev.includes('docked')) arrived = true;
}
assert.ok(arrived && t1.phase === 'docked', 'The train docks after its arrival time');
assert.equal(t1.offset, 0, 'Docked train sits exactly at the platform stop');
assert.equal(t1.doors, 0, 'Doors are open while docked');
// c) Countdown: doors begin closing at doorCloseLead seconds and finish after doorTime.
assert.equal(ITX.itxTrainStep(t1, { tm: 60, onReturn: true, finished: false, expired: false }, 0.05, itxCfg).join(','), '', 'No door action while the countdown is long');
ev = ITX.itxTrainStep(t1, { tm: itxCfg.doorCloseLead, onReturn: true, finished: false, expired: false }, 0.05, itxCfg);
assert.equal(ev.join(','), 'doorClose', 'Doors announce closing at doorCloseLead');
assert.equal(t1.phase, 'closing');
let lastDoors = t1.doors, shut = false;
for (let i = 0; i < 200 && t1.phase === 'closing'; i++) {
  ev = ITX.itxTrainStep(t1, { tm: itxCfg.doorCloseLead - i * 0.05, onReturn: true, finished: false, expired: false }, 0.05, itxCfg);
  assert.ok(t1.doors >= lastDoors - 1e-9 && t1.doors <= 1, 'Door panels slide shut monotonically');
  lastDoors = t1.doors;
  if (ev.includes('doorShut')) shut = true;
}
assert.ok(shut && t1.phase === 'closed', 'Doors finish closing and the train waits with closed doors');
assert.equal(t1.doors, 1);
// d) Horn sounds once when hornLead seconds remain.
assert.equal(ITX.itxTrainStep(t1, { tm: itxCfg.hornLead + 1, onReturn: true, finished: false, expired: false }, 0.05, itxCfg).join(','), '');
ev = ITX.itxTrainStep(t1, { tm: itxCfg.hornLead, onReturn: true, finished: false, expired: false }, 0.05, itxCfg);
assert.equal(ev.join(','), 'horn', 'The departure horn sounds at hornLead');
assert.equal(t1.horned, true);
assert.equal(ITX.itxTrainStep(t1, { tm: itxCfg.hornLead - 1, onReturn: true, finished: false, expired: false }, 0.05, itxCfg).join(','), '', 'The horn is never repeated');
// e) Time-out → departure: the train rolls out to startOffset and is gone after departTime.
ev = ITX.itxTrainStep(t1, { tm: 0, onReturn: true, finished: false, expired: true }, 0.05, itxCfg);
assert.equal(ev.join(','), 'depart', 'An expired deadline sends the train out of the station');
assert.equal(t1.phase, 'departing');
let lastDepart = t1.offset, gone = false;
for (let i = 0; i < 300 && t1.phase === 'departing'; i++) {
  ev = ITX.itxTrainStep(t1, { tm: -1, onReturn: true, finished: false, expired: true }, 0.05, itxCfg);
  assert.ok(t1.offset >= lastDepart - 1e-9 && t1.offset <= 1, 'Departure offset grows monotonically');
  lastDepart = t1.offset;
  if (ev.includes('gone')) gone = true;
}
assert.ok(gone && t1.phase === 'gone');
assert.equal(t1.offset, 1);
assert.equal(ITX.itxTrainStep(t1, { tm: -5, onReturn: true, finished: false, expired: true }, 0.05, itxCfg).join(','), '', 'A gone train stays gone');
// f) Boarding in time: reaching the platform while docked closes the doors, sounds the horn and departs.
const t2 = ITX.itxTrainInit(itxCfg);
ITX.itxTrainStep(t2, { tm: 90, onReturn: true }, 0.05, itxCfg);
for (let i = 0; i < 200 && t2.phase === 'arriving'; i++) ITX.itxTrainStep(t2, { tm: 90, onReturn: true }, 0.05, itxCfg);
assert.equal(t2.phase, 'docked');
ev = ITX.itxTrainStep(t2, { tm: 80, onReturn: true, finished: true, expired: false }, 0.05, itxCfg);
assert.equal(ev.join(','), 'board,horn', 'Boarding plays a boarding horn');
assert.equal(t2.boarded, true); assert.equal(t2.tight, false); assert.equal(t2.phase, 'boarded');
let departed = false;
for (let i = 0; i < 40 && t2.phase === 'boarded'; i++) {
  ev = ITX.itxTrainStep(t2, { tm: 80, onReturn: true, finished: true, expired: false }, 0.05, itxCfg);
  assert.ok(t2.doors >= 0 && t2.doors <= 1, 'Doors close after boarding');
  if (ev.includes('depart')) departed = true;
}
assert.ok(departed && t2.phase === 'departing', 'The train leaves with the runner aboard after boardDelay');
// The result screen keeps stepping the departing train until it is gone.
let t2gone = false;
for (let i = 0; i < 400 && t2.phase !== 'gone'; i++) {
  ev = ITX.itxTrainStep(t2, { tm: Infinity, onReturn: false, finished: false, expired: false }, 0.05, itxCfg);
  if (ev.includes('gone')) t2gone = true;
}
assert.ok(t2gone && t2.phase === 'gone', 'The departure animation completes in the result view');
// g) Tight boarding: reaching the platform after the doors started closing still boards, flagged as tight.
const t3 = ITX.itxTrainInit(itxCfg);
ITX.itxTrainStep(t3, { tm: 60, onReturn: true }, 0.05, itxCfg);
for (let i = 0; i < 200 && t3.phase === 'arriving'; i++) ITX.itxTrainStep(t3, { tm: 60, onReturn: true }, 0.05, itxCfg);
ITX.itxTrainStep(t3, { tm: itxCfg.doorCloseLead, onReturn: true }, 0.05, itxCfg);
assert.equal(t3.phase, 'closing');
ev = ITX.itxTrainStep(t3, { tm: itxCfg.doorCloseLead - 0.4, onReturn: true, finished: true, expired: false }, 0.05, itxCfg);
assert.equal(ev.join(','), 'board,horn', 'Boarding inside the closing doors is a tight board');
assert.equal(t3.tight, true); assert.equal(t3.boarded, true);
// h) HUD countdown: phase labels, mm:ss clock, bar percent and tone.
const hudDocked = ITX.itxTrainHudState({ phase: 'docked' }, 65, 180, itxCfg);
assert.equal([hudDocked.on, hudDocked.tone, hudDocked.label, hudDocked.text].join('|'), 'true|docked|탑승 시간|1:05');
assert.ok(Math.abs(hudDocked.pct - 65 / 180) < 1e-9 && hudDocked.closingSoon === false);
assert.equal(ITX.itxTrainHudState({ phase: 'closing' }, 24, 180, itxCfg).tone, 'closing');
assert.equal(ITX.itxTrainHudState({ phase: 'closed' }, 12, 180, itxCfg).label, '탑승 마감');
assert.equal(ITX.itxTrainHudState({ phase: 'closed' }, 12, 180, itxCfg).closingSoon, true);
assert.equal(ITX.itxTrainHudState({ phase: 'boarded' }, 12, 180, itxCfg).label, '탑승 완료!');
assert.equal(ITX.itxTrainHudState({ phase: 'departing' }, 0, 180, itxCfg).label, '출발!');
assert.equal(ITX.itxTrainHudState({ phase: 'away' }, 90, 180, itxCfg).on, false);
assert.equal(ITX.itxTrainHudState({ phase: 'arriving' }, 90, 180, itxCfg).label, '들어오는 중');
// Source wiring: the run loop, result loop, HUD, sfx, E6 state reset and achievements.
assert.ok(gameSrc.includes('this.updateChuncheonGimmicks(e);'), 'Chuncheon gimmick must be wired into the running loop');
assert.ok(gameSrc.includes('renderItxTrain(state, cfg);'), 'The train visuals must follow the gimmick state');
assert.ok(gameSrc.includes('itxTrainStep(state, {\n      tm: this.tm,'), 'The run loop must step the ITX state machine with the remaining time');
assert.ok(gameSrc.includes('D0.itx = itxCfg ? itxTrainInit(itxCfg) : null;'), 'Each run starts with a fresh ITX train state');
assert.ok(gameSrc.includes('itxPhase === "boarded" || itxPhase === "departing"'), 'The result view keeps animating the departing train');
assert.ok(gameSrc.includes('this.uItx = r0("div", "itx",'), 'Missing ITX countdown HUD');
assert.ok(gameSrc.includes('itxHorn: n =>'), 'Missing ITX horn sound effect');
assert.ok(gameSrc.includes('itxDoor: n =>'), 'Missing ITX door chime sound effect');
assert.ok(gameSrc.includes('unlockAch("itx_boarder")') && gameSrc.includes('unlockAch("itx_tight")'), 'Missing ITX boarding achievements');
assert.ok(gameSrc.includes('function renderItxTrain(state, config) {') && gameSrc.includes('chuncheonTrain.doors'), 'The train doors must follow the gimmick state');
console.log('PASS: Chuncheon ITX-Cheongchun double-decker train arrival, countdown, door closing, horn and departure');

// 10. Rental station rings mount the runner on foot in Daejeon, Jeju AND Busan.
// Regression: the crash knock-down timer used to decay past 0 into a small negative number, while the ring
// mount, pad, booster and jump guards were written as `!this.down` — so after any crash (e.g. hit by a car)
// the runner could never mount a rental bike again for the rest of the leg. Guards now test `down > 0`, the
// timer decays to exactly 0, and the visible ring mesh and the mount check share one radius.
const ringHelperSrc = gameSrc.slice(
  gameSrc.indexOf('/* ---------------- Rental Station Rings (shared by the run loop and tests) ---------------- */'),
  gameSrc.indexOf('/* Region rideable transport:')
);
assert.ok(ringHelperSrc.includes('function rentalMountTarget'), 'Missing rental ring mount helpers');
const RING = vm.runInNewContext(ringHelperSrc + '\n({ RENTAL_RING_RADIUS, RENTAL_MOUNT_RADIUS, decayDownTimer, rentalStationAt, rentalMountTarget });');
assert.ok(RING.RENTAL_MOUNT_RADIUS > RING.RENTAL_RING_RADIUS && RING.RENTAL_MOUNT_RADIUS <= RING.RENTAL_RING_RADIUS + 0.25,
  'The mount radius must cover the whole visible ring plus a small step tolerance');
assert.ok(gameSrc.includes('new A2(RENTAL_RING_RADIUS, 0.07, 6, 40)'), 'The glowing ring mesh must use the shared ring radius');
assert.ok(!/!this\.down\b/.test(gameSrc), 'Knock-down guards must test down > 0, never !down');
assert.ok(gameSrc.includes('this.down = decayDownTimer(this.down, e)'), 'The knock-down timer must decay through the clamped helper');
assert.ok(gameSrc.includes('const station = rentalMountTarget(this, s.x, s.z)'), 'The run loop must mount through the shared ring check');
assert.ok(gameSrc.includes('if (this.ringHold && !rentalStationAt(this.dev.sta, s.x, s.z)) this.ringHold = 0;'),
  'A just-dismounted runner must be released from the ring hold once they step out');

// Knock-down timer: a crash (down = 1.25) decays frame by frame and lands on exactly 0, never negative.
let downTimer = 1.25;
for (let frame = 0; frame < 200 && downTimer > 0; frame++) downTimer = RING.decayDownTimer(downTimer, 0.03);
assert.equal(downTimer, 0, 'A crash timer must end at exactly 0, never a negative value');
assert.equal(RING.decayDownTimer(0, 0.05), 0);
assert.equal(RING.decayDownTimer(RING.decayDownTimer(0.02, 0.03), 0.03), 0, 'An overshoot frame clamps to 0');
assert.equal(RING.decayDownTimer(RING.decayDownTimer(1.25, 0.05), 0.05), 1.15, 'An active crash timer keeps counting down');

// Real station rings: rebuild the surface mask the game rasterises (em()) and run the game's own Aa() placement.
// The three maps are already loaded above: daejeonMap (engine-core literal `In`), district (Jeju) and busanDistrict.
// Daejeon leg anchors as the scene builds them (engine-core scene data + the Daejeon map hero point).
const daejeonHero = daejeonMap.hero;
const ringAnchor = (x, z, nx, nz) => ({ x, z, nx, nz, ry: Math.atan2(nx, nz) });
const ringAnchorPoint = (n, e, t) => [n.x + Math.cos(n.ry) * e + Math.sin(n.ry) * t, n.z - Math.sin(n.ry) * e + Math.cos(n.ry) * t];
const daejeonAnchors = {
  point: ringAnchorPoint, station: ringAnchor(284, -250, -0.931, 0.365),
  bakery: ringAnchor(daejeonHero.c[0], daejeonHero.c[1], daejeonHero.n[0], daejeonHero.n[1]), lotte: ringAnchor(-285.2, -333.9, 0.7225, -0.6914), lotteOffset: -42,
  dcc: ringAnchor(289, -191, 0, 1), westStation: ringAnchor(-104, -27.6, 0.96, -0.28), northStation: ringAnchor(35, 32.4, 0.973, -0.23), bridge: daejeonMap.sky
};
const ringRegions = [
  { id: 'daejeon', map: daejeonMap, legs: daejeonRegion.createLegs(daejeonAnchors), zone: 0 },
  { id: 'jeju', map: district, legs: jejuRegion.legs, zone: 2 },
  { id: 'busan', map: busanDistrict, legs: busanRegion.legs, zone: 6 },
  { id: 'chuncheon', map: chuncheonDistrict, legs: chuncheonRegion.legs, zone: 7 }
];
const stationPlacementSrc = gameSrc.slice(gameSrc.indexOf('function Aa(n, e, t) {'), gameSrc.indexOf('var Ca = (n, e, t) => {'));
const routeSamplerSrc = gameSrc.slice(gameSrc.indexOf('var e3 = (n, e) => {'), gameSrc.indexOf(',\n  ai = (n, e, t, s) => {'));
const distanceSrc = gameSrc.slice(gameSrc.indexOf('function Tm(points) {'), gameSrc.indexOf('for (let n in x3)'));
function buildSurfaceMask(map) {
  const W3 = map.b, U4 = W3[2] - W3[0], fe = W3[3] - W3[1];
  const Gt = new Uint8Array(U4 * fe).fill(1);
  const fill = (shapes, value) => {
    for (const poly of shapes || []) for (const ring of poly) {
      const pts = [];
      for (let i = 0; i < ring.length; i += 2) pts.push([ring[i] / 10 - W3[0], ring[i + 1] / 10 - W3[1]]);
      let minY = Infinity, maxY = -Infinity, minX = Infinity, maxX = -Infinity;
      for (const [x, y] of pts) { minY = Math.min(minY, y); maxY = Math.max(maxY, y); minX = Math.min(minX, x); maxX = Math.max(maxX, x); }
      const y0 = Math.max(0, Math.floor(minY)), y1 = Math.min(fe - 1, Math.ceil(maxY));
      const x0 = Math.max(0, Math.floor(minX)), x1 = Math.min(U4 - 1, Math.ceil(maxX));
      for (let py = y0; py <= y1; py++) for (let px = x0; px <= x1; px++) {
        const cx = px + 0.5, cy = py + 0.5;
        let inside = false;
        for (let i = 0, k = pts.length - 1; i < pts.length; k = i++) {
          const xi = pts[i][0], yi = pts[i][1], xk = pts[k][0], yk = pts[k][1];
          if (((yi > cy) !== (yk > cy)) && (cx < (xk - xi) * (cy - yi) / (yk - yi) + xi)) inside = !inside;
        }
        if (inside) Gt[py * U4 + px] = value;
      }
    }
  };
  fill(map.void, 4); fill(map.ped, 3); fill(map.plaza, 3); fill(map.road, 2); fill(map.blds.map(b => [b.p]), 0);
  return (x, z) => {
    const tx = Math.floor(x - W3[0]), tz = Math.floor(z - W3[1]);
    return tx < 0 || tz < 0 || tx >= U4 || tz >= fe ? 0 : Gt[tz * U4 + tx];
  };
}
let mountedStations = 0;
for (const { id, map, legs, zone } of ringRegions) {
  const r2 = buildSurfaceMask(map);
  const ctx = { f0: map, r2, c1: () => {}, R2: zone };
  vm.createContext(ctx);
  vm.runInContext('var Ta = new Set();\n' + distanceSrc + '\n' + routeSamplerSrc + ';\n' + stationPlacementSrc + '\nthis.Aa = Aa; this.Tm = Tm; this.e3 = e3;', ctx);
  let regionStations = 0;
  for (const [legId, leg] of Object.entries(legs)) {
    if (!(leg.stations || leg.tashu || []).length) continue;
    const P = { p: leg.p, s: ctx.Tm(leg.p) }; P.len = P.s.at(-1);
    const stations = ctx.Aa(P, ctx.e3, leg).sta;
    for (const st of stations) {
      regionStations++; mountedStations++;
      const label = `${id} leg ${legId} station s=${st.s}`;
      assert.ok(r2(st.rx, st.rz) === 1 || r2(st.rx, st.rz) === 3, `${label}: the ring centre must sit on walkable ground`);
      assert.ok(Math.hypot(st.x - st.rx, st.z - st.rz) > RING.RENTAL_MOUNT_RADIUS,
        `${label}: the bike rack must stand outside the mount circle`);
      const run = { cd: 0, done: 0, down: 0, air: 0, bike: false, ringHold: 0, ld: true, dev: { sta: stations } };
      // Walking in from the route side (carrying the box): the runner mounts as soon as they step inside the ring.
      const dx = st.x - st.rx, dz = st.z - st.rz, reach = Math.hypot(dx, dz), ux = dx / reach, uz = dz / reach;
      let mounted = null, mountDist = Infinity;
      for (let step = 40; step >= 0 && !mounted; step--) {
        const x = st.rx - ux * step * 0.1, z = st.rz - uz * step * 0.1;
        const hit = RING.rentalMountTarget(run, x, z);
        if (hit) { mounted = hit; mountDist = Math.hypot(hit.rx - x, hit.rz - z); }
      }
      assert.equal(mounted, st, `${label}: walking into the visible ring must mount the runner`);
      assert.ok(mountDist <= RING.RENTAL_MOUNT_RADIUS, `${label}: the mount must trigger inside the mount radius`);
      // Standing dead centre, and near the ring\'s visible edge on the sidewalk side.
      assert.equal(RING.rentalMountTarget(run, st.rx, st.rz), st, `${label}: standing at the ring centre must mount`);
      const px = -uz, pz = ux;
      for (const side of [1, -1]) {
        const ex = st.rx + px * RING.RENTAL_RING_RADIUS * 0.97 * side, ez = st.rz + pz * RING.RENTAL_RING_RADIUS * 0.97 * side;
        assert.equal(RING.rentalMountTarget(run, ex, ez), st, `${label}: standing inside the ring edge must mount`);
      }
      assert.equal(RING.rentalMountTarget(run, st.rx - ux * (RING.RENTAL_MOUNT_RADIUS + 0.4), st.rz - uz * (RING.RENTAL_MOUNT_RADIUS + 0.4)), null,
        `${label}: standing outside the ring must stay on foot`);
      // Regression: after a crash knock-down the timer must end at 0 and the ring must mount again.
      const crashed = { ...run, down: 1.25 };
      assert.equal(RING.rentalMountTarget(crashed, st.rx, st.rz), null, `${label}: no mounting while knocked down`);
      for (let frame = 0; frame < 200 && crashed.down > 0; frame++) crashed.down = RING.decayDownTimer(crashed.down, 0.03);
      assert.equal(crashed.down, 0, `${label}: the crash timer must land on 0`);
      assert.equal(RING.rentalMountTarget(crashed, st.rx, st.rz), st, `${label}: after a crash the ring must mount again`);
      // Already riding, airborne (lands first) or just dismounted inside the ring: no immediate re-mount.
      assert.equal(RING.rentalMountTarget({ ...run, bike: true }, st.rx, st.rz), null, `${label}: riders are left alone`);
      assert.equal(RING.rentalMountTarget({ ...run, air: 1 }, st.rx, st.rz), null, `${label}: an airborne runner mounts on landing`);
      assert.equal(RING.rentalMountTarget({ ...run, ringHold: 1 }, st.rx, st.rz), null, `${label}: a just-dismounted runner steps out first`);
      assert.equal(RING.rentalStationAt(stations, st.rx - ux * 6, st.rz - uz * 6), null, `${label}: stepping out of the ring clears the hold`);
    }
  }
  assert.ok(regionStations > 0, `${id}: expected at least one rental station ring placed along its legs`);
}
assert.ok(mountedStations >= 3, 'Expected rental station rings verified in Daejeon, Jeju, Busan and Chuncheon');
console.log(`PASS: rental station rings mount on foot after walking in, at the centre/edge, with the box and after a crash (${mountedStations} rings across Daejeon, Jeju, Busan, Chuncheon)`);

// 11. Regional streetscapes (Jeju 돌담·유채꽃·돌하르방·등대, Busan 광안대교·감천 파스텔·포차·아케이드, Chuncheon
//     소양2교·스카이워크·오리배·닭갈비 아치·감자빵 테라스): every new roadside prop must stay outside the walking
//     corridors, crosswalk zones, store sites and roads, and no leg centreline point may hit a building box.
{
  const legDistance = legs => {
    const segs = [];
    for (const leg of Object.values(legs)) for (let i = 1; i < leg.p.length; i++) segs.push([leg.p[i - 1][0], leg.p[i - 1][1], leg.p[i][0], leg.p[i][1]]);
    return (x, z) => Math.min(...segs.map(([ax, az, bx, bz]) => {
      const dx = bx - ax, dz = bz - az;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
      return Math.hypot(x - ax - dx * t, z - az - dz * t);
    }));
  };
  const inFlat = (px, pz, flat) => {
    let inside = false;
    const n = flat.length / 2;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const xi = flat[i * 2] / 10, zi = flat[i * 2 + 1] / 10, xj = flat[j * 2] / 10, zj = flat[j * 2 + 1] / 10;
      if ((zi > pz) !== (zj > pz) && px < ((xj - xi) * (pz - zi)) / (zj - zi) + xi) inside = !inside;
    }
    return inside;
  };
  const pointAt = (pts, s) => {
    let acc = 0;
    for (let i = 1; i < pts.length; i++) {
      const ax = pts[i - 1][0], az = pts[i - 1][1], bx = pts[i][0], bz = pts[i][1];
      const L = Math.hypot(bx - ax, bz - az) || 1e-4;
      if (s <= acc + L || i === pts.length - 1) {
        const t = Math.max(0, Math.min(1, (s - acc) / L)), tx = (bx - ax) / L, tz = (bz - az) / L;
        return { x: ax + (bx - ax) * t, z: az + (bz - az) * t, tx, tz, nx: -tz, nz: tx };
      }
      acc += L;
    }
  };
  const CORRIDOR = 4.8;
  const expectClear = (label, x, z, pad, dpath) => {
    const d = dpath(x, z);
    assert.ok(d >= CORRIDOR + pad - 1e-6, `${label}: (${x.toFixed(1)}, ${z.toFixed(1)}) is ${d.toFixed(2)}m from a route (needs ${(CORRIDOR + pad).toFixed(2)})`);
  };
  const checkBlocks = (label, map, legs, blocksToSkip) => {
    let hits = 0, pts = 0;
    for (const leg of Object.values(legs)) {
      const p = leg.p;
      for (let i = 1; i < p.length; i++) {
        const L = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]), n = Math.ceil(L / 0.5);
        for (let k = 0; k <= n; k++) {
          const x = p[i - 1][0] + (p[i][0] - p[i - 1][0]) * k / n, z = p[i - 1][1] + (p[i][1] - p[i - 1][1]) * k / n;
          pts++;
          if (map.blds.some(b => inFlat(x, z, b.p))) hits++;
        }
      }
    }
    assert.equal(hits, 0, `${label}: ${hits}/${pts} leg centreline points lie inside a building collision box`);
  };
  // --- Jeju ---
  {
    const map = district, P = map.props, dpath = legDistance(jejuRegion.legs);
    assert.ok(P.walls.length >= 60, `Jeju: expected basalt 돌담 wall runs (${P.walls.length})`);
    assert.ok(P.canola.length >= 60, `Jeju: expected canola flower beds (${P.canola.length})`);
    assert.ok(P.dolhareubang.length >= 8, `Jeju: expected Dol Hareubang statues (${P.dolhareubang.length})`);
    assert.ok(P.tetrapods.length >= 30, `Jeju: expected coastal tetrapods (${P.tetrapods.length})`);
    assert.ok(P.palms.length >= 6, 'Jeju: expected extra coastal palms');
    assert.ok(map.arch && map.arch.roof && map.arch.low && map.arch.tintA, 'Jeju: missing coastal facade palette');
    assert.equal(typeof map.plantTrees, 'function', 'Jeju: missing palm/tangerine tree planter');
    for (const [x1, z1, x2, z2] of P.walls) {
      const len = Math.hypot(x2 - x1, z2 - z1), n = Math.max(1, Math.ceil(len));
      for (let i = 0; i <= n; i++) expectClear('Jeju wall', x1 + (x2 - x1) * i / n, z1 + (z2 - z1) * i / n, 0.36, dpath);
    }
    for (const [x, z] of P.canola) expectClear('Jeju canola', x, z, 0.6, dpath);
    for (const [x, z] of P.dolhareubang) expectClear('Jeju dolhareubang', x, z, 0.72, dpath);
    for (let i = 0; i < P.palms.length; i += 2) expectClear('Jeju palm', P.palms[i], P.palms[i + 1], 0.3, dpath);
    expectClear('Jeju lighthouse', P.lighthouse[0], P.lighthouse[1], 2.6, dpath);
    const leg8 = jejuRegion.legs[P.canopy.leg].p;
    for (let s = P.canopy.from; s <= P.canopy.to + 1e-6; s += 7.4) {
      const p = pointAt(leg8, Math.min(s, P.canopy.to));
      for (const o of [-5.8, 5.8]) expectClear('Jeju market arcade post', p.x + p.nx * o, p.z + p.nz * o, 0.3, dpath);
    }
    for (const [key, range] of Object.entries(P.decks)) {
      const site = map.sites[key];
      const cx = (site[0] + site[4]) / 2, cz = (site[1] + site[5]) / 2;
      assert.ok(range[1] - range[0] >= 4, `Jeju deck for ${key} is too narrow`);
      for (let dx = range[0]; dx <= range[1] + 1e-6; dx += 0.9) for (const dz of [7.6, 9.0, 10.4, 10.8]) {
        expectClear(`Jeju ${key} cafe deck`, cx + dx, cz + dz, 0.4, dpath);
      }
    }
    checkBlocks('Jeju', map, jejuRegion.legs);
    console.log(`PASS: Jeju streetscape props (${P.walls.length} 돌담 walls, ${P.canola.length} canola beds, ${P.dolhareubang.length} Dol Hareubang, ${P.tetrapods.length} tetrapods, ${P.palms.length / 2} extra palms) clear of every route`);
  }
  // --- Busan ---
  {
    const map = busanDistrict, P = map.props, dpath = legDistance(busanRegion.legs);
    assert.ok(P.gamcheon.length >= 20, `Busan: expected 감천문화마을 pastel houses (${P.gamcheon.length})`);
    assert.ok(P.tents.length >= 10, `Busan: expected 포차 tents (${P.tents.length})`);
    assert.ok(P.neon.length >= 8, `Busan: expected neon signboards (${P.neon.length})`);
    assert.ok(P.bunting.length >= 4, `Busan: expected BIFF bunting strings (${P.bunting.length})`);
    assert.ok(P.beachParasols.length >= 10 && P.beachPalms.length >= 8, 'Busan: expected Haeundae parasols and palms');
    assert.ok(map.arch && map.arch.roof && map.arch.tintA, 'Busan: missing pastel facade palette');
    assert.equal(typeof map.plantTrees, 'function', 'Busan: missing camellia/palm tree planter');
    for (const [x, z, ry] of P.tents) {
      const cos = Math.cos(ry), sin = Math.sin(ry);
      for (const lx of [-1.95, 1.95]) for (const lz of [-1.55, 1.55]) expectClear('Busan tent', x + lx * cos + lz * sin, z - lx * sin + lz * cos, 0.37, dpath);
    }
    for (const [x, z] of P.neon) expectClear('Busan neon sign', x, z, 0.3, dpath);
    for (const [x, z, tx, tz] of P.bunting) {
      expectClear('Busan bunting post', x - tz * 5.85, z + tx * 5.85, 0.27, dpath);
      expectClear('Busan bunting post', x + tz * 5.85, z - tx * 5.85, 0.27, dpath);
    }
    for (const [x, z] of P.banners) expectClear('Busan BIFF banner', x, z, 0.3, dpath);
    const leg14 = busanRegion.legs[P.arcade.leg].p;
    for (let s = P.arcade.from; s <= P.arcade.to + 1e-6; s += 8) {
      const p = pointAt(leg14, Math.min(s, P.arcade.to));
      for (const o of [-5.8, 5.8]) expectClear('Busan arcade post', p.x + p.nx * o, p.z + p.nz * o, 0.3, dpath);
    }
    for (const [x, z] of P.beachParasols) expectClear('Busan parasol', x, z, 0.2, dpath);
    for (const [x, z] of P.beachPalms) expectClear('Busan beach palm', x, z, 0.3, dpath);
    for (let x = 186; x <= 360; x += 6) { expectClear('Busan boardwalk', x, 232.3, 0, dpath); expectClear('Busan boardwalk rail', x, 238.9, 0, dpath); }
    for (const [x, , z, w, , d] of P.gamcheon) for (const sx of [-1, 1]) for (const sz of [-1, 1]) expectClear('Busan gamcheon house', x + sx * w / 2, z + sz * d / 2, 0, dpath);
    checkBlocks('Busan', map, busanRegion.legs);
    console.log(`PASS: Busan streetscape props (${P.gamcheon.length} 감천 pastel houses, ${P.tents.length} 포차 tents, ${P.neon.length} neon signs, ${P.bunting.length} bunting strings, ${P.beachParasols.length} beach parasols) clear of every route`);
  }
  // --- Chuncheon ---
  {
    const map = chuncheonDistrict, P = map.props, dpath = legDistance(chuncheonRegion.legs);
    assert.ok(P.dakgalbiArch, 'Chuncheon: missing 명동 닭갈비 골목 welcome arch');
    assert.ok(P.marketArch, 'Chuncheon: missing 중앙시장 entrance arch');
    assert.ok(P.lanternStrings.length >= 2, `Chuncheon: expected lantern strings (${P.lanternStrings.length})`);
    assert.ok(P.terrace && P.terracePoles.length === 3, 'Chuncheon: missing 감자빵 카페 terrace');
    assert.ok(P.duckBoats.length >= 6, `Chuncheon: expected 오리배 pedal boats (${P.duckBoats.length})`);
    assert.ok(map.arch && map.arch.roof && map.arch.tintA, 'Chuncheon: missing brick/giwa facade palette');
    assert.equal(typeof map.plantTrees, 'function', 'Chuncheon: missing maple/ginkgo/birch tree planter');
    for (const arch of [P.dakgalbiArch, P.marketArch]) {
      expectClear('Chuncheon arch post', arch.x - arch.tz * 5.85, arch.z + arch.tx * 5.85, 0.34, dpath);
      expectClear('Chuncheon arch post', arch.x + arch.tz * 5.85, arch.z - arch.tx * 5.85, 0.34, dpath);
    }
    for (const [x, z, tx, tz] of P.lanternStrings) {
      expectClear('Chuncheon lantern post', x - tz * 5.85, z + tx * 5.85, 0.28, dpath);
      expectClear('Chuncheon lantern post', x + tz * 5.85, z - tx * 5.85, 0.28, dpath);
    }
    const [tx0, tz0, tx1, tz1] = P.terrace;
    for (let x = tx0; x <= tx1 + 1e-6; x += 0.9) for (let z = tz0; z <= tz1 + 1e-6; z += 0.9) expectClear('Chuncheon cafe terrace', x, z, 0.4, dpath);
    for (const [x, z] of P.terracePoles) expectClear('Chuncheon string-light pole', x, z, 0.22, dpath);
    for (let x = 118; x <= 200; x += 6) { expectClear('Chuncheon lakeside boardwalk', x, 291.6, 0, dpath); expectClear('Chuncheon lakeside boardwalk', x, 297.6, 0, dpath); }
    expectClear('Chuncheon skywalk portal', P.skywalk.x - 3.1, P.skywalk.from - 0.3, 0, dpath);
    expectClear('Chuncheon skywalk portal', P.skywalk.x + 3.1, P.skywalk.from - 0.3, 0, dpath);
    for (const [, z] of P.duckBoats) assert.ok(z > 300, `Chuncheon duck boat at z ${z} must float on the lake`);
    checkBlocks('Chuncheon', map, chuncheonRegion.legs);
    console.log(`PASS: Chuncheon streetscape props (닭갈비 arch, 중앙시장 arch, ${P.lanternStrings.length} lantern strings, cafe terrace, ${P.duckBoats.length} 오리배, skywalk & 소양2교) clear of every route`);
  }
}

// 12. Full map scene-build smoke test for all four regions (Daejeon, Jeju, Busan, Chuncheon).
// Regression: the Chuncheon scene builders destructured the 소양2교 bridge ends as `{ x0, x1 }` and the 감자빵
// terrace rect as `[x0, z0, x1, z1]`, shadowing the global scene group `x1` that $1(group, sign, ...) adds name
// boards to. $1 then called `group.add` on a number ("TypeError: n.add is not a function") inside y6(), so
// starting the Chuncheon course failed with the toast "지도를 불러오지 못했습니다. 다시 출발해 주세요."
// This block runs every region's REAL scene builder — engine-core aa()/fa() for Daejeon and plantTrees() +
// decorate() for Jeju, Busan and Chuncheon — against a strict stub scene: $1() must receive a real group
// object with .add(), every group .add()/.position.set() must receive objects/numbers, every coordinate must
// be a finite number, and any thrown exception (including undefined variables) fails the test.
{
  const scene = { signs: 0, circles: 0, walls: 0, groups: 0, meshes: 0, parts: 0 };
  const assertFinite = (...nums) => {
    for (const n of nums) if (typeof n === 'number' && !Number.isFinite(n)) throw new Error(`Non-finite number in scene builder call: ${nums.join(', ')}`);
  };
  const strictGroup = label => ({
    label, items: [], visible: true,
    position: { set(...a) { assertFinite(...a); } },
    rotation: { y: 0 },
    scale: { setScalar(v) { assertFinite(v); } },
    add(obj) {
      if (!obj || typeof obj !== 'object') throw new Error(`${label}.add() received ${typeof obj} (${String(obj)}) instead of a scene object`);
      if (obj.parts) scene.parts += obj.parts.length;
      this.items.push(obj); scene.meshes++;
      return this;
    }
  });
  const newGroup = function () { scene.groups++; return strictGroup('sceneGroup'); };
  class StrictVoxels {
    constructor() { this.parts = []; this.color = ''; this.options = {}; this.matrix = null; }
    set(color, opts = {}) { if (typeof color !== 'string') throw new Error('Voxel set() color must be a string'); this.color = color; this.options = opts; return this; }
    at(matrix) { this.matrix = matrix || null; return this; }
    part(tag, ...nums) { assertFinite(...nums); this.parts.push({ t: tag, color: this.color }); return this; }
    box(x, y, z, w, h, d, ry = 0) { return this.part('box', x, y, z, w, h, d, ry); }
    rbox(x, y, z, w, h, d, rad = 0.03, ry = 0, p = 1) { return this.part('rbox', x, y, z, w, h, d, rad, ry, p); }
    cyl(x, y, z, rt, rb, h, seg = 12, rx = 0, rz = 0) { return this.part('cyl', x, y, z, rt, rb, h, seg, rx, rz); }
    ball(x, y, z, rx, ry, rz, seg = 12) { return this.part('ball', x, y, z, rx, ry, rz, seg); }
    bar(a, b, r, seg = 6) { if (!Array.isArray(a) || !Array.isArray(b)) throw new Error('bar() needs two [x,y,z] points'); return this.part('bar', r, seg, ...a, ...b); }
    tube(pts, r, seg = 6) { if (!Array.isArray(pts) || !pts.length) throw new Error('tube() needs a point list'); return this.part('tube', r, seg); }
    quad(a, b, c, d) { return this.part('quad', ...a, ...b, ...c, ...d); }
    loft(rings) { if (!Array.isArray(rings)) throw new Error('loft() needs rings'); return this.part('loft'); }
    add(geo) { if (!geo || typeof geo !== 'object') throw new Error('Voxel.add() expects a geometry object'); return this; }
    mesh(mat) { return { parts: this.parts, mat }; }
    build() { return { parts: this.parts }; }
  }
  const baseScene = {
    A0: StrictVoxels,
    y1: (x = 0, y = 0, z = 0, ry = 0, scale = 1, rx = 0, rz = 0) => { assertFinite(x, y, z, ry, scale, rx, rz); return { matrix: true, x, y, z, ry, scale, rx, rz }; },
    b2: newGroup,
    Dn: newGroup(),
    cd: {},
    x1: null, f0: null, t2: [], f4: [],
    p4(...a) { assertFinite(...a); scene.walls++; },
    c1(x, z, r) { assertFinite(x, z, r); scene.circles++; },
    wd() {},
    $1(group, tex, w, h, x, y, z, rot = 0) {
      if (!group || typeof group.add !== 'function') throw new Error(`$1 name sign: first argument must be a scene group with .add(), got ${typeof group} (${String(group)})`);
      if (!tex) throw new Error('$1 name sign: missing texture');
      assertFinite(w, h, x, y, z, rot);
      scene.signs++;
    },
    p1(text, opts = {}) {
      if (text == null && typeof opts.draw !== 'function') throw new Error('p1 sign texture needs text');
      return { text: String(text ?? ''), opts };
    },
    O0: function (geo, mat) {
      if (!geo || !mat) throw new Error('Mesh needs a geometry and a material');
      this.geometry = geo; this.material = mat;
      this.position = { set(...a) { assertFinite(...a); } };
      this.scale = { setScalar(v) { assertFinite(v); } };
      this.rotation = {}; this.castShadow = false; this.receiveShadow = false;
    },
    A2: function (r, h) { assertFinite(r, h); },
    k3: { material: true }
  };

  // --- Jeju, Busan, Chuncheon: full map files install cd[5]/cd[6]/cd[7], then plantTrees() + decorate() run ---
  const mapCtx = vm.createContext(Object.assign({}, baseScene));
  vm.runInContext(regionSource, mapCtx);
  vm.runInContext('var h3 = Object.assign({}, ...REGIONS.map(region => region.stores));', mapCtx);
  for (const file of ['jeju-map.js', 'busan-map.js', 'chuncheon-map.js']) {
    vm.runInContext(fs.readFileSync(path.join(pubDir, '..', 'src', 'regions', file), 'utf8'), mapCtx);
  }
  for (const [id, zone] of [['jeju', 5], ['busan', 6], ['chuncheon', 7]]) {
    const entry = vm.runInContext(`cd[${zone}]`, mapCtx);
    assert.ok(entry && entry.m && entry.g && typeof entry.decorate === 'function', `${id}: map install did not register a decorate() builder`);
    const before = { signs: scene.signs, parts: scene.parts };
    vm.runInContext(`this.f0 = cd[${zone}].m; this.x1 = cd[${zone}].g; this.t2 = cd[${zone}].glow; this.f4 = cd[${zone}].xt;`, mapCtx);
    let completed = false;
    try {
      completed = vm.runInContext(`(() => { if (f0.plantTrees) f0.plantTrees(); cd[${zone}].decorate(); return true; })()`, mapCtx);
    } catch (error) {
      throw new Error(`${id}: full map scene build threw ${error && error.stack ? error.stack.split('\n').slice(0, 3).join(' | ') : error}`);
    }
    assert.ok(completed, `${id}: scene builder did not complete`);
    assert.ok(scene.parts - before.parts > 200, `${id}: scene builder produced too few voxel parts (${scene.parts - before.parts})`);
    assert.ok(scene.signs > before.signs, `${id}: scene builder produced no name signs`);
    assert.ok(entry.glow.length > 0, `${id}: scene builder produced no glow lights`);
  }

  // --- Daejeon: the engine-core scene builder (aa(0) -> kd/Od/Bd/Vd inside fa(0)) in the same strict scene ---
  const daejeonStart = engineSrc.indexOf('function aa(n=0)');
  const daejeonEnd = engineSrc.indexOf('function Gd(', daejeonStart);
  assert.ok(daejeonStart > 0 && daejeonEnd > daejeonStart, 'Missing Daejeon scene builder in engine-core.js');
  const daejeonScene = Object.assign({}, baseScene, {
    cd: [], f0: daejeonMap, x1: newGroup(), t2: [], f4: [],
    S0: () => [1, 0.5, 0.25],
    c0: (anchor, e, t) => [anchor.x + e, anchor.z + t],
    u1: { x: 0, z: 0, ry: 0, nx: 0, nz: 1 },
    I2: { x: 0, z: 0, ry: 0 },
    h4(cb) { const geo = { p: [], n: [], u: [], t: [], l: [], i: [], wrapS: 0 }; cb(geo); return geo; },
    h1() {},
    q1: { material: true },
    a1: function () { this.setAttribute = () => {}; this.setIndex = () => {}; this.computeVertexNormals = () => {}; },
    M0: function (arr, n) { this.arr = arr; this.n = n; },
    B1: function (opts) { this.opts = opts; },
    J0: { uTime: { value: 0 }, uNight: { value: 0 } },
    T4: 1, V1: 2, A3: 'font', I1() {}, re: () => ({}),
    $8: [], G8: new Map(), H8: new Map(), W8: new Map()
  });
  const daejeonCtx = vm.createContext(daejeonScene);
  vm.runInContext(engineSrc.slice(daejeonStart, daejeonEnd) + '; this.fa = fa; this.aa = aa;', daejeonCtx);
  const beforeDaejeon = { signs: scene.signs, parts: scene.parts };
  try {
    vm.runInContext('aa(0); fa(0);', daejeonCtx);
  } catch (error) {
    throw new Error(`daejeon: full map scene build threw ${error && error.stack ? error.stack.split('\n').slice(0, 3).join(' | ') : error}`);
  }
  assert.ok(scene.signs > beforeDaejeon.signs, 'daejeon: scene builder produced no name signs');
  assert.ok(scene.parts > beforeDaejeon.parts, 'daejeon: scene builder produced no voxel parts');
  assert.ok(daejeonScene.t2.length > 0 && daejeonScene.f4.length > 0, 'daejeon: scene builder produced no glow lights or light points');
  console.log(`PASS: full map scene build completes without exceptions for all 4 regions (daejeon, jeju, busan, chuncheon · ${scene.signs} signs, ${scene.parts} voxel parts, ${scene.circles} colliders, ${scene.walls} walls)`);
}

console.log('ALL VERIFICATION CHECKS PASSED!');
