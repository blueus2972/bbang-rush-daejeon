/* Built harbor district around the five configured running routes. */
const JEJU_SHOPS = [
  { key: "jejuMarket", x: -158, z: -263, accent: "#bd6337", stalls: "감귤과 제주 떡" },
  { key: "jejuOlle", x: 96, z: -212, accent: "#c2661f", stalls: "서귀포 햇살 담은 감귤" },
  { key: "jejuAewol", x: 60, z: 5, accent: "#a4476a", stalls: "애월 바다를 닮은 디저트" },
  { key: "jejuGifts", x: 181, z: -153, accent: "#318379", stalls: "항구에서 만나는 제주 선물" }
];

function jejuDistrict() {
  const digitize = points => points.flatMap(([x, z]) => [Math.round(x * 10), Math.round(z * 10)]);
  const rect = (left, top, right, bottom) => [[left, top], [right, top], [right, bottom], [left, bottom]];
  const polygon = (...bounds) => digitize(rect(...bounds));
  const routes = Object.values(JEJU_REGION.legs).map(leg => leg.p);
  const roadCenters = [-278, -160, -30, 45];
  const roads = roadCenters.map(z => polygon(-365, z - 6, 365, z + 6));
  const waterline = 153;
  const crossings = [
    [67, -278], [-222, -160], [111, -160], [89, -30],
    [176, -30], [277, -30], [-222, 45], [-222, -30], [277, 45]
  ];
  const map = {
    b: [-365, -395, 365, 205],
    road: roads.map(road => [road]),
    ground: [[polygon(-375, -405, 375, waterline), ...roads]],
    ped: [],
    plaza: [[polygon(-40, 110, 39, waterline)]],
    grass: [[polygon(-52, 67, -29, 83)], [polygon(9, 75, 31, 106)], [polygon(38, 111, 79, 128)]],
    water: [[polygon(-550, waterline, 550, 470)]],
    bed: [],
    void: [[polygon(-375, waterline, 375, 215)]],
    white: [],
    yellow: roadCenters.map(z => digitize([[-365, z], [365, z]])),
    zebra: crossings.map(([x, z], index) => [x, z, 0, 1, 7, 12, index, 1]),
    junc: crossings,
    lamps: [[-10, 125, 1, 0], [12, 116, -1, 0]],
    trees: [[-20, 111], [-25, 83], [20, 89], [48, 106]],
    lanes: roadCenters.flatMap(z => [
      { p: digitize([[-365, z + 3], [365, z + 3]]) },
      { p: digitize([[365, z - 3], [-365, z - 3]]) }
    ]),
    names: [],
    blds: [],
    ax: [1, 0],
    pedestrianCapacity: [56, 86, 140],
    sites: Object.fromEntries([
      ...JEJU_SHOPS.map(({ key, x, z }) => [key, rect(x - 11, z - 7, x + 11, z + 7).flat()]),
      ["harbor", rect(-22, 159, 25, 177).flat()]
    ])
  };

  const pathNames = [
    ["항구 돌담길", "시장 서쪽 거리", "Harbor Walk"],
    ["시장 남길", "남쪽 해안로", "Shore Road"],
    ["올레 북길", "마을 중심로", "Village Road"],
    ["애월 카페길", "선물가게 거리", "Cafe Street"],
    ["동쪽 해안길", "해안 산책로", "Coastal Walk"]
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
          const label = pathNames[index][distance > 210 ? 1 : 0];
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

  // Footprints respect the walking corridors and turn plazas.
  const fromPath = (x, z) => Math.min(...segments.map(segment => {
    const { x: sx, z: sz, dx, dz, length } = segment;
    const along = Math.max(0, Math.min(1, ((x - sx) * dx + (z - sz) * dz) / (length * length)));
    return Math.hypot(x - sx - dx * along, z - sz - dz * along);
  }));
  for (let row = 0, z = -377; z < 87; z += 26, row++) {
    for (let column = 0, x = -327; x <= 330; x += 26, column++) {
      const lot = row * 31 + column;
      if (lot % 9 === 4) continue;
      const cx = x + (lot % 5 - 2) * 0.85;
      const cz = z + (lot % 7 - 3) * 0.65;
      const width = 12 + lot % 8, depth = 12 + lot % 6;
      const distance = fromPath(cx, cz);
      if (distance < 11 + Math.hypot(width, depth) / 2 || distance > 79) continue;
      if (roadCenters.some(road => Math.abs(cz - road) < 10 + depth / 2)) continue;
      if (JEJU_SHOPS.some(shop => Math.abs(cx - shop.x) < 27 && Math.abs(cz - shop.z) < 23)) continue;
      if (Math.abs(cx) < 72 && cz > 62) continue;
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

function installJejuMap() {
  const group = new b2();
  group.visible = false;
  Dn.add(group);
  cd[JEJU_ZONE] = {
    i: JEJU_ZONE, m: jejuDistrict(), g: group, hash: new Map(), circ: new Map(),
    sig: [], glow: [], xt: [], ch: new Map(), lamp: null,
    decorate: buildJejuLandmarks
  };
}

function jejuFerry() {
  const vessel = new A0()
    .set("#e9f4ee", { r: 0.48 }).rbox(0, -0.2, 0, 43, 5.6, 14, 2.2)
    .set("#287d81", { r: 0.43 }).rbox(0, 1.65, 0, 43.1, 0.75, 14.1, 0.36)
    .set("#fff5df", { r: 0.62 }).rbox(-1, 4.15, 0, 28, 4.7, 10.5, 0.7)
    .set("#3d6468", { r: 0.46 }).rbox(-5, 7.15, 0, 16, 2.1, 7.6, 0.45)
    .set("#f5bb5e", { r: 0.7 }).box(0, 9.2, 0, 1.8, 2.6, 2.1);
  for (const side of [-1, 1]) {
    for (let x = -12; x <= 11; x += 3) {
      vessel.set("#6d9398", { r: 0.34 }).rbox(x, 4.55, side * 5.28, 1.7, 0.95, 0.16, 0.18);
    }
    vessel.set("#85a9a6", { r: 0.4 }).box(0, 2.8, side * 6.88, 40, 0.1, 0.1);
    for (let x = -18; x <= 18; x += 3) vessel.box(x, 2.46, side * 6.88, 0.11, 0.7, 0.11);
    for (const x of [-11, 11]) {
      vessel.set("#ef7832", { r: 0.65 }).add(new A2(0.55, 0.13, 7, 14), y1(x, 3.36, side * 5.45));
    }
  }
  return vessel.build();
}

function buildJejuLandmarks() {
  const stone = new A0();
  const stoneColors = ["#444545", "#56564f", "#707064", "#83817a"];
  for (const [left, right, z] of [[-171, -54, 95], [-23, -8, 112], [9, 26, 112], [44, 82, 113], [145, 230, 116], [-120, 160, -333]]) {
    for (let x = left; x <= right; x += 1.5) {
      for (let row = 0; row < 2; row++) {
        const index = Math.abs(Math.round(x * 2 + z + row)) % stoneColors.length;
        stone.set(stoneColors[index], { r: 0.94 })
          .rbox(x + row * 0.25, 0.42 + row * 0.42, z, 1.38, 0.4, 0.85, 0.13);
      }
    }
    p4(left - 0.6, z, right + 0.6, z);
  }
  x1.add(stone.mesh());

  const grove = new A0();
  for (const [x, z] of [[-18, 105], [-22, 96], [13, 98], [19, 91], [25, 85], [-88, 109], [-101, 110]]) {
    grove.set("#77543b", { r: 0.9 }).cyl(x, 0.92, z, 0.11, 0.19, 1.85, 8)
      .set("#476b43", { r: 0.86 }).ball(x, 2.15, z, 1.5, 1.15, 1.54, 12);
    for (let index = 0; index < 7; index++) {
      const angle = index * Math.PI * 2 / 7;
      grove.set(index % 2 ? "#ef9d39" : "#fa8225", { r: 0.68 })
        .ball(x + Math.cos(angle) * 1.23, 1.76 + (index % 3) * 0.27, z + Math.sin(angle) * 1.23, 0.23, 0.22, 0.23, 8);
    }
    c1(x, z, 0.22);
  }
  x1.add(grove.mesh());

  for (const { key, x, z, accent, stalls } of JEJU_SHOPS) {
    const building = new A0()
      .set("#f5dfbb", { r: 0.82 }).rbox(x, 2.7, z, 22, 5.2, 13, 0.18)
      .set("#525d59", { r: 0.9 }).rbox(x, 5.38, z, 23, 0.55, 14, 0.16)
      .set("#574b41", { r: 0.75 }).box(x, 1.55, z + 6.53, 5.2, 2.8, 0.18)
      .set("#89adac", { r: 0.35, me: 0.15 });
    for (const offset of [-7, 7]) building.box(x + offset, 1.95, z + 6.54, 5.2, 1.85, 0.15);
    for (let stripe = -10; stripe <= 10; stripe++) {
      building.set(stripe % 2 ? accent : "#fff5db", { r: 0.75 }).box(x + stripe, 3.25, z + 7.5, 1, 0.15, 2.6);
    }
    x1.add(building.mesh());
    $1(x1, p1(h3[key].n, { w: 1024, h: 260, size: 105, y: 96, sub: stalls, sy: 212, ss: 46, bg: accent, fg: "#fff9e5" }), 10, 2.18, x, 4.48, z + 6.65);
    const edges = [[x - 11, z - 6.5], [x + 11, z - 6.5], [x + 11, z + 6.5], [x - 11, z + 6.5]];
    edges.forEach(([ax, az], index) => p4(ax, az, ...edges[(index + 1) % edges.length]));
  }

  const pier = new A0().set("#c0b297", { r: 0.9 }).box(0, 0.03, 159, 6.4, 0.24, 15.2);
  for (const x of [-2.8, 2.8]) pier.set("#aaa397").box(x, 0.72, 159, 0.09, 0.88, 15.2);
  x1.add(pier.mesh());
  const vessel = new O0(jejuFerry(), k3);
  vessel.position.set(2, 0, 173);
  vessel.castShadow = true;
  x1.add(vessel);
  $1(x1, p1("여객선 탑승구", { w: 1000, h: 200, size: 125, bg: "#255f60", fg: "#fff8e9" }), 6.5, 1.4, 0, 2.7, 145.6, Math.PI);
}

function jejuShopPier(room) {
  const edge = -room.d / 2;
  room.G.set("#83b9b6", { r: 0.48 }).box(0, -0.78, edge - 10, 120, 0.26, 18)
    .set("#c4b49a", { r: 0.85 }).box(0, -0.15, edge - 1.8, 49, 0.3, 3.5)
    .set("#e8c371", { r: 0.78 }).box(0, 0.012, edge - 2.9, 49, 0.02, 0.28);
  const vessel = new O0(jejuFerry(), k3);
  vessel.scale.setScalar(0.72);
  vessel.position.set(6, -0.35, edge - 8.4);
  vessel.castShadow = true;
  room.g.add(vessel);
  room.train = vessel;
  room.tr = { s: 0, on: 0 };
}

installJejuMap();
