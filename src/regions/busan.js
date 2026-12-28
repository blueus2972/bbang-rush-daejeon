/* Busan harbor, market and beach course. Fictional specialties inspired by the city's famous foods. */
const BUSAN_ZONE = 6;

const BUSAN_REGION = {
  id: "busan",
  name: "부산",
  item: "특산물",
  stamina: "바다 기운",
  shopMenu: "특산물 도감",
  dexTitle: "부산 특산물 도감",
  routeTitle: "부산 바다 한 바퀴 특산물 노선",
  kicker: "KTX 부산역에서 출발하는 3D 바다 특산물 투어",
  intro: "영도 어묵 본점과 국제·깡통 시장, 씨앗호떡 골목, 해운대 바다 카페를 돌며<br>부산 특산물을 모으고, KTX가 떠나기 전에 부산역으로 돌아오세요.",
  cover: "./assets/busan-market.webp",
  coverAlt: "부산 바다와 KTX 부산역, 갈매기 떼 사이로 어묵을 든 러너가 달리는 모습",
  footer: "부산 바다에서 영감을 받은 가상 지형과 상점 · 상품 가격은 게임용입니다.",
  saveKey: "bbangrush_v2_busan",
  // Rideable coastal shared bike: blue and white frame with a camellia-red accent.
  transport: {
    id: "busanBike",
    name: "동백바이크",
    sign: "동백바이크",
    color: "#1f77c9",
    accent: "#fff8e8",
    ring: "#ff675c",
    model: "coastalBike",
    hint: "원 안에 들어가면 동백바이크를 탑니다",
    dismountHint: "X 키를 누르면 내립니다",
    touchDismountHint: "하차 버튼을 누르면 내립니다",
    mount: "동백바이크를 탔습니다. 빨라지는 대신 크게 돕니다",
    dismount: "동백바이크에서 내렸습니다",
    ach: "busan_rider"
  },
  gimmicks: {
    seagulls: {
      enabled: true,
      firstDelay: 5.5,
      interval: 10.5,
      warnTime: 1.6,
      diveTime: 4.0,
      maxActive: 2,
      orbitAhead: 8.5,
      orbitSide: 4.8,
      orbitHeight: 4.8,
      diveSpeed: 9.6,
      diveAccel: 18,
      strikeRadius: 1.6,
      scareRadius: 4.4,
      loseDistance: 32,
      retreatTime: 1.2,
      damage: 4,
      scareToAchieve: 5,
      hint: "갈매기 떼가 특산물을 노려요! 가까울 때 Space 점프로 쫓아내세요"
    },
    warmth: {
      enabled: true,
      startTemp: 100,
      minTemp: 40,
      coolPerSecond: 0.36,
      rideCoolMul: 0.58,
      lukewarmTemp: 55,
      warmThreshold: 70,
      bonusCondition: 8,
      mildPenalty: 5,
      warmProducts: ["busanEomukCroquette", "busanEomukSet", "busanEomukBar"]
    }
  },
  products: {
    busanEomukCroquette: { n: "어묵 고로케", p: 3200, c: "#e0a243", h: 0.08, bake: 2.2, model: "eomukCroquette" },
    busanEomukSet: { n: "수제 어묵 세트", p: 12800, c: "#d9843a", h: 0.13, bake: 3.4, model: "eomukSet" },
    busanGukbapKit: { n: "돼지국밥 밀키트", p: 8900, c: "#b65a45", h: 0.135, bake: 4.2, model: "gukbapKit" },
    busanMilmyeon: { n: "밀면 키트", p: 6800, c: "#e3c275", h: 0.105, bake: 3.2, model: "milmyeon" },
    busanYubu: { n: "유부주머니", p: 4200, c: "#c98f4b", h: 0.085, bake: 2.4, model: "yubu" },
    busanSeedHotteok: { n: "씨앗호떡", p: 2200, c: "#c9863b", h: 0.075, bake: 1.8, model: "seedHotteok" },
    busanBungeoppang: { n: "슈크림 붕어빵", p: 2600, c: "#d6a04c", h: 0.07, bake: 1.9, model: "bungeoppang" },
    busanEomukBar: { n: "부산 어묵바", p: 3600, c: "#e8b75f", h: 0.085, bake: 2.3, model: "eomukBar" },
    busanSand: { n: "부산 샌드", p: 5600, c: "#f2d7a0", h: 0.095, bake: 2.9, model: "busanSand" },
    busanGiftBox: { n: "부산 선물 상자", p: 10800, c: "#3f88c5", h: 0.12, bake: 4.4, model: "busanGiftBox" }
  },
  stores: {
    busanEomuk: {
      n: "영도 어묵 본점", s: "영도 본점", area: "영도 바닷가 어묵 공방",
      only: ["busanEomukCroquette", "busanEomukSet"],
      st: [["busanEomukCroquette", 18], ["busanEomukSet", 8], ["busanEomukCroquette", 16], ["busanEomukSet", 7], ["busanEomukCroquette", 20], ["busanEomukSet", 9]],
      interior: { width: 23, depth: 15, wide: true, wall: "#f4e7cf", accent: "#1973b8", crowd: 12, crowdLimit: 22, sign: "영도 어묵 본점", signSize: 142, subtitle: "바다 향 가득한 수제 어묵과 어묵 고로케", extraPlants: true }
    },
    busanMarket: {
      n: "국제·깡통 시장", s: "국제·깡통 시장", area: "중구 시장 골목",
      only: ["busanGukbapKit", "busanMilmyeon", "busanYubu"],
      st: [["busanGukbapKit", 12], ["busanMilmyeon", 14], ["busanYubu", 14], ["busanGukbapKit", 10], ["busanMilmyeon", 12], ["busanYubu", 13], ["busanGukbapKit", 11], ["busanMilmyeon", 11]],
      interior: { width: 24, depth: 15, wide: true, wall: "#f7e3ce", accent: "#c24e35", sign: "국제·깡통 시장", subtitle: "국제시장과 깡통시장의 부산 먹거리", crowd: 14, crowdLimit: 24 }
    },
    busanHotteok: {
      n: "씨앗호떡 골목", s: "씨앗호떡 골목", area: "남포동 BIFF 거리",
      only: ["busanSeedHotteok", "busanBungeoppang", "busanEomukBar"],
      st: [["busanSeedHotteok", 20], ["busanBungeoppang", 16], ["busanEomukBar", 14], ["busanSeedHotteok", 18], ["busanBungeoppang", 14], ["busanEomukBar", 12], ["busanSeedHotteok", 17], ["busanBungeoppang", 13]],
      interior: { width: 23, depth: 15, wide: true, wall: "#f8ead1", accent: "#d8732f", sign: "씨앗호떡 골목", subtitle: "군침 도는 씨앗호떡과 슈크림 붕어빵", crowd: 12, crowdLimit: 22 }
    },
    busanCafe: {
      n: "해운대 바다 카페", s: "해운대 카페", area: "해운대 해변 산책로",
      only: ["busanSand", "busanGiftBox"],
      st: [["busanSand", 14], ["busanGiftBox", 8], ["busanSand", 12], ["busanGiftBox", 7], ["busanSand", 15], ["busanGiftBox", 8]],
      interior: { width: 23, depth: 15, wide: true, wall: "#dcecf0", accent: "#1d6c91", sign: "해운대 바다 카페", subtitle: "파도 소리와 함께 즐기는 부산 디저트", crowd: 11, crowdLimit: 20, extraPlants: true }
    }
  },
  lore: {
    busanEomukCroquette: { desc: "쫄깃한 어묵 속에 달콤짭짤한 소를 채워 바삭하게 튀긴 영도 명물입니다.", branch: "영도 어묵 본점" },
    busanEomukSet: { desc: "갓 만든 수제 어묵을 종류별로 넉넉히 담은 보온 포장 세트입니다.", branch: "영도 어묵 본점" },
    busanGukbapKit: { desc: "진한 사골 육수와 돼지고기, 다진 양념을 한 상에 담은 밀키트입니다.", branch: "국제·깡통 시장" },
    busanMilmyeon: { desc: "쫄깃한 밀면과 시원한 육수, 매콤 양념을 함께 챙기는 키트입니다.", branch: "국제·깡통 시장" },
    busanYubu: { desc: "달콤한 유부 속에 쌀밥과 채소를 가득 채운 한입 주먹밥입니다.", branch: "국제·깡통 시장" },
    busanSeedHotteok: { desc: "바삭한 호떡 속에 고소한 씨앗과 달콤한 꿀이 흐르는 길거리 간식입니다.", branch: "씨앗호떡 골목" },
    busanBungeoppang: { desc: "붕어 모양 빵 속에 부드러운 슈크림을 가득 채운 간식입니다.", branch: "씨앗호떡 골목" },
    busanEomukBar: { desc: "어묵을 꼬치에 꿰어 따뜻한 국물과 함께 즐기는 부산식 어묵바입니다.", branch: "씨앗호떡 골목" },
    busanSand: { desc: "바다 바람처럼 산뜻한 크림을 넣은 해운대 카페의 샌드 디저트입니다.", branch: "해운대 바다 카페" },
    busanGiftBox: { desc: "어묵과 과자, 부산 디저트를 파란 바다 상자에 담은 선물 세트입니다.", branch: "해운대 바다 카페" }
  },
  achievements: [
    { id: "first_clear", title: "부산 첫 심부름", desc: "네 곳의 주문을 모두 채우고 KTX에 탑승", reward: 10000, icon: "1ST" },
    { id: "eomuk10", title: "어묵 고로케 단골", desc: "어묵 고로케 누적 10개 이상 구매", reward: 8000, icon: "10X" },
    { id: "perfect_box", title: "온전한 특산물", desc: "특산물 상태 95% 이상으로 완주", reward: 12000, icon: "95%" },
    { id: "early_bird", title: "KTX 여유 탑승", desc: "남은 시간 2분 이상 남기고 완주", reward: 15000, icon: "2M+" },
    { id: "coupon30", title: "부산길 쿠폰 수집가", desc: "한 번의 여정에서 쿠폰 30장 획득", reward: 10000, icon: "30+" },
    { id: "first_place", title: "부산역의 선두", desc: "부산 달리기 구간에서 1등으로 도착", reward: 12000, icon: "#1" },
    { id: "busan_rider", title: "동백바이크 라이더", desc: "부산 해안 공유 자전거 타기", reward: 5000, icon: "BIKE" },
    { id: "seagull_dodger", title: "갈매기 길들이기", desc: "갈매기 떼를 점프로 5번 쫓아내기", reward: 12000, icon: "GULL" },
    { id: "warm_eomuk", title: "따끈한 어묵 배달", desc: "보온 70°C 이상으로 어묵을 부산역에 전달", reward: 18000, icon: "100C" },
    { id: "tycoon3", title: "부산 특산품 사장님", desc: "특산품 가게의 시설 3곳 열기", reward: 25000, icon: "CEO" },
    { id: "rank_s", title: "부산 S등급", desc: "부산 코스 최종 평가 S등급 달성", reward: 20000, icon: "S" }
  ],
  collectionAchievement: { product: "busanEomukCroquette", count: 10, id: "eomuk10" },
  racers: [
    ["어묵 지우", "#2f7fc9", "#f7f3e8"],
    ["갈매기 서연", "#f0a24b", "#32485c"],
    ["영도 민준", "#3b6fc4", "#fff1d8"],
    ["자갈치 유나", "#e05f6f", "#2c3d55"],
    ["해운대 도윤", "#2aa7a0", "#fff4dc"]
  ],
  rivals: {},
  marks: [],
  tycoon: {
    name: "부산 특산물 타이쿤",
    storeName: "내 부산 특산품 가게 · KTX 부산역",
    kind: "특산물 가게",
    startLabel: "내 특산품 가게 열기",
    finalName: "부산 대표 특산품 가게",
    wall: "#e3edf2",
    accent: "#1b6595",
    transport: "KTX",
    nextArrival: "다음 KTX",
    supplyHint: "{station} 앞에서 <b>포장된 부산 특산물</b>을 받으세요",
    supplyUpgrade: ["{station} 설비", "준비 속도 {v}%"],
    firstProduct: "busanEomukCroquette",
    production: {
      busanEomukCroquette: [-10.65, -10.6, "fryer"], busanEomukSet: [-7.2, -7.2, "pot"], busanSeedHotteok: [-3.75, -3.8, "griddle"],
      busanGukbapKit: [-0.3, -0.4, "packTable"], busanYubu: [3.15, 3, "pot"], busanBungeoppang: [6.6, 6.7, "grill"], busanGiftBox: [10.2, 10.3, "packTable"]
    },
    wingRequired: ["busanBungeoppang", "busanGiftBox", "run3"],
    facilities: [
      ["cash1", "계산 직원", 12e3, -10.7, 1.7],
      ["busanEomukSet", "수제 어묵솥", 26e3],
      ["run1", "진열 직원", 48e3, -10.6, -3.6],
      ["busanSeedHotteok", "씨앗호떡 철판", 9e4],
      ["reg2", "계산대 하나 더", 15e4, -0.6, 4.4],
      ["busanGukbapKit", "돼지국밥 밀키트 포장대", 24e4],
      ["run2", "진열 직원 둘째", 33e4, -4.6, -3.6],
      ["busanYubu", "유부주머니 어묵솥", 42e4],
      ["wing", "바다 전망 코너 확장", 52e4, 2.9, 1.6],
      ["busanBungeoppang", "슈크림 붕어빵 틀", 7e5],
      ["run3", "진열 직원 셋째", 95e4, 4.6, -3.6],
      ["busanGiftBox", "부산 선물 상자 포장대", 14e5],
      ["gold", "부산 대표 특산품 가게 간판", 3e6, 2.9, 3.4]
    ],
    ranks: [
      [0, "새내기 특산물 가게"],
      [12e4, "부산역 단골 가게"],
      [7e5, "시장에 소문난 가게"],
      [3e6, "부산 명물 가게"],
      [9e6, "부산 대표 특산품 가게"]
    ]
  },
  courses: {
    main: {
      name: "부산 바다 투어", departure: "KTX", start: "KTX 부산역", storeDescription: "영도 어묵부터 해운대 카페까지 4곳",
      mapPaths: ["M0 132 Q90 108 180 126 T360 110", "M28 184 Q160 146 330 180"],
      settings: [
        { n: "여유", t: 800, l: { busanEomukCroquette: 2, busanEomukSet: 1, busanGukbapKit: 1, busanMilmyeon: 1, busanSeedHotteok: 1, busanBungeoppang: 1, busanSand: 1, busanGiftBox: 1 }, k: 0.8 },
        { n: "보통", t: 620, l: { busanEomukCroquette: 3, busanEomukSet: 1, busanGukbapKit: 2, busanMilmyeon: 1, busanYubu: 1, busanSeedHotteok: 2, busanBungeoppang: 1, busanEomukBar: 1, busanSand: 2, busanGiftBox: 1 }, k: 1 },
        { n: "급행", t: 500, l: { busanEomukCroquette: 4, busanEomukSet: 2, busanGukbapKit: 2, busanMilmyeon: 2, busanYubu: 2, busanSeedHotteok: 3, busanBungeoppang: 2, busanEomukBar: 2, busanSand: 2, busanGiftBox: 2 }, k: 1.5 }
      ],
      steps: [
        { leg: 12 }, { store: "busanEomuk" },
        { leg: 13 }, { store: "busanMarket" },
        { leg: 14 }, { store: "busanHotteok" },
        { leg: 15 }, { store: "busanCafe", repack: true },
        { leg: 16 }
      ],
      map: {
        harbor: [174, 166, 24], busanEomuk: [57, 78, 24], busanMarket: [116, 28, 24],
        busanHotteok: [212, 25, 24], busanCafe: [293, 68, 24]
      }
    }
  },
  stops: [
    { n: "KTX 부산역", k: "달리기", s: "KTX 부산역에서 다섯 주자와 출발해 영도 바닷길을 따라 어묵 본점으로 갑니다.", course: "main", step: 0, time: 1, label: "KTX 부산역에서 출발" },
    { n: "영도 어묵 본점", k: "특산물 구매", s: "어묵 고로케와 수제 어묵 세트를 고르고 계산하세요. 갓 튀긴 어묵은 보온 상자에 담깁니다.", course: "main", step: 1, time: 0.86 },
    { n: "국제·깡통 시장", k: "특산물 구매", s: "도심을 가로질러 시장으로. 돼지국밥 밀키트, 밀면 키트, 유부주머니를 챙깁니다.", course: "main", step: 3, time: 0.68 },
    { n: "씨앗호떡 골목", k: "특산물 구매", s: "남포동 골목으로 이어지는 길. 씨앗호떡, 슈크림 붕어빵, 부산 어묵바를 삽니다.", course: "main", step: 5, time: 0.52 },
    { n: "해운대 바다 카페", k: "특산물 구매", s: "바다를 따라 동쪽으로. 부산 샌드와 부산 선물 상자를 챙깁니다.", course: "main", step: 7, time: 0.36 },
    { n: "KTX 부산역", k: "돌아가기", s: "어묵 보온 게이지를 지키며 KTX 부산역 승강장으로 돌아오세요.", course: "main", step: 8, time: 0.2 },
    { n: "부산 특산물 타이쿤", k: "가게 운영", s: "KTX 부산역에 가게를 열고 부산 특산물을 포장·진열해 손님에게 판매하세요.", mode: "tycoon", label: "내 특산품 가게 열기" }
  ],
  legs: {
    12: {
      z: BUSAN_ZONE,
      p: [[12, 254], [14, 244], [10, 232], [8, 212], [-58, 206], [-145, 203], [-220, 202], [-240, 198]],
      goal: "영도 어묵 본점", near: "영도 어묵 본점 입구", win: "영도 어묵 본점 도착!", race: 1, bike: 0,
      stations: [88, 246],
      intro: [1, "KTX 부산역에서 영도 어묵 본점으로"], markName: "영도 어묵 본점 가는 길", at0: ["KTX 부산역", "Busan Station"]
    },
    13: {
      z: BUSAN_ZONE,
      p: [[-240, 204], [-218, 201], [-214, 170], [-222, 146], [-245, 138], [-245, 130], [-245, 104], [-226, 58], [-211, 18], [-211, 0], [-204, -30], [-168, -48], [-140, -48], [-135, -45]],
      goal: "국제·깡통 시장", near: "국제·깡통 시장 입구", win: "국제·깡통 시장 도착!", race: 1, bike: 0,
      stations: [95, 285],
      intro: [2, "영도에서 국제·깡통 시장으로"], markName: "국제·깡통 시장 가는 길", at0: ["영도 어묵 본점", "Yeongdo Eomuk"],
      transition: { from: "busanEomuk", to: "busanMarket", via: [72, 36], detail: "영도 바닷길과 원도심 시장" }
    },
    14: {
      z: BUSAN_ZONE,
      p: [[-135, -45], [-104, -46], [-54, -52], [0, -60], [34, -58], [46, -57]],
      goal: "씨앗호떡 골목", near: "씨앗호떡 골목 입구", win: "씨앗호떡 골목 도착!", race: 1, bike: 0,
      stations: [38, 150],
      intro: [3, "시장 골목을 지나 씨앗호떡 골목으로"], markName: "씨앗호떡 골목 가는 길", at0: ["국제·깡통 시장", "Gukje Market"],
      transition: { from: "busanMarket", to: "busanHotteok", via: [164, 2], detail: "국제시장과 남포동 먹자골목" }
    },
    15: {
      z: BUSAN_ZONE,
      p: [[46, -57], [70, -58], [94, -56], [95, -30], [95, 0], [104, 36], [148, 76], [180, 112], [180, 130], [180, 148], [196, 170], [214, 190], [232, 199]],
      goal: "해운대 바다 카페", near: "해운대 바다 카페 입구", win: "해운대 바다 카페 도착!", race: 1, bike: 0,
      stations: [110, 310],
      intro: [4, "바닷길을 따라 해운대 바다 카페로"], markName: "해운대 바다 카페 가는 길", at0: ["씨앗호떡 골목", "BIFF Square"],
      transition: { from: "busanHotteok", to: "busanCafe", via: [282, 24], detail: "광안리 바닷길과 해운대 해변" }
    },
    16: {
      z: BUSAN_ZONE,
      p: [[232, 199], [220, 206], [194, 218], [180, 225], [166, 244], [112, 252], [58, 254], [20, 256], [2, 258]],
      goal: "KTX 부산역 승강장", near: "KTX 부산역 승강장", win: "KTX 부산역 도착!", race: 1, bike: 0,
      stations: [92, 220], returnLeg: true,
      intro: [5, "KTX가 떠나기 전에 부산역으로"], markName: "KTX 부산역 가는 길", at0: ["해운대 바다 카페", "Haeundae Cafe"],
      transition: { from: "busanCafe", to: "harbor", via: [322, 140], detail: "해운대에서 KTX 부산역으로 돌아가는 길" }
    }
  },
  resultZone: BUSAN_ZONE,
  resultView: () => [[-7, 238], [2, 264], 6.2, 7.5]
};
