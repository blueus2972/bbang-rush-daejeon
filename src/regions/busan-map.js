/* Built harbor, market and beach district around Busan's five configured running routes. */
const BUSAN_SHOPS = [
  { key: "busanEomuk", x: -240, z: 185, accent: "#1b6fa8", roof: "#235f8c", wall: "#f8ebd5", stalls: "바다 향 가득한 수제 어묵" },
  { key: "busanMarket", x: -135, z: -60, accent: "#bc4b33", roof: "#8d3a2b", wall: "#f6e0c8", stalls: "국제시장과 깡통시장 먹거리" },
  { key: "busanHotteok", x: 45, z: -72, accent: "#d3742d", roof: "#a55324", wall: "#f9ead0", stalls: "씨앗호떡과 슈크림 붕어빵" },
  { key: "busanCafe", x: 235, z: 185, accent: "#1d6c91", roof: "#164d6d", wall: "#e4f1f4", stalls: "해운대 바다를 닮은 디저트" }
];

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

function buildBusanLandmarks() {
  const sea = new A0();
  const colors = ["#1f78be", "#2f90d0", "#63b4df", "#e8f7fb"];
  for (const [x, z, size] of [[-300, 246, 4], [-185, 268, 5], [-70, 258, 4], [76, 268, 5], [130, 256, 4], [250, 246, 4], [318, 254, 5]]) {
    for (let row = 0; row < 3; row++) {
      const color = colors[row % colors.length];
      sea.set(color, { r: 0.35, me: 0.1 }).rbox(x + row * 2.4, 0.18 + row * 0.02, z, 1.7, 0.16, size, 0.4);
    }
  }
  x1.add(sea.mesh());

  for (const { key, x, z, accent, roof, wall, stalls } of BUSAN_SHOPS) {
    const building = new A0()
      .set(wall, { r: 0.82 }).rbox(x, 2.7, z, 22, 5.2, 13, 0.18)
      .set(roof, { r: 0.86 }).rbox(x, 5.38, z, 23, 0.55, 14, 0.16)
      .set("#574b41", { r: 0.75 }).box(x, 1.55, z + 6.53, 5.2, 2.8, 0.18)
      .set("#8fb9c9", { r: 0.35, me: 0.15 });
    for (const offset of [-7, 7]) building.box(x + offset, 1.95, z + 6.54, 5.2, 1.85, 0.15);
    for (let stripe = -10; stripe <= 10; stripe++) {
      building.set(stripe % 2 ? accent : "#fff7e5", { r: 0.75 }).box(x + stripe, 3.25, z + 7.5, 1, 0.15, 2.6);
    }
    x1.add(building.mesh());
    $1(x1, p1(h3[key].n, { w: 1193, h: 260, size: 104, y: 96, sub: stalls, sy: 212, ss: 46, bg: accent, fg: "#fff9e5" }), 10, 2.18, x, 4.48, z + 6.65);
    const edges = [[x - 11, z - 6.5], [x + 11, z - 6.5], [x + 11, z + 6.5], [x - 11, z + 6.5]];
    edges.forEach(([ax, az], index) => p4(ax, az, ...edges[(index + 1) % edges.length]));
  }

  // KTX Busan Station: a wide blue-glass hall at the harbor forecourt.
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
  stationEdges.forEach(([ax, az], index) => p4(ax, az, ...stationEdges[(index + 1) % stationEdges.length]));

  // A sleek KTX train waits beside the platform as a landmark.
  const train = new A0()
    .set("#f4f7f8", { r: 0.35, me: 0.35 }).rbox(61, 1.7, 280, 46, 3.1, 5.8, 0.9)
    .set("#1a63a8", { r: 0.4, me: 0.35 }).rbox(61, 1.25, 280, 46.2, 0.7, 5.9, 0.3)
    .set("#1c2733", { r: 0.18, me: 0.5 }).rbox(61, 2.35, 277.02, 38, 0.9, 0.12, 0.1)
    .set("#f5c04a", { r: 0.4, e: 0.4 }).box(38.3, 1.9, 280, 0.3, 0.5, 2.8)
    .set("#d81e1e", { r: 0.3, e: 0.4 }).box(84.0, 1.9, 280, 0.2, 0.4, 2.2);
  x1.add(train.mesh());
  p4(38, 277, 84, 277); p4(84, 277, 84, 283); p4(84, 283, 38, 283); p4(38, 283, 38, 277);

  // Haeundae beach strip: umbrellas and wind-bent palms.
  const beach = new A0();
  for (const [x, z, color] of [[272, 210, "#e25b4b"], [294, 198, "#f0b33c"], [314, 218, "#2f85c4"], [284, 238, "#f07f9b"]]) {
    beach.set("#7b5a42", { r: 0.8 }).cyl(x, 1.15, z, 0.06, 0.06, 2.3, 8);
    beach.set(color, { r: 0.7 }).cyl(x, 2.36, z, 1.75, 0.1, 0.55, 14);
    beach.set("#fff7e4", { r: 0.82 }).rbox(x + 1.3, 0.16, z + 1.1, 2.2, 0.06, 1.2, 0.04);
    c1(x, z, 0.25);
  }
  for (const [x, z] of [[258, 178], [300, 176], [326, 236]]) {
    beach.set("#7d5a3e", { r: 0.9 }).cyl(x, 2.2, z, 0.16, 0.25, 4.4, 8)
      .set("#3c8a57", { r: 0.86 });
    for (let leaf = 0; leaf < 6; leaf++) {
      const angle = leaf * Math.PI / 3;
      beach.rbox(x + Math.cos(angle) * 1.2, 4.55, z + Math.sin(angle) * 1.2, 2.8, 0.13, 0.62, 0.08, angle);
    }
    c1(x, z, 0.45);
  }
  x1.add(beach.mesh());
}

installBusanMap();
