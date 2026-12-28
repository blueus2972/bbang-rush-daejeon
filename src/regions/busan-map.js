/* Built harbor, market and beach district around Busan's five configured running routes, dressed as Busan:
   pastel hillside terraces (감천문화마을), a distant 광안대교 suspension bridge and 부산타워, arcade-covered
   남포동/국제시장 streets with neon signboards and 포차 tents, BIFF 광장 bunting, and the 해운대 sand beach. */
const BUSAN_SHOPS = [
  { key: "busanEomuk", x: -240, z: 185, accent: "#1b6fa8", roof: "#235f8c", wall: "#f8ebd5", stalls: "바다 향 가득한 수제 어묵" },
  { key: "busanMarket", x: -135, z: -60, accent: "#bc4b33", roof: "#8d3a2b", wall: "#f6e0c8", stalls: "국제시장과 깡통시장 먹거리" },
  { key: "busanHotteok", x: 45, z: -72, accent: "#d3742d", roof: "#a55324", wall: "#f9ead0", stalls: "씨앗호떡과 슈크림 붕어빵" },
  { key: "busanCafe", x: 235, z: 185, accent: "#1d6c91", roof: "#164d6d", wall: "#e4f1f4", stalls: "해운대 바다를 닮은 디저트" }
];
const BUSAN_PASTEL = ["#f28f79", "#8fd9bf", "#f7d774", "#8cc6ea", "#f8ecd3", "#c9b4e6", "#f3abc0"];

function busanDistrict() {
  const digitize = points => points.flatMap(([x, z]) => [Math.round(x * 10), Math.round(z * 10)]);
  const rect = (left, top, right, bottom) => [[left, top], [right, top], [right, bottom], [left, bottom]];
  const polygon = (...bounds) => digitize(rect(...bounds));
  const routes = Object.values(BUSAN_REGION.legs).map(leg => leg.p);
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
    plaza: [[polygon(-40, 234, 46, waterline)]],
    grass: [[polygon(-64, 256, -42, 286)], [polygon(48, 262, 82, 290)], [polygon(252, 150, 282, 174)]],
    water: [[polygon(-550, waterline, 550, 470)]],
    bed: [],
    void: [],
    white: [],
    yellow: roadCenters.map(z => digitize([[-365, z], [365, z]])),
    zebra: crossings.map(([x, z], index) => [x, z, 0, 1, 7, 12, index, 1]),
    junc: crossings,
    lamps: [[-12, 250, 1, 0], [16, 246, -1, 0]],
    trees: [[-30, 256], [-20, 264], [30, 252]],
    lanes: roadCenters.flatMap(z => [
      { p: digitize([[-365, z + 3], [365, z + 3]]) },
      { p: digitize([[365, z - 3], [-365, z - 3]]) }
    ]),
    names: [],
    blds: [],
    ax: [1, 0],
    pedestrianCapacity: [56, 86, 140],
    sites: Object.fromEntries([
      ...BUSAN_SHOPS.map(({ key, x, z }) => [key, rect(x - 11, z - 7, x + 11, z + 7).flat()]),
      ["harbor", rect(-29, 262, 29, 292).flat()]
    ])
  };

  const pathNames = [
    ["부산항 북길", "영도 바닷길", "Harbor Road"],
    ["영도 대교길", "원도심 시장길", "Yeongdo Road"],
    ["남포 먹자길", "씨앗호떡 골목", "BIFF Street"],
    ["광안 바닷길", "해운대 해변길", "Haeundae Road"],
    ["동백섬길", "KTX 부산역길", "Station Road"]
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

  // Footprints respect the walking corridors, roads, shops, station plaza and Haeundae beach.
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
      if (BUSAN_SHOPS.some(shop => Math.abs(cx - shop.x) < 27 && Math.abs(cz - shop.z) < 23)) continue;
      if (cz > 238 && Math.abs(cx) < 47) continue;
      if (cx > 242 && cz > 150) continue;
      if (cx < -205 && cz > 150) continue;
      if (cx < -246 && cz < -292) continue;      // 감천문화마을 pastel hillside
      if (cx > 183 && cz > 226) continue;        // 해운대 sand beach & boardwalk
      const floors = 1 + (lot % 9 < 4 ? 0 : lot % 4);
      map.blds.push({
        p: polygon(cx - width / 2, cz - depth / 2, cx + width / 2, cz + depth / 2),
        f: floors,
        s: (lot * 2153 + 1999) % 65536,
        e: [1, 0, 0, 0, 1, 0, 0, 0]
      });
    }
  }

  /* ---------------- Busan streetscape props (engine-free, verified by tests) ---------------- */
  const plan = STREET.planner({
    legs: BUSAN_REGION.legs, roadCenters, blds: map.blds, sites: map.sites, junc: crossings,
    waterline, bounds: map.b, plaza: map.plaza, grass: map.grass, lamps: map.lamps, trees: map.trees
  });
  const props = {
    tents: [], neon: [], bunting: [], gamcheon: [], beachParasols: [], beachPalms: [], banners: [],
    arcade: { leg: 14, from: 16, to: 136 }
  };

  // 1) 감천문화마을: pastel terraced houses climbing the north-west hillside.
  for (let row = 0; row < 5; row++) {
    const z = -374 + row * 15.5;
    const baseY = 20 - row * 3.9;
    for (let col = 0; col < 8; col++) {
      const x = -340 + col * 11.6 + (STREET.rnd(col * 3.1, row, 1) - 0.5) * 2;
      if (STREET.rnd(x, z, row) < 0.16) continue;
      const w = 6.2 + STREET.rnd(x, z, 2) * 1.8, d = 6.0 + STREET.rnd(z, x, 3) * 1.6;
      const h = 4.2 + STREET.rnd(x, z, 4) * 2.2;
      props.gamcheon.push([x, baseY, z, w, h, d, Math.floor(STREET.rnd(z, x, 5) * 7)]);
    }
  }

  // 2) 포차 (pojangmacha) tents along the market & harbour streets.
  for (const key of [12, 13, 14, 15, 16]) {
    const pts = BUSAN_REGION.legs[key].p;
    const len = plan.polylineLen(pts);
    for (const side of [1, -1]) {
      let next = 16 + (STREET.rnd(key, side, 4) * 12);
      while (next < len - 12 && props.tents.length < 24) {
        const s = next;
        next += 44 + STREET.rnd(s, key, 6) * 22;
        const p = plan.pointAt(pts, s);
        const off = 9.6;
        const x = p.x + p.nx * side * off, z = p.z + p.nz * side * off;
        if (!plan.free(x, z, { minPath: 7.8, sitePad: 2.2, bldPad: 1.6, roadPad: 8.2 })) continue;
        if (props.tents.some(t => Math.hypot(t[0] - x, t[1] - z) < 9)) continue;
        if (props.bunting.some(t => Math.hypot(t[0] - x, t[1] - z) < 3)) continue;
        props.tents.push([x, z, Math.atan2(side * p.tz, -side * p.tx), Math.floor(STREET.rnd(x, z, 8) * 4)]);
      }
    }
  }

  // 3) Neon vertical board signs on poles along the market streets (남포동·국제시장·깡통시장·BIFF).
  const neonTexts = ["남포동", "국제시장", "깡통시장", "BIFF", "어묵", "씨앗호떡", "부산"];
  let neonIdx = 0;
  for (const key of [13, 14, 15]) {
    const pts = BUSAN_REGION.legs[key].p;
    const len = plan.polylineLen(pts);
    for (const side of [1, -1]) {
      let next = 18 + STREET.rnd(key, side, 2) * 10;
      while (next < len - 10) {
        const s = next;
        next += 30 + STREET.rnd(s, side, 5) * 12;
        const p = plan.pointAt(pts, s);
        const x = p.x + p.nx * side * 6.9, z = p.z + p.nz * side * 6.9;
        if (!plan.free(x, z, { minPath: 6.5, sitePad: 1.0, bldPad: 1.0, roadPad: 7.4 })) continue;
        if (neonIdx >= neonTexts.length) break;
        props.neon.push([x, z, Math.atan2(-p.tx, -p.tz), neonIdx]);
        neonIdx++;
      }
    }
  }
  neonIdx = 0;
  for (const key of [13, 14, 15]) {
    const pts = BUSAN_REGION.legs[key].p;
    const len = plan.polylineLen(pts);
    for (const s of [Math.round(len * 0.35), Math.round(len * 0.78)]) {
      const x0 = plan.pointAt(pts, s);
      for (const side of [1, -1]) {
        if (neonIdx >= neonTexts.length) break;
        const x = x0.x + x0.nx * side * 6.9, z = x0.z + x0.nz * side * 6.9;
        if (!plan.free(x, z, { minPath: 6.5, sitePad: 1.0, bldPad: 1.0, roadPad: 7.4 })) continue;
        if (props.neon.some(n => Math.hypot(n[0] - x, n[1] - z) < 6)) continue;
        props.neon.push([x, z, Math.atan2(-x0.tx, -x0.tz), neonIdx]);
        neonIdx++;
      }
    }
  }

  // 4) BIFF 광장 festive bunting strung across the 씨앗호떡 street & harbour plaza.
  for (const [key, s] of [[14, 150], [14, 168], [15, 20], [15, 44], [15, 96], [16, 140], [16, 176], [12, 60]]) {
    const pts = BUSAN_REGION.legs[key].p;
    if (s > plan.polylineLen(pts) - 6) continue;
    const p = plan.pointAt(pts, s);
    const ax = p.x + p.nx * 5.85, az = p.z + p.nz * 5.85, bx = p.x - p.nx * 5.85, bz = p.z - p.nz * 5.85;
    if (plan.distToPath(ax, az) < 5.15 || plan.distToPath(bx, bz) < 5.15) continue;
    props.bunting.push([p.x, p.z, p.tx, p.tz]);
  }

  // 5) BIFF 광장 banner poles flanking the hotteok square.
  for (const shop of [BUSAN_SHOPS[2]]) {
    const spots = [];
    for (const dz of [6.4, 7.2, 8.6, 9.8, 11.2, 12.6]) for (let dx = -26; dx <= 26; dx += 1) {
      const x = shop.x + dx, z = shop.z + dz;
      if (plan.free(x, z, { minPath: 6.9, sitePad: 0.5, plazaPad: 0.4, bldPad: 0.9 })) spots.push([x, z, dx, dz]);
    }
    // flanks of the 씨앗호떡 street: prefer the spots at the two ends of the open band in front of the shop
    const left = spots.filter(s => s[2] <= -6).sort((a, b) => a[2] - b[2])[0];
    const right = spots.filter(s => s[2] >= 6).sort((a, b) => b[2] - a[2])[0];
    for (const s of [left, right]) if (s) props.banners.push([s[0], s[1], Math.atan2(shop.x - s[0], shop.z - s[1])]);
    if (!left && !right && spots.length) props.banners.push([spots[0][0], spots[0][1], Math.atan2(shop.x - spots[0][0], shop.z - spots[0][1])]);
  }

  // 6) Haeundae beach: parasols & palms scattered on the sand strip (x 190..356, z 240..295).
  const parasolColors = ["#e25b4b", "#f0b33c", "#2f85c4", "#f07f9b", "#4fb77f", "#f7f1e3", "#9b6ad6"];
  for (let i = 0; i < 16; i++) {
    const x = 196 + (i % 8) * 21 + (STREET.rnd(i, 3, 1) - 0.5) * 8;
    const z = 246 + Math.floor(i / 8) * 20 + (STREET.rnd(i, 7, 2) - 0.5) * 8;
    props.beachParasols.push([x, z, parasolColors[i % parasolColors.length], STREET.rnd(i, 5, 3) * Math.PI]);
  }
  for (let i = 0; i < 12; i++) {
    const x = 194 + i * 13.5 + (STREET.rnd(i, 11, 4) - 0.5) * 4;
    const z = 240 + (STREET.rnd(i, 17, 5) - 0.5) * 3.2;
    if (Math.abs(x - 235) < 2) continue;
    props.beachPalms.push([x, z]);
  }

  map.props = props;
  map.arch = {
    low: [4, 1, 3, 0], mid: [1, 3, 4], high: [1, 4, 3],
    tintA: STREET.linList(["#f4a894", "#f6dc92", "#9fdcc4", "#9ecdea", "#f7ecd2", "#f2b6c6"]),
    tintB: STREET.linList(["#c2e4f0", "#d9eef1", "#cbe6de"]),
    tintC: STREET.linList(["#f7e9da", "#c4e3d5", "#f3d6b0", "#dce9f2", "#f6d5da", "#efe6cf"]),
    roof: STREET.linList(["#e08b78", "#8fc8b6", "#ecd08a", "#92bfdb", "#dcaeb9", "#b9a8d8"])
  };
  map.atmo = {
    day: { top: "#2c84c8", hor: "#c3e6f4", fog: "#bfe0ee", gnd: "#8e9799" },
    sunset: { top: "#3a5a96", hor: "#ffb684", fog: "#dba990", gnd: "#6d5a52" },
    night: { top: "#070f20", hor: "#243149", fog: "#182030", gnd: "#0e1016" }
  };
  map.plantTrees = plantBusanTrees;

  return map;
}

/* ---------------- Busan trees: camellia trees (동백) inland, palms along the beaches ---------------- */
function plantBusanTrees() {
  const camellia = new A0(), palm = new A0();
  const positions = f0.trees.map(([x, z], i) => [x, z, i]);
  positions.forEach(([x, z, i]) => {
    const coastal = z >= 240 || (x >= 175 && z >= 110);
    if (coastal) busanPalmTree(palm, x, z, i + 1);
    else busanCamelliaTree(camellia, x, z, i + 1);
    c1(x, z, 0.24);
  });
  for (let i = 0; i < f0.props.beachPalms.length; i++) {
    const [x, z] = f0.props.beachPalms[i];
    busanPalmTree(palm, x, z, 51 + i);
    c1(x, z, 0.24);
  }
  x1.add(palm.mesh());
  x1.add(camellia.mesh());
}

function installBusanMap() {
  const group = new b2();
  group.visible = false;
  Dn.add(group);
  cd[BUSAN_ZONE] = {
    i: BUSAN_ZONE, m: busanDistrict(), g: group, hash: new Map(), circ: new Map(),
    sig: [], glow: [], xt: [], ch: new Map(), lamp: null,
    decorate: buildBusanLandmarks
  };
}

/* ---------------- Busan streetscape builders ---------------- */
function busanFaceQuad(b, p0, p1, p2, p3, nx, ny, nz) {
  const ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2];
  const vx = p3[0] - p0[0], vy = p3[1] - p0[1], vz = p3[2] - p0[2];
  const cx = uy * vz - uz * vy, cy = uz * vx - ux * vz, cz = ux * vy - uy * vx;
  if (cx * nx + cy * ny + cz * nz >= 0) b.quad(p0, p1, p2, p3);
  else b.quad(p0, p3, p2, p1);
}
function busanUpQuad(b, p0, p1, p2, p3) { busanFaceQuad(b, p0, p1, p2, p3, 0, 1, 0); }
function busanDownQuad(b, p0, p1, p2, p3) { busanFaceQuad(b, p0, p1, p2, p3, 0, -1, 0); }

function busanCamelliaTree(b, x, z, seed) {
  const h = 1.7 + STREET.rnd(x, z, seed) * 0.5;
  b.set("#5f4330", { r: 0.92 }).cyl(x, 0.1 + h * 0.35, z, 0.13, 0.24, h * 0.7, 7);
  const cy = 0.25 + h;
  const greens = ["#1f5537", "#286342", "#1c4b31", "#2f6d49"];
  for (let i = 0; i < 3; i++) {
    const a = i * 2.2 + seed;
    const rr = i === 0 ? 0 : 0.56;
    const r = i === 0 ? 1.1 : 0.8;
    b.set(greens[i % greens.length], { r: 0.84 }).ball(x + Math.cos(a) * rr, cy + (i === 0 ? 0.2 : 0.05 + (i % 2) * 0.22), z + Math.sin(a) * rr, r, r * 0.84, r, 9);
  }
  const reds = ["#d82a3c", "#e8484f", "#c81f33"];
  for (let i = 0; i < 9; i++) {
    const a = STREET.rnd(x + i, z, seed + 4) * Math.PI * 2;
    const v = (STREET.rnd(x, z + i, seed + 8) - 0.35) * 1.15;
    const rr = 0.94 - Math.abs(v) * 0.35;
    b.set(reds[i % reds.length], { r: 0.55 }).ball(x + Math.cos(a) * rr, cy + 0.18 + v * 0.66, z + Math.sin(a) * rr, 0.17, 0.16, 0.17, 6);
  }
}

function busanPalmTree(b, x, z, seed) {
  const h = 4.0 + STREET.rnd(x, z, seed) * 1.6;
  const lean = (STREET.rnd(z, x, seed + 2) - 0.5) * 2.2;
  const yaw = STREET.rnd(x, z, seed + 5) * Math.PI * 2;
  const lx = Math.cos(yaw) * lean, lz = Math.sin(yaw) * lean;
  let px = x, py = 0.1, pz = z;
  for (let i = 0; i < 4; i++) {
    const t = (i + 1) / 4;
    const nx = x + lx * t * t, ny = 0.1 + h * t, nz = z + lz * t * t;
    b.set(i % 2 ? "#8d6e4c" : "#7c5e40", { r: 0.92 }).bar([px, py, pz], [nx, ny, nz], 0.28 - t * 0.12, 6);
    px = nx; py = ny; pz = nz;
  }
  b.set("#6b4e35", { r: 0.9 });
  for (let i = 0; i < 2; i++) {
    const a = i * 2.6 + seed;
    b.ball(px + Math.cos(a) * 0.3, py - 0.18, pz + Math.sin(a) * 0.3, 0.2, 0.21, 0.2, 5);
  }
  for (let f = 0; f < 7; f++) {
    const a = (f / 7) * Math.PI * 2 + STREET.rnd(x + f, z, seed) * 0.4;
    const dx = Math.cos(a), dz = Math.sin(a);
    const ry = Math.atan2(-dz, dx);
    const drop = 0.12 + STREET.rnd(f, seed, 9) * 0.3;
    const steps = [[0.55, 0.34, 0.4], [1.3, 0.4 - drop * 0.3, 0.02], [2.05, 0.16 - drop * 1.5, -0.55]];
    for (let s = 0; s < steps.length; s++) {
      const [d, up, pitch] = steps[s];
      const col = ["#2f8e4e", "#3caa60", "#2a7d47"][(f + s) % 3];
      b.at(y1(px + dx * d, py + up, pz + dz * d, ry, 1, 0, pitch));
      b.set(col, { r: 0.85 }).rbox(0, 0, 0, 1.12, 0.1, 0.46 - s * 0.07, 0.04, 0, 0);
    }
    b.at(null);
  }
}

function busanTent(b, x, z, ry, colorIdx) {
  const colors = ["#e0533f", "#2f7fc4", "#f0b33c", "#4fa877"];
  const col = colors[colorIdx % colors.length];
  b.at(y1(x, 0, z, ry));
  // four poles
  b.set("#8b9499", { r: 0.5, me: 0.4 });
  for (const px of [-1.7, 1.7]) for (const pz of [-1.2, 1.2]) b.rbox(px, 1.25, pz, 0.09, 2.5, 0.09, 0.02, 0, 0);
  // striped pitched roof (stripes along x)
  for (let i = 0; i < 6; i++) {
    const xa = -1.95 + i * 0.65, xb = xa + 0.65;
    b.set(i % 2 ? "#f8f4ea" : col, { r: 0.72 });
    busanUpQuad(b, [xa, 2.25, 1.55], [xb, 2.25, 1.55], [xb, 2.85, 0], [xa, 2.85, 0]);
    busanUpQuad(b, [xa, 2.25, -1.55], [xb, 2.25, -1.55], [xb, 2.85, 0], [xa, 2.85, 0]);
    busanDownQuad(b, [xa, 2.25, 1.55], [xb, 2.25, 1.55], [xb, 2.85, 0], [xa, 2.85, 0]);
    busanDownQuad(b, [xa, 2.25, -1.55], [xb, 2.25, -1.55], [xb, 2.85, 0], [xa, 2.85, 0]);
  }
  // front valance + counter + bench
  b.set(col, { r: 0.72 }).box(0, 2.12, 1.58, 3.9, 0.34, 0.06);
  b.set("#d9d2c4", { r: 0.8 }).rbox(0, 0.55, 0.4, 2.9, 1.0, 0.75, 0.06, 0, 0);
  b.set("#c94a3a", { r: 0.75 }).box(0, 1.08, 0.4, 2.95, 0.08, 0.8);
  b.set("#f2c14e", { r: 0.7 }).box(-0.7, 1.16, 0.4, 0.5, 0.14, 0.42).box(0.1, 1.16, 0.4, 0.5, 0.14, 0.42).box(0.85, 1.16, 0.4, 0.44, 0.14, 0.42);
  b.set("#b0723f", { r: 0.85 }).rbox(-0.75, 0.42, -0.75, 1.5, 0.1, 0.38, 0.03, 0, 0).rbox(0.75, 0.42, -0.75, 1.5, 0.1, 0.38, 0.03, 0, 0)
    .box(-0.75, 0.2, -0.75, 0.1, 0.4, 0.3).box(0.75, 0.2, -0.75, 0.1, 0.4, 0.3);
  // warm lantern
  b.set("#ffd27a", { r: 0.4, e: 2.4 }).ball(0, 1.92, 0.6, 0.18, 0.2, 0.18, 6);
  b.set("#2a2d31", { r: 0.6 }).bar([0, 2.5, 0.6], [0, 2.08, 0.6], 0.025, 4);
  b.at(null);
  c1(x, z, 0.5);
}

function busanNeonBoard(b, x, z, ry, textIdx, texts, textures) {
  // steel pole + vertical board with glowing frame; canvas textures are added by the caller
  b.at(y1(x, 0, z, ry));
  b.set("#3c434b", { r: 0.5, me: 0.5 }).cyl(0, 2.2, 0, 0.09, 0.12, 4.4, 7);
  b.set("#1a1e26", { r: 0.5 }).rbox(0, 4.3, 0, 1.25, 3.4, 0.24, 0.05, 0, 0);
  const glowCols = ["#ff5a4a", "#ffd84a", "#57c8ff", "#ff7ac8", "#7dffb0"];
  const gc = glowCols[textIdx % glowCols.length];
  b.set(gc, { r: 0.3, e: 1.8 });
  for (const s of [-1, 1]) {
    b.box(s * 0.64, 4.3, 0, 0.07, 3.42, 0.12).box(0, 4.3 + s * 1.72, 0, 1.28, 0.07, 0.12);
  }
  b.at(null);
  // front & back text faces
  $1(x1, textures[textIdx], 1.12, 3.2, x + Math.sin(ry) * 0.135, 4.3, z + Math.cos(ry) * 0.135, ry);
  $1(x1, textures[textIdx], 1.12, 3.2, x - Math.sin(ry) * 0.135, 4.3, z - Math.cos(ry) * 0.135, ry + Math.PI);
  c1(x, z, 0.3);
}

function busanNeonTexture(idx, texts) {
  const colorSets = [
    ["#2a1216", "#ff6b57"], ["#101c2c", "#ffd84a"], ["#0e1f22", "#57e0c0"],
    ["#1a1030", "#ff7ac8"], ["#221a08", "#ffb347"], ["#2a0f14", "#ffe066"], ["#0f1c2e", "#8fd0ff"]
  ];
  const [bg, fg] = colorSets[idx % colorSets.length];
  const text = texts[idx % texts.length];
  return p1("", {
    w: 128, h: 384,
    draw: (c, cv) => {
      c.fillStyle = bg; c.fillRect(0, 0, cv.width, cv.height);
      c.strokeStyle = fg; c.lineWidth = 7; c.strokeRect(9, 9, cv.width - 18, cv.height - 18);
      const chars = [...text];
      const step = Math.min(104, (cv.height - 56) / chars.length);
      const size = Math.round(step * 0.82);
      c.font = `${size}px "BHS", "Black Han Sans", "PT", sans-serif`;
      c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg;
      chars.forEach((ch, i) => c.fillText(ch, cv.width / 2, 30 + step * (i + 0.5)));
    }
  });
}

function busanBunting(b, x, z, tx, tz) {
  const nx = -tz, nz = tx;
  const ry = Math.atan2(nx, nz);
  const span = 5.85;
  const px1 = x + nx * span, pz1 = z + nz * span, px2 = x - nx * span, pz2 = z - nz * span;
  b.set("#5c666e", { r: 0.5, me: 0.4 });
  b.cyl(px1, 2.6, pz1, 0.07, 0.1, 5.2, 6).cyl(px2, 2.6, pz2, 0.07, 0.1, 5.2, 6);
  c1(px1, pz1, 0.26); c1(px2, pz2, 0.26);
  // sagging string
  const pts = [];
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    pts.push([px1 + (px2 - px1) * t, 5.15 - Math.sin(t * Math.PI) * 0.62, pz1 + (pz2 - pz1) * t]);
  }
  b.set("#e8e2d2", { r: 0.6 }).tube(pts, 0.035, 4);
  // triangular flags as small hanging boxes
  const flagCols = ["#e8483c", "#f7c948", "#3f8fd6", "#4fb77f", "#f4f1e8", "#e271b0"];
  for (let i = 1; i < 12; i++) {
    const t = i / 12;
    const fx = px1 + (px2 - px1) * t, fz = pz1 + (pz2 - pz1) * t;
    const fy = 5.15 - Math.sin(t * Math.PI) * 0.62;
    b.set(flagCols[i % flagCols.length], { r: 0.7 }).box(fx, fy - 0.32, fz, 0.44, 0.56, 0.05, ry);
  }
}

function busanBanner(b, x, z, ry, tex) {
  b.at(y1(x, 0, z, ry));
  b.set("#6d767c", { r: 0.5, me: 0.4 }).cyl(0, 2.6, 0, 0.07, 0.11, 5.2, 7);
  b.set("#c9313f", { r: 0.6 }).rbox(0, 4.05, 0.08, 1.05, 2.2, 0.08, 0.03, 0, 0);
  b.set("#f7c948", { r: 0.6 }).box(0, 5.18, 0.08, 1.2, 0.1, 0.12);
  b.at(null);
  $1(x1, tex, 0.98, 1.96, x + Math.sin(ry) * 0.13, 4.05, z + Math.cos(ry) * 0.13, ry);
  $1(x1, tex, 0.98, 1.96, x - Math.sin(ry) * 0.13, 4.05, z - Math.cos(ry) * 0.13, ry + Math.PI);
  c1(x, z, 0.28);
}

function busanGamcheon(b) {
  const props = f0.props;
  // green terraced hill steps with stone retaining walls
  for (let row = 0; row < 5; row++) {
    const z = -374 + row * 15.5;
    const baseY = 20 - row * 3.9;
    b.set(row % 2 ? "#678c63" : "#5f8560", { r: 0.95 }).box(-301, baseY / 2 - 0.5, z, 104, baseY + 1, 15.5);
    b.set("#9a9485", { r: 0.92 }).box(-301, baseY - 0.9, z + 7.95, 104, 1.8, 0.5);
  }
  // a light stairway climbing between the houses
  const stairX = -300;
  for (let row = 0; row < 4; row++) {
    const z = -374 + row * 15.5;
    const baseY = 20 - row * 3.9;
    for (let i = 0; i < 4; i++) {
      b.set("#d8cfba", { r: 0.85 }).box(stairX, baseY - 0.55 - i * 0.95, z + 7.95 + i * 0.95, 2.6, 0.3, 0.98);
    }
  }
  // pastel houses
  for (const [x, baseY, z, w, h, d, ci] of props.gamcheon) {
    const col = BUSAN_PASTEL[ci % BUSAN_PASTEL.length];
    b.set(col, { r: 0.82 }).rbox(x, baseY + h / 2, z, w, h, d, 0.06, 0, 0)
      .set("#f7f2e8", { r: 0.8 }).rbox(x, baseY + h + 0.12, z, w + 0.3, 0.24, d + 0.3, 0.05, 0, 0);
    // colourful roof slab stripe
    b.set(BUSAN_PASTEL[(ci + 2) % BUSAN_PASTEL.length], { r: 0.75 }).box(x, baseY + h + 0.3, z, w * 0.86, 0.14, d * 0.86);
    // windows & door on the front (+z)
    b.set("#2c3e52", { r: 0.3, me: 0.2 });
    const winY = baseY + h * 0.62;
    b.box(x - w * 0.24, winY, z + d / 2 + 0.02, 1.1, 1.2, 0.08).box(x + w * 0.22, winY, z + d / 2 + 0.02, 1.1, 1.2, 0.08);
    b.box(x, baseY + h * 0.25, z + d / 2 + 0.02, 0.95, 1.7, 0.08);
    // small awning over the door
    b.set("#f4f1e8", { r: 0.7 }).box(x, baseY + h * 0.43, z + d / 2 + 0.35, 1.6, 0.08, 0.8);
  }
  // hillside gate sign
  $1(x1, p1("감천문화마을", { w: 1024, h: 200, size: 120, bg: "#f28f79", fg: "#fffaf0" }), 9.2, 1.8, -247.4, 4.2, -342, Math.PI / 2);
}

function busanGwangandaegyo(b) {
  const z = 346, deckY = 15.2, H = 43, pylon = 122;
  // deck, road surface, side girder and deck lights
  b.set("#e4e9ec", { r: 0.55, me: 0.15 }).box(0, deckY, z, 760, 1.1, 9.5);
  b.set("#3d4b57", { r: 0.6 }).box(0, deckY + 0.62, z, 760, 0.14, 7.4);
  b.set("#f2c94c", { r: 0.4, e: 1.5 });
  for (let x = -360; x <= 360; x += 12) b.box(x, deckY + 0.42, z - 4.5, 1.6, 0.16, 0.16).box(x, deckY + 0.42, z + 4.5, 1.6, 0.16, 0.16);
  b.set("#5b7d96", { r: 0.45, me: 0.2 }).box(0, deckY - 0.8, z, 760, 0.9, 9.9);
  // piers
  for (let x = -330; x <= 330; x += 55) {
    if (Math.abs(Math.abs(x) - pylon) < 14) continue;
    b.set("#cfd5d8", { r: 0.7, me: 0.1 }).rbox(x, 6.8, z, 2.8, 15.4, 2.8, 0.1, 0, 0);
  }
  // twin pylons, cables and hangers
  for (const sx of [-1, 1]) {
    const px = sx * pylon;
    for (const dz of [-3.6, 3.6]) {
      b.set("#eef1f2", { r: 0.5, me: 0.15 }).rbox(px, 13, z + dz, 3.2, 26, 2.8, 0.1, 0, 0)
        .rbox(px, 34, z + dz, 2.4, 16, 2.2, 0.1, 0, 0)
        .set("#2a6fb0", { r: 0.45 }).box(px, H + 0.8, z + dz, 2.8, 1.2, 2.6);
    }
    for (const yy of [21, 30, H - 3]) b.set("#d8dee1", { r: 0.5, me: 0.15 }).box(px, yy, z, 2.6, 1.5, 10.4);
    b.set("#eef1f2", { r: 0.5 }).box(px, H + 1.8, z, 3.0, 1.8, 11.5);
    for (const dz of [-3.6, 3.6]) {
      const anchorX = sx * (pylon + 150);
      const side = [], main = [];
      for (let i = 0; i <= 6; i++) {
        const t = i / 6, x = anchorX + (px - anchorX) * t;
        side.push([x, deckY + 0.9 + (H + 1.2 - deckY - 0.9) * t * t, z + dz]);
      }
      for (let i = 0; i <= 8; i++) {
        const t = i / 8, x = px * (1 - t);
        main.push([x, H + 1.2 - (H + 1.2 - 21.5) * (2 * t - t * t), z + dz]);
      }
      b.set("#dfe7ec", { r: 0.4, me: 0.3 }).tube(side, 0.28, 5).tube(main, 0.28, 5);
      for (let i = 1; i < 8; i++) {
        const t = i / 8, x = px * (1 - t), yTop = H + 1.2 - (H + 1.2 - 21.5) * (2 * t - t * t);
        b.set("#c9d2d8", { r: 0.4, me: 0.3 }).bar([x, deckY + 0.6, z + dz], [x, yTop, z + dz], 0.08, 4);
      }
      for (let i = 1; i < 6; i++) {
        const t = i / 6, x = anchorX + (px - anchorX) * t;
        b.set("#c9d2d8", { r: 0.4, me: 0.3 }).bar([x, deckY + 0.6, z + dz], [x, deckY + 0.9 + (H + 1.2 - deckY - 0.9) * t * t, z + dz], 0.08, 4);
      }
    }
    $1(x1, p1("광안대교", { w: 640, h: 150, size: 104, bg: "#1e5f9c", fg: "#ffffff" }), 7.5, 1.8, px, H + 1.85, z - 5.85, Math.PI);
  }
}

function busanTower(b) {
  // Yongdusan-like green hills on the north horizon + 부산타워 silhouette
  b.set("#5b7f72", { r: 0.95 }).ball(-40, -7, -438, 110, 34, 46, 16)
    .set("#54776c", { r: 0.95 }).ball(95, -8, -452, 95, 40, 44, 16)
    .set("#4e7069", { r: 0.95 }).ball(-170, -8, -460, 80, 30, 40, 14);
  const tx = 32, tz = -426, base = 14;
  b.set("#69849a", { r: 0.9 }).cyl(tx, base + 5, tz, 5.2, 6.4, 10, 14)
    .cyl(tx, base + 21, tz, 2.5, 3.4, 32, 14)
    .set("#5b778f", { r: 0.9 }).cyl(tx, base + 39, tz, 6.4, 4.4, 3.0, 16)
    .set("#7d97aa", { r: 0.8 }).cyl(tx, base + 42.2, tz, 5.2, 6.2, 3.4, 16)
    .set("#6f8ca0", { r: 0.8 }).cyl(tx, base + 44.6, tz, 3.6, 5.6, 1.4, 16)
    .set("#5b778f", { r: 0.8 }).cyl(tx, base + 52, tz, 0.28, 0.7, 14, 8)
    .set("#ffe9a6", { r: 0.4, e: 1.6 }).cyl(tx, base + 40.8, tz, 5.35, 5.35, 0.9, 16);
}

function busanBeach(b) {
  const props = f0.props;
  // sand strip + boardwalk planks
  const sands = ["#ecd7a4", "#e6ce98", "#f0dcab"];
  for (let i = 0; i < 7; i++) {
    const x0 = 186 + i * 25;
    b.set(sands[i % 3], { r: 0.95 }).box(x0 + 12.5, 0.08, 266, 25, 0.16, 64 + (i % 2) * 2);
  }
  for (let i = 0; i < 17; i++) {
    b.set(i % 2 ? "#c79a63" : "#b98c58", { r: 0.85 }).box(188 + i * 10.2, 0.17, 235.6, 10.0, 0.12, 6.6);
  }
  b.set("#8a6a45", { r: 0.85 });
  for (let i = 0; i <= 17; i++) b.box(187 + i * 10.2, 0.35, 238.9, 0.12, 0.9, 0.12);
  b.set("#d9c49a", { r: 0.7 }).box(275, 0.86, 238.9, 173, 0.07, 0.1);
  // colourful parasols with towels
  for (const [x, z, color, rot] of props.beachParasols) {
    b.set("#7b5a42", { r: 0.8 }).cyl(x, 1.15, z, 0.06, 0.06, 2.3, 6);
    b.set(color, { r: 0.7 }).cyl(x, 2.36, z, 1.7, 0.08, 0.6, 12);
    b.set("#fff7e4", { r: 0.8 }).cyl(x, 2.72, z, 0.26, 0.3, 0.2, 8);
    b.set(["#f4f1e8", "#f7c948", "#8fd9bf", "#e25b4b"][Math.floor(STREET.rnd(x, z, 2) * 4)], { r: 0.85 })
      .box(x + Math.cos(rot) * 1.5, 0.19, z + Math.sin(rot) * 1.1, 2.2, 0.05, 1.2, rot);
  }
  // lifeguard tower
  const lx = 274, lz = 258;
  b.set("#f2f2ee", { r: 0.8 }).rbox(lx, 1.4, lz, 2.4, 2.8, 2.4, 0.06, 0, 0)
    .set("#e0533f", { r: 0.75 }).rbox(lx, 3.05, lz, 3.0, 0.5, 3.0, 0.06, 0, 0)
    .box(lx, 3.55, lz, 2.0, 0.5, 2.0)
    .set("#2c3e52", { r: 0.4 }).box(lx, 1.9, lz + 1.22, 1.6, 0.9, 0.06);
  b.set("#8a6a45", { r: 0.85 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box(lx + sx * 1.0, 0.5, lz + sz * 1.0, 0.14, 1.0, 0.14);
  c1(lx, lz, 1.7);
  // extra colourful beach sun shelters on the sand (low so runners keep clear of the boardwalk)
  for (const [x, z, color] of [[215, 286, "#e0533f"], [318, 286, "#2f85c4"], [340, 252, "#f0b33c"]]) {
    b.set("#7b5a42", { r: 0.8 }).cyl(x, 1.1, z, 0.06, 0.06, 2.2, 6);
    b.set(color, { r: 0.7 }).cyl(x, 2.3, z, 1.7, 0.08, 0.6, 12);
  }
}

function busanArcade(b) {
  const legPts = BUSAN_REGION.legs[f0.props.arcade.leg].p;
  const stations = [];
  for (let s = f0.props.arcade.from; s < f0.props.arcade.to; s += 8.0) stations.push(STREET.pointAt(legPts, s));
  stations.push(STREET.pointAt(legPts, f0.props.arcade.to));
  const profile = [[-5.8, 0], [-5.8, 5.1], [-3.1, 5.95], [0, 6.3], [3.1, 5.95], [5.8, 5.1], [5.8, 0]];
  const arches = stations.map(st => profile.map(([o, y]) => [st.x + st.nx * o, y, st.z + st.nz * o]));
  for (let i = 0; i < arches.length; i++) {
    const a = arches[i];
    b.set("#3e4750", { r: 0.45, me: 0.5 });
    b.bar([a[0][0], 0.05, a[0][2]], [a[1][0], 5.1, a[1][2]], 0.13, 7);
    b.bar([a[6][0], 0.05, a[6][2]], [a[5][0], 5.1, a[5][2]], 0.13, 7);
    for (let k = 1; k < 5; k++) b.bar([a[k][0], a[k][1], a[k][2]], [a[k + 1][0], a[k + 1][1], a[k + 1][2]], 0.1, 7);
    c1(a[0][0], a[0][2], 0.3); c1(a[6][0], a[6][2], 0.3);
    if (i < arches.length - 1) {
      const c = arches[i + 1];
      for (let k = 1; k < 5; k++) {
        const red = (i + k) % 2 === 0;
        b.set(red ? "#d9584a" : "#f5efe2", { r: 0.6 });
        busanUpQuad(b, a[k], a[k + 1], c[k + 1], c[k]);
        b.set(red ? "#a8443a" : "#d5cfc0", { r: 0.8 });
        busanDownQuad(b, a[k], a[k + 1], c[k + 1], c[k]);
      }
      const mx = (stations[i].x + stations[i + 1].x) / 2, mz = (stations[i].z + stations[i + 1].z) / 2;
      b.set("#ffe2a0", { r: 0.4, e: 2.2 }).ball(mx, 5.55, mz, 0.24, 0.24, 0.24, 6);
      t2.push([mx, mz, 8, "#ffd48c", 0.5]);
    }
  }
  // market name boards hung under the arcade
  for (const [frac, text, bg] of [[0.04, "국제시장", "#b23a2a"], [0.52, "남포동", "#1e5f9c"]]) {
    const st = STREET.pointAt(legPts, f0.props.arcade.from + (f0.props.arcade.to - f0.props.arcade.from) * frac);
    const ang = Math.atan2(-st.tx, -st.tz);
    $1(x1, p1(text, { w: 1024, h: 190, size: 126, bg, fg: "#fff6e2" }), 7.3, 1.35, st.x - st.tx * 0.3, 5.3, st.z - st.tz * 0.3, ang);
  }
}

function buildBusanLandmarks() {
  const props = f0.props;

  // 1) Distant skyline: 광안대교 across the sea, 부산타워 on the north hills, 해운대 beach.
  const bridge = new A0();
  busanGwangandaegyo(bridge);
  x1.add(bridge.mesh());
  const tower = new A0();
  busanTower(tower);
  x1.add(tower.mesh());
  const beach = new A0();
  busanBeach(beach);
  // existing Haeundae parasols & wind palms in the block behind the beach
  for (const [x, z, color] of [[272, 210, "#e25b4b"], [294, 198, "#f0b33c"], [314, 218, "#2f85c4"], [284, 238, "#f07f9b"]]) {
    beach.set("#7b5a42", { r: 0.8 }).cyl(x, 1.15, z, 0.06, 0.06, 2.3, 8);
    beach.set(color, { r: 0.7 }).cyl(x, 2.36, z, 1.75, 0.1, 0.55, 14);
    beach.set("#fff7e4", { r: 0.82 }).rbox(x + 1.3, 0.16, z + 1.1, 2.2, 0.06, 1.2, 0.04);
    c1(x, z, 0.25);
  }
  x1.add(beach.mesh());

  // 2) 감천문화마을 pastel hillside terrace village.
  const gamcheon = new A0();
  busanGamcheon(gamcheon);
  x1.add(gamcheon.mesh());

  // 3) Sea wave strips at the far shore (original accent).
  const sea = new A0();
  const waveColors = ["#1f78be", "#2f90d0", "#63b4df", "#e8f7fb"];
  for (const [x, z, size] of [[-300, 246, 4], [-185, 268, 5], [-70, 258, 4], [76, 268, 5], [130, 256, 4], [250, 246, 4], [318, 254, 5]]) {
    for (let row = 0; row < 3; row++) {
      sea.set(waveColors[row % waveColors.length], { r: 0.35, me: 0.1 }).rbox(x + row * 2.4, 0.18 + row * 0.02, z, 1.7, 0.16, size, 0.4, 0, 0);
    }
  }
  x1.add(sea.mesh());

  // 4) 포차 tents.
  const tents = new A0();
  for (const [x, z, ry, ci] of props.tents) busanTent(tents, x, z, ry, ci);
  x1.add(tents.mesh());

  // 5) Neon vertical signboards.
  const neonTexts = ["남포동", "국제시장", "깡통시장", "BIFF", "어묵", "씨앗호떡", "부산"];
  const neonTextures = neonTexts.map((_, i) => busanNeonTexture(i, neonTexts));
  const neonBoards = new A0();
  for (const [x, z, ry, idx] of props.neon) busanNeonBoard(neonBoards, x, z, ry, idx, neonTexts, neonTextures);
  x1.add(neonBoards.mesh());

  // 6) BIFF 광장 bunting & banners.
  const bunting = new A0();
  for (const [x, z, tx, tz] of props.bunting) busanBunting(bunting, x, z, tx, tz);
  x1.add(bunting.mesh());
  const bannerTex = p1("", {
    w: 128, h: 256,
    draw: (c, cv) => {
      c.fillStyle = "#c9313f"; c.fillRect(0, 0, cv.width, cv.height);
      c.strokeStyle = "#ffd84a"; c.lineWidth = 6; c.strokeRect(7, 7, cv.width - 14, cv.height - 14);
      c.fillStyle = "#fff6e0"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = `56px "BHS", "Black Han Sans", "PT", sans-serif`;
      ["B", "I", "F", "F"].forEach((ch, i) => c.fillText(ch, cv.width / 2, 32 + i * 42));
      c.font = `700 30px "PT", sans-serif`;
      c.fillText("광", cv.width / 2, 206); c.fillText("장", cv.width / 2, 234);
    }
  });
  const bannerBoard = new A0();
  for (const [x, z, ry] of props.banners) busanBanner(bannerBoard, x, z, ry, bannerTex);
  x1.add(bannerBoard.mesh());

  // 7) 남포동/국제시장 arcade over leg 14.
  const arcade = new A0();
  busanArcade(arcade);
  x1.add(arcade.mesh());

  // 8) Market shops with pastel/neon facades & rooftop boards.
  const shopBuilders = {
    busanEomuk: (b, { x, z, accent, roof, wall }) => {
      b.set(wall, { r: 0.82 }).rbox(x, 2.7, z, 22, 5.2, 13, 0.18, 0, 0)
        .set(roof, { r: 0.86 }).rbox(x, 5.38, z, 23, 0.55, 14, 0.16, 0, 0)
        .set("#f4f8fa", { r: 0.8 }).rbox(x, 5.95, z, 20, 0.5, 10, 0.1, 0, 0);
      // blue-white striped awning
      for (let i = 0; i < 20; i++) {
        const xa = x - 10 + i, xb = xa + 1;
        b.set(i % 2 ? "#3f86c4" : "#f8f6ef", { r: 0.7 });
        busanUpQuad(b, [xa, 3.45, z + 6.7], [xb, 3.45, z + 6.7], [xb, 2.95, z + 8.4], [xa, 2.95, z + 8.4]);
      }
      // fish-cake drying racks and a steaming pot outside
      b.set("#b9c0c4", { r: 0.5, me: 0.5 }).box(x - 6.5, 1.55, z + 8.2, 4.2, 0.08, 2.2).box(x - 6.5, 2.75, z + 8.2, 4.2, 0.08, 2.2);
      for (const px of [-8.4, -4.6]) for (const pz of [7.2, 9.2]) b.set("#8d959a", { r: 0.5, me: 0.4 }).cyl(x + px, 1.45, z + pz, 0.05, 0.05, 2.7, 5);
      b.set("#e8b25a", { r: 0.7 });
      for (let i = 0; i < 8; i++) b.box(x - 8.2 + i * 0.48, 1.66, z + 8.2, 0.3, 0.05, 1.5, 0.3);
      b.set("#7b8790", { r: 0.5, me: 0.4 }).cyl(x + 6.6, 0.7, z + 8.2, 0.95, 0.85, 1.4, 12);
      b.set("#e6d6ae", { r: 0.7 }).cyl(x + 6.6, 1.42, z + 8.2, 0.78, 0.78, 0.06, 12);
      for (let i = 0; i < 5; i++) {
        const a = i * 1.256;
        b.set("#f2e3c2", { r: 0.7 }).bar([x + 6.6 + Math.cos(a) * 0.35, 1.4, z + 8.2 + Math.sin(a) * 0.35], [x + 6.6 + Math.cos(a) * 0.55, 2.0, z + 8.2 + Math.sin(a) * 0.55], 0.045, 4);
      }
    },
    busanMarket: (b, { x, z, accent, roof, wall }) => {
      // concrete market hall with red side stripes and roll-up stalls
      b.set(wall, { r: 0.82 }).rbox(x, 2.7, z, 22, 5.2, 13, 0.18, 0, 0)
        .set(roof, { r: 0.86 }).rbox(x, 5.38, z, 23, 0.55, 14, 0.16, 0, 0)
        .set("#d9dfe2", { r: 0.6 }).rbox(x, 6.0, z, 12, 0.7, 8, 0.1, 0, 0);
      for (let i = 0; i < 20; i++) {
        const xa = x - 10 + i, xb = xa + 1;
        b.set(i % 2 ? accent : "#fff3e0", { r: 0.75 });
        busanUpQuad(b, [xa, 3.4, z + 6.7], [xb, 3.4, z + 6.7], [xb, 2.98, z + 8.2], [xa, 2.98, z + 8.2]);
      }
      // market crates & stacked goods
      for (const [ox, col] of [[-7.5, "#c94a3a"], [-6.2, "#3f86c4"], [-4.9, "#e8b25a"], [7.8, "#4fa877"]]) {
        b.set("#b98554", { r: 0.85 }).rbox(x + ox, 0.42, z + 7.9, 1.1, 0.7, 0.9, 0.04, 0, 0)
          .set(col, { r: 0.7 }).rbox(x + ox, 0.86, z + 7.9, 0.95, 0.22, 0.75, 0.04, 0, 0);
      }
    },
    busanHotteok: (b, { x, z, accent, roof, wall }) => {
      b.set(wall, { r: 0.82 }).rbox(x, 2.7, z, 22, 5.2, 13, 0.18, 0, 0)
        .set(roof, { r: 0.86 }).rbox(x, 5.38, z, 23, 0.55, 14, 0.16, 0, 0);
      for (let i = 0; i < 20; i++) {
        const xa = x - 10 + i, xb = xa + 1;
        b.set(i % 2 ? "#e8892c" : "#fdf3dc", { r: 0.75 });
        busanUpQuad(b, [xa, 3.4, z + 6.7], [xb, 3.4, z + 6.7], [xb, 2.98, z + 8.2], [xa, 2.98, z + 8.2]);
      }
      // hotteok cart with griddle and stools
      b.set("#d9584a", { r: 0.75 }).rbox(x - 4.5, 0.85, z + 8.6, 3.2, 1.1, 1.3, 0.06, 0, 0)
        .set("#4a4e52", { r: 0.5, me: 0.4 }).cyl(x - 4.5, 1.46, z + 8.6, 1.0, 1.0, 0.1, 14)
        .set("#c98a3a", { r: 0.7 });
      for (let i = 0; i < 6; i++) b.ball(x - 5.2 + (i % 3) * 0.7, 1.54, z + 8.3 + Math.floor(i / 3) * 0.6, 0.2, 0.1, 0.2, 6);
      b.set("#f7dc8e", { r: 0.7 }).cyl(x - 4.5, 2.55, z + 8.6, 0.06, 1.5, 0.5, 12)
        .set("#7b5a42", { r: 0.8 }).cyl(x - 4.5, 1.9, z + 8.6, 0.05, 0.05, 1.2, 5);
      for (const ox of [2.2, 3.4, 4.6]) b.set("#3f86c4", { r: 0.7 }).rbox(x + ox, 0.42, z + 8.4, 0.5, 0.12, 0.5, 0.02, 0, 0)
        .set("#8d959a", { r: 0.5, me: 0.4 }).box(x + ox, 0.2, z + 8.4, 0.08, 0.42, 0.08);
    },
    busanCafe: (b, { x, z, accent, roof, wall }) => {
      b.set(wall, { r: 0.82 }).rbox(x, 2.7, z, 22, 5.2, 13, 0.18, 0, 0)
        .set("#2a6f95", { r: 0.8 }).rbox(x, 5.38, z, 23, 0.55, 14, 0.16, 0, 0)
        .set("#f6f7f3", { r: 0.75 }).rbox(x, 6.1, z, 14, 0.6, 9, 0.1, 0, 0);
      // ocean-blue awning and a rooftop terrace with parasols
      for (let i = 0; i < 20; i++) {
        const xa = x - 10 + i, xb = xa + 1;
        b.set(i % 2 ? "#2f86b8" : "#f7f9f7", { r: 0.7 });
        busanUpQuad(b, [xa, 3.45, z + 6.7], [xb, 3.45, z + 6.7], [xb, 2.95, z + 8.4], [xa, 2.95, z + 8.4]);
      }
      for (const ox of [-6.5, 2.5]) {
        b.set("#8d959a", { r: 0.5, me: 0.4 }).cyl(x + ox, 7.45, z - 1, 0.05, 0.05, 2.5, 6);
        b.set(ox < 0 ? "#f4c95d" : "#58bfe4", { r: 0.75 }).cyl(x + ox, 8.75, z - 1, 0.06, 1.7, 0.55, 12);
        b.set("#f4f1e8", { r: 0.8 }).cyl(x + ox + 1.6, 7.0, z - 1, 0.5, 0.5, 0.06, 10).cyl(x + ox + 1.6, 6.75, z - 1, 0.05, 0.06, 0.5, 6);
      }
    }
  };
  for (const shop of BUSAN_SHOPS) {
    const { key, x, z, accent, roof, wall, stalls } = shop;
    const building = new A0();
    building.set(wall, { r: 0.82 }).rbox(x, 0.45, z, 22.25, 0.9, 13.25, 0.1, 0, 0);
    shopBuilders[key](building, shop);
    building.set("#574b41", { r: 0.75 }).box(x, 1.55, z + 6.53, 5.2, 2.8, 0.18)
      .set("#8fb9c9", { r: 0.35, me: 0.15 });
    for (const offset of [-7, 7]) building.box(x + offset, 1.95, z + 6.54, 5.2, 1.85, 0.15);
    x1.add(building.mesh());
    $1(x1, p1(h3[key].n, { w: 1193, h: 260, size: 104, y: 96, sub: stalls, sy: 212, ss: 46, bg: accent, fg: "#fff9e5" }), 10, 2.18, x, 4.48, z + 6.65);
    const edges = [[x - 11, z - 6.5], [x + 11, z - 6.5], [x + 11, z + 6.5], [x - 11, z + 6.5]];
    edges.forEach(([ax, az], i) => p4(ax, az, ...edges[(i + 1) % edges.length]));
  }
  // rooftop neon boards above each shop
  const roofBoards = [
    ["busanEomuk", "영도 어묵", "#1b6fa8"], ["busanMarket", "국제시장", "#b23a2a"],
    ["busanHotteok", "씨앗호떡", "#d3742d"], ["busanCafe", "해운대", "#1d6c91"]
  ];
  for (const [key, text, bg] of roofBoards) {
    const shop = BUSAN_SHOPS.find(s => s.key === key);
    const board = new A0();
    board.set("#2b3036", { r: 0.5, me: 0.3 }).rbox(shop.x, 6.95, shop.z + 5.2, 12.4, 1.9, 0.35, 0.05, 0, 0);
    board.set(bg, { r: 0.3, e: 1.3 });
    for (const s of [-1, 1]) board.box(shop.x + s * 6.25, 6.95, shop.z + 5.2, 0.08, 1.95, 0.42).box(shop.x, 6.95 + s * 0.98, shop.z + 5.2, 12.5, 0.07, 0.42);
    for (const px of [-4.6, 4.6]) board.set("#5c666e", { r: 0.5, me: 0.4 }).box(shop.x + px, 5.55, shop.z + 5.2, 0.14, 1.1, 0.14);
    x1.add(board.mesh());
    $1(x1, p1(text, { w: 1024, h: 176, size: 116, bg, fg: "#fff8e6" }), 11.6, 1.7, shop.x, 6.95, shop.z + 5.4);
  }

  // 9) KTX Busan Station: a wide blue-glass hall at the harbor forecourt.
  const station = new A0()
    .set("#e9f0f4", { r: 0.54, me: 0.12 }).rbox(0, 3.33, 277, 58, 6.66, 28, 0.32)
    .set("#1c5c93", { r: 0.42, me: 0.35 }).rbox(0, 6.85, 277, 61, 0.72, 31, 0.35)
    .set("#164672", { r: 0.45, me: 0.25 }).rbox(0, 7.35, 277, 56, 0.34, 27, 0.3)
    .set("#4b9fd2", { r: 0.15, me: 0.55, e: 0.25 });
  for (let col = -5; col <= 5; col++) {
    station.rbox(col * 5.1, 2.5, 262.8, 3.75, 4.15, 0.16, 0.06);
    station.set("#1a2e42", { r: 0.2, me: 0.4 }).box(col * 5.1, 2.5, 262.65, 0.13, 4.2, 0.12).set("#4b9fd2", { r: 0.15, me: 0.55, e: 0.25 });
  }
  station.set("#dfe8ed", { r: 0.5 }).rbox(0, 0.22, 259.6, 40, 0.16, 4.5, 0.16)
    .set("#f5c75a", { r: 0.58, e: 0.4 }).rbox(0, 5.95, 262.1, 18, 0.65, 0.35, 0.2);
  x1.add(station.mesh());
  $1(x1, p1("KTX 부산역", { w: 1200, h: 275, size: 150, y: 112, sub: "부산으로 오는 모든 기차", sy: 232, ss: 48, bg: "#154a94", fg: "#fff8ec" }), 7.2, 1.65, 0, 5.9, 261.75, Math.PI);
  const stationEdges = [[-29, 262], [29, 262], [29, 292], [-29, 292]];
  stationEdges.forEach(([ax, az], i) => p4(ax, az, ...stationEdges[(i + 1) % stationEdges.length]));

  // A sleek KTX train waits beside the platform as a landmark.
  const train = new A0()
    .set("#f4f7f8", { r: 0.35, me: 0.35 }).rbox(61, 1.7, 280, 46, 3.1, 5.8, 0.9)
    .set("#1a63a8", { r: 0.4, me: 0.35 }).rbox(61, 1.25, 280, 46.2, 0.7, 5.9, 0.3)
    .set("#1c2733", { r: 0.18, me: 0.5 }).rbox(61, 2.35, 277.02, 38, 0.9, 0.12, 0.1)
    .set("#f5c04a", { r: 0.4, e: 0.4 }).box(38.3, 1.9, 280, 0.3, 0.5, 2.8)
    .set("#d81e1e", { r: 0.3, e: 0.4 }).box(84.0, 1.9, 280, 0.2, 0.4, 2.2);
  x1.add(train.mesh());
  p4(38, 277, 84, 277); p4(84, 277, 84, 283); p4(84, 283, 38, 283); p4(38, 283, 38, 277);

  // 10) Roofscape: pastel parapets, rooftop rooms (옥탑방) and water tanks over the town blocks.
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
    const band = BUSAN_PASTEL[bld.s % BUSAN_PASTEL.length];
    roofs.set(band, { r: 0.8 });
    roofs.box(cx, top + 0.22, minZ + 0.14, w + 0.1, 0.46, 0.26).box(cx, top + 0.22, maxZ - 0.14, w + 0.1, 0.46, 0.26)
      .box(minX + 0.14, top + 0.22, cz, 0.26, 0.46, d + 0.1).box(maxX - 0.14, top + 0.22, cz, 0.26, 0.46, d + 0.1);
    if (bld.f >= 2 && bld.s % 4 === 0 && w >= 13 && d >= 12) {
      // 옥탑방 rooftop room with a tin roof
      const rx = minX + w * 0.32, rz = minZ + d * 0.36;
      roofs.set("#f0e6d2", { r: 0.85 }).rbox(rx, top + 0.95, rz, 4.2, 2.1, 3.4, 0.05, 0, 0)
        .set("#7aa2b8", { r: 0.6 }).rbox(rx, top + 2.15, rz, 4.7, 0.24, 3.9, 0.05, 0, 0)
        .set("#2c3e52", { r: 0.35 }).box(rx - 0.8, top + 1.15, rz + 1.72, 0.9, 0.8, 0.06).box(rx + 0.9, top + 0.65, rz + 1.72, 0.8, 1.6, 0.06);
    } else if (bld.s % 3 === 0) {
      roofs.set(["#e8b25a", "#4f95c4", "#e4e0d6"][bld.s % 3], { r: 0.7 }).cyl(cx + w * 0.24, top + 0.8, cz - d * 0.2, 0.75, 0.75, 1.3, 10)
        .set("#cfd4d6", { r: 0.5, me: 0.3 }).cyl(cx + w * 0.24, top + 1.5, cz - d * 0.2, 0.82, 0.82, 0.16, 10);
    }
  }
  x1.add(roofs.mesh());

  // Re-bake the street lightmap with the new lantern glow & arcade lights.
  wd();
}

installBusanMap();
