/* Stylized harbor built in the same scene and collision system as the city maps. */
function installJejuMap() {
  const polygon = points => points.flatMap(([x, z]) => [x * 10, z * 10]);
  const rectangle = (left, top, right, bottom) =>
    polygon([[left, top], [right, top], [right, bottom], [left, bottom]]);
  const road = rectangle(-139, -27, 139, -17);
  const grounds = rectangle(-150, -125, 150, 112);
  const roadHole = [...road];
  const harbor = rectangle(-148, 93, 148, 112);

  const map = {
    b: [-145, -120, 145, 150],
    road: [[road]],
    ground: [[grounds, roadHole]],
    ped: [],
    plaza: [[rectangle(-16, 67, 18, 112)], [rectangle(-106, -16, -65, 15)], [rectangle(53, -71, 99, -49)]],
    grass: [
      [rectangle(-139, -112, 137, -79)], [rectangle(-126, 9, -105, 80)],
      [rectangle(-23, 62, -8, 79)], [rectangle(9, 53, 26, 80)]
    ],
    water: [[rectangle(-370, 112, 370, 360)]],
    bed: [],
    void: [[rectangle(-150, 112, 150, 151)]],
    white: [],
    yellow: [polygon([[-139, -22], [139, -22]])],
    zebra: [[-84, -22, 0, 1, 4.8, 9.2], [85, -22, 0, 1, 4.8, 9.2]],
    lamps: [
      [-18, 85, 1, 0], [-67, 44, 0, 1], [-99, 3, 1, 0],
      [-67, -65, 0, 1], [3, -64, 0, 1], [85, -70, -1, 0],
      [91, 17, -1, 0], [61, 69, 0, 1], [20, 77, 0, 1]
    ],
    trees: [[-44, 49, 4], [-54, 61, 4], [-108, 19, 5], [-109, -46, 5], [-60, -68, 5], [-36, -67, 4], [14, -69, 4], [35, -70, 5], [96, -47, 4], [105, 14, 4], [100, 58, 5], [26, 68, 4]],
    lanes: [{ p: [-1390, -195, 1390, -195] }, { p: [1390, -245, -1390, -245] }],
    names: [
      { n: "항구 돌담길", e: "Harbor Walk", w: 5, p: polygon([[0, 92], [-10, 64], [-29, 51], [-70, 46], [-86, 30], [-84, -12]]) },
      { n: "바람시장 골목", e: "Market Lane", w: 5, p: polygon([[-84, -12], [-84, -36], [-62, -55], [70, -56]]) },
      { n: "해안 산책로", e: "Coastal Walk", w: 5, p: polygon([[73, -62], [86, -40], [86, 38], [61, 67], [15, 84], [0, 101]]) }
    ],
    blds: [],
    junc: [],
    ax: [1, 0],
    sites: {
      jejuMarket: [-103, -47, -89, -47, -89, -37, -103, -37],
      jejuGifts: [66, -83, 80, -83, 80, -73, 66, -73],
      harbor: [-12, 122, 26, 122, 26, 136, -12, 136]
    }
  };
  map.plaza.push([harbor]);

  const group = new b2();
  group.visible = false;
  Dn.add(group);
  cd[JEJU_ZONE] = {
    i: JEJU_ZONE, m: map, g: group, hash: new Map(), circ: new Map(),
    sig: [], glow: [], xt: [], ch: new Map(), lamp: null,
    decorate: buildJejuLandmarks
  };
}

function buildJejuLandmarks() {
  const stone = new A0();
  const stoneColors = ["#444545", "#56564f", "#707064", "#83817a"];
  for (const [left, right, z] of [[-72, -33, 55], [-69, 58, -69], [30, 67, 87], [-118, -99, -12], [-23, -8, 77], [9, 26, 77]]) {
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
  for (const [x, z] of [[-18, 72], [-12, 68], [13, 72], [19, 67], [23, 60]]) {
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

  for (const [key, x, z, accent] of [
    ["jejuMarket", -96, -42, "#ca713d"],
    ["jejuGifts", 73, -78, "#388d83"]
  ]) {
    const shop = h3[key];
    const building = new A0()
      .set("#f5dfbb", { r: 0.82 }).rbox(x, 2.45, z, 14, 4.7, 10, 0.18)
      .set("#525d59", { r: 0.9 }).rbox(x, 4.88, z, 15, 0.55, 11, 0.16)
      .set("#574b41", { r: 0.75 }).box(x, 1.55, z + 5.03, 4.2, 2.8, 0.18)
      .set("#89adac", { r: 0.35, me: 0.15 });
    for (const offset of [-4.4, 4.4]) building.box(x + offset, 1.95, z + 5.04, 2.8, 1.85, 0.15);
    for (let stripe = -6; stripe <= 6; stripe++) {
      building.set(stripe % 2 ? accent : "#fff5db", { r: 0.75 }).box(x + stripe, 3.25, z + 5.8, 1, 0.15, 2.4);
    }
    x1.add(building.mesh());
    $1(x1, p1(shop.n, { w: 880, h: 180, size: 116, bg: accent, fg: "#fff9e5" }), 7, 1.34, x, 4.12, z + 5.15);
    p4(x - 7.2, z + 5, x + 7.2, z + 5);
    p4(x - 7.2, z - 5, x - 7.2, z + 5);
    p4(x + 7.2, z - 5, x + 7.2, z + 5);
    p4(x - 7.2, z - 5, x + 7.2, z - 5);
  }

  const ferry = new A0()
    .set("#e9f4ee", { r: 0.48 }).rbox(7, -0.2, 129, 39, 5.6, 13.5, 2.2)
    .set("#287d81", { r: 0.43 }).rbox(7, 1.65, 129, 39, 0.75, 13.65, 0.36)
    .set("#fff5df", { r: 0.62 }).rbox(5, 4.15, 129, 27, 4.7, 10.5, 0.7)
    .set("#3d6468", { r: 0.46 }).rbox(0, 7.15, 129, 16, 2.1, 7.6, 0.45)
    .set("#f5bb5e", { r: 0.7 }).box(4, 9.2, 129, 1.8, 2.6, 2.1)
    .set("#bfb09a", { r: 0.89 }).box(0, 0.14, 115, 5.3, 0.23, 11.6);
  for (let x = -6; x <= 14; x += 3) {
    ferry.set("#6d9398", { r: 0.34 }).rbox(x, 4.55, 123.67, 1.7, 0.95, 0.16, 0.18);
  }
  x1.add(ferry.mesh());
  $1(x1, p1("여객선 탑승구", { w: 1000, h: 200, size: 125, bg: "#255f60", fg: "#fff8e9" }), 6.5, 1.4, 0, 2.7, 102.6, Math.PI);
}

installJejuMap();
