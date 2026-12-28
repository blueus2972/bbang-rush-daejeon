/* Built lake-side district around Chuncheon's four configured running routes, with ITX Chuncheon station and its
   double-decker ITX-Cheongchun train — dressed as Chuncheon: crimson maple, golden ginkgo and birch trees, a red
   arch bridge (소양2교) and the 소양강 스카이워크 over 의암호 with duck pedal boats, the 명동 닭갈비 골목
   welcome arch with lantern strings, the 감자빵 카페 terrace and the 중앙시장 tiled-eave entrance arch. */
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

  /* ---------------- Chuncheon streetscape props (engine-free, verified by tests) ---------------- */
  const plan = STREET.planner({
    legs: CHUNCHEON_REGION.legs, roadCenters, blds: map.blds, sites: map.sites, junc: crossings,
    waterline, bounds: map.b, plaza: map.plaza, grass: map.grass, lamps: map.lamps, trees: map.trees
  });
  const props = {
    lanternStrings: [], dakgalbiArch: null, marketArch: null, terrace: null, terracePoles: [],
    duckBoats: [], skywalk: { x: 150, from: 299.5, to: 344 }, bridge: { z: 368, x0: 120, x1: 430 }
  };

  // 1) 명동 닭갈비 골목: welcome arch gate on the leg 17 stretch + glowing lantern strings overhead.
  {
    const pts = CHUNCHEON_REGION.legs[17].p;
    const len = plan.polylineLen(pts);
    // welcome arch at s = 214 (about x -161, z 202.9)
    {
      const p = plan.pointAt(pts, 214);
      const ax = p.x + p.nx * 5.9, az = p.z + p.nz * 5.9, bx = p.x - p.nx * 5.9, bz = p.z - p.nz * 5.9;
      if (plan.free(ax, az, { minPath: 5.3, sitePad: 0.4, bldPad: 0.8, roadPad: 8.2, solid: false, zebraPad: 0.6 }) &&
          plan.free(bx, bz, { minPath: 5.3, sitePad: 0.4, bldPad: 0.8, roadPad: 8.2, solid: false, zebraPad: 0.6 })) {
        props.dakgalbiArch = { x: p.x, z: p.z, tx: p.tx, tz: p.tz };
      }
    }
    for (const s of [226, 241, 256, 271, 286]) {
      if (s > len - 6) continue;
      const p = plan.pointAt(pts, s);
      const ax = p.x + p.nx * 5.85, az = p.z + p.nz * 5.85, bx = p.x - p.nx * 5.85, bz = p.z - p.nz * 5.85;
      if (plan.distToPath(ax, az) < 5.15 || plan.distToPath(bx, bz) < 5.15) continue;
      if (plan.free(ax, az, { minPath: 5.15, sitePad: 0.2, bldPad: 0.6, roadPad: 8.4, solid: false, zebraPad: 0.6 }) === false) continue;
      props.lanternStrings.push([p.x, p.z, p.tx, p.tz]);
    }
  }

  // 2) 감자빵 카페 wooden terrace with warm string-light poles (east side of the cafe shop).
  {
    const tx0 = -122.8, tx1 = -114, tz0 = -70.2, tz1 = -66.6;
    let clear = true;
    for (let x = tx0; x <= tx1 + 1e-6 && clear; x += 1.1) for (let z = tz0; z <= tz1 + 1e-6 && clear; z += 0.9) {
      if (plan.distToPath(x, z) < 6.0) clear = false;
    }
    if (clear) {
      props.terrace = [tx0, tz0, tx1, tz1];
      for (const px of [tx0 + 0.5, (tx0 + tx1) / 2, tx1 - 0.5]) props.terracePoles.push([px, tz0 + 0.35]);
    }
  }

  // 3) 중앙시장 entrance arch on leg 19 just before the market forecourt.
  {
    const pts = CHUNCHEON_REGION.legs[19].p;
    const len = plan.polylineLen(pts);
    for (const s of [len - 3.2, len - 5.5, len - 8]) {
      const p = plan.pointAt(pts, s);
      const ax = p.x + p.nx * 5.85, az = p.z + p.nz * 5.85, bx = p.x - p.nx * 5.85, bz = p.z - p.nz * 5.85;
      if (plan.distToPath(ax, az) < 5.15 || plan.distToPath(bx, bz) < 5.15) continue;
      if (plan.free(ax, az, { minPath: 5.15, sitePad: 0.2, bldPad: 0.8, roadPad: 8.4, solid: false, zebraPad: 0.6 }) === false) continue;
      if (plan.free(bx, bz, { minPath: 5.15, sitePad: 0.2, bldPad: 0.8, roadPad: 8.4, solid: false, zebraPad: 0.6 }) === false) continue;
      props.marketArch = { x: p.x, z: p.z, tx: p.tx, tz: p.tz };
      break;
    }
  }

  // 4) 오리배 duck & swan pedal boats floating on 의암호.
  const boatCols = [["#f8f5ee", "#f39a2c"], ["#f8f5ee", "#e04b3a"], ["#f7dc6a", "#f39a2c"], ["#f8f5ee", "#3f8fd6"]];
  for (let i = 0; i < 11; i++) {
    const x = 30 + (i % 6) * 19 + (STREET.rnd(i, 3, 1) - 0.5) * 8;
    const z = 314 + Math.floor(i / 6) * 20 + (STREET.rnd(i, 7, 2) - 0.5) * 9;
    if (Math.abs(x - props.skywalk.x) < 9) continue;
    props.duckBoats.push([x, z, STREET.rnd(i, 5, 3) * Math.PI * 2, i % boatCols.length, 0.9 + STREET.rnd(i, 9, 4) * 0.3]);
  }

  map.props = props;
  map.arch = {
    low: [4, 0, 1, 3], mid: [1, 3, 4], high: [1, 4, 3],
    tintA: STREET.linList(["#c98a6a", "#b9795c", "#d9a37e", "#a86a50", "#c47a58"]),
    tintB: STREET.linList(["#cfe6ee", "#d8e9dd", "#c4e0e6"]),
    tintC: STREET.linList(["#f3e4cc", "#ecd9b9", "#f6ecd9", "#e2c7a0", "#dcc09a"]),
    roof: STREET.linList(["#5c6570", "#4f5762", "#6b7480", "#8a5a40", "#59626b"])
  };
  map.atmo = {
    day: { top: "#3179ad", hor: "#dce7e4", fog: "#d6e3e1", gnd: "#93917f" },
    sunset: { top: "#3d5590", hor: "#ffc590", fog: "#dbaa8c", gnd: "#6f5c50" },
    night: { top: "#080f1e", hor: "#263044", fog: "#182030", gnd: "#0e1016" }
  };
  map.plantTrees = plantChuncheonTrees;

  return map;
}

/* ---------------- Chuncheon trees: crimson maple, golden ginkgo and white birch ---------------- */
function plantChuncheonTrees() {
  const autumn = new A0();
  f0.trees.forEach(([x, z], i) => {
    const kind = z >= 200 ? (i % 2 ? "ginkgo" : "birch") : (i % 3 === 0 ? "maple" : i % 3 === 1 ? "ginkgo" : "birch");
    if (kind === "maple") chuncheonMaple(autumn, x, z, i + 1);
    else if (kind === "ginkgo") chuncheonGinkgo(autumn, x, z, i + 1);
    else chuncheonBirch(autumn, x, z, i + 1);
    c1(x, z, 0.24);
  });
  x1.add(autumn.mesh());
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

/* ---------------- Chuncheon streetscape builders ---------------- */
function chuncheonFaceQuad(b, p0, p1, p2, p3, nx, ny, nz) {
  const ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2];
  const vx = p3[0] - p0[0], vy = p3[1] - p0[1], vz = p3[2] - p0[2];
  const cx = uy * vz - uz * vy, cy = uz * vx - ux * vz, cz = ux * vy - uy * vx;
  if (cx * nx + cy * ny + cz * nz >= 0) b.quad(p0, p1, p2, p3);
  else b.quad(p0, p3, p2, p1);
}
function chuncheonUpQuad(b, p0, p1, p2, p3) { chuncheonFaceQuad(b, p0, p1, p2, p3, 0, 1, 0); }
function chuncheonDownQuad(b, p0, p1, p2, p3) { chuncheonFaceQuad(b, p0, p1, p2, p3, 0, -1, 0); }

const CHUNCHEON_MAPLE = ["#d8452a", "#e8622f", "#c93524", "#f08a2a"];
const CHUNCHEON_GINKGO = ["#f2c22c", "#f7d648", "#e8b21e", "#ffdf6a"];

function chuncheonMaple(b, x, z, seed) {
  const h = 1.5 + STREET.rnd(x, z, seed) * 0.5;
  b.set("#5c4030", { r: 0.92 }).cyl(x, 0.1 + h * 0.35, z, 0.13, 0.26, h * 0.72, 7);
  const cy = 0.25 + h;
  for (let i = 0; i < 5; i++) {
    const a = i * 1.9 + seed;
    const rr = i === 0 ? 0 : 0.72;
    const r = i === 0 ? 1.15 : 0.78;
    b.set(CHUNCHEON_MAPLE[i % CHUNCHEON_MAPLE.length], { r: 0.86 }).ball(x + Math.cos(a) * rr, cy + (i === 0 ? 0.3 : 0.1 + (i % 2) * 0.28), z + Math.sin(a) * rr, r, r * 0.82, r, 9);
  }
  for (let i = 0; i < 5; i++) {
    const a = STREET.rnd(x + i * 2.3, z, seed + 3) * Math.PI * 2;
    b.set(CHUNCHEON_MAPLE[(i + 1) % 4], { r: 0.84 }).ball(x + Math.cos(a) * 1.15, cy + 0.15 + STREET.rnd(i, seed, 6) * 0.7, z + Math.sin(a) * 1.15, 0.5, 0.4, 0.5, 7);
  }
}

function chuncheonGinkgo(b, x, z, seed) {
  const h = 2.2 + STREET.rnd(x, z, seed) * 0.7;
  b.set("#5f4632", { r: 0.92 }).cyl(x, 0.1 + h * 0.55, z, 0.15, 0.28, h * 1.1, 7);
  const cy = 0.3 + h * 1.35;
  b.set(CHUNCHEON_GINKGO[seed % 4], { r: 0.85 }).ball(x, cy, z, 1.05, 1.45, 1.05, 10)
    .set(CHUNCHEON_GINKGO[(seed + 1) % 4], { r: 0.85 }).ball(x, cy + 1.15, z, 0.72, 1.0, 0.72, 9)
    .set(CHUNCHEON_GINKGO[(seed + 2) % 4], { r: 0.85 }).ball(x + 0.35, cy - 0.75, z - 0.25, 0.66, 0.62, 0.66, 8);
}

function chuncheonBirch(b, x, z, seed) {
  const h = 2.2 + STREET.rnd(x, z, seed) * 0.6;
  for (let i = 0; i < 4; i++) {
    const t = (i + 0.5) / 4;
    b.set(i % 2 ? "#f1efe8" : "#dcdad2", { r: 0.85 }).cyl(x, 0.1 + h * t, z, 0.17 - t * 0.03, 0.2 - t * 0.03, h / 4, 7);
    if (i % 2 === 0) b.set("#3c3e42", { r: 0.8 }).box(x + 0.1, 0.1 + h * t - 0.1, z + 0.14, 0.16, 0.09, 0.06);
  }
  const cy = 0.2 + h * 1.05;
  const leaves = ["#e6cf5a", "#f0dc72", "#d9bf4e"];
  for (let i = 0; i < 4; i++) {
    const a = i * 1.7 + seed;
    const rr = i === 0 ? 0 : 0.5;
    b.set(leaves[i % leaves.length], { r: 0.85 }).ball(x + Math.cos(a) * rr, cy + (i === 0 ? 0.4 : (i % 2) * 0.5), z + Math.sin(a) * rr, i === 0 ? 0.85 : 0.62, i === 0 ? 1.25 : 0.8, i === 0 ? 0.85 : 0.62, 9);
  }
}

function chuncheonDuckBoat(b, x, z, ry, ci, scale) {
  const palettes = [["#f8f5ee", "#f39a2c"], ["#f8f5ee", "#e04b3a"], ["#f7dc6a", "#f39a2c"], ["#f8f5ee", "#3f8fd6"]];
  const [body, beak] = palettes[ci % palettes.length];
  const s = scale;
  b.at(y1(x, 0.05, z, ry, [s, s, s]));
  // pontoon base & tail
  b.set(body, { r: 0.7 }).rbox(0, 0.32, 0, 1.9, 0.55, 3.1, 0.22, 0, 0)
    .set(body, { r: 0.7 }).ball(0, 0.55, 1.5, 0.62, 0.55, 0.6, 10)
    .set(body, { r: 0.7 }).rbox(0, 0.9, -1.5, 0.5, 0.7, 0.5, 0.16, 0, 0);
  // curved neck & head
  b.set(body, { r: 0.65 }).bar([0, 0.55, 1.2], [0, 1.25, 1.35], 0.3, 8)
    .ball(0, 1.55, 1.28, 0.42, 0.4, 0.44, 10);
  b.set(beak, { r: 0.55 }).rbox(0, 1.5, 1.86, 0.3, 0.18, 0.55, 0.06, 0, 0)
    .set("#1c1d20", { r: 0.5 }).ball(-0.2, 1.66, 1.58, 0.06, 0.06, 0.06, 5).ball(0.2, 1.66, 1.58, 0.06, 0.06, 0.06, 5);
  // side wings & seats
  for (const side of [-1, 1]) b.set(body, { r: 0.7 }).rbox(side * 0.98, 0.82, 0.1, 0.28, 0.5, 1.7, 0.14, 0, 0);
  b.set("#2f6f8f", { r: 0.75 }).rbox(0, 0.72, -0.2, 1.4, 0.22, 1.2, 0.06, 0, 0)
    .rbox(0, 0.95, -0.75, 1.4, 0.5, 0.16, 0.06, 0, 0);
  // paddle wheel between the pontoons at the back
  b.set("#c9c2b0", { r: 0.6 }).cyl(0, 0.46, -1.05, 0.42, 0.42, 0.42, 10, 0, 0);
  b.set(beak, { r: 0.6 }).cyl(0, 0.46, -1.05, 0.11, 0.11, 0.5, 8, 0, 0);
  b.at(null);
}

function chuncheonDakgalbiArch(b, arch) {
  const { x, z, tx, tz } = arch;
  const ang = Math.atan2(-tx, -tz);           // face arriving runners
  const nx = -tz, nz = tx;
  b.at(y1(x, 0, z, Math.atan2(tx, tz)));
  // posts & top beam (local x = across the street, local z = along it)
  const half = 5.9;
  for (const sx of [-1, 1]) {
    b.set("#7a3a26", { r: 0.75 }).rbox(sx * (half - 0.1), 2.65, 0, 0.55, 5.3, 0.55, 0.06, 0, 0)
      .set("#4f4a44", { r: 0.9 }).rbox(sx * (half - 0.1), 0.3, 0, 0.95, 0.6, 0.95, 0.06, 0, 0)
      .set("#d9b84a", { r: 0.5 }).rbox(sx * (half - 0.1), 5.42, 0, 0.72, 0.24, 0.72, 0.05, 0, 0);
  }
  b.set("#8d3a20", { r: 0.72 }).rbox(0, 5.42, 0, 12.6, 0.72, 0.6, 0.08, 0, 0)
    .set("#c2462a", { r: 0.68 }).rbox(0, 5.95, 0, 13.2, 0.38, 0.95, 0.1, 0, 0)
    .set("#f2c14e", { r: 0.6 }).box(0, 5.95, 0.5, 13.3, 0.12, 0.08).box(0, 5.95, -0.5, 13.3, 0.12, 0.08);
  // warm lanterns hanging from the beams
  for (const sx of [-4.2, -2.1, 0, 2.1, 4.2]) {
    b.set("#ffb55a", { r: 0.4, e: 2.2 }).ball(sx, 4.95, 0.42, 0.22, 0.26, 0.22, 7);
  }
  b.at(null);
  $1(x1, p1("명동 닭갈비 골목", { w: 1193, h: 220, size: 130, y: 110, bg: "#c2462a", fg: "#fff4d8" }),
    8.4, 1.55, x - nx * 0.32 + tx * 0, 5.42, z - nz * 0.32, ang);
  t2.push([x, z, 14, "#ffbe6e", 0.65]);
  c1(x + nx * half, z + nz * half, 0.34); c1(x - nx * half, z - nz * half, 0.34);
}

function chuncheonLanternString(b, x, z, tx, tz) {
  const nx = -tz, nz = tx, span = 5.85;
  const ax = x + nx * span, az = z + nz * span, bx = x - nx * span, bz = z - nz * span;
  b.set("#5c4a3a", { r: 0.8 });
  b.cyl(ax, 2.7, az, 0.08, 0.11, 5.4, 6).cyl(bx, 2.7, bz, 0.08, 0.11, 5.4, 6);
  c1(ax, az, 0.28); c1(bx, bz, 0.28);
  const pts = [];
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    pts.push([ax + (bx - ax) * t, 5.3 - Math.sin(t * Math.PI) * 0.62, az + (bz - az) * t]);
  }
  b.set("#3d3a34", { r: 0.6 }).tube(pts, 0.03, 4);
  const cols = ["#ff8c4a", "#ffd06a", "#ff5a3c", "#ffb04a"];
  for (let i = 1; i < 10; i++) {
    const t = i / 10;
    const lx = ax + (bx - ax) * t, lz = az + (bz - az) * t;
    const ly = 5.3 - Math.sin(t * Math.PI) * 0.62;
    b.set(cols[i % cols.length], { r: 0.4, e: 2.1 }).ball(lx, ly - 0.34, lz, 0.22, 0.27, 0.22, 7);
  }
  t2.push([x, z, 11, "#ffbf78", 0.5]);
}

function chuncheonMarketArch(b, arch) {
  const { x, z, tx, tz } = arch;
  const ang = Math.atan2(-tx, -tz);
  const nx = -tz, nz = tx, half = 5.85;
  b.at(y1(x, 0, z, Math.atan2(tx, tz)));
  for (const sx of [-1, 1]) {
    b.set("#6d4a2a", { r: 0.8 }).rbox(sx * (half - 0.1), 2.55, 0, 0.6, 5.1, 0.6, 0.06, 0, 0)
      .set("#9a9488", { r: 0.9 }).rbox(sx * (half - 0.1), 0.28, 0, 1.0, 0.56, 1.0, 0.06, 0, 0);
  }
  // wooden beams + a tiled giwa roof cap over the gate
  b.set("#7b5230", { r: 0.78 }).rbox(0, 5.32, 0, 12.8, 0.55, 0.6, 0.08, 0, 0)
    .set("#3f4852", { r: 0.85 }).rbox(0, 5.92, 0, 13.8, 0.34, 2.3, 0.08, 0, 0)
    .set("#5c6570", { r: 0.8 }).rbox(0, 6.18, 0, 13.0, 0.26, 1.5, 0.08, 0, 0)
    .set("#e3ddd0", { r: 0.75 }).box(0, 6.34, 0, 11.6, 0.14, 0.34)
    .set("#3f4852", { r: 0.85 }).box(-6.95, 6.2, 0, 0.4, 0.36, 2.1).box(6.95, 6.2, 0, 0.4, 0.36, 2.1);
  for (const sx of [-4.4, -2.2, 0, 2.2, 4.4]) b.set("#ffc46a", { r: 0.4, e: 2.2 }).ball(sx, 4.86, 0.4, 0.22, 0.27, 0.22, 7);
  b.at(null);
  $1(x1, p1("중앙시장", { w: 1024, h: 200, size: 134, y: 100, bg: "#2c7350", fg: "#fff4d8" }), 6.4, 1.25, x - nx * 0.34, 5.3, z - nz * 0.34, ang);
  t2.push([x, z, 13, "#ffc98a", 0.6]);
  c1(x + nx * half, z + nz * half, 0.34); c1(x - nx * half, z - nz * half, 0.34);
}

function chuncheonTerrace(b, rect, poles) {
  // Named tx0/tz0/tx1/tz1 (not x1) so the global scene group `x1` stays in scope for $1 below.
  const [tx0, tz0, tx1, tz1] = rect;
  const cx = (tx0 + tx1) / 2, cz = (tz0 + tz1) / 2, w = tx1 - tx0, d = tz1 - tz0;
  // wooden deck planks
  const planks = Math.max(3, Math.round(w / 1.1));
  for (let i = 0; i < planks; i++) {
    b.set(i % 3 === 0 ? "#c08a58" : i % 3 === 1 ? "#ab7747" : "#9a673b", { r: 0.85 })
      .box(tx0 + (i + 0.5) * w / planks, 0.2, cz, w / planks - 0.04, 0.12, d);
  }
  // fence on the outer three sides
  b.set("#8a5c34", { r: 0.82 });
  for (const px of [tx0, tx1]) for (const pz of [tz0, tz0 + d / 2, tz1]) b.box(px, 0.62, pz, 0.14, 0.95, 0.14);
  b.box(tx0, 0.95, cz, 0.1, 0.08, d).box(tx1, 0.95, cz, 0.1, 0.08, d).box(cx, 0.95, tz0, w, 0.08, 0.1);
  // string-light poles with warm bulbs strung between them
  const tops = [];
  for (const [px, pz] of poles) {
    b.set("#7b5230", { r: 0.82 }).rbox(px, 2.15, pz, 0.16, 4.1, 0.16, 0.03, 0, 0);
    b.set("#f2c04a", { r: 0.4, e: 2.0 }).ball(px, 4.26, pz, 0.12, 0.12, 0.12, 5);
    c1(px, pz, 0.22);
    tops.push([px, 4.05, pz]);
  }
  for (let i = 1; i < tops.length; i++) {
    const a = tops[i - 1], c = tops[i];
    const pts = [];
    for (let k = 0; k <= 5; k++) {
      const t = k / 5;
      pts.push([a[0] + (c[0] - a[0]) * t, 4.05 - Math.sin(t * Math.PI) * 0.34, a[2] + (c[2] - a[2]) * t]);
    }
    b.set("#4a443c", { r: 0.6 }).tube(pts, 0.022, 4);
    for (let k = 1; k < 5; k++) {
      const t = k / 5;
      b.set(["#ffd27a", "#ffb55a", "#ffe08a"][k % 3], { r: 0.4, e: 2.2 })
        .ball(a[0] + (c[0] - a[0]) * t, 4.02 - Math.sin(t * Math.PI) * 0.34, a[2] + (c[2] - a[2]) * t, 0.11, 0.13, 0.11, 5);
    }
  }
  // two round tables with stools & a small potato-bread cart
  for (const tx of [tx0 + w * 0.28, tx0 + w * 0.66]) {
    b.set("#f2e6cf", { r: 0.75 }).cyl(tx, 0.98, cz + 0.3, 0.55, 0.55, 0.06, 12)
      .set("#7b5a3e", { r: 0.8 }).cyl(tx, 0.62, cz + 0.3, 0.06, 0.08, 0.7, 6);
    for (const o of [-0.72, 0.72]) b.set("#c98a4a", { r: 0.8 }).cyl(tx + o, 0.52, cz + 0.3, 0.2, 0.2, 0.42, 8);
  }
  // small kiosk cart with 감자빵 tray & sign
  const kx = tx0 + w * 0.5, kz = tz0 + 0.55;
  b.set("#b98554", { r: 0.82 }).rbox(kx, 0.85, kz, 2.2, 1.15, 0.9, 0.06, 0, 0)
    .set("#f4e0b0", { r: 0.8 }).box(kx, 1.48, kz, 2.0, 0.1, 0.7)
    .set("#e0a84a", { r: 0.7 });
  for (let i = 0; i < 5; i++) b.ball(kx - 0.8 + (i % 3) * 0.7, 1.6, kz - 0.15 + Math.floor(i / 3) * 0.35, 0.17, 0.14, 0.17, 5);
  b.set("#8a5c34", { r: 0.82 }).cyl(kx - 0.9, 0.42, kz + 0.5, 0.24, 0.24, 0.1, 8, Math.PI / 2).cyl(kx + 0.9, 0.42, kz + 0.5, 0.24, 0.24, 0.1, 8, Math.PI / 2);
  t2.push([cx, cz, 12, "#ffcd88", 0.55]);
  $1(x1, p1("감자빵", { w: 640, h: 180, size: 110, bg: "#b9852c", fg: "#fff7e2" }), 2.6, 0.73, kx, 2.25, kz + 0.5, 0);
}

function chuncheonSkywalk(b) {
  const { x, from, to } = f0.props.skywalk;
  const deckY = 2.5;
  // timber shore boardwalk leading to the pier
  for (let i = 0; i < 9; i++) {
    b.set(i % 2 ? "#c79a63" : "#b98c58", { r: 0.85 }).box(122 + i * 9.6, 0.17, 294.6, 9.4, 0.12, 6.2);
  }
  b.set("#8a6a45", { r: 0.85 });
  for (let i = 0; i <= 9; i++) b.box(121 + i * 9.6, 0.6, 297.5, 0.12, 0.85, 0.12);
  b.set("#d9c49a", { r: 0.7 }).box(165, 1.02, 297.5, 86, 0.07, 0.1);
  // glass-deck pier: side walkways + cyan glass centre panels
  const len = to - from;
  const segs = Math.round(len / 4.4);
  for (let i = 0; i < segs; i++) {
    const zc = from + (i + 0.5) * len / segs;
    b.set("#dfe4e6", { r: 0.5, me: 0.15 }).box(x - 1.85, deckY, zc, 1.25, 0.26, len / segs - 0.06).box(x + 1.85, deckY, zc, 1.25, 0.26, len / segs - 0.06);
    b.set("#a9e2ec", { r: 0.12, me: 0.25, e: 0.1 }).box(x, deckY - 0.02, zc, 2.45, 0.14, len / segs - 0.14);
  }
  // white steel edge beams, railings & glass balustrade
  b.set("#eef2f4", { r: 0.45, me: 0.2 });
  for (const sx of [-1, 1]) {
    b.box(x + sx * 2.55, deckY - 0.02, (from + to) / 2, 0.2, 0.5, len);
    b.box(x + sx * 2.55, deckY + 1.18, (from + to) / 2, 0.1, 0.09, len);
    b.box(x + sx * 2.5, deckY + 0.72, (from + to) / 2, 0.06, 0.78, len);
  }
  for (let z = from; z <= to + 0.01; z += 3.7) {
    for (const sx of [-1, 1]) b.rbox(x + sx * 2.55, deckY + 0.62, z, 0.12, 1.2, 0.12, 0.02, 0, 0);
    b.set("#cfd6da", { r: 0.5, me: 0.3 }).rbox(x, deckY - 0.45, z, 5.4, 0.3, 0.5, 0.05, 0, 0);
  }
  // pier piles into the lake
  b.set("#9aa5ab", { r: 0.6, me: 0.2 });
  for (let z = from + 2; z <= to + 0.01; z += 7.4) for (const sx of [-2.2, 2.2]) b.cyl(x + sx, deckY - 1.8, z, 0.22, 0.26, 3.4, 7);
  // circular viewing platform at the end (octagon built from boxes)
  const pz = to + 2.6;
  b.set("#dfe4e6", { r: 0.5, me: 0.15 }).cyl(x, deckY, pz, 6.4, 6.4, 0.26, 16);
  b.set("#a9e2ec", { r: 0.12, me: 0.25, e: 0.1 }).cyl(x, deckY + 0.05, pz, 4.2, 4.2, 0.14, 16);
  b.set("#eef2f4", { r: 0.45, me: 0.2 });
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2, px = x + Math.cos(a) * 6.35, pzz = pz + Math.sin(a) * 6.35;
    b.rbox(px, deckY + 0.62, pzz, 0.16, 1.2, 0.16, 0.03, 0, 0);
    if (i % 2 === 0) b.set("#e6f3f5", { r: 0.3, me: 0.1 }).rbox(px, deckY + 0.72, pzz, 0.06, 0.78, 1.9, 0.02, -a, 0).set("#eef2f4", { r: 0.45, me: 0.2 });
  }
  b.set("#eef2f4", { r: 0.45, me: 0.2 }).cyl(x, deckY + 1.2, pz, 6.38, 6.38, 0.09, 16);
  // two white cable-stayed masts with stay cables
  for (const mz of [from + 12, to - 8]) {
    for (const sx of [-1, 1]) {
      b.set("#f2f5f6", { r: 0.4, me: 0.2 }).rbox(x + sx * 2.8, deckY + 5.4, mz, 0.34, 10.8, 0.34, 0.06, 0, 0);
      b.set("#cfd6da", { r: 0.4, me: 0.4 });
      for (const dz of [-3.5, 3.5]) b.bar([x + sx * 2.8, deckY + 10.4, mz], [x + sx * 2.5, deckY + 1.1, mz + dz], 0.05, 4);
    }
    b.set("#f2f5f6", { r: 0.4, me: 0.2 }).box(x, deckY + 9.8, mz, 5.9, 0.3, 0.3);
  }
  // entrance portal + sign on the shore side, facing the promenade
  b.set("#7b5230", { r: 0.8 });
  for (const sx of [-1, 1]) b.rbox(x + sx * 3.1, 3.05, from - 0.3, 0.34, 5.9, 0.34, 0.05, 0, 0);
  b.set("#3f4852", { r: 0.8 }).rbox(x, 6.05, from - 0.3, 7.6, 0.4, 1.0, 0.08, 0, 0);
  $1(x1, p1("소양강 스카이워크", { w: 1024, h: 170, size: 116, bg: "#1e6f8c", fg: "#f4fcff" }), 6.6, 1.1, x, 5.55, from - 0.78, Math.PI);
  t2.push([x, from + 2, 14, "#cfefff", 0.5]);
}

function chuncheonSoyangBridge(b) {
  // Destructure with bx0/bx1: naming the bridge end `x1` would shadow the global scene group `x1`
  // that $1(group, ...) below must add the name board to (caused "n.add is not a function").
  const { z, x0: bx0, x1: bx1 } = f0.props.bridge;
  const deckY = 6.2, apexY = 32, mid = (bx0 + bx1) / 2, span = (bx1 - bx0);
  // deck & road surface
  b.set("#e3e7ea", { r: 0.55, me: 0.1 }).box(mid, deckY, z, span, 1.0, 10.5);
  b.set("#4c545c", { r: 0.62 }).box(mid, deckY + 0.56, z, span, 0.14, 8.2);
  b.set("#f2c94c", { r: 0.4, e: 1.4 });
  for (let x = bx0 + 6; x <= bx1 - 6; x += 12) b.box(x, deckY + 0.38, z - 4.9, 1.6, 0.16, 0.16).box(x, deckY + 0.38, z + 4.9, 1.6, 0.16, 0.16);
  // piers into the lake
  for (const px of [bx0 + 30, mid, bx1 - 30]) {
    b.set("#c9cfd3", { r: 0.7, me: 0.1 }).rbox(px, 1.8, z, 3.4, 7.2, 7.4, 0.1, 0, 0);
    b.set("#cfd5d8", { r: 0.7 }).rbox(px, deckY - 1.2, z, 4.4, 0.9, 8.8, 0.1, 0, 0);
  }
  // twin red arches with cross struts and hangers
  const archY = x => deckY + 0.6 + (apexY - deckY - 0.6) * (1 - Math.pow((x - mid) / (span / 2), 2));
  for (const dz of [-4.7, 4.7]) {
    const arch = [];
    for (let i = 0; i <= 14; i++) {
      const x = bx0 + span * i / 14;
      arch.push([x, archY(x), z + dz]);
    }
    b.set("#d6372f", { r: 0.5 }).tube(arch, 0.5, 6);
    for (let i = 1; i < 14; i++) {
      const x = bx0 + span * i / 14;
      if (i % 2 === 0) continue;
      b.set("#c9d2d8", { r: 0.4, me: 0.3 }).bar([x, deckY + 0.5, z + dz], [x, archY(x), z + dz], 0.1, 4);
    }
  }
  for (let i = 1; i < 14; i += 2) {
    const x = bx0 + span * i / 14;
    b.set("#c9352f", { r: 0.5 }).bar([x, archY(x), z - 4.7], [x, archY(x), z + 4.7], 0.16, 5);
  }
  // name board fixed on the arch crown facing the shore
  $1(x1, p1("소양2교", { w: 640, h: 160, size: 112, bg: "#b32b25", fg: "#fff6e2" }), 6.4, 1.6, mid, apexY + 1.4, z - 5.3, Math.PI);
}

function buildChuncheonLandmarks() {
  const props = f0.props;

  // Lake Uiam waves at the far shore behind the station.
  const lake = new A0();
  const lakeColors = ["#2b7fb8", "#3a97cc", "#79bfe0", "#e9f8fb"];
  for (const [x, z, size] of [[-300, 310, 4], [-185, 328, 5], [-70, 316, 4], [76, 326, 5], [140, 314, 4], [250, 306, 4], [318, 316, 5]]) {
    for (let row = 0; row < 3; row++) {
      lake.set(lakeColors[row % lakeColors.length], { r: 0.35, me: 0.1 }).rbox(x + row * 2.4, 0.18 + row * 0.02, z, 1.7, 0.16, size, 0.4, 0, 0);
    }
  }
  x1.add(lake.mesh());

  // 소양2교 red arch bridge across 의암호.
  const bridge = new A0();
  chuncheonSoyangBridge(bridge);
  x1.add(bridge.mesh());

  // 소양강 스카이워크 glass-deck pier + shore boardwalk.
  const skywalk = new A0();
  chuncheonSkywalk(skywalk);
  x1.add(skywalk.mesh());

  // 오리배 duck & swan pedal boats.
  const boats = new A0();
  for (const [x, z, ry, ci, sc] of props.duckBoats) chuncheonDuckBoat(boats, x, z, ry, ci, sc);
  x1.add(boats.mesh());

  // Lakeside maple trees in warm autumn colours (original accent) + the planted maple/ginkgo/birch avenue.
  const maple = new A0();
  for (const [x, z, leaf] of [[-52, 258, "#e2612f"], [126, 270, "#f08a2a"], [-58, 162, "#d94a2a"], [156, 282, "#e8782c"]]) {
    maple.set("#7a563a", { r: 0.9 }).cyl(x, 1.3, z, 0.14, 0.22, 2.6, 8)
      .set(leaf, { r: 0.82 }).ball(x, 3.3, z, 1.5, 1.2, 1.5, 12)
      .set("#f4b23c", { r: 0.8 }).ball(x - 0.7, 3.0, z + 0.5, 0.8, 0.6, 0.8, 10).ball(x + 0.75, 3.5, z - 0.4, 0.75, 0.6, 0.75, 10);
    c1(x, z, 0.3);
  }
  x1.add(maple.mesh());

  // 명동 닭갈비 골목 welcome arch & lantern strings.
  const archB = new A0();
  if (props.dakgalbiArch) chuncheonDakgalbiArch(archB, props.dakgalbiArch);
  x1.add(archB.mesh());
  const lanterns = new A0();
  for (const [x, z, tx, tz] of props.lanternStrings) chuncheonLanternString(lanterns, x, z, tx, tz);
  x1.add(lanterns.mesh());

  // 감자빵 카페 terrace with string lights.
  if (props.terrace) {
    const terrace = new A0();
    chuncheonTerrace(terrace, props.terrace, props.terracePoles);
    x1.add(terrace.mesh());
  }

  // 중앙시장 entrance arch.
  const archM = new A0();
  if (props.marketArch) chuncheonMarketArch(archM, props.marketArch);
  x1.add(archM.mesh());

  // The three shops dressed in Chuncheon materials: brick dakgalbi house, wooden 감자빵 cabin, giwa-roofed market hall.
  const shopBuilders = {
    chuncheonDakgalbi: (b, { x, z, accent, roof, wall }) => {
      // brick walls + timber trim + charcoal chimney
      b.set("#a85a44", { r: 0.88 }).rbox(x, 2.6, z, 22, 4.4, 13, 0.14, 0, 0)
        .set("#f4e6cf", { r: 0.82 }).rbox(x, 0.55, z, 22.2, 1.1, 13.2, 0.08, 0, 0)
        .set("#6d4a2a", { r: 0.8 }).rbox(x, 4.9, z, 22.6, 0.3, 13.6, 0.08, 0, 0);
      for (let i = 0; i < 20; i++) {
        const xa = x - 10 + i, xb = xa + 1;
        b.set(i % 2 ? "#c2462a" : "#f2c14e", { r: 0.72 });
        chuncheonUpQuad(b, [xa, 3.42, z + 6.7], [xb, 3.42, z + 6.7], [xb, 2.98, z + 8.3], [xa, 2.98, z + 8.3]);
      }
      // slate roof + chimney
      const eaveY = 4.98, ridgeY = 6.5, ov = 0.7;
      for (let i = 0; i < 10; i++) {
        const xa = x - 11 - ov + (22 + ov * 2) * i / 10, xb = x - 11 - ov + (22 + ov * 2) * (i + 1) / 10;
        b.set(i % 2 ? "#4f5762" : "#5c6570", { r: 0.8 });
        chuncheonUpQuad(b, [xa, eaveY, z + 6.5 + ov], [xb, eaveY, z + 6.5 + ov], [xb, ridgeY, z], [xa, ridgeY, z]);
        chuncheonUpQuad(b, [xa, eaveY, z - 6.5 - ov], [xb, eaveY, z - 6.5 - ov], [xb, ridgeY, z], [xa, ridgeY, z]);
      }
      b.set("#e3ddd0", { r: 0.75 }).box(x, ridgeY + 0.1, z, 23.4, 0.2, 0.44);
      b.set("#4a4e52", { r: 0.85 }).rbox(x - 7.4, 6.9, z - 2.2, 1.1, 2.6, 1.1, 0.06, 0, 0)
        .set("#2f3238", { r: 0.9 }).rbox(x - 7.4, 8.2, z - 2.2, 1.3, 0.28, 1.3, 0.06, 0, 0);
      // big round grill pan on a side stand by the door
      b.set("#3a3d42", { r: 0.55, me: 0.4 }).cyl(x + 5.8, 1.15, z + 8.4, 0.85, 0.35, 0.3, 14)
        .set("#7a3a26", { r: 0.8 }).cyl(x + 5.8, 0.6, z + 8.4, 0.22, 0.3, 1.1, 8)
        .set("#e07a3a", { r: 0.7 }).cyl(x + 5.8, 1.33, z + 8.4, 0.7, 0.7, 0.08, 14);
    },
    chuncheonCafe: (b, { x, z, accent, roof, wall }) => {
      // cosy wooden cabin: vertical plank walls, cream trim, warm windows, slate gable roof
      b.set("#9a6b42", { r: 0.86 }).rbox(x, 2.55, z, 22, 4.3, 13, 0.14, 0, 0)
        .set("#f2e4c8", { r: 0.82 }).rbox(x, 0.5, z, 22.2, 1.0, 13.2, 0.08, 0, 0)
        .set("#e8dcc0", { r: 0.8 }).rbox(x, 4.82, z, 22.6, 0.28, 13.6, 0.08, 0, 0);
      for (let i = 0; i < 14; i++) {
        b.set(i % 2 ? "#8a5c36" : "#a4714a", { r: 0.88 }).box(x - 10.1 + i * 1.5, 2.6, z + 6.56, 0.22, 3.9, 0.1);
        b.box(x - 10.1 + i * 1.5, 2.6, z - 6.56, 0.22, 3.9, 0.1);
      }
      // warm lit windows
      b.set("#ffd98a", { r: 0.4, e: 1.3 });
      for (const ox of [-7, -2.4, 2.4, 7]) b.box(x + ox, 2.15, z + 6.62, 2.6, 1.6, 0.06);
      b.set("#6b4526", { r: 0.8 });
      for (const ox of [-7, -2.4, 2.4, 7]) {
        b.box(x + ox, 2.15, z + 6.66, 0.1, 1.7, 0.06).box(x + ox - 1.3, 2.15, z + 6.66, 0.1, 1.7, 0.06).box(x + ox + 1.3, 2.15, z + 6.66, 0.1, 1.7, 0.06);
      }
      const eaveY = 4.96, ridgeY = 6.9, ov = 0.75;
      for (let i = 0; i < 10; i++) {
        const xa = x - 11 - ov + (22 + ov * 2) * i / 10, xb = x - 11 - ov + (22 + ov * 2) * (i + 1) / 10;
        b.set(i % 2 ? "#5c6570" : "#4f5762", { r: 0.8 });
        chuncheonUpQuad(b, [xa, eaveY, z + 6.5 + ov], [xb, eaveY, z + 6.5 + ov], [xb, ridgeY, z], [xa, ridgeY, z]);
        chuncheonUpQuad(b, [xa, eaveY, z - 6.5 - ov], [xb, eaveY, z - 6.5 - ov], [xb, ridgeY, z], [xa, ridgeY, z]);
      }
      b.set("#e3ddd0", { r: 0.75 }).box(x, ridgeY + 0.1, z, 23.6, 0.2, 0.44);
      // awning
      for (let i = 0; i < 20; i++) {
        const xa = x - 10 + i, xb = xa + 1;
        b.set(i % 2 ? "#b9852c" : "#f7edd6", { r: 0.72 });
        chuncheonUpQuad(b, [xa, 3.45, z + 6.7], [xb, 3.45, z + 6.7], [xb, 2.98, z + 8.3], [xa, 2.98, z + 8.3]);
      }
    },
    chuncheonMarket: (b, { x, z, accent, roof, wall }) => {
      // traditional market hall: pale walls, timber posts, tiled giwa eaves and hanging lanterns
      b.set("#efe6d2", { r: 0.86 }).rbox(x, 2.55, z, 22, 4.3, 13, 0.14, 0, 0)
        .set("#8a8f92", { r: 0.85 }).rbox(x, 0.4, z, 22.2, 0.8, 13.2, 0.08, 0, 0);
      for (const ox of [-10.4, -6.9, -3.4, 0, 3.4, 6.9, 10.4]) b.set("#6d4a2a", { r: 0.82 }).rbox(x + ox, 2.55, z + 6.58, 0.42, 4.2, 0.42, 0.05, 0, 0);
      // tiled eave canopy over the front
      b.set("#4a535e", { r: 0.82 }).rbox(x, 4.78, z + 7.55, 23.4, 0.3, 2.5, 0.08, 0, 0)
        .set("#5c6570", { r: 0.8 }).rbox(x, 5.02, z + 7.4, 23.0, 0.24, 2.0, 0.08, 0, 0)
        .set("#e3ddd0", { r: 0.75 }).box(x, 5.16, z + 8.72, 23.5, 0.14, 0.3);
      // upper giwa roof
      const eaveY = 5.1, ridgeY = 7.1, ov = 0.6;
      for (let i = 0; i < 10; i++) {
        const xa = x - 11 - ov + (22 + ov * 2) * i / 10, xb = x - 11 - ov + (22 + ov * 2) * (i + 1) / 10;
        b.set(i % 2 ? "#3f4852" : "#4f5762", { r: 0.82 });
        chuncheonUpQuad(b, [xa, eaveY, z - 6.5 - ov], [xb, eaveY, z - 6.5 - ov], [xb, ridgeY, z], [xa, ridgeY, z]);
      }
      b.set("#e3ddd0", { r: 0.75 }).box(x, ridgeY + 0.1, z, 23.2, 0.2, 0.44);
      // glowing lanterns hung along the eave
      for (const ox of [-9, -6, -3, 3, 6, 9]) {
        b.set("#ffc06a", { r: 0.4, e: 2.2 }).ball(x + ox, 4.2, z + 8.2, 0.24, 0.3, 0.24, 7);
        b.set("#3d3a34", { r: 0.6 }).bar([x + ox, 4.62, z + 8.2], [x + ox, 4.48, z + 8.2], 0.02, 4);
      }
      // produce crates by the posts
      for (const [ox, col] of [[-8.5, "#e07a3a"], [-7.2, "#4fa877"], [7.6, "#c94a3a"], [8.8, "#e8b25a"]]) {
        b.set("#b98554", { r: 0.85 }).rbox(x + ox, 0.45, z + 7.6, 1.05, 0.72, 0.85, 0.04, 0, 0)
          .set(col, { r: 0.7 }).rbox(x + ox, 0.88, z + 7.6, 0.9, 0.2, 0.7, 0.04, 0, 0);
      }
    }
  };
  for (const shop of CHUNCHEON_SHOPS) {
    const { key, x, z, accent, stalls } = shop;
    const building = new A0();
    shopBuilders[key](building, shop);
    building.set("#574b41", { r: 0.75 }).box(x, 1.55, z + 6.53, 5.2, 2.8, 0.18)
      .set("#9fc4c9", { r: 0.35, me: 0.15 });
    for (const offset of [-7, 7]) building.box(x + offset, 1.95, z + 6.54, 5.2, 1.85, 0.15);
    x1.add(building.mesh());
    $1(x1, p1(h3[key].n, { w: 1193, h: 260, size: 104, y: 96, sub: stalls, sy: 212, ss: 46, bg: accent, fg: "#fff9e5" }), 10, 2.18, x, 4.48, z + 6.65);
    const edges = [[x - 11, z - 6.5], [x + 11, z - 6.5], [x + 11, z + 6.5], [x - 11, z + 6.5]];
    edges.forEach(([ax, az], i) => p4(ax, az, ...edges[(i + 1) % edges.length]));
  }
  // shop rooftop name boards (warm wood & neon glow)
  const roofBoards = [
    ["chuncheonDakgalbi", "명동 닭갈비", "#b33f22"], ["chuncheonCafe", "감자빵 카페", "#a8792a"], ["chuncheonMarket", "중앙시장", "#2c7350"]
  ];
  for (const [key, text, bg] of roofBoards) {
    const shop = CHUNCHEON_SHOPS.find(s => s.key === key);
    const board = new A0();
    board.set("#3a3530", { r: 0.6 }).rbox(shop.x, 7.55, shop.z + 4.6, 10.6, 1.7, 0.32, 0.05, 0, 0);
    board.set(bg, { r: 0.35, e: 1.1 });
    for (const s of [-1, 1]) board.box(shop.x + s * 5.35, 7.55, shop.z + 4.6, 0.08, 1.75, 0.4).box(shop.x, 7.55 + s * 0.88, shop.z + 4.6, 10.7, 0.07, 0.4);
    for (const px of [-4.0, 4.0]) board.set("#5c4a3a", { r: 0.8 }).box(shop.x + px, 6.45, shop.z + 4.6, 0.14, 0.9, 0.14);
    x1.add(board.mesh());
    $1(x1, p1(text, { w: 1024, h: 170, size: 112, bg, fg: "#fff6e0" }), 10.0, 1.55, shop.x, 7.55, shop.z + 4.8);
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
  stationEdges.forEach(([ax, az], i) => p4(ax, az, ...stationEdges[(i + 1) % stationEdges.length]));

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
    panel.position.set(baseX, 1.68, -1.52);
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

  // 10) Giwa-roofed town blocks: dark tiled gable roofs & white ridge trim over the low-rise blocks,
  //     flat parapet roofs with water tanks for the taller ones.
  const roofs = new A0();
  for (const bld of f0.blds) {
    const p = bld.p;
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (let i = 0; i < p.length; i += 2) {
      minX = Math.min(minX, p[i] / 10); maxX = Math.max(maxX, p[i] / 10);
      minZ = Math.min(minZ, p[i + 1] / 10); maxZ = Math.max(maxZ, p[i + 1] / 10);
    }
    const cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2;
    const w = maxX - minX, d = maxZ - minZ;
    const top = 4.2 + (bld.f - 1) * 3.3 + 1.0;
    // wood trim base ring
    roofs.set("#7b5230", { r: 0.85 });
    roofs.box(cx, 0.5, minZ - 0.07, w + 0.26, 1.0, 0.18).box(cx, 0.5, maxZ + 0.07, w + 0.26, 1.0, 0.18)
      .box(minX - 0.07, 0.5, cz, 0.18, 1.0, d + 0.26).box(maxX + 0.07, 0.5, cz, 0.18, 1.0, d + 0.26);
    if (bld.f <= 2) {
      const ov = 0.68, ridgeY = top + 1.95, eaveY = top + 0.02;
      const alongX = w >= d;
      const strips = Math.max(2, Math.round((alongX ? w : d) / 2.4));
      for (let i = 0; i < strips; i++) {
        roofs.set(i % 2 ? "#4f5762" : "#5c6570", { r: 0.82 });
        if (alongX) {
          const xa = minX - ov + (w + ov * 2) * i / strips, xb = minX - ov + (w + ov * 2) * (i + 1) / strips;
          chuncheonUpQuad(roofs, [xa, eaveY, minZ - ov], [xb, eaveY, minZ - ov], [xb, ridgeY, cz], [xa, ridgeY, cz]);
          chuncheonUpQuad(roofs, [xa, eaveY, maxZ + ov], [xb, eaveY, maxZ + ov], [xb, ridgeY, cz], [xa, ridgeY, cz]);
        } else {
          const za = minZ - ov + (d + ov * 2) * i / strips, zb = minZ - ov + (d + ov * 2) * (i + 1) / strips;
          chuncheonUpQuad(roofs, [minX - ov, eaveY, za], [minX - ov, eaveY, zb], [cx, ridgeY, zb], [cx, ridgeY, za]);
          chuncheonUpQuad(roofs, [maxX + ov, eaveY, za], [maxX + ov, eaveY, zb], [cx, ridgeY, zb], [cx, ridgeY, za]);
        }
      }
      roofs.set("#e3ddd0", { r: 0.78 });
      if (alongX) roofs.box(cx, ridgeY + 0.08, cz, w + ov * 2, 0.22, 0.48);
      else roofs.box(cx, ridgeY + 0.08, cz, 0.48, 0.22, d + ov * 2);
    } else {
      roofs.set("#5c6570", { r: 0.82 }).box(cx, top + 0.42, cz, w - 0.4, 0.14, d - 0.4);
      roofs.set("#dcd6c8", { r: 0.85 });
      roofs.box(cx, top + 0.9, minZ + 0.12, w + 0.1, 0.5, 0.24).box(cx, top + 0.9, maxZ - 0.12, w + 0.1, 0.5, 0.24)
        .box(minX + 0.12, top + 0.9, cz, 0.24, 0.5, d + 0.1).box(maxX - 0.12, top + 0.9, cz, 0.24, 0.5, d + 0.1);
      if (bld.s % 3 === 0) {
        roofs.set("#8a5a40", { r: 0.75 }).cyl(cx + w * 0.22, top + 1.25, cz - d * 0.18, 0.6, 0.6, 1.1, 10)
          .set("#cfd4d6", { r: 0.5, me: 0.3 }).cyl(cx + w * 0.22, top + 1.86, cz - d * 0.18, 0.66, 0.66, 0.14, 10);
      }
    }
  }
  x1.add(roofs.mesh());

  // Re-bake the street lightmap with the new lantern glow & string-light bulbs.
  wd();
}

installChuncheonMap();
