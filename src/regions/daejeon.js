/* Daejeon products, shops and itineraries. Coordinates are in the existing map's units. */
const DAEJEON_REGION = {
  id: "daejeon",
  createLegs: daejeonLegs,
  name: "대전",
  item: "빵",
  stamina: "빵심",
  shopMenu: "빵 도감",
  dexTitle: "성심당 빵 도감",
  routeTitle: "빵지순례 노선",
  intro: "대전 골목을 달려 성심당 빵을 모으고,<br>열차가 떠나기 전에 역으로 돌아오세요.",
  kicker: "대전역에서 출발하는 3D 빵지순례",
  cover: "./assets/daejeon-bakery.webp",
  coverAlt: "빵 봉투를 든 러너가 대전의 빵집 앞에서 열차를 향해 달리는 모습",
  footer: "비공식 팬 게임 · 지도 자료 © OpenStreetMap contributors",
  saveKey: "bbangrush_v2",
  legacySaveKey: "bbangrush1",
  // Rideable public bike. Every leg can place stations along its path (`stations`) or start mounted (`bike: 1`).
  transport: {
    id: "tashu",
    name: "타슈",
    sign: "타슈",
    color: "#1ea35a",
    accent: "#f4fffb",
    ring: "#35e0b0",
    model: "bike",
    hint: "원 안에 들어가면 탑니다",
    dismountHint: "X 키를 누르면 내립니다",
    touchDismountHint: "하차 버튼을 누르면 내립니다",
    mount: "타슈를 탔습니다. 빨라지는 대신 크게 돕니다",
    dismount: "타슈에서 내렸습니다",
    ach: "tashu_rider"
  },
  products: {
    soboro:{n:"튀김소보로",p:1700,c:"#c07a2c",h:.075,bake:1.5},
    chive:{n:"판타롱부추빵",p:2e3,c:"#d9a24e",h:.07,bake:2.1},
    echo:{n:"보문산메아리",p:6e3,c:"#e0a24a",h:.11,bake:3},
    baguette:{n:"명란바게트",p:3800,c:"#c98a3e",h:.075,bake:3.4},
    roll:{n:"순수롤",p:9e3,c:"#f0dca8",h:.12,bake:4.6},
    siru:{n:"딸기시루",p:43e3,c:"#d63a3a",h:.2,bake:6.8},
    yaki:{n:"야끼소바빵",p:4500,c:"#8a4a22",h:.095,bake:2},
    olive:{n:"올리브샌드위치",p:6500,c:"#6f8a3a",h:.095,bake:2},
    matcha:{n:"말차순크림빵",p:3500,c:"#7ea04a",h:.08,bake:2},
    melon:{n:"초코메론빵",p:3200,c:"#5e3520",h:.085,bake:2},
    gift:{n:"튀소세트",p:10200,c:"#e0a62e",h:.11,bake:2},
    noodle:{n:"가락국수빵",p:4200,c:"#e8c98a",h:.095,bake:2},
    honam:{n:"호남선 단팥빵",p:3600,c:"#8a4a26",h:.08,bake:2},
    cherry:{n:"벚꽃크림빵",p:3800,c:"#f0a8bd",h:.085,bake:2},
    lake:{n:"대청호 물결빵",p:5200,c:"#4f9fc4",h:.085,bake:2}
  },
  stores: {
    hq: {
      n:"성심당 본점",s:"본점",area:"은행동",only:["echo","baguette"],st:[["soboro",24],["chive",20],["echo",14],["baguette",12],["soboro",20],["baguette",14],["chive",18],["echo",12]],
      interior: { width: 23, depth: 15, wide: true, wall: "#f3e3c3", accent: "#a8261e", crowd: 13, crowdLimit: 24, sign: "성심당", signSize: 190, space: 34, subtitle: "갓 구운 빵, 오늘도 줄이 깁니다" }
    },
    lotte: {
      n:"성심당 롯데점",s:"롯데점",area:"롯데백화점 대전점 1층",only:["yaki","olive"],st:[["yaki",14],["olive",10],["soboro",16],["chive",14],["yaki",12],["olive",10]],
      interior: { width: 20, depth: 14, wall: "#f4f1ec", accent: "#8a1f2c", crowd: 10, crowdLimit: 18, subtitle: "야끼소바빵은 여기에만 있습니다" }
    },
    dcc: {
      n:"성심당 DCC점",s:"DCC점",area:"대전컨벤션센터 1층",only:["matcha","melon","roll","siru"],st:[["matcha",14],["melon",14],["siru",4],["soboro",14],["melon",12],["matcha",12],["roll",6],["chive",12]],
      interior: { width: 23, depth: 15, wide: true, wall: "#e3ecdf", accent: "#3f6b32", crowd: 11, crowdLimit: 20, extraPlants: true, subtitle: "말차순크림빵과 초코메론빵은 여기에만 있습니다" }
    },
    stn: {
      n:"성심당 대전역점",s:"대전역점",area:"대전역 2층",only:["gift"],st:[["gift",5],["soboro",10],["chive",8],["soboro",8],["gift",4],["chive",6]],
      interior: { width: 17, depth: 11.5, wall: "#eef1f2", crowd: 5, crowdLimit: 9, station: true }
    },
    sdj: {
      n:"성심당 서대전역점",s:"서대전역점",area:"가상 지점 \xB7 실제로는 없습니다",only:["noodle","honam"],fic:1,st:[["noodle",14],["honam",12],["soboro",16],["chive",12],["honam",10],["noodle",12]],
      interior: { width: 20, depth: 14, wall: "#efe6d6", accent: "#2a5f9e", crowd: 9, crowdLimit: 16, subtitle: "가상 지점 · 가락국수빵은 상상 속에만 있습니다" }
    },
    stj: {
      n:"성심당 신탄진역점",s:"신탄진역점",area:"가상 지점 \xB7 실제로는 없습니다",only:["cherry","lake"],fic:1,st:[["cherry",14],["lake",12],["soboro",14],["chive",10],["lake",10],["cherry",12],["chive",10],["soboro",12]],
      interior: { width: 23, depth: 15, wide: true, wall: "#f8e6ea", accent: "#c25a7c", crowd: 11, crowdLimit: 20, subtitle: "가상 지점 · 벚꽃크림빵은 상상 속에만 있습니다" }
    }
  },
  lore: {
    soboro: { desc: "1980년 탄생한 대전의 상징. 바삭한 소보로 속에 달콤한 팥앙금이 가득합니다.", branch: "본점·전 지점" },
    chive: { desc: "향긋한 부추와 계란, 햄이 조화로운 성심당 3대 시그니처 빵입니다.", branch: "본점·전 지점" },
    echo: { desc: "대전 보문산의 능선을 닮은 겹겹이 패스트리. 달콤한 시럽 풍미가 일품입니다.", branch: "본점 한정" },
    baguette: { desc: "짭짤하고 고소한 명란 마요네즈를 듬뿍 바른 겉바속촉 바게트입니다.", branch: "본점 한정" },
    roll: { desc: "부드러운 카스텔라 시트에 진한 우유 생크림을 말아낸 케이크부띠끄 인기작.", branch: "DCC점 한정" },
    siru: { desc: "제철 딸기를 아낌없이 쌓아 올린 오픈런의 전설! 쟁반 균형에 주의하세요.", branch: "DCC점 한정" },
    yaki: { desc: "감칠맛 가득한 볶음면과 소스가 듬뿍 들어간 롯데점 시그니처 조리빵.", branch: "롯데점 한정" },
    olive: { desc: "올리브 치아바타에 신선한 채소와 치즈를 채운 담백한 샌드위치.", branch: "롯데점 한정" },
    matcha: { desc: "쌉싸름하고 진한 말차 생크림이 듬뿍 들어간 부드러운 크림빵.", branch: "DCC점 한정" },
    melon: { desc: "바삭한 초코 쿠키 크러스트가 덮인 달콤한 메론빵.", branch: "DCC점 한정" },
    gift: { desc: "튀김소보로와 부추빵을 알차게 담은 대전역 귀경 필수 선물 세트!", branch: "대전역점 한정" },
    noodle: { desc: "서대전역의 추억을 담은 상상 메뉴. 쫄깃한 식감의 가락국수 모티브 빵!", branch: "서대전역(가상)" },
    honam: { desc: "호남선 기차 여행의 낭만을 담은 달콤한 통단팥빵.", branch: "서대전역(가상)" },
    cherry: { desc: "신탄진 벚꽃길을 닮은 분홍빛 크림이 가득한 봄 감성 빵.", branch: "신탄진역(가상)" },
    lake: { desc: "대청호의 잔잔한 물결을 표현한 촉촉한 크림 패스트리.", branch: "신탄진역(가상)" }
  },
  achievements: [
    { id: "first_clear", title: "첫 빵지순례", desc: "기차를 놓치지 않고 첫 심부름 완주", reward: 10000, icon: "1ST" },
    { id: "soboro10", title: "튀소 마스터", desc: "튀김소보로 누적 10개 이상 구매", reward: 8000, icon: "10X" },
    { id: "perfect_box", title: "무결점 배달", desc: "빵 상태 95% 이상으로 심부름 완주", reward: 20000, icon: "95%" },
    { id: "early_bird", title: "KTX 여유 탑승", desc: "남은 시간 2분 이상 남기고 완주", reward: 15000, icon: "2M+" },
    { id: "tashu_rider", title: "타슈 라이더", desc: "대전 공영자전거 타슈 탑승하기", reward: 5000, icon: "BIKE" },
    { id: "coupon30", title: "쿠폰 수집가", desc: "한 번의 여정에서 빵 쿠폰 30장 이상 획득", reward: 10000, icon: "30+" },
    { id: "first_place", title: "대전 1등 러너", desc: "레이스 구간에서 1등으로 지점 도착", reward: 12000, icon: "#1" },
    { id: "tycoon3", title: "대전역 사장님", desc: "빵 타이쿤에서 시설 3개 이상 오픈", reward: 25000, icon: "CEO" },
    { id: "extra_clear", title: "가상 지점 탐험가", desc: "서대전·신탄진 번외편 완주", reward: 15000, icon: "EX" },
    { id: "rank_s", title: "전설의 S랭크", desc: "심부름 최종 평가 S등급 달성", reward: 30000, icon: "S" }
  ],
  collectionAchievement: { product: "soboro", count: 10, id: "soboro10" },
  rivals: {
    main: [
      { n: "은행동 튀소장인", d: 2, h: 35, t: 35, s: 118500 },
      { n: "KTX 첫차러너", d: 1, h: 23, t: 23, s: 94200 },
      { n: "갑천 타슈요정", d: 1, h: 23, t: 23, s: 86400 },
      { n: "딸기시루 오픈런", d: 1, h: 22, t: 23, s: 78100 },
      { n: "대전 빵순이", d: 0, h: 13, t: 13, s: 54300 }
    ],
    extra: [
      { n: "서대전 가락국수", d: 2, h: 18, t: 18, s: 76200 },
      { n: "신탄진 벚꽃러너", d: 1, h: 13, t: 13, s: 61800 },
      { n: "대청호 물결", d: 0, h: 8, t: 8, s: 41200 }
    ]
  },
  marks: [
    { id: "seed1", l: 1, n: "튀소 원정대장", s: 145, o: 1.2, k: 1, msg: 4 },
    { id: "seed2", l: 1, n: "첫차 민수", s: 410, o: -1.0, k: 0, msg: 3 },
    { id: "seed3", l: 2, n: "부산 빵순이", s: 240, o: 0.8, k: 1, msg: 7 },
    { id: "seed4", l: 3, n: "명란 지은", s: 310, o: -0.6, k: 1, msg: 6 },
    { id: "seed5", l: 4, n: "캐리어 준", s: 190, o: 1.1, k: 0, msg: 5 }
  ],
  tycoon: {
    name: "빵 타이쿤",
    storeName: "내 빵집 · 대전역점",
    kind: "빵집",
    startLabel: "내 빵집 열기",
    finalName: "전국 빵지순례 성지",
    wall: "#efe0c2",
    accent: "#7a2018",
    transport: "KTX",
    nextArrival: "다음 열차",
    supplyHint: "오븐 앞에서 <b>갓 구운 빵</b>을 받으세요",
    supplyUpgrade: ["오븐 화력", "굽기 {v}%"],
    firstProduct: "soboro",
    production: {
      soboro: [-10, -9], chive: [-6.4, -5.2], echo: [-2.8, -1.4],
      baguette: [0.8, 2.4], roll: [6.6, 6.7, "cold"], siru: [10.2, 10.3, "cold"]
    },
    wingRequired: ["roll", "siru", "run3"],
    facilities: [
      ["cash1", "계산 직원", 12e3, -10.7, 1.7],
      ["chive", "부추빵 오븐", 26e3],
      ["run1", "진열 직원", 48e3, -10.6, -3.6],
      ["echo", "메아리 오븐", 9e4],
      ["reg2", "계산대 하나 더", 15e4, -0.6, 4.4],
      ["baguette", "명란바게트 오븐", 24e4],
      ["run2", "진열 직원 둘째", 33e4, -4.6, -3.6],
      ["wing", "케이크관 확장", 52e4, 2.9, 1.6],
      ["roll", "순수롤 작업대", 7e5],
      ["run3", "진열 직원 셋째", 95e4, 4.6, -3.6],
      ["siru", "딸기시루 작업대", 14e5],
      ["gold", "빵지순례 성지 간판", 3e6, 2.9, 3.4]
    ],
    ranks: [
      [0, "새내기 빵집"],
      [1e5, "대전역 명물"],
      [6e5, "은행동 소문난 집"],
      [25e5, "대전 대표 빵집"],
      [8e6, "전국 빵지순례 성지"]
    ]
  },
  courses: {
    main: {
      mapPaths: ["M150 0 C128 60 118 74 132 112 S172 190 150 206", "M0 40 C60 44 100 40 140 46 S250 20 360 24"],
      name: "본편", departure: "KTX", start: "대전역", storeDescription: "성심당 4개 지점",
      settings: [
        { n: "여유", t: 640, l: { soboro: 3, chive: 2, echo: 1, yaki: 2, melon: 2, matcha: 1, gift: 1 }, k: 0.8 },
        { n: "보통", t: 480, l: { soboro: 4, chive: 3, echo: 2, baguette: 2, yaki: 3, olive: 2, matcha: 3, melon: 2, siru: 1, gift: 1 }, k: 1 },
        { n: "급행", t: 390, l: { soboro: 6, chive: 4, echo: 3, baguette: 3, yaki: 4, olive: 3, matcha: 4, melon: 4, roll: 1, siru: 1, gift: 2 }, k: 1.5 }
      ],
      steps: [
        { leg: 1 }, { store: "hq", intro: [2, "성심당 본점"], queueSeconds: 1.4 },
        { leg: 2 }, { store: "lotte", repack: true },
        { leg: 3 }, { store: "dcc", repack: true },
        { leg: 4 }, { store: "stn" }
      ],
      sharedProducts: ["soboro", "chive"],
      map: {
        hq: [262, 176, 24], lotte: [74, 104, 24], dcc: [84, 26, -14], stn: [312, 142, -14]
      }
    },
    extra: {
      mapPaths: ["M150 0 C128 60 118 74 132 112 S172 190 150 206", "M0 40 C60 44 100 40 140 46 S250 20 360 24"],
      name: "번외편", departure: "기차", start: "서대전역", storeDescription: "가상 지점 2곳", fictional: true,
      settings: [
        { n: "여유", t: 330, l: { soboro: 2, noodle: 2, honam: 1, cherry: 2, lake: 1 }, k: 0.8 },
        { n: "보통", t: 250, l: { soboro: 3, noodle: 3, honam: 2, cherry: 3, lake: 2 }, k: 1 },
        { n: "급행", t: 205, l: { soboro: 4, noodle: 4, honam: 3, cherry: 4, lake: 3 }, k: 1.5 }
      ],
      steps: [{ leg: 5 }, { store: "sdj", repack: true }, { leg: 6 }, { store: "stj", exitLabel: "기차를 타러" }],
      map: { sdj: [112, 168, -14], stj: [276, 44, -14] }
    }
  },
  stops: [
    { n: "대전역", k: "달리기", s: "여섯 명이 본점까지 달립니다. 부스터와 타슈로 먼저 도착하세요.", course: "main", step: 0, time: 1, label: "대전역에서 출발" },
    { n: "성심당 본점", k: "빵 고르기", s: "튀김소보로와 부추빵, 본점에만 있는 보문산메아리와 명란바게트.", course: "main", step: 1, time: 0.81 },
    { n: "롯데백화점", k: "타슈 + 빵", s: "계룡로를 달려 롯데점으로. 야끼소바빵과 올리브샌드위치.", course: "main", step: 2, time: 0.73 },
    { n: "DCC", k: "타슈 + 빵", s: "엑스포다리로 갑천을 건너 DCC점으로. 말차순크림빵, 초코메론빵, 딸기시루.", course: "main", step: 4, time: 0.52 },
    { n: "대전역점", k: "돌아가기", s: "빵이 눌리지 않게 돌아와 튀소세트까지 사고 KTX를 탑니다.", course: "main", step: 6, time: 0.28 },
    { n: "빵 타이쿤", k: "내 빵집", s: "번 돈으로 대전역점에 내 빵집을 열고 넓혀 갑니다.", mode: "tycoon", label: "내 빵집 열기" },
    { n: "번외편", k: "가상 지점", s: "서대전역과 신탄진역에는 성심당이 없습니다. 있다면 어떨까 상상한 두 곳입니다.", course: "extra", step: 0, time: 1, label: "번외편 출발", secondary: true }
  ],
  resultZone: 0,
  resultView: ({ point, station }) => [point(station, -26, 30), point(station, -2, 0), 2.6, 6.5]
};

function daejeonLegs({ point: c0, station: u1, bakery: I2, lotte: u2, lotteOffset: u3, dcc: D4, westStation: d2, northStation: R3, bridge }) {
  const Mm = (points, offset) => points.map(([x, z], index) => {
    const before = points[Math.max(0, index - 1)];
    const after = points[Math.min(points.length - 1, index + 1)];
    const length = Math.hypot(after[0] - before[0], after[1] - before[1]);
    return [x - (after[1] - before[1]) / length * offset, z + (after[0] - before[0]) / length * offset];
  });
  const Sm = Mm([[184, -168], [107, -133], [81, -120], [24, -94], [-71, -50], [-81, -46], [-148, -14], [-156, -10], [-245, 31]], 9.7),
    Ba = bridge[0][1] < bridge.at(-1)[1] ? bridge : [...bridge].reverse(),
  t5 = Ba[0],
    Va = Ba.at(-1),
    wm = (141 - t5[1]) / (Va[1] - t5[1]),
    fi = [
    c0(u1, 0, 30), c0(u1, -4, 48), [201, -199], [190.5, -191.5], [176.5, -185.6], [172.4, -176.6],
    [166.6, -168.6], [153, -164.8], [141, -159.8], [129.5, -154.6], [119, -149.8], ...Sm.slice(1),
    [-250.2, 24.4], [-247.8, 35], [-246, 43], [t5[0] + 2, t5[1] + 6], [t5[0] + (Va[0] - t5[0]) * wm, 139],
    [-206, 143.5], [-277, 175], [-267.5, 197], c0(I2, 5, 15.2), c0(I2, 0, 13.4)
    ];
  const Am = [...fi.slice(2, fi.findIndex(n => n[0] === -250.2)).reverse(), c0(u1, -4, 48), c0(u1, 0, 24), c0(u1, 0, 5)],
    Cm = [[338, 290.5], [180, 129], [25.8, -28.4], [17.6, -36.8], [2.2, -51.8], [-5.6, -60.6], [-155.2, -215.8], [-231, -291], c0(u2, u3 + 7, 8.6), c0(u2, u3, 4.6)],
    Rm = [[-85.7, 270], [-85.7, 176], [-85.7, 20], [-85.7, -128], [-85.7, -150], [-76, -152.4], [40, -152.4], [112, -153.6], [122, -160.5], [135, -163], [150, -164], [200, -168.6], [250, -176], c0(D4, -22, 11.5), c0(D4, -7, 9.4), c0(D4, 0, 4.6)],
    Im = [[600.8, 11], [448.8, 64.9], [90, 191], [74, 196.8], [64, 200], [58, 197], [51.6, 196], [43.6, 198], [37.5, 178], [24.5, 138.5], [4.6, 77.5], [-4.6, 47.6], [-14.2, 17.5], [-24, 0], [-46, -9], c0(d2, 0, 28), c0(d2, 0, 12), c0(d2, 0, 4.6)],
    Pm = [[617, -338.4], [557.4, -310.3], [449, -271], [345.2, -230.9], [225.6, -180.2], [209.3, -168.6], [90, -118.8], [74, -112.4], [66.4, -107.6], [62.8, -98.6], [56.5, -94.6], [46.4, -91], [37.4, -86.6], [40.8, -72], [53.2, -9], [53, 12], c0(R3, 2, 16), c0(R3, 0, 10), c0(R3, 0, 4.6)];

  return {
    1: { intro: [1, "대전역에서 본점까지"], markName: "본점 가는 길", z: 0, p: fi, goal: "성심당 본점", near: "성심당 본점 앞", win: "본점 도착!", race: 1, bike: 0, stations: [62, 330], at0: ["대전역 서광장", "Daejeon Station"] },
    2: { intro: [3, "타슈 타고 롯데백화점으로"], markName: "롯데점 가는 길", transition: { from: "hq", to: "lotte", via: [168, 168], detail: "대흥동을 지나 계룡로로" }, z: 1, p: Cm, goal: "성심당 롯데점", near: "롯데백화점 1층", win: "롯데점 도착!", race: 1, bike: 1, stations: [], at0: ["롯데백화점 앞", "Gyeryong-ro"] },
    3: { intro: [4, "엑스포다리를 건너 DCC로"], markName: "DCC 가는 길", transition: { from: "lotte", to: "dcc", via: [40, 66], detail: "둔산을 지나 갑천으로" }, z: 2, p: Rm, goal: "성심당 DCC점", near: "DCC 1층", win: "DCC점 도착!", race: 1, bike: 1, stations: [], at0: ["엑스포시민광장", "Expo Plaza"] },
    4: { intro: [5, "빵을 지키며 대전역으로"], markName: "대전역 가는 길", transition: { from: "dcc", to: "stn", via: [214, 60], detail: "갑천을 건너 중앙로로" }, z: 0, p: Am, goal: "성심당 대전역점", near: "대전역 안으로", win: "대전역 도착!", race: 0, bike: 0, returnLeg: true, stations: [34, 250], at0: ["대전역 서광장", "Daejeon Station"] },
    5: { intro: [0, "계백로를 지나 서대전역으로"], markName: "서대전역 가는 길", transition: { from: "", to: "sdj", via: [160, 146], detail: "가상 지점 하나 · 서대전역" }, z: 3, p: Im, goal: "서대전역 가상 지점", near: "서대전역 앞", win: "서대전역 도착!", race: 1, bike: 0, empty: 1, fic: 1, stations: [70, 360], at0: ["서대전역 광장", "Seodaejeon Station"] },
    6: { intro: [0, "벚꽃길을 지나 신탄진역으로"], markName: "신탄진역 가는 길", transition: { from: "sdj", to: "stj", via: [226, 128], detail: "가상 지점 둘 · 신탄진역" }, z: 4, p: Pm, goal: "신탄진역 가상 지점", near: "신탄진역 앞", win: "신탄진역 도착!", race: 1, bike: 1, fic: 1, stations: [], at0: ["신탄진역 앞", "Sintanjin Station"] }
  }
}
