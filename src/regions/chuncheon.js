/* Chuncheon lake-side course around the dakgalbi alley, potato-bread cafe and central market, ending at ITX Chuncheon station. */
const CHUNCHEON_ZONE = 7;

const CHUNCHEON_REGION = {
  id: "chuncheon",
  name: "춘천",
  item: "특산물",
  stamina: "호반 기운",
  shopMenu: "특산물 도감",
  dexTitle: "춘천 특산물 도감",
  routeTitle: "춘천 호반 한 바퀴 특산물 노선",
  kicker: "ITX 춘천역에서 출발하는 3D 호반 특산물 투어",
  intro: "명동 닭갈비 골목과 감자빵 카페, 중앙시장을 돌며 춘천 특산물을 모으고,<br>2층 ITX 청춘 열차의 문이 닫히기 전에 ITX 춘천역으로 돌아오세요.",
  cover: "./assets/chuncheon-market.webp",
  coverAlt: "ITX 춘천역 승강장에 서 있는 2층 ITX 청춘 열차와 호수 풍경",
  footer: "춘천의 호반과 시장에서 영감을 받은 가상 지형과 상점 · 상품 가격은 게임용입니다.",
  saveKey: "bbangrush_v2_chuncheon",
  // Rideable lakeside shared bike: lake-blue frame, warm white basket and ITX green accent.
  transport: {
    id: "chuncheonBike",
    name: "호반 자전거",
    sign: "호반 자전거",
    color: "#2b78c5",
    accent: "#f4fbff",
    ring: "#6fe3b0",
    model: "lakeBike",
    hint: "원 안에 들어가면 호반 자전거를 탑니다",
    dismountHint: "X 키를 누르면 내립니다",
    touchDismountHint: "하차 버튼을 누르면 내립니다",
    mount: "호반 자전거를 탔습니다. 빨라지는 대신 크게 돕니다",
    dismount: "호반 자전거에서 내렸습니다",
    ach: "chuncheon_rider"
  },
  gimmicks: {
    itxTrain: {
      enabled: true,
      platformX: 72,
      startOffset: 92,
      arriveTime: 4.5,
      doorCloseLead: 24,
      hornLead: 10,
      doorTime: 1.8,
      boardDelay: 0.7,
      departTime: 3.4,
      hint: "2층 ITX 청춘 열차가 들어옵니다! 문이 닫히기 전에 타세요",
      dockHint: "ITX 청춘 열차가 승강장에 섰습니다. 출발까지 남은 시간을 지켜보세요",
      doorHint: "ITX 청춘 문이 닫힙니다! 얼른 타세요",
      hornHint: "ITX 청춘 출발 기적 소리! 지금 승강장으로!",
      boardHint: "ITX 청춘 2층 열차에 탔습니다!",
      tightHint: "문이 닫히기 직전! 간신히 ITX 청춘에 탔어요"
    }
  },
  products: {
    chuncheonGamjaBbang: { n: "춘천 감자빵", p: 3200, c: "#e0a83a", h: 0.08, bake: 2.4, model: "gamjaBbang" },
    chuncheonSowangRiceBread: { n: "소양강 쌀빵", p: 4800, c: "#f2e3c2", h: 0.1, bake: 3.0, model: "riceBread" },
    chuncheonDakgalbiKit: { n: "닭갈비 밀키트", p: 9800, c: "#c94a2e", h: 0.135, bake: 4.2, model: "dakgalbiKit" },
    chuncheonMakguksuKit: { n: "막국수 키트", p: 6800, c: "#d9c28a", h: 0.105, bake: 3.3, model: "makguksuKit" },
    chuncheonDakgalbiRiceball: { n: "닭갈비 주먹밥", p: 3600, c: "#e6b34a", h: 0.075, bake: 2.0, model: "dakgalbiRiceball" },
    chuncheonJatGift: { n: "잣 선물세트", p: 11800, c: "#6b4a2a", h: 0.12, bake: 4.4, model: "jatGift" },
    chuncheonJatGangjeong: { n: "잣 강정", p: 5200, c: "#c9964f", h: 0.085, bake: 2.6, model: "jatGangjeong" },
    chuncheonFriedMandoo: { n: "튀김만두", p: 3400, c: "#e2b05c", h: 0.075, bake: 1.9, model: "friedMandoo" }
  },
  stores: {
    chuncheonDakgalbi: {
      n: "춘천 명동 닭갈비 골목", s: "명동 닭갈비 골목", area: "명동 닭갈비 거리",
      only: ["chuncheonDakgalbiKit", "chuncheonMakguksuKit", "chuncheonDakgalbiRiceball"],
      st: [["chuncheonDakgalbiKit", 12], ["chuncheonMakguksuKit", 14], ["chuncheonDakgalbiRiceball", 16], ["chuncheonDakgalbiKit", 10], ["chuncheonMakguksuKit", 12], ["chuncheonDakgalbiRiceball", 14]],
      interior: { width: 24, depth: 15, wide: true, wall: "#f8e7d2", accent: "#c2462a", sign: "춘천 명동 닭갈비 골목", signSize: 132, subtitle: "숯불 닭갈비와 시원한 막국수", crowd: 12, crowdLimit: 22 }
    },
    chuncheonCafe: {
      n: "감자빵 카페", s: "감자빵 카페", area: "호반 카페 거리",
      only: ["chuncheonGamjaBbang", "chuncheonSowangRiceBread"],
      st: [["chuncheonGamjaBbang", 18], ["chuncheonSowangRiceBread", 10], ["chuncheonGamjaBbang", 16], ["chuncheonSowangRiceBread", 9], ["chuncheonGamjaBbang", 20], ["chuncheonSowangRiceBread", 11]],
      interior: { width: 23, depth: 15, wide: true, wall: "#f6ecd8", accent: "#b9852c", sign: "감자빵 카페", subtitle: "겉바속촉 춘천 감자빵과 소양강 쌀빵", crowd: 11, crowdLimit: 20, extraPlants: true }
    },
    chuncheonMarket: {
      n: "중앙시장", s: "중앙시장", area: "춘천 중앙시장 (낭만시장)",
      only: ["chuncheonJatGift", "chuncheonJatGangjeong", "chuncheonFriedMandoo"],
      st: [["chuncheonJatGift", 8], ["chuncheonJatGangjeong", 14], ["chuncheonFriedMandoo", 16], ["chuncheonJatGift", 7], ["chuncheonJatGangjeong", 12], ["chuncheonFriedMandoo", 15], ["chuncheonJatGift", 8], ["chuncheonJatGangjeong", 12]],
      interior: { width: 24, depth: 15, wide: true, wall: "#eef2e4", accent: "#2c7350", sign: "중앙시장", subtitle: "잣·강정·튀김만두가 모인 춘천의 장", crowd: 14, crowdLimit: 24 }
    }
  },
  lore: {
    chuncheonGamjaBbang: { desc: "쪄서 으깬 춘천 감자를 넣어 겉은 바삭하고 속은 촉촉하게 구운 감자빵입니다.", branch: "감자빵 카페" },
    chuncheonSowangRiceBread: { desc: "소양강의 맑은 물을 닮아 쌀가루로 담백하게 구운 쌀빵입니다.", branch: "감자빵 카페" },
    chuncheonDakgalbiKit: { desc: "매콤한 양념에 재운 닭고기와 양배추, 떡, 고구마를 한 팩에 담은 밀키트입니다.", branch: "명동 닭갈비 골목" },
    chuncheonMakguksuKit: { desc: "메밀 향 가득한 막국수 면과 새콤한 양념, 육수를 함께 챙기는 키트입니다.", branch: "명동 닭갈비 골목" },
    chuncheonDakgalbiRiceball: { desc: "숯불 닭갈비를 한입 크기로 주먹밥에 올려 김 위에 싼 골목 별미입니다.", branch: "명동 닭갈비 골목" },
    chuncheonJatGift: { desc: "고소한 잣을 곱게 골라 보자기에 담은 춘천 중앙시장 선물 세트입니다.", branch: "중앙시장" },
    chuncheonJatGangjeong: { desc: "잣과 조청을 버무려 얇게 굳힌 고소하고 바삭한 강정입니다.", branch: "중앙시장" },
    chuncheonFriedMandoo: { desc: "중앙시장 튀김만두 거리에서 갓 튀겨 낸 주머니 모양 만두입니다.", branch: "중앙시장" }
  },
  achievements: [
    { id: "first_clear", title: "춘천 첫 심부름", desc: "세 곳의 주문을 모두 채우고 ITX에 탑승", reward: 10000, icon: "1ST" },
    { id: "gamja10", title: "감자빵 단골", desc: "춘천 감자빵 누적 10개 이상 구매", reward: 8000, icon: "10X" },
    { id: "perfect_box", title: "온전한 특산물", desc: "특산물 상태 95% 이상으로 완주", reward: 12000, icon: "95%" },
    { id: "early_bird", title: "ITX 여유 탑승", desc: "남은 시간 2분 이상 남기고 완주", reward: 15000, icon: "2M+" },
    { id: "coupon30", title: "춘천길 쿠폰 수집가", desc: "한 번의 여정에서 쿠폰 30장 획득", reward: 10000, icon: "30+" },
    { id: "first_place", title: "춘천역의 선두", desc: "춘천 달리기 구간에서 1등으로 도착", reward: 12000, icon: "#1" },
    { id: "chuncheon_rider", title: "호반 자전거 라이더", desc: "춘천 호반 공유 자전거 타기", reward: 5000, icon: "BIKE" },
    { id: "itx_boarder", title: "ITX 청춘 탑승", desc: "2층 ITX 청춘 열차를 타고 춘천 코스 완주", reward: 12000, icon: "ITX" },
    { id: "itx_tight", title: "문 닫히기 직전 탑승", desc: "ITX 문이 닫히기 시작한 뒤에 탑승", reward: 15000, icon: "2F" },
    { id: "tycoon3", title: "춘천 특산품 사장님", desc: "특산품 가게의 시설 3곳 열기", reward: 25000, icon: "CEO" },
    { id: "rank_s", title: "춘천 S등급", desc: "춘천 코스 최종 평가 S등급 달성", reward: 20000, icon: "S" }
  ],
  collectionAchievement: { product: "chuncheonGamjaBbang", count: 10, id: "gamja10" },
  racers: [
    ["닭갈비 지우", "#d2552f", "#fff1dc"],
    ["감자빵 서연", "#e0a83a", "#3f4a52"],
    ["호반 민준", "#2f7fb8", "#f4fbff"],
    ["막국수 유나", "#3f9a6a", "#2d3a44"],
    ["ITX 도윤", "#37b366", "#ffffff"]
  ],
  rivals: {},
  marks: [],
  tycoon: {
    name: "춘천 특산물 타이쿤",
    storeName: "내 춘천 특산품 가게 · ITX 춘천역",
    kind: "특산물 가게",
    startLabel: "내 특산품 가게 열기",
    finalName: "춘천 대표 특산품 가게",
    wall: "#e6efe6",
    accent: "#1f7a4d",
    transport: "ITX",
    nextArrival: "다음 ITX",
    supplyHint: "{station} 앞에서 <b>포장된 춘천 특산물</b>을 받으세요",
    supplyUpgrade: ["{station} 설비", "준비 속도 {v}%"],
    firstProduct: "chuncheonGamjaBbang",
    production: {
      chuncheonGamjaBbang: [-10.65, -10.6, "oven"],
      chuncheonDakgalbiKit: [-7.2, -7.2, "griddle"],
      chuncheonMakguksuKit: [-3.75, -3.8, "packTable"],
      chuncheonSowangRiceBread: [6.6, 6.7, "oven"],
      chuncheonJatGift: [10.2, 10.3, "packTable"]
    },
    wingRequired: ["chuncheonSowangRiceBread", "chuncheonJatGift", "run3"],
    facilities: [
      ["cash1", "계산 직원", 12e3, -10.7, 1.7],
      ["chuncheonDakgalbiKit", "닭갈비 밀키트 철판", 26e3],
      ["run1", "진열 직원", 48e3, -10.6, -3.6],
      ["chuncheonMakguksuKit", "막국수 키트 포장대", 9e4],
      ["reg2", "계산대 하나 더", 15e4, -0.6, 4.4],
      ["run2", "진열 직원 둘째", 33e4, -4.6, -3.6],
      ["wing", "호반 전망 코너 확장", 42e4, 2.9, 1.6],
      ["chuncheonSowangRiceBread", "소양강 쌀빵 오븐", 60e4],
      ["run3", "진열 직원 셋째", 95e4, 4.6, -3.6],
      ["chuncheonJatGift", "잣 선물세트 포장대", 14e5],
      ["gold", "춘천 대표 특산품 가게 간판", 3e6, 2.9, 3.4]
    ],
    ranks: [
      [0, "새내기 특산물 가게"],
      [12e4, "춘천역 단골 가게"],
      [7e5, "시장에 소문난 가게"],
      [3e6, "춘천 명물 가게"],
      [9e6, "춘천 대표 특산품 가게"]
    ]
  },
  courses: {
    main: {
      name: "춘천 호반 투어", departure: "ITX", start: "ITX 춘천역", storeDescription: "명동 닭갈비 골목부터 중앙시장까지 3곳",
      mapPaths: ["M0 132 Q90 108 180 126 T360 110", "M28 184 Q160 146 330 180"],
      settings: [
        { n: "여유", t: 760, l: { chuncheonGamjaBbang: 2, chuncheonSowangRiceBread: 1, chuncheonDakgalbiKit: 1, chuncheonMakguksuKit: 1, chuncheonDakgalbiRiceball: 1, chuncheonJatGangjeong: 1, chuncheonJatGift: 1, chuncheonFriedMandoo: 1 }, k: 0.8 },
        { n: "보통", t: 600, l: { chuncheonGamjaBbang: 3, chuncheonSowangRiceBread: 1, chuncheonDakgalbiKit: 2, chuncheonMakguksuKit: 1, chuncheonDakgalbiRiceball: 2, chuncheonJatGift: 1, chuncheonJatGangjeong: 1, chuncheonFriedMandoo: 2 }, k: 1 },
        { n: "급행", t: 460, l: { chuncheonGamjaBbang: 4, chuncheonSowangRiceBread: 2, chuncheonDakgalbiKit: 2, chuncheonMakguksuKit: 2, chuncheonDakgalbiRiceball: 2, chuncheonJatGift: 2, chuncheonJatGangjeong: 2, chuncheonFriedMandoo: 2 }, k: 1.5 }
      ],
      steps: [
        { leg: 17 }, { store: "chuncheonDakgalbi" },
        { leg: 18 }, { store: "chuncheonCafe" },
        { leg: 19 }, { store: "chuncheonMarket", repack: true },
        { leg: 20 }
      ],
      map: {
        station: [174, 166, 24], chuncheonDakgalbi: [57, 78, 24], chuncheonCafe: [116, 28, 24],
        chuncheonMarket: [212, 25, 24]
      }
    }
  },
  stops: [
    { n: "ITX 춘천역", k: "달리기", s: "ITX 춘천역 광장에서 다섯 주자와 출발해 호반길을 따라 명동 닭갈비 골목으로 갑니다.", course: "main", step: 0, time: 1, label: "ITX 춘천역에서 출발" },
    { n: "춘천 명동 닭갈비 골목", k: "특산물 구매", s: "숯불 향이 가득한 골목에서 닭갈비 밀키트와 막국수 키트, 닭갈비 주먹밥을 고르세요.", course: "main", step: 1, time: 0.86 },
    { n: "감자빵 카페", k: "특산물 구매", s: "호반 카페 거리의 감자빵 카페로. 춘천 감자빵과 소양강 쌀빵을 챙깁니다.", course: "main", step: 3, time: 0.68 },
    { n: "중앙시장", k: "특산물 구매", s: "낭만시장 입구를 지나 중앙시장으로. 잣 선물세트, 잣 강정, 튀김만두를 삽니다.", course: "main", step: 5, time: 0.52 },
    { n: "ITX 춘천역", k: "돌아가기", s: "2층 ITX 청춘 열차가 문을 닫기 전에 승강장으로 돌아오세요.", course: "main", step: 6, time: 0.3 },
    { n: "춘천 특산물 타이쿤", k: "가게 운영", s: "ITX 춘천역에 가게를 열고 춘천 특산물을 포장·진열해 손님에게 판매하세요.", mode: "tycoon", label: "내 특산품 가게 열기" }
  ],
  legs: {
    17: {
      z: CHUNCHEON_ZONE,
      p: [[10, 256], [12, 246], [10, 234], [8, 212], [-58, 206], [-145, 203], [-220, 202], [-240, 198]],
      goal: "춘천 명동 닭갈비 골목", near: "명동 닭갈비 골목 입구", win: "명동 닭갈비 골목 도착!", race: 1, bike: 0,
      stations: [88, 246],
      intro: [1, "ITX 춘천역에서 명동 닭갈비 골목으로"], markName: "명동 닭갈비 골목 가는 길", at0: ["ITX 춘천역", "Chuncheon Station"]
    },
    18: {
      z: CHUNCHEON_ZONE,
      p: [[-240, 204], [-218, 201], [-214, 170], [-222, 146], [-245, 138], [-245, 130], [-245, 104], [-226, 58], [-211, 18], [-211, 0], [-204, -30], [-178, -50], [-152, -56], [-134, -57]],
      goal: "감자빵 카페", near: "감자빵 카페 입구", win: "감자빵 카페 도착!", race: 1, bike: 0,
      stations: [95, 285],
      intro: [2, "호반길을 돌아 감자빵 카페로"], markName: "감자빵 카페 가는 길", at0: ["춘천 명동 닭갈비 골목", "Dakgalbi Alley"],
      transition: { from: "chuncheonDakgalbi", to: "chuncheonCafe", via: [72, 36], detail: "명동 골목과 소양강 호반길" }
    },
    19: {
      z: CHUNCHEON_ZONE,
      p: [[-134, -57], [-104, -60], [-54, -64], [0, -66], [34, -64], [48, -59]],
      goal: "중앙시장", near: "중앙시장 입구", win: "중앙시장 도착!", race: 1, bike: 0,
      stations: [38, 150],
      intro: [3, "감자빵 카페 거리를 지나 중앙시장으로"], markName: "중앙시장 가는 길", at0: ["감자빵 카페", "Potato Bread Cafe"],
      transition: { from: "chuncheonCafe", to: "chuncheonMarket", via: [164, 2], detail: "감자빵 카페 거리와 중앙시장" }
    },
    20: {
      z: CHUNCHEON_ZONE,
      p: [[48, -59], [74, -62], [96, -60], [98, -30], [98, 0], [108, 36], [148, 78], [180, 114], [180, 132], [180, 150], [196, 172], [214, 192], [232, 202], [214, 212], [190, 222], [174, 236], [140, 248], [86, 254], [40, 255], [6, 258]],
      goal: "ITX 춘천역 승강장", near: "ITX 춘천역 승강장", win: "ITX 춘천역 도착!", race: 1, bike: 0,
      stations: [110, 310], returnLeg: true,
      intro: [4, "ITX 청춘 열차가 떠나기 전에 춘천역으로"], markName: "ITX 춘천역 가는 길", at0: ["중앙시장", "Jungang Market"],
      transition: { from: "chuncheonMarket", to: "station", via: [322, 140], detail: "중앙시장에서 ITX 춘천역으로 돌아가는 길" }
    }
  },
  resultZone: CHUNCHEON_ZONE,
  resultView: () => [[-14, 234], [12, 268], 6.6, 7.2]
};
