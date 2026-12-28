/* Built harbor district around the five configured running routes, dressed as a Jeju coastal town:
   basalt stone walls (돌담), canola flower beds (유채꽃), palm and tangerine trees, Dol Hareubang statues,
   whitewashed Aewol cafes with terracotta roofs, the 동문재래시장 arcade canopy, and a lighthouse with tetrapods. */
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

  /* ---------------- Jeju streetscape props (engine-free, verified by tests) ---------------- */
  const plan = STREET.planner({
    legs: JEJU_REGION.legs, roadCenters, blds: map.blds, sites: map.sites, junc: crossings,
    waterline, bounds: map.b, plaza: map.plaza, grass: map.grass, lamps: map.lamps, trees: map.trees
  });
  const props = {
    walls: [], canola: [], dolhareubang: [], tetrapods: [], palms: [], lighthouse: [62, 149.2], canopy: { leg: 8, from: 3, to: 52 }
  };

  // 1) Hand-placed harbor plaza & shore walls, trimmed so no wall ever crosses a running corridor.
  const fixedRuns = [
    ["x", 95, -171, -54], ["x", 112, -23, -8], ["x", 112, 9, 26], ["x", 113, 44, 82],
    ["x", 116, 145, 230], ["x", -333, -120, 160]
  ];
  for (const [axis, fixed, a, b] of fixedRuns) {
    let start = null;
    for (let v = a; v <= b + 1e-6; v += 1) {
      const x = axis === "x" ? v : fixed, z = axis === "x" ? fixed : v;
      const ok = plan.free(x, z, { minPath: 6.9, sitePad: 1.0, plaza: false, allowGrass: true, bldPad: 1.2, solid: false });
      if (ok) { if (start === null) start = v; }
      else {
        if (start !== null && v - 1 - start >= 3) {
          if (axis === "x") props.walls.push([start, fixed, v - 1, fixed]);
          else props.walls.push([fixed, start, fixed, v - 1]);
        }
        start = null;
      }
    }
    if (start !== null && b - start >= 3) {
      if (axis === "x") props.walls.push([start, fixed, b, fixed]);
      else props.walls.push([fixed, start, fixed, b]);
    }
  }

  // 2) Extra palms framing the ferry pier, harbor plaza and coastal promenade (cleared against every route).
  for (const candidate of [[-34, 132], [-30, 126], [32, 134], [-58, 108], [86, 118]]) {
    if (plan.free(candidate[0], candidate[1], { minPath: 6.9, plaza: false, sitePad: 1.0, bldPad: 1.1 })) {
      props.palms.push(candidate[0], candidate[1]);
    }
  }
  for (const key of [10, 11]) {
    const pts = JEJU_REGION.legs[key].p;
    const len = plan.polylineLen(pts);
    for (const side of [1, -1]) {
      for (let s = 16; s < len - 14; s += 32) {
        const p = plan.pointAt(pts, s);
        const x = p.x + p.nx * side * 8.9, z = p.z + p.nz * side * 8.9;
        if (!plan.free(x, z, { minPath: 7.0, sitePad: 1.0, bldPad: 1.2 })) continue;
        if (props.palms.some((v, i) => i % 2 === 0 && Math.hypot(v - x, props.palms[i + 1] - z) < 8.5)) continue;
        props.palms.push(x, z);
      }
    }
  }

  // 3) 돌담 lining the avenues and market streets (legs 7-9) with canola beds in the gaps;
  //    the café street (leg 10) and the coastal road (leg 11) get canola beds between palm trees.
  const legKeys = Object.keys(JEJU_REGION.legs).map(Number).sort((a, b) => a - b);
  for (const key of legKeys) {
    const pts = JEJU_REGION.legs[key].p;
    const len = plan.polylineLen(pts);
    const walled = key <= 9;
    for (const side of [1, -1]) {
      if (walled) {
        const offset = 10.3;
        let run = [];
        let gapIndex = 0;
        const flush = () => {
          let i = 0;
          while (i + 3 <= run.length) {
            let end = Math.min(run.length, i + 5);
            if (run.length - end < 2) end = run.length;
            const a = run[i], b = run[end - 1];
            if (Math.hypot(a.x - b.x, a.z - b.z) >= 5) props.walls.push([a.x, a.z, b.x, b.z]);
            if (end < run.length && gapIndex++ % 2 === 0) {
              const g0 = run[end], g1 = run[end + 1];
              const cx = (g0.x + g1.x) / 2, cz = (g0.z + g1.z) / 2;
              props.canola.push([cx, cz, Math.atan2(-g0.tz, g0.tx), 3.6, Math.round(g0.x * 7 + g0.z * 3)]);
            }
            i = end + 2;
          }
          run = [];
        };
        for (let s = 3; s < len - 3; s += 2.6) {
          const p = plan.pointAt(pts, s);
          const x = p.x + p.nx * side * offset, z = p.z + p.nz * side * offset;
          if (plan.free(x, z, { minPath: 8.8, sitePad: 1.2, bldPad: 1.3 })) run.push({ x, z, tx: p.tx, tz: p.tz });
          else flush();
        }
        flush();
      } else {
        // Canola flower beds punctuate the café street and coastal road on both sides.
        for (let s = 8; s < len - 8; s += 11) {
          const off = 8.7 + (Math.round(s / 11) % 2) * 1.9;
          const p = plan.pointAt(pts, s);
          const x = p.x + p.nx * side * off, z = p.z + p.nz * side * off;
          if (plan.free(x, z, { minPath: 7.4, sitePad: 1.0, bldPad: 1.2 }) &&
              !props.palms.some((v, i) => i % 2 === 0 && Math.hypot(v - x, props.palms[i + 1] - z) < 3.1)) {
            props.canola.push([x, z, Math.atan2(-p.tz, p.tx), 3.2, Math.round(x * 5 + z * 3)]);
          }
        }
      }
    }
  }

  // 5) Hydrophilic canola beds inside the harbor grass patches.
  for (const [gx0, gz0, gx1, gz1] of [[-52, 67, -29, 83], [9, 75, 31, 106], [38, 111, 79, 128]]) {
    for (let gx = gx0 + 4; gx <= gx1 - 4; gx += 7.5) {
      for (let gz = gz0 + 2.5; gz <= gz1 - 2.5; gz += 5.5) {
        if (!plan.free(gx, gz, { minPath: 6.6, allowGrass: true, plaza: false, bldPad: 1.0, solid: false })) continue;
        props.canola.push([gx, gz, 0, 2.8, Math.round(gx * 3 + gz)]);
      }
    }
  }

  // 6) Dol Hareubang basalt statues flanking market entrances and crosswalks.
  for (const shop of JEJU_SHOPS) {
    const spots = [];
    for (const dz of [8.6, 9.8]) for (let dx = -13; dx <= 13; dx += 1) {
      const x = shop.x + dx, z = shop.z + dz;
      if (plan.free(x, z, { minPath: 6.9, sitePad: 0.3, plazaPad: 0.4, bldPad: 0.9 })) spots.push([x, z, dx]);
    }
    const left = spots.filter(s => s[2] <= -4).sort((a, b) => a[2] - b[2])[0];
    const right = spots.filter(s => s[2] >= 4).sort((a, b) => b[2] - a[2])[0];
    for (const s of [left, right]) {
      if (s) props.dolhareubang.push([s[0], s[1], Math.atan2(shop.x - s[0], shop.z - s[1])]);
    }
  }
  for (const [jx, jz] of crossings) {
    const corners = [];
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      for (const [ox, oz] of [[9.0, 9.0], [9.6, 9.8], [8.6, 10.6], [10.8, 8.8]]) {
        const x = jx + sx * ox, z = jz + sz * oz;
        if (plan.free(x, z, { minPath: 6.9, roadPad: 7.2, sitePad: 0.8, bldPad: 1.0, zebraPad: 0.8 })) {
          corners.push([x, z, sx, sz]);
          break;
        }
      }
    }
    // keep a pair on opposite corners so the statue pair flanks the crossing
    if (!corners.length) continue;
    const first = corners[0];
    const partner = corners.find(c => c[2] === -first[2] && c[3] === -first[3]) || corners.find(c => c[2] !== first[2] || c[3] !== first[3]);
    for (const [x, z] of [first, partner].filter(Boolean)) props.dolhareubang.push([x, z, Math.atan2(jx - x, jz - z)]);
  }

  // (extra palms were planned with the avenue props above)

  // 6b) Fit each café's wood deck to the stretch that stays clear of the walking corridor.
  props.decks = {};
  for (const shop of JEJU_SHOPS) {
    const clear = dx => [7.6, 9.0, 10.4, 10.8].every(dz => plan.distToPath(shop.x + dx, shop.z + dz) >= 5.75);
    if (!clear(0)) continue;
    let a = 0, b = 0;
    while (a - 0.5 >= -9.6 && clear(a - 0.5)) a -= 0.5;
    while (b + 0.5 <= 9.6 && clear(b + 0.5)) b += 0.5;
    if (b - a >= 4) props.decks[shop.key] = [a, b];
  }

  // 7) Tetrapods along the shore on both sides of the harbor mouth and lighthouse.
  for (let x = -348; x <= 352; x += 8.5) {
    if (Math.abs(x) < 40 || Math.abs(x - props.lighthouse[0]) < 9) continue;
    const r = STREET.rnd(x, 11, 3);
    const z = waterline - 2.6 + (r - 0.5) * 1.8;
    props.tetrapods.push([x + (STREET.rnd(x, 5, 7) - 0.5) * 2.4, z, r * Math.PI * 2, 0.85 + r * 0.5]);
  }

  map.props = props;
  map.arch = {
    low: [4, 3, 1, 0], mid: [1, 3, 4], high: [2, 5, 1],
    tintA: STREET.linList(["#f7f2e8", "#f1e4c9", "#ead9bd", "#d6e7ea"]),
    tintB: STREET.linList(["#bfe2eb", "#dcecec", "#c4dcdf"]),
    tintC: STREET.linList(["#f8f4ec", "#f3e8d5", "#ecdcc2", "#e6e0d2"]),
    roof: STREET.linList(["#c96a3c", "#d97f3d", "#b45634", "#cf9a4e", "#bd6238"])
  };
  map.atmo = {
    day: { top: "#2c8fc2", hor: "#c9f0e6", fog: "#c2e8e0", gnd: "#8aa79b" },
    sunset: { top: "#3a5a96", hor: "#ffbf8c", fog: "#e9b796", gnd: "#6f5c52" },
    night: { top: "#071022", hor: "#243450", fog: "#182030", gnd: "#0e1016" }
  };
  map.plantTrees = plantJejuTrees;

  return map;
}

/* ---------------- Jeju trees: palm trees along the coast & café street, tangerine trees inland ---------------- */
function plantJejuTrees() {
  const palm = new A0(), citrus = new A0();
  const positions = f0.trees.map(([x, z], i) => [x, z, i]);
  positions.forEach(([x, z, i]) => {
    const coastal = z >= 70 || (x >= 50 && x <= 240 && z >= -140 && z <= 45);
    if (coastal) jejuPalmTree(palm, x, z, i + 1);
    else jejuCitrusTree(citrus, x, z, i + 1);
    c1(x, z, 0.24);
  });
  // Extra palms framing the ferry pier entrance and the harbor plaza (positions planned in jejuDistrict).
  for (let i = 0; i < f0.props.palms.length; i += 2) {
    const x = f0.props.palms[i], z = f0.props.palms[i + 1];
    jejuPalmTree(palm, x, z, 71 + i);
    c1(x, z, 0.24);
  }
  x1.add(palm.mesh());
  x1.add(citrus.mesh());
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

/* ---------------- Jeju streetscape builders ---------------- */
// Quad helpers that order the four corners so the face points along the wanted direction.
function jejuFaceQuad(b, p0, p1, p2, p3, nx, ny, nz) {
  const ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2];
  const vx = p3[0] - p0[0], vy = p3[1] - p0[1], vz = p3[2] - p0[2];
  const cx = uy * vz - uz * vy, cy = uz * vx - ux * vz, cz = ux * vy - uy * vx;
  if (cx * nx + cy * ny + cz * nz >= 0) b.quad(p0, p1, p2, p3);
  else b.quad(p0, p3, p2, p1);
}
function jejuUpQuad(b, p0, p1, p2, p3) { jejuFaceQuad(b, p0, p1, p2, p3, 0, 1, 0); }
function jejuDownQuad(b, p0, p1, p2, p3) { jejuFaceQuad(b, p0, p1, p2, p3, 0, -1, 0); }

const JEJU_BASALT = ["#3b3d40", "#4a4b4a", "#5b5b55", "#6d6b63", "#7c7a72"];
const JEJU_ROOFS = ["#c96a3c", "#d97f3d", "#b45634", "#cf9a4e", "#bd6238"];

function jejuDolhareubang(b, x, z, ry) {
  b.at(y1(x, 0.02, z, ry));
  const dark = "#424447", mid = "#55575a", light = "#686a6b";
  b.set(dark, { r: 0.95 }).rbox(0, 0.2, 0, 1.55, 0.4, 1.35, 0.08, 0, 0)
    .set(mid, { r: 0.92 }).rbox(0, 0.62, 0, 1.28, 0.46, 1.08, 0.14, 0, 0)
    .rbox(0, 1.0, 0, 1.12, 0.34, 0.96, 0.14, 0, 0)
    .set(mid, { r: 0.9 }).rbox(0, 1.42, 0, 0.98, 0.78, 0.86, 0.26, 0, 0)
    .ball(0, 1.56, 0.08, 0.5, 0.48, 0.44, 10)
    .set(light, { r: 0.88 }).rbox(0, 1.95, 0, 1.06, 0.42, 0.84, 0.2, 0, 0)
    .rbox(0, 2.42, 0, 0.92, 0.72, 0.84, 0.26, 0, 0);
  for (const s of [-1, 1]) {
    b.set(mid, { r: 0.9 }).rbox(s * 0.58, 1.62, 0.06, 0.26, 0.72, 0.36, 0.12, 0, 0)
      .ball(s * 0.26, 1.42, 0.44, 0.18, 0.17, 0.12, 6)
      .set("#efece2", { r: 0.7 }).ball(s * 0.24, 2.52, 0.41, 0.15, 0.14, 0.1, 6)
      .set("#1c1d20", { r: 0.6 }).ball(s * 0.24, 2.52, 0.5, 0.065, 0.065, 0.04, 5);
  }
  b.set(light, { r: 0.85 }).rbox(0, 2.34, 0.45, 0.25, 0.36, 0.22, 0.08, 0, 0)
    .set(dark, { r: 0.8 }).rbox(0, 2.11, 0.43, 0.38, 0.08, 0.08, 0.03, 0, 0)
    .set(dark, { r: 0.92 }).cyl(0, 2.9, 0, 0.64, 0.5, 0.22, 12)
    .set(mid, { r: 0.9 }).ball(0, 3.07, 0, 0.46, 0.3, 0.46, 10);
  b.at(null);
}

function jejuPalmTree(b, x, z, seed) {
  const h = 4.4 + STREET.rnd(x, z, seed) * 1.7;
  const lean = (STREET.rnd(z, x, seed + 2) - 0.5) * 1.5;
  const yaw = STREET.rnd(x, z, seed + 5) * Math.PI * 2;
  const lx = Math.cos(yaw) * lean, lz = Math.sin(yaw) * lean;
  const segs = 4;
  let px = x, py = 0.1, pz = z;
  for (let i = 0; i < segs; i++) {
    const t = (i + 1) / segs;
    const nx = x + lx * t * t, ny = 0.1 + h * t, nz = z + lz * t * t;
    b.set(i % 2 ? "#8a6a4a" : "#7b5c3e", { r: 0.92 }).bar([px, py, pz], [nx, ny, nz], 0.3 - t * 0.13, 7);
    px = nx; py = ny; pz = nz;
  }
  b.set("#6f5238", { r: 0.9 });
  for (let i = 0; i < 3; i++) {
    const a = i * 2.1 + seed;
    b.ball(px + Math.cos(a) * 0.32, py - 0.2, pz + Math.sin(a) * 0.32, 0.21, 0.22, 0.21, 6);
  }
  const fronds = 8;
  for (let f = 0; f < fronds; f++) {
    const a = (f / fronds) * Math.PI * 2 + STREET.rnd(x + f, z, seed) * 0.4;
    const dx = Math.cos(a), dz = Math.sin(a);
    const ry = Math.atan2(-dz, dx);
    const drop = 0.1 + STREET.rnd(f, seed, 9) * 0.3;
    const steps = [[0.55, 0.32, 0.42], [1.25, 0.44 - drop * 0.3, 0.1], [1.9, 0.3 - drop, -0.34], [2.45, 0.02 - drop * 1.9, -0.72]];
    for (let s = 0; s < steps.length; s++) {
      const [d, up, pitch] = steps[s];
      const col = ["#2f8a4a", "#3aa55a", "#2d7d45", "#44ad60"][(f + s) % 4];
      b.at(y1(px + dx * d, py + up, pz + dz * d, ry, 1, 0, pitch));
      b.set(col, { r: 0.85 }).rbox(0, 0, 0, 0.98, 0.1, 0.46 - s * 0.07, 0.04, 0, 0);
    }
    b.at(null);
  }
}

function jejuCitrusTree(b, x, z, seed) {
  const h = 1.5 + STREET.rnd(x, z, seed) * 0.5;
  b.set("#6b4a32", { r: 0.92 }).cyl(x, 0.1 + h * 0.35, z, 0.14, 0.24, h * 0.7, 8);
  const cy = 0.2 + h;
  const greens = ["#2f6d3c", "#3a7d45", "#2a6337", "#35743f"];
  for (let i = 0; i < 4; i++) {
    const a = i * 1.7 + seed;
    const rr = i === 0 ? 0 : 0.62;
    const r = i === 0 ? 1.08 : 0.8;
    b.set(greens[i % greens.length], { r: 0.86 }).ball(x + Math.cos(a) * rr, cy + (i === 0 ? 0.25 : 0.02 + (i % 2) * 0.25), z + Math.sin(a) * rr, r, r * 0.82, r, 10);
  }
  const fruit = ["#f68b22", "#ff9e2c", "#ee7a1c", "#fb9428"];
  for (let i = 0; i < 12; i++) {
    const a = STREET.rnd(x + i, z, seed + 4) * Math.PI * 2;
    const v = (STREET.rnd(x, z + i, seed + 8) - 0.35) * 1.15;
    const rr = 0.92 - Math.abs(v) * 0.35;
    b.set(fruit[i % fruit.length], { r: 0.62, e: 0.06 })
      .ball(x + Math.cos(a) * rr, cy + 0.2 + v * 0.68, z + Math.sin(a) * rr, 0.21, 0.21, 0.21, 6);
  }
}

function jejuCanolaBed(b, x, z, ry, len, seed) {
  b.set("#6b5a44", { r: 0.95 }).rbox(x, 0.09, z, len, 0.16, 1.5, 0.08, ry, 0);
  const cos = Math.cos(ry), sin = Math.sin(ry);
  const put = (lx, lz) => [x + lx * cos + lz * sin, z - lx * sin + lz * cos];
  for (let i = 0; i < 4; i++) {
    const [px, pz] = put((i - 1.5) * (len / 4.6), (i % 2 ? 0.32 : -0.32));
    b.set("#3e7c42", { r: 0.88 }).rbox(px, 0.24, pz, len / 4.7, 0.26, 0.72, 0.1, ry, 0);
  }
  const yellows = ["#f7d43a", "#fce567", "#f2b824", "#ffe15c"];
  for (let i = 0; i < 12; i++) {
    const h1 = STREET.rnd(x + i * 3.1, z, seed), h2 = STREET.rnd(z, x + i * 2.7, seed + 3);
    const [px, pz] = put((h1 - 0.5) * (len - 0.5), (h2 - 0.5) * 1.15);
    const hh = 0.36 + STREET.rnd(i, seed, 5) * 0.32;
    b.set(yellows[i % yellows.length], { r: 0.7 }).rbox(px, hh, pz, 0.36, 0.3, 0.36, 0.08, ry, 0);
  }
}

function jejuLighthouseMesh(b, x, z) {
  // basalt rock footing
  const rocks = [[0, 0.5, 0, 3.4, 0.9, 3.0], [0.9, 0.35, 0.6, 2.0, 0.7, 1.8], [-1.0, 0.4, -0.5, 2.2, 0.8, 2.0], [0.3, 0.95, -0.2, 2.5, 0.6, 2.3]];
  for (let i = 0; i < rocks.length; i++) {
    const [ox, oy, oz, rx, ry, rz] = rocks[i];
    b.set(JEJU_BASALT[i % JEJU_BASALT.length], { r: 0.96 }).ball(x + ox, oy, z + oz, rx, ry, rz, 12);
  }
  b.set("#4e4f50", { r: 0.95 }).cyl(x, 1.2, z, 1.85, 2.1, 0.5, 16);
  // red & white banded tower (tapering)
  const bands = 6;
  let y = 1.45;
  for (let i = 0; i < bands; i++) {
    const h = 1.72;
    const rB = 1.62 - i * 0.1, rT = 1.62 - (i + 1) * 0.1;
    b.set(i % 2 ? "#f7f4ee" : "#d63a2f", { r: 0.72 }).cyl(x, y + h / 2, z, rT, rB, h, 16);
    y += h;
  }
  // gallery, railing, lantern room and cap
  b.set("#f3efe6", { r: 0.7 }).cyl(x, y + 0.14, z, 1.5, 1.2, 0.28, 16);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    b.set("#b9c2c6", { r: 0.5, me: 0.4 }).rbox(x + Math.cos(a) * 1.38, y + 0.62, z + Math.sin(a) * 1.38, 0.07, 0.72, 0.07, 0.02, 0, 0);
  }
  b.set("#c8d0d4", { r: 0.5, me: 0.4 }).cyl(x, y + 0.98, z, 1.42, 1.42, 0.07, 16);
  b.set("#fff0b3", { r: 0.3, e: 2.6 }).cyl(x, y + 1.5, z, 0.82, 0.82, 1.05, 14);
  b.set("#3a3f44", { r: 0.5, me: 0.5 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    b.box(x + Math.cos(a) * 0.84, y + 1.5, z + Math.sin(a) * 0.84, 0.09, 1.1, 0.09);
  }
  b.set("#d63a2f", { r: 0.55 }).ball(x, y + 2.08, z, 0.94, 0.52, 0.94, 14)
    .set("#f3efe6", { r: 0.5, me: 0.3 }).cyl(x, y + 2.55, z, 0.06, 0.12, 0.7, 8)
    .ball(x, y + 2.95, z, 0.16, 0.16, 0.16, 8);
  // door and sea-side windows
  b.set("#31485a", { r: 0.4, e: 0.25 }).rbox(x, 2.2, z + 1.62, 0.9, 1.6, 0.2, 0.08, 0, 0)
    .rbox(x + 1.4, 4.6, z, 0.2, 0.6, 0.5, 0.06, 0, 0);
  // keeper's hut
  const hx = x - 4.4, hz = z - 0.8;
  b.set("#f6f1e6", { r: 0.86 }).rbox(hx, 1.5, hz, 3.0, 2.6, 2.6, 0.1, 0, 0)
    .set("#c96a3c", { r: 0.8 }).rbox(hx, 3.05, hz, 3.5, 0.5, 3.1, 0.12, 0, 0)
    .rbox(hx, 3.4, hz, 2.4, 0.4, 2.1, 0.1, 0, 0)
    .set("#31485a", { r: 0.4 }).box(hx + 0.9, 1.3, hz + 1.32, 0.7, 1.5, 0.08);
}

function buildJejuLandmarks() {
  const props = f0.props;

  // 1) Basalt 돌담 walls (hand harbor walls + avenue walls) with real collision.
  const stone = new A0();
  for (const [x1, z1, x2, z2] of props.walls) {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const ry = Math.atan2(-(z2 - z1), x2 - x1);
    const count = Math.max(1, Math.round(len / 1.45));
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const cx = x1 + (x2 - x1) * t, cz = z1 + (z2 - z1) * t;
      for (let row = 0; row < 2; row++) {
        const tone = JEJU_BASALT[Math.floor(STREET.rnd(cx, cz, row + 3) * JEJU_BASALT.length) % JEJU_BASALT.length];
        stone.set(tone, { r: 0.95 }).rbox(cx, 0.42 + row * 0.43, cz, (len / count) * 0.94, 0.4, row ? 0.62 : 0.82, 0.12, ry, 0);
      }
    }
    p4(x1, z1, x2, z2);
  }
  x1.add(stone.mesh());

  // 2) Yellow canola flower beds.
  const canola = new A0();
  for (const [x, z, ry, len, seed] of props.canola) jejuCanolaBed(canola, x, z, ry, len, seed);
  x1.add(canola.mesh());

  // 3) Dol Hareubang statues guarding shop fronts and crosswalks.
  const dol = new A0();
  for (const [x, z, ry] of props.dolhareubang) {
    jejuDolhareubang(dol, x, z, ry);
    c1(x, z, 0.72);
  }
  x1.add(dol.mesh());

  // 4) Coastal tetrapods and the red/white lighthouse.
  const coast = new A0();
  for (const [x, z, ry, s] of props.tetrapods) {
    const y = 0.42 * s;
    coast.set("#b7b3a8", { r: 0.92 }).ball(x, y, z, 0.5 * s, 0.5 * s, 0.5 * s, 10);
    for (const [dx, dy, dz] of [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]]) {
      coast.set((dx * dy > 0) ? "#c5c1b5" : "#a9a599", { r: 0.9 })
        .bar([x, y, z], [x + dx * 0.95 * s, y + dy * 0.95 * s, z + dz * 0.95 * s], 0.34 * s, 7);
    }
  }
  x1.add(coast.mesh());
  const [lhx, lhz] = props.lighthouse;
  const lighthouse = new A0();
  jejuLighthouseMesh(lighthouse, lhx, lhz);
  x1.add(lighthouse.mesh());
  c1(lhx, lhz, 2.6); c1(lhx - 4.4, lhz - 0.8, 1.8);
  t2.push([lhx, lhz, 26, "#ffe9a8", 0.9]);

  // 5) 동문재래시장 arcade canopy over the market stretch of leg 8.
  const canopyLeg = JEJU_REGION.legs[props.canopy.leg].p;
  const canopyStations = [];
  for (let s = props.canopy.from; s <= props.canopy.to; s += 7.4) canopyStations.push(STREET.pointAt(canopyLeg, s));
  canopyStations.push(STREET.pointAt(canopyLeg, props.canopy.to));
  const arcade = new A0();
  const profile = [[-5.8, 0, 0], [-5.8, 5.25, 0], [-3.1, 6.1, 0], [0, 6.45, 0], [3.1, 6.1, 0], [5.8, 5.25, 0], [5.8, 0, 0]];
  const archPoints = st => profile.map(([o, y]) => [st.x + st.nx * o, y, st.z + st.nz * o]);
  const arches = canopyStations.map(archPoints);
  for (let i = 0; i < arches.length; i++) {
    const a = arches[i];
    // steel posts + arch ribs
    arcade.set("#8d979c", { r: 0.45, me: 0.5 });
    arcade.bar([a[0][0], 0.05, a[0][2]], [a[1][0], 5.25, a[1][2]], 0.13, 7);
    arcade.bar([a[6][0], 0.05, a[6][2]], [a[5][0], 5.25, a[5][2]], 0.13, 7);
    for (let k = 1; k < 5; k++) arcade.bar([a[k][0], a[k][1], a[k][2]], [a[k + 1][0], a[k + 1][1], a[k + 1][2]], 0.1, 7);
    c1(a[0][0], a[0][2], 0.3); c1(a[6][0], a[6][2], 0.3);
    if (i < arches.length - 1) {
      const b2 = arches[i + 1];
      for (let k = 1; k < 5; k++) {
        const teal = (i + k) % 2 === 0;
        arcade.set(teal ? "#5cb2ac" : "#e3f1ef", { r: 0.55 });
        jejuUpQuad(arcade, a[k], a[k + 1], b2[k + 1], b2[k]);
        // underside of the canopy so it reads from below too
        arcade.set(teal ? "#3e8d88" : "#c5dfdc", { r: 0.8 });
        jejuDownQuad(arcade, a[k], a[k + 1], b2[k + 1], b2[k]);
      }
      // hanging lantern glow at each bay
      const mx = (canopyStations[i].x + canopyStations[i + 1].x) / 2, mz = (canopyStations[i].z + canopyStations[i + 1].z) / 2;
      arcade.set("#ffd98a", { r: 0.4, e: 2.4 }).ball(mx, 5.7, mz, 0.26, 0.26, 0.26, 8);
      t2.push([mx, mz, 9, "#ffcf80", 0.55]);
    }
  }
  // entrance sign facing the arriving runners
  const st0 = canopyStations[0];
  const signAngle = Math.atan2(-st0.tx, -st0.tz);
  $1(x1, p1("동문재래시장", { w: 1193, h: 200, size: 132, y: 104, bg: "#1f6f6a", fg: "#fff6df" }),
    8.6, 1.45, st0.x - st0.tx * 0.4, 5.55, st0.z - st0.tz * 0.4, signAngle);
  x1.add(arcade.mesh());

  // 6) Tangerine grove at the harbor plaza.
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

  // 7) Whitewashed coastal cafés with wood decks, sky-blue awnings and terracotta roofs.
  JEJU_SHOPS.forEach(({ key, x, z, accent, stalls }, index) => {
    const building = new A0();
    const wall = index === 1 ? "#f4e7c9" : "#f8f4ea";
    // basalt plinth, plastered wall, wood beam trim
    building.set("#4a4c4e", { r: 0.95 }).rbox(x, 0.45, z, 22.25, 0.9, 13.25, 0.1, 0, 0)
      .set(wall, { r: 0.86 }).rbox(x, 2.55, z, 22, 4.4, 13, 0.16, 0, 0)
      .set("#8a5b36", { r: 0.8 }).rbox(x, 4.82, z, 22.5, 0.26, 13.5, 0.1, 0, 0);
    // gable terracotta roof (ridge along x)
    const roofA = JEJU_ROOFS[index % JEJU_ROOFS.length], roofB = JEJU_ROOFS[(index + 2) % JEJU_ROOFS.length];
    const eaveY = 4.95, ridgeY = 6.55, ov = 0.7;
    const strips = 11;
    for (let i = 0; i < strips; i++) {
      const xa = x - 11 - ov + (22 + ov * 2) * i / strips, xb = x - 11 - ov + (22 + ov * 2) * (i + 1) / strips;
      const col = i % 2 ? roofA : roofB;
      building.set(col, { r: 0.78 });
      jejuUpQuad(building, [xa, eaveY, z + 6.5 + ov], [xb, eaveY, z + 6.5 + ov], [xb, ridgeY, z], [xa, ridgeY, z]);
      jejuUpQuad(building, [xa, eaveY, z - 6.5 - ov], [xb, eaveY, z - 6.5 - ov], [xb, ridgeY, z], [xa, ridgeY, z]);
    }
    building.set("#9c4c2d", { r: 0.8 }).rbox(x, ridgeY + 0.08, z, 23.4, 0.2, 0.5, 0.08, 0, 0);
    // gable ends
    for (const sx of [-1, 1]) {
      building.set(wall, { r: 0.86 });
      jejuFaceQuad(building, [x + sx * 11.02, 4.78, z - 6.5], [x + sx * 11.02, 4.78, z + 6.5], [x + sx * 11.02, ridgeY - 0.2, z], [x + sx * 11.02, ridgeY - 0.2, z], sx, 0, 0);
    }
    // sky-blue striped awning over the front
    for (let i = 0; i < 21; i++) {
      const xa = x - 10.5 + i, xb = x - 10.5 + i + 1;
      building.set(i % 2 ? "#66c3e6" : "#f7f5ec", { r: 0.7 });
      jejuUpQuad(building, [xa, 3.42, z + 7.2], [xb, 3.42, z + 7.2], [xb, 2.98, z + 8.85], [xa, 2.98, z + 8.85]);
    }
    building.set("#4ba6c9", { r: 0.7 }).rbox(x, 2.83, z + 8.88, 21, 0.3, 0.08, 0.02, 0, 0);
    // door + windows on the shop front
    building.set("#574b41", { r: 0.75 }).box(x, 1.55, z + 6.53, 5.2, 2.8, 0.18)
      .set("#89adac", { r: 0.35, me: 0.15 });
    for (const offset of [-7, 7]) building.box(x + offset, 1.95, z + 6.54, 5.2, 1.85, 0.15);
    // wood deck with railing, tables and parasols (clipped to the range that stays clear of the walking corridor)
    const deckRange = f0.props.decks[key];
    const deckZ = z + 9.05;
    if (deckRange) {
      const [dx0, dx1] = deckRange;
      const deckW = dx1 - dx0;
      const plank = Math.max(3, Math.round(deckW / 1.5));
      for (let i = 0; i < plank; i++) {
        building.set(i % 3 === 0 ? "#c49261" : i % 3 === 1 ? "#b98554" : "#a87548", { r: 0.85 })
          .box(x + dx0 + (i + 0.5) * deckW / plank, 0.2, deckZ, deckW / plank - 0.04, 0.12, 3.3);
      }
      building.set("#9a6b42", { r: 0.85 });
      for (const px of [dx0, dx1]) for (const pz of [-1.5, 1.5]) building.box(x + px, 0.42, deckZ + pz, 0.16, 0.55, 0.16);
      for (const [px, pz, w, d] of [[(dx0 + dx1) / 2, 1.62, deckW + 0.3, 0.08], [dx0 - 0.12, 0, 0.08, 3.3], [dx1 + 0.12, 0, 0.08, 3.3]]) {
        building.box(x + px, 0.86, deckZ + pz, w, 0.07, d);
        for (let t = -1; t <= 1; t++) building.box(x + px + (w > 1 ? t * (w / 2 - 0.1) : 0), 0.62, deckZ + pz + (d > 1 ? t * 1.5 : 0), 0.09, 0.55, 0.09);
      }
      const parasolCols = ["#58bfe4", "#f4c95d", "#f28b6b", "#7fd0b8"];
      for (const frac of [0.24, 0.76]) {
        const tx = x + dx0 + deckW * frac, tz = deckZ + 0.2;
        building.set("#8a8f92", { r: 0.5, me: 0.4 }).cyl(tx, 0.78, tz, 0.06, 0.07, 0.86, 8)
          .set("#efe9dc", { r: 0.7 }).cyl(tx, 1.25, tz, 0.62, 0.62, 0.06, 14)
          .set("#8a8f92", { r: 0.5, me: 0.4 }).cyl(tx, 1.95, tz, 0.05, 0.06, 1.4, 8)
          .set(parasolCols[(index + Math.round(frac * 4)) % parasolCols.length], { r: 0.75 }).cyl(tx, 2.7, tz, 0.06, 1.45, 0.55, 14);
        for (const o of [-0.9, 0.9]) building.set("#b98554", { r: 0.85 }).box(tx + o, 0.72, tz - 0.55, 0.42, 0.34, 0.42);
      }
    }
    x1.add(building.mesh());
    $1(x1, p1(h3[key].n, { w: 1193, h: 260, size: 105, y: 96, sub: stalls, sy: 212, ss: 46, bg: accent, fg: "#fff9e5" }), 10, 2.18, x, 4.48, z + 6.65);
    const edges = [[x - 11, z - 6.5], [x + 11, z - 6.5], [x + 11, z + 6.5], [x - 11, z + 6.5]];
    edges.forEach(([ax, az], i) => p4(ax, az, ...edges[(i + 1) % edges.length]));
  });

  // 8) Terracotta tile roofs & basalt plinths over the low-rise town blocks.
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
    const top = 4.2 + (bld.f - 1) * 3.3; // axis height: engine wall top sits at top + 1.0, flat roof cap at top + 0.3
    // basalt plinth ring
    roofs.set("#474a4d", { r: 0.95 });
    roofs.box(cx, 0.55, minZ - 0.08, w + 0.3, 1.1, 0.2).box(cx, 0.55, maxZ + 0.08, w + 0.3, 1.1, 0.2)
      .box(minX - 0.08, 0.55, cz, 0.2, 1.1, d + 0.3).box(maxX + 0.08, 0.55, cz, 0.2, 1.1, d + 0.3);
    if (bld.f <= 2) {
      const ov = 0.66, ridgeY = top + 2.42, eaveY = top + 1.02;
      const toneA = JEJU_ROOFS[bld.s % JEJU_ROOFS.length], toneB = JEJU_ROOFS[(bld.s + 2) % JEJU_ROOFS.length];
      const alongX = w >= d;
      const strips = Math.max(2, Math.round((alongX ? w : d) / 2.4));
      for (let i = 0; i < strips; i++) {
        roofs.set(i % 2 ? toneA : toneB, { r: 0.8 });
        if (alongX) {
          const xa = minX - ov + (w + ov * 2) * i / strips, xb = minX - ov + (w + ov * 2) * (i + 1) / strips;
          jejuUpQuad(roofs, [xa, eaveY, minZ - ov], [xb, eaveY, minZ - ov], [xb, ridgeY, cz], [xa, ridgeY, cz]);
          jejuUpQuad(roofs, [xa, eaveY, maxZ + ov], [xb, eaveY, maxZ + ov], [xb, ridgeY, cz], [xa, ridgeY, cz]);
        } else {
          const za = minZ - ov + (d + ov * 2) * i / strips, zb = minZ - ov + (d + ov * 2) * (i + 1) / strips;
          jejuUpQuad(roofs, [minX - ov, eaveY, za], [minX - ov, eaveY, zb], [cx, ridgeY, zb], [cx, ridgeY, za]);
          jejuUpQuad(roofs, [maxX + ov, eaveY, za], [maxX + ov, eaveY, zb], [cx, ridgeY, zb], [cx, ridgeY, za]);
        }
      }
      roofs.set("#9c4c2d", { r: 0.82 });
      if (alongX) roofs.box(cx, ridgeY + 0.06, cz, w + ov * 2, 0.18, 0.42);
      else roofs.box(cx, ridgeY + 0.06, cz, 0.42, 0.18, d + ov * 2);
    } else {
      // flat roofs with a parapet and an occasional orange water tank
      roofs.set("#c0683c", { r: 0.82 }).box(cx, top + 0.42, cz, w - 0.4, 0.14, d - 0.4);
      roofs.set("#e7ded0", { r: 0.85 });
      roofs.box(cx, top + 0.9, minZ + 0.12, w + 0.1, 0.5, 0.24).box(cx, top + 0.9, maxZ - 0.12, w + 0.1, 0.5, 0.24)
        .box(minX + 0.12, top + 0.9, cz, 0.24, 0.5, d + 0.1).box(maxX - 0.12, top + 0.9, cz, 0.24, 0.5, d + 0.1);
      if (bld.s % 3 === 0) {
        roofs.set("#e58a3c", { r: 0.7 }).cyl(cx + w * 0.22, top + 1.2, cz - d * 0.18, 0.6, 0.6, 1.2, 12)
          .set("#cfd4d6", { r: 0.5, me: 0.3 }).cyl(cx + w * 0.22, top + 1.86, cz - d * 0.18, 0.66, 0.66, 0.14, 12);
      }
    }
  }
  x1.add(roofs.mesh());

  // 9) Harbor pier, ferry and gateway sign.
  const pier = new A0().set("#c0b297", { r: 0.9 }).box(0, 0.03, 159, 6.4, 0.24, 15.2);
  for (const x of [-2.8, 2.8]) pier.set("#aaa397").box(x, 0.72, 159, 0.09, 0.88, 15.2);
  x1.add(pier.mesh());
  const vessel = new O0(jejuFerry(), k3);
  vessel.position.set(2, 0, 173);
  vessel.castShadow = true;
  x1.add(vessel);
  $1(x1, p1("여객선 탑승구", { w: 929, h: 200, size: 125, bg: "#255f60", fg: "#fff8e9" }), 6.5, 1.4, 0, 2.7, 145.6, Math.PI);

  // Re-bake the street lightmap now that the arcade lanterns and lighthouse glow exist.
  wd();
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
