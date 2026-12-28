/* Built lake-side district around Chuncheon's four configured running routes, with ITX Chuncheon station and its double-decker ITX-Cheongchun train. */
const CHUNCHEON_SHOPS = [
  { key: "chuncheonDakgalbi", x: -240, z: 185, accent: "#c2462a", roof: "#8d3420", wall: "#f8e7d2", stalls: "숯불 닭갈비와 막국수" },
  { key: "chuncheonCafe", x: -134, z: -72, accent: "#b9852c", roof: "#8a6522", wall: "#f6ecd8", stalls: "춘천 감자빵과 소양강 쌀빵" },
  { key: "chuncheonMarket", x: 48, z: -74, accent: "#2c7350", roof: "#235c40", wall: "#eef2e4", stalls: "잣과 튀김만두가 모인 장" }
];
// ITX Chuncheon station sits at the lake forecourt; the platform and train track run east of the hall.
const CHUNCHEON_STATION = { x: -5, z: 270, width: 50, depth: 18 };
const CHUNCHEON_TRACK_Z = 286;
const CHUNCHEON_PLATFORM_X = 72;
const CHUNCHEON_PLATFORM = { x: 72, z: 281, width: 88, depth: 6.2 };

/* ---------------- ITX-Cheongchun double-decker train ---------------- */
// Two coupled cars, each with a lower and an upper deck window row, an ITX green waist band and a cab at both ends.
const ITX_CAR_SPAN = 22, ITX_CAR_GAP = 1.0;
const ITX_CAR_CENTERS = [-(ITX_CAR_SPAN + ITX_CAR_GAP) / 2, (ITX_CAR_SPAN + ITX_CAR_GAP) / 2];
const ITX_DOOR_OFFSETS = [-7.8, 7.8];
const ITX_DOOR_SLIDE = 0.5;
const chuncheonTrain = { root: null, doors: [] };

function itxCheongchunBodyGeo() {
  const b = new A0();
  for (const cx of ITX_CAR_CENTERS) {
    // bogies and wheels under the skirt
    for (const wx of [-7.2, 7.2]) {
      b.set("#262c31", { r: 0.55, me: 0.35 }).rbox(cx + wx, 0.38, 0, 2.9, 0.5, 2.2, 0.1)
        .set("#1a1d20", { r: 0.85 });
      for (const wz of [-1.34, 1.34]) for (const dx of [-0.85, 0.85]) b.cyl(cx + wx + dx, 0.34, wz, 0.32, 0.32, 0.2, 14, Math.PI / 2);
    }
    b.set("#39474f", { r: 0.55, me: 0.25 }).rbox(cx, 0.74, 0, 21.7, 0.8, 2.76, 0.18)
      .set("#f2f5f6", { r: 0.35, me: 0.22 }).rbox(cx, 1.72, 0, 21.9, 1.9, 2.9, 0.45)
      .set("#e9eef1", { r: 0.35, me: 0.22 }).rbox(cx, 3.42, 0, 21.5, 1.72, 2.72, 0.5)
      .set("#c9d2d7", { r: 0.45, me: 0.3 }).rbox(cx, 4.34, 0, 20.7, 0.3, 2.3, 0.12);
    // ITX-Cheongchun green waist band and a thin orange pinstripe on both sides
    for (const side of [-1, 1]) {
      b.set("#37b366", { r: 0.5 }).rbox(cx, 2.58, side * 1.455, 20.6, 0.26, 0.05, 0.02)
        .set("#f08a2a", { r: 0.5 }).box(cx, 2.37, side * 1.455, 20.6, 0.07, 0.04);
    }
    // two decks of windows: lower deck and the 2nd floor
    b.set("#17384b", { r: 0.12, me: 0.45, e: 0.35 });
    for (const ox of [-5.6, -1.9, 1.9, 5.6]) for (const side of [-1, 1]) b.box(cx + ox, 1.72, side * 1.452, 2.5, 0.82, 0.06);
    for (const ox of [-5.9, -2.0, 2.0, 5.9]) for (const side of [-1, 1]) b.box(cx + ox, 3.5, side * 1.362, 2.4, 0.72, 0.06);
    // platform-side doorways (the sliding panels are separate meshes)
    for (const dx of ITX_DOOR_OFFSETS) {
      b.set("#14232c", { r: 0.6 }).box(cx + dx, 1.68, -1.455, 1.5, 2.0, 0.05)
        .set("#ffe6ad", { r: 0.6, e: 0.55 }).box(cx + dx, 2.3, -1.47, 1.2, 0.12, 0.03);
    }
    // roof air-conditioning units
    b.set("#b9c4ca", { r: 0.5, me: 0.35 }).rbox(cx - 6.5, 4.54, 0, 2.8, 0.24, 1.5, 0.08)
      .rbox(cx + 8.0, 4.5, 0, 1.8, 0.2, 1.3, 0.06);
  }
  // gangway between the two cars
  b.set("#2d383f", { r: 0.7 }).rbox(0, 1.72, 0, 1.7, 2.66, 2.2, 0.2);
  // pantograph on the second car
  b.set("#8a959c", { r: 0.4, me: 0.6 })
    .bar([13.6, 4.52, 0], [15.1, 5.28, 0], 0.04).bar([15.1, 5.28, 0], [16.4, 4.52, 0], 0.04)
    .bar([14.4, 5.32, 0], [16.0, 5.32, 0], 0.055);
  // both ends are driving cabs with a slanted windshield and glowing headlights
  for (const end of [-1, 1]) {
    const ex = end * 22.75, fx = end * 23.42;
    b.set("#eef3f5", { r: 0.35, me: 0.25 }).rbox(ex, 2.35, 0, 1.4, 3.1, 2.72, 0.55)
      .set("#37b366", { r: 0.5 }).box(end * 23.44, 2.16, 0, 0.07, 0.26, 2.5)
      .set("#153a52", { r: 0.1, me: 0.5, e: 0.85 }).rbox(fx, 3.05, 0, 0.16, 0.95, 2.15, 0.06)
      .set("#fff6cf", { r: 0.3, e: 2.4 }).ball(end * 23.46, 1.55, 0.85, 0.17, 0.17, 0.12, 10).ball(end * 23.46, 1.55, -0.85, 0.17, 0.17, 0.12, 10)
      .set("#ff3b2a", { r: 0.4, e: 1.6 }).box(end * 23.46, 1.16, 0, 0.06, 0.12, 0.5);
  }
  return b.build();
}

// One sliding door panel: white leaf with a green band and a small lower-deck window.
function itxDoorPanelGeo() {
  return new A0()
    .set("#e6ecef", { r: 0.4, me: 0.2 }).rbox(0, 0, 0, 0.66, 1.98, 0.07, 0.04)
    .set("#2c7a56", { r: 0.5 }).box(0, 0.3, 0, 0.66, 0.16, 0.085)
    .set("#17384b", { r: 0.15, me: 0.4, e: 0.35 }).box(0, 0.6, 0, 0.44, 0.5, 0.085)
    .build();
}

function chuncheonDistrict() {
  const digitize = points => points.flatMap(([x, z]) => [Math.round(x * 10), Math.round(z * 10)]);
  const rect = (left, top, right, bottom) => [[left, top], [right, top], [right, bottom], [left, bottom]];
  const polygon = (...bounds) => digitize(rect(...bounds));
  const routes = Object.values(CHUNCHEON_REGION.legs).map(leg => leg.p);
  const roadCenters = [-260, -130, 0, 130, 225];
  const roads = roadCenters.map(z => polygon(-365, z - 6, 365, z + 6));
  const waterline = 300;
  const crossings = [
    [-150, -260], [-40, -260], [110, -260],
    [-80, -130], [120, -130],
    [-210, 0], [-50, 0], [95, 0],
    [-245, 130], [40, 130], [180, 130],
    [-90, 225], [10, 225], [180, 225]
  ];
  const map = {
    b: [-365, -390, 365, 300],
    road: roads.map(road => [road]),
    ground: [[polygon(-375, -400, 375, waterline), ...roads]],
    ped: [],
    plaza: [[polygon(-34, 236, 40, waterline)]],
    grass: [[polygon(-72, 250, -46, 280)], [polygon(124, 264, 152, 292)], [polygon(-64, 150, -40, 174)]],
    water: [[polygon(-550, waterline, 550, 470)]],
    bed: [],
    void: [],
    white: [],
    yellow: roadCenters.map(z => digitize([[-365, z], [365, z]])),
    zebra: crossings.map(([x, z], index) => [x, z, 0, 1, 7, 12, index, 1]),
    junc: crossings,
    lamps: [[-12, 250, 1, 0], [16, 246, -1, 0]],
    trees: [[-30, 256], [-20, 264], [32, 252]],
    lanes: roadCenters.flatMap(z => [
      { p: digitize([[-365, z + 3], [365, z + 3]]) },
      { p: digitize([[365, z - 3], [-365, z - 3]]) }
    ]),
    names: [],
    blds: [],
    ax: [1, 0],
    pedestrianCapacity: [56, 86, 140],
    sites: Object.fromEntries([
      ...CHUNCHEON_SHOPS.map(({ key, x, z }) => [key, rect(x - 11, z - 7, x + 11, z + 7).flat()]),
      ["station", rect(CHUNCHEON_STATION.x - CHUNCHEON_STATION.width / 2, CHUNCHEON_STATION.z - CHUNCHEON_STATION.depth / 2,
        CHUNCHEON_STATION.x + CHUNCHEON_STATION.width / 2, CHUNCHEON_STATION.z + CHUNCHEON_STATION.depth / 2).flat()],
      ["platform", rect(CHUNCHEON_PLATFORM.x - CHUNCHEON_PLATFORM.width / 2, CHUNCHEON_PLATFORM.z - CHUNCHEON_PLATFORM.depth / 2,
        CHUNCHEON_PLATFORM.x + CHUNCHEON_PLATFORM.width / 2, CHUNCHEON_PLATFORM.z + CHUNCHEON_PLATFORM.depth / 2).flat()]
    ])
  };

  const pathNames = [
    ["춘천역 호반길", "명동 닭갈비 골목", "Dakgalbi Alley"],
    ["명동 상가길", "소양강 호반길", "Lakeside Road"],
    ["감자빵 카페길", "중앙시장 길", "Market Street"],
    ["육림고개길", "ITX 춘천역길", "Station Road"]
  ];
  const segments = [];
  const crossRoad = z => roadCenters.some(center => Math.abs(z - center) < 6.01);

  routes.forEach((route, index) => {
    let distance = 0;
    let nextLamp = 24;
    for (let point = 1; point < route.length; point++) {
      const [x, z] = route[point - 1], [endX, endZ] = route[point];
      const dx = endX - x, dz = endZ - z, length = Math.hypot(dx, dz);
      const normalX = -dz / length, normalZ = dx / length;
      segments.push({ x, z, dx, dz, length });
      if (length > 17) {
        const pieces = Math.ceil(length / 85);
        for (let part = 0; part < pieces; part++) {
          const p = part / pieces, q = (part + 1) / pieces;
          const label = pathNames[index][distance > 205 ? 1 : 0];
          map.names.push({
            n: label, e: pathNames[index][2], w: 4.5,
            p: [x + dx * p, z + dz * p, x + dx * q, z + dz * q]
          });
        }
      }
      const cuts = [0, 1];
      if (dz) {
        for (const center of roadCenters) {
          for (const edge of [center - 6, center + 6]) {
            const at = (edge - z) / dz;
            if (at > 0 && at < 1) cuts.push(at);
          }
        }
      }
      cuts.sort((a, b) => a - b);
      const inset = 4.8;
      for (let cut = 1; cut < cuts.length; cut++) {
        const a = cuts[cut - 1], b = cuts[cut];
        if (crossRoad(z + dz * (a + b) / 2)) continue;
        if (index === 0 && point === 1 || index === routes.length - 1 && point === route.length - 1) continue;
        const cap = offset => [x + dx * offset, z + dz * offset];
        const [fromX, fromZ] = cap(a), [toX, toZ] = cap(b);
        map.ped.push([digitize([
          [fromX + normalX * inset, fromZ + normalZ * inset],
          [toX + normalX * inset, toZ + normalZ * inset],
          [toX - normalX * inset, toZ - normalZ * inset],
          [fromX - normalX * inset, fromZ - normalZ * inset]
        ])]);
      }
      while (nextLamp < distance + length) {
        const along = (nextLamp - distance) / length;
        const side = Math.round(nextLamp / 32) % 2 ? 1 : -1;
        const lampX = x + dx * along + normalX * side * 7.2;
        const lampZ = z + dz * along + normalZ * side * 7.2;
        if (!crossRoad(lampZ)) {
          map.lamps.push([lampX, lampZ, -normalX * side, -normalZ * side]);
          const treeZ = lampZ + dz / length * 6 + normalZ * side * 2;
          if (!crossRoad(treeZ)) map.trees.push([lampX + dx / length * 6 + normalX * side * 2, treeZ]);
        }
        nextLamp += 32;
      }
      distance += length;
    }
  });

  // Footprints respect the walking corridors, roads, shops, the station forecourt and the train yard.
  const fromPath = (x, z) => Math.min(...segments.map(segment => {
    const { x: sx, z: sz, dx, dz, length } = segment;
    const along = Math.max(0, Math.min(1, ((x - sx) * dx + (z - sz) * dz) / (length * length)));
    return Math.hypot(x - sx - dx * along, z - sz - dz * along);
  }));
  for (let row = 0, z = -377; z < 246; z += 26, row++) {
    for (let column = 0, x = -327; x <= 330; x += 26, column++) {
      const lot = row * 31 + column;
      if (lot % 9 === 4) continue;
      const cx = x + (lot % 5 - 2) * 0.85;
      const cz = z + (lot % 7 - 3) * 0.65;
      const width = 12 + lot % 8, depth = 12 + lot % 6;
      const distance = fromPath(cx, cz);
      if (distance < 11 + Math.hypot(width, depth) / 2 || distance > 125) continue;
      if (roadCenters.some(road => Math.abs(cz - road) < 10 + depth / 2)) continue;
      if (CHUNCHEON_SHOPS.some(shop => Math.abs(cx - shop.x) < 27 && Math.abs(cz - shop.z) < 23)) continue;
      if (cz > 200 && cx > -50 && cx < 50) continue;
      if (cz > 205 && cx > 50 && cx < 270) continue;
      if (cz > 150 && cx < -205) continue;
      const floors = 1 + (lot % 9 < 4 ? 0 : lot % 4);
      map.blds.push({
        p: polygon(cx - width / 2, cz - depth / 2, cx + width / 2, cz + depth / 2),
        f: floors,
        s: (lot * 2153 + 1999) % 65536,
        e: [1, 0, 0, 0, 1, 0, 0, 0]
      });
    }
  }

  return map;
}

function installChuncheonMap() {
  const group = new b2();
  group.visible = false;
  Dn.add(group);
  cd[CHUNCHEON_ZONE] = {
    i: CHUNCHEON_ZONE, m: chuncheonDistrict(), g: group, hash: new Map(), circ: new Map(),
    sig: [], glow: [], xt: [], ch: new Map(), lamp: null,
    decorate: buildChuncheonLandmarks
  };
}

function buildChuncheonLandmarks() {
  // Lake Uiam waves at the far shore behind the station.
  const lake = new A0();
  const colors = ["#2b7fb8", "#3a97cc", "#79bfe0", "#e9f8fb"];
  for (const [x, z, size] of [[-300, 310, 4], [-185, 328, 5], [-70, 316, 4], [76, 326, 5], [140, 314, 4], [250, 306, 4], [318, 316, 5]]) {
    for (let row = 0; row < 3; row++) {
      const color = colors[row % colors.length];
      lake.set(color, { r: 0.35, me: 0.1 }).rbox(x + row * 2.4, 0.18 + row * 0.02, z, 1.7, 0.16, size, 0.4);
    }
  }
  x1.add(lake.mesh());

  // Lakeside maple trees in warm autumn colours.
  const maple = new A0();
  for (const [x, z, leaf] of [[-52, 258, "#e2612f"], [126, 270, "#f08a2a"], [-58, 162, "#d94a2a"], [156, 282, "#e8782c"]]) {
    maple.set("#7a563a", { r: 0.9 }).cyl(x, 1.3, z, 0.14, 0.22, 2.6, 8)
      .set(leaf, { r: 0.82 }).ball(x, 3.3, z, 1.5, 1.2, 1.5, 12)
      .set("#f4b23c", { r: 0.8 }).ball(x - 0.7, 3.0, z + 0.5, 0.8, 0.6, 0.8, 10).ball(x + 0.75, 3.5, z - 0.4, 0.75, 0.6, 0.75, 10);
    c1(x, z, 0.3);
  }
  x1.add(maple.mesh());

  for (const { key, x, z, accent, roof, wall, stalls } of CHUNCHEON_SHOPS) {
    const building = new A0()
      .set(wall, { r: 0.82 }).rbox(x, 2.7, z, 22, 5.2, 13, 0.18)
      .set(roof, { r: 0.86 }).rbox(x, 5.38, z, 23, 0.55, 14, 0.16)
      .set("#574b41", { r: 0.75 }).box(x, 1.55, z + 6.53, 5.2, 2.8, 0.18)
      .set("#9fc4c9", { r: 0.35, me: 0.15 });
    for (const offset of [-7, 7]) building.box(x + offset, 1.95, z + 6.54, 5.2, 1.85, 0.15);
    for (let stripe = -10; stripe <= 10; stripe++) {
      building.set(stripe % 2 ? accent : "#fff7e5", { r: 0.75 }).box(x + stripe, 3.25, z + 7.5, 1, 0.15, 2.6);
    }
    x1.add(building.mesh());
    $1(x1, p1(h3[key].n, { w: 1193, h: 260, size: 104, y: 96, sub: stalls, sy: 212, ss: 46, bg: accent, fg: "#fff9e5" }), 10, 2.18, x, 4.48, z + 6.65);
    const edges = [[x - 11, z - 6.5], [x + 11, z - 6.5], [x + 11, z + 6.5], [x - 11, z + 6.5]];
    edges.forEach(([ax, az], index) => p4(ax, az, ...edges[(index + 1) % edges.length]));
  }

  // ITX Chuncheon station: a white hall with a green roof (ITX-Cheongchun colour) at the lake forecourt.
  const station = new A0()
    .set("#eef2f3", { r: 0.5, me: 0.12 }).rbox(CHUNCHEON_STATION.x, 3.0, CHUNCHEON_STATION.z, CHUNCHEON_STATION.width, 6.0, CHUNCHEON_STATION.depth, 0.3)
    .set("#2f8f5b", { r: 0.45, me: 0.3 }).rbox(CHUNCHEON_STATION.x, 6.3, CHUNCHEON_STATION.z, 53, 0.7, 21, 0.3)
    .set("#1f6b45", { r: 0.5, me: 0.2 }).rbox(CHUNCHEON_STATION.x, 6.8, CHUNCHEON_STATION.z, 48, 0.32, 17, 0.25)
    .set("#4aa3d8", { r: 0.15, me: 0.55, e: 0.25 });
  for (let col = -4; col <= 4; col++) {
    station.rbox(CHUNCHEON_STATION.x + col * 5.1, 2.35, 261.0, 3.9, 4.0, 0.16, 0.06);
    station.set("#1a2e42", { r: 0.2, me: 0.4 }).box(CHUNCHEON_STATION.x + col * 5.1, 2.35, 260.85, 0.13, 4.05, 0.12).set("#4aa3d8", { r: 0.15, me: 0.55, e: 0.25 });
  }
  station.set("#dfe8ed", { r: 0.5 }).rbox(CHUNCHEON_STATION.x, 0.22, 258.6, 40, 0.16, 4.5, 0.16)
    .set("#ffd45a", { r: 0.58, e: 0.4 }).rbox(CHUNCHEON_STATION.x, 5.85, 261.1, 16, 0.6, 0.35, 0.2);
  x1.add(station.mesh());
  $1(x1, p1("ITX 춘천역", { w: 1200, h: 275, size: 150, y: 112, sub: "2층 ITX 청춘 열차 타는 곳", sy: 232, ss: 44, bg: "#1f6b45", fg: "#fff8ec" }), 7.2, 1.65, CHUNCHEON_STATION.x, 5.85, 260.75, Math.PI);
  const stationEdges = [[-30, 261], [20, 261], [20, 279], [-30, 279]];
  stationEdges.forEach(([ax, az], index) => p4(ax, az, ...stationEdges[(index + 1) % stationEdges.length]));

  // Platform, canopy, departure sign and the rail track east of the hall.
  const platform = new A0()
    .set("#d8d4c8", { r: 0.85 }).rbox(CHUNCHEON_PLATFORM.x, 0.25, CHUNCHEON_PLATFORM.z, CHUNCHEON_PLATFORM.width, 0.5, CHUNCHEON_PLATFORM.depth, 0.1)
    .set("#ffd23a", { r: 0.6, e: 0.15 }).box(CHUNCHEON_PLATFORM.x, 0.512, 283.55, 86, 0.02, 0.32)
    .set("#b8b2a4", { r: 0.85 }).box(CHUNCHEON_PLATFORM.x, 0.26, 277.9, 88, 0.52, 0.25);
  for (const px of [30, 50, 70, 90, 114]) platform.set("#c8cdd0", { r: 0.4, me: 0.5 }).cyl(px, 2.55, 279.0, 0.09, 0.12, 4.1, 8);
  platform.set("#5aa87c", { r: 0.5, me: 0.25 }).rbox(CHUNCHEON_PLATFORM.x, 4.62, 279.6, 89, 0.2, 4.6, 0.08)
    .set("#eaf2ee", { r: 0.5 }).rbox(CHUNCHEON_PLATFORM.x, 4.78, 279.6, 89, 0.16, 4.8, 0.1)
    .set("#b98a50", { r: 0.7 }).rbox(58, 0.76, 279.2, 2.6, 0.14, 0.6, 0.05).rbox(88, 0.76, 279.2, 2.6, 0.14, 0.6, 0.05)
    .set("#6d4a2a", { r: 0.7 }).box(57.2, 0.55, 279.2, 0.12, 0.5, 0.5).box(58.8, 0.55, 279.2, 0.12, 0.5, 0.5)
    .box(87.2, 0.55, 279.2, 0.12, 0.5, 0.5).box(88.8, 0.55, 279.2, 0.12, 0.5, 0.5);
  x1.add(platform.mesh());
  $1(x1, p1("ITX 청춘 타는 곳", { w: 1024, h: 176, size: 108, bg: "#1f6b45", fg: "#fff8ec" }), 5.4, 0.92, 72, 4.06, 281.95, Math.PI);
  // Platform entrance gate on the plaza side.
  const gate = new A0().set("#e8eef0", { r: 0.5, me: 0.2 })
    .rbox(24.5, 1.9, 274.5, 0.7, 3.8, 1.2, 0.12).rbox(24.5, 1.9, 280.5, 0.7, 3.8, 1.2, 0.12)
    .set("#37b366", { r: 0.5 }).rbox(24.5, 4.05, 277.5, 1.0, 0.45, 7.6, 0.12);
  x1.add(gate.mesh());
  $1(x1, p1("ITX 청춘 승강장", { w: 1024, h: 160, size: 100, bg: "#37b366", fg: "#ffffff" }), 5.2, 0.82, 25.05, 4.05, 277.5, -Math.PI / 2);

  const track = new A0().set("#7a6754", { r: 0.9 });
  for (let tx = -120; tx <= 330; tx += 1.6) track.box(tx, 0.05, CHUNCHEON_TRACK_Z, 0.42, 0.1, 3.4);
  track.set("#8d979d", { r: 0.35, me: 0.75 }).box(105, 0.13, CHUNCHEON_TRACK_Z - 1.0, 450, 0.1, 0.16)
    .box(105, 0.13, CHUNCHEON_TRACK_Z + 1.0, 450, 0.1, 0.16);
  x1.add(track.mesh());

  // 2층 ITX-Cheongchun train waiting at the platform. The run loop slides it in, closes its doors and rolls it out.
  const train = new b2();
  train.position.set(CHUNCHEON_PLATFORM_X, 0, CHUNCHEON_TRACK_Z);
  x1.add(train);
  const body = new O0(itxCheongchunBodyGeo(), k3);
  body.castShadow = true;
  body.receiveShadow = true;
  train.add(body);
  const doorGeo = itxDoorPanelGeo();
  chuncheonTrain.root = train;
  chuncheonTrain.doors = [];
  for (const cx of ITX_CAR_CENTERS) for (const dx of ITX_DOOR_OFFSETS) for (const side of [-1, 1]) {
    const panel = new O0(doorGeo, k3);
    const baseX = cx + dx + side * 0.36;
    panel.position.set(baseX, 1.55, -1.52);
    panel.castShadow = true;
    train.add(panel);
    chuncheonTrain.doors.push({ mesh: panel, baseX, dir: side });
  }
  // Side logo on the green waist band and the nose destination boards.
  for (const cx of ITX_CAR_CENTERS) {
    $1(train, p1("ITX 청춘", { w: 512, h: 90, size: 68, bg: "#37b366", fg: "#ffffff" }), 3.4, 0.6, cx, 2.58, -1.485, Math.PI);
    $1(train, p1("2층", { w: 256, h: 128, size: 92, bg: "#1f6b45", fg: "#ffffff" }), 1.0, 0.5, cx + (cx < 0 ? 9.3 : -9.3), 3.5, -1.365, Math.PI);
  }
  $1(train, p1("ITX 청춘", { w: 512, h: 110, size: 78, bg: "#0f2b1e", fg: "#8df0b6" }), 2.2, 0.47, -23.46, 3.74, 0, -Math.PI / 2);
  $1(train, p1("ITX 청춘", { w: 512, h: 110, size: 78, bg: "#0f2b1e", fg: "#8df0b6" }), 2.2, 0.47, 23.46, 3.74, 0, Math.PI / 2);
  p4(49, 284.2, 95, 284.2); p4(95, 284.2, 95, 287.8); p4(95, 287.8, 49, 287.8); p4(49, 287.8, 49, 284.2);
}

installChuncheonMap();
