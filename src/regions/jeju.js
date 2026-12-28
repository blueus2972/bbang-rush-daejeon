/* A fictional walking route inspired by Jeju's harbor and markets. */
const JEJU_ZONE = 5;

const JEJU_REGION = {
  id: "jeju",
  name: "제주",
  item: "특산물",
  shopMenu: "특산물 도감",
  dexTitle: "제주 특산물 도감",
  routeTitle: "제주 한 바퀴 특산물 노선",
  kicker: "제주 항구에서 출발하는 3D 특산물 투어",
  intro: "바람시장과 올레 장터, 애월 샌드 공방, 바다 선물가게에서 제주 특산물을 모으고,<br>여객선이 떠나기 전에 항구로 돌아오세요.",
  cover: "./assets/jeju-market.webp",
  coverAlt: "제주 항구의 감귤 가판대를 지나 여객선을 향해 달리는 러너",
  footer: "제주 항구에서 영감을 받은 가상 지형과 상점 · 상품 가격은 게임용입니다.",
  saveKey: "bbangrush_v2_jeju",
  // Rideable coastal electric bike. Each leg lists where stations may appear along its path (`stations`).
  transport: {
    id: "jejuEbike",
    name: "전기 자전거",
    sign: "전기 자전거",
    color: "#1b9a84",
    accent: "#fff8e1",
    ring: "#7be7cd",
    model: "ebike",
    hint: "원 안에 들어가면 탑승합니다",
    dismountHint: "X 키를 누르면 내립니다",
    touchDismountHint: "하차 버튼을 누르면 내립니다",
    mount: "전기 자전거를 탔습니다. 빨라지는 대신 크게 돕니다",
    dismount: "전기 자전거에서 내렸습니다",
    ach: "jeju_rider"
  },
  products: {
    jejuMandarin: { n: "제주 감귤", p: 1600, c: "#f9942b", h: 0.08, bake: 1.5, model: "citrus" },
    jejuOmegi: { n: "오메기떡", p: 2800, c: "#835a67", h: 0.07, bake: 2.1, model: "riceCake" },
    jejuOilCake: { n: "제주 기름떡", p: 3400, c: "#e3b377", h: 0.065, bake: 2.3, model: "flowerCake" },
    jejuPorkCroquette: { n: "흑돼지 고로케", p: 3600, c: "#b5652f", h: 0.075, bake: 2.4, model: "croquette" },
    jejuHallabong: { n: "한라봉", p: 4200, c: "#ed792a", h: 0.11, bake: 2.9, model: "hallabong" },
    jejuCitrusGift: { n: "감귤 선물 상자", p: 9600, c: "#c56639", h: 0.105, bake: 4.6, model: "parcel" },
    jejuMochi: { n: "감귤모찌", p: 3000, c: "#ffdeb2", h: 0.075, bake: 3.5, model: "mochi" },
    jejuDolhareubangChoco: { n: "돌하르방 초콜릿", p: 5800, c: "#5b3a2c", h: 0.1, bake: 3.2, model: "dolhareubang" },
    jejuCheonhyehyang: { n: "천혜향", p: 6400, c: "#f58f2c", h: 0.115, bake: 3.4, model: "premiumCitrus" },
    jejuRedhyang: { n: "레드향", p: 7200, c: "#e0472f", h: 0.12, bake: 3.8, model: "premiumCitrus" },
    jejuTangerineDdeok: { n: "감귤 찹쌀떡", p: 3800, c: "#fde8c8", h: 0.08, bake: 2.6, model: "tangerineDdeok" },
    jejuHeartSand: { n: "바람샌드", p: 5200, c: "#f0d49a", h: 0.095, bake: 3, model: "heartSand" },
    jejuPeanutCookie: { n: "우도 땅콩 쿠키", p: 4600, c: "#cf9a4e", h: 0.07, bake: 2.7, model: "peanutCookie" },
    jejuCarrotCake: { n: "구좌 당근 케이크", p: 6200, c: "#e9812e", h: 0.1, bake: 3.6, model: "carrotCake" }
  },
  stores: {
    jejuMarket: {
      n: "바람시장", s: "바람시장", area: "제주 항구 시장 골목",
      only: ["jejuMandarin", "jejuOmegi", "jejuOilCake", "jejuPorkCroquette"],
      st: [["jejuMandarin", 20], ["jejuOmegi", 14], ["jejuOilCake", 12], ["jejuPorkCroquette", 12], ["jejuMandarin", 18], ["jejuOmegi", 12], ["jejuOilCake", 15], ["jejuPorkCroquette", 12]],
      interior: { width: 24, depth: 15, wide: true, wall: "#f9e5c7", accent: "#bc5a31", sign: "바람시장", subtitle: "감귤과 제주 전통 간식", crowd: 14, crowdLimit: 24 }
    },
    jejuOlle: {
      n: "올레 장터", s: "올레 장터", area: "서귀포 올레길 입구",
      only: ["jejuCheonhyehyang", "jejuRedhyang", "jejuTangerineDdeok"],
      st: [["jejuCheonhyehyang", 10], ["jejuRedhyang", 9], ["jejuTangerineDdeok", 16], ["jejuCheonhyehyang", 8], ["jejuRedhyang", 8], ["jejuTangerineDdeok", 14]],
      interior: { width: 24, depth: 15, wide: true, wall: "#f6ead2", accent: "#c2661f", sign: "올레 장터", subtitle: "서귀포 햇살을 담은 감귤", crowd: 12, crowdLimit: 22 }
    },
    jejuAewol: {
      n: "애월 샌드 공방", s: "애월 공방", area: "애월 바닷길 카페 거리",
      only: ["jejuHeartSand", "jejuPeanutCookie", "jejuCarrotCake"],
      st: [["jejuHeartSand", 12], ["jejuPeanutCookie", 14], ["jejuCarrotCake", 10], ["jejuHeartSand", 10], ["jejuPeanutCookie", 12], ["jejuCarrotCake", 9]],
      interior: { width: 23, depth: 15, wide: true, wall: "#f7e6e6", accent: "#a4476a", sign: "애월 샌드 공방", subtitle: "바다를 닮은 디저트 공방", crowd: 11, crowdLimit: 20, extraPlants: true }
    },
    jejuGifts: {
      n: "바다 선물가게", s: "선물가게", area: "해안 산책로",
      only: ["jejuHallabong", "jejuCitrusGift", "jejuMochi", "jejuDolhareubangChoco"],
      st: [["jejuHallabong", 16], ["jejuCitrusGift", 8], ["jejuMochi", 14], ["jejuDolhareubangChoco", 10], ["jejuHallabong", 14], ["jejuCitrusGift", 6], ["jejuMochi", 12], ["jejuDolhareubangChoco", 9]],
      interior: { width: 23, depth: 15, wide: true, wall: "#d8eee6", accent: "#236b69", sign: "바다 선물가게", subtitle: "제주에서 가져가는 작은 선물", crowd: 12, crowdLimit: 22 }
    }
  },
  lore: {
    jejuMandarin: { desc: "귤빛 상자에 담아 가기 좋은 제주 감귤입니다.", branch: "바람시장" },
    jejuOmegi: { desc: "쫀득한 떡에 고물을 묻힌 제주 전통 간식입니다.", branch: "바람시장" },
    jejuOilCake: { desc: "꽃 모양으로 빚어 노릇하게 익힌 제주 떡입니다.", branch: "바람시장" },
    jejuPorkCroquette: { desc: "제주 흑돼지 속을 바삭하게 튀겨 낸 시장 인기 간식입니다.", branch: "바람시장" },
    jejuHallabong: { desc: "꼭지가 볼록한 향긋한 감귤류입니다.", branch: "선물가게" },
    jejuCitrusGift: { desc: "여객선에 들고 갈 감귤을 담은 게임 속 선물 상자입니다.", branch: "선물가게" },
    jejuMochi: { desc: "쫀득한 떡 속에 감귤을 넣은 디저트입니다.", branch: "선물가게" },
    jejuDolhareubangChoco: { desc: "돌하르방 모양 틀에 부어 만든 진한 제주 초콜릿입니다.", branch: "선물가게" },
    jejuCheonhyehyang: { desc: "올레 장터에서만 만나는 향이 좋은 최고급 감귤입니다.", branch: "올레 장터" },
    jejuRedhyang: { desc: "붉은빛 껍질만큼 달콤함이 진한 제주 감귤입니다.", branch: "올레 장터" },
    jejuTangerineDdeok: { desc: "쫀득한 찹쌀떡 위에 감귤 향을 올린 간식입니다.", branch: "올레 장터" },
    jejuHeartSand: { desc: "하트 모양 쿠키 사이에 달콤한 크림을 채운 애월의 명물입니다.", branch: "애월 공방" },
    jejuPeanutCookie: { desc: "우도 땅콩을 고소하게 구워 넣은 바삭한 쿠키입니다.", branch: "애월 공방" },
    jejuCarrotCake: { desc: "구좌 당근을 듬뿍 넣어 폭신하게 구운 케이크입니다.", branch: "애월 공방" }
  },
  achievements: [
    { id: "first_clear", title: "제주 첫 심부름", desc: "네 곳의 주문을 모두 채우고 배에 탑승", reward: 10000, icon: "1ST" },
    { id: "mandarin10", title: "감귤 장바구니", desc: "제주 감귤 누적 10개 구매", reward: 8000, icon: "10X" },
    { id: "perfect_box", title: "온전한 선물", desc: "상품 상태 95% 이상으로 완주", reward: 12000, icon: "95%" },
    { id: "early_bird", title: "여객선 여유 탑승", desc: "남은 시간 2분 이상 남기고 완주", reward: 15000, icon: "2M+" },
    { id: "coupon30", title: "제주길 쿠폰 수집가", desc: "한 번의 여정에서 쿠폰 30장 획득", reward: 10000, icon: "30+" },
    { id: "first_place", title: "항구의 선두", desc: "제주 달리기 구간에서 1등으로 도착", reward: 12000, icon: "#1" },
    { id: "jeju_rider", title: "제주 바람 라이더", desc: "제주 해안 전기 자전거 타기", reward: 5000, icon: "BIKE" },
    { id: "tycoon3", title: "제주 장터 사장님", desc: "특산물 가게의 시설 3곳 열기", reward: 25000, icon: "CEO" },
    { id: "rank_s", title: "제주 S등급", desc: "제주 코스 최종 평가 S등급 달성", reward: 20000, icon: "S" }
  ],
  collectionAchievement: { product: "jejuMandarin", count: 10, id: "mandarin10" },
  racers: [
    ["감귤 지우", "#e97c3f", "#3e464e"],
    ["오메기 서연", "#329d8a", "#f1e9d6"],
    ["항구 민준", "#426bc6", "#2d384a"],
    ["돌담 유나", "#b55d82", "#493d53"],
    ["한라봉 도윤", "#d6a33e", "#3d5047"]
  ],
  rivals: {},
  marks: [],
  tycoon: {
    name: "특산물 타이쿤",
    storeName: "내 특산물 가게 · 제주 항구",
    kind: "특산물 가게",
    startLabel: "내 특산물 가게 열기",
    finalName: "제주 대표 선물가게",
    wall: "#e5eee2",
    accent: "#28655e",
    transport: "여객선",
    nextArrival: "다음 배",
    supplyHint: "{station} 앞에서 <b>포장된 특산물</b>을 받으세요",
    supplyUpgrade: ["{station} 설비", "준비 속도 {v}%"],
    firstProduct: "jejuMandarin",
    production: {
      jejuMandarin: [-10.65, -10.6, "citrusSorter"], jejuOmegi: [-7.2, -7.2, "steamer"], jejuHallabong: [-3.75, -3.8, "citrusSorter"],
      jejuOilCake: [-0.3, -0.4, "steamer"], jejuPorkCroquette: [3.15, 3, "fryer"], jejuMochi: [6.6, 6.7, "steamer"], jejuCitrusGift: [10.2, 10.3, "packTable"]
    },
    wingRequired: ["jejuMochi", "jejuCitrusGift", "run3"],
    facilities: [
      ["cash1", "계산 직원", 12e3, -10.7, 1.7],
      ["jejuOmegi", "오메기떡 찜기", 26e3],
      ["run1", "진열 직원", 48e3, -10.6, -3.6],
      ["jejuHallabong", "한라봉 선별대", 9e4],
      ["reg2", "계산대 하나 더", 15e4, -0.6, 4.4],
      ["jejuOilCake", "제주 기름떡 찜기", 24e4],
      ["run2", "진열 직원 둘째", 33e4, -4.6, -3.6],
      ["jejuPorkCroquette", "흑돼지 고로케 튀김기", 42e4],
      ["wing", "선물 코너 확장", 52e4, 2.9, 1.6],
      ["jejuMochi", "감귤모찌 찜기", 7e5],
      ["run3", "진열 직원 셋째", 95e4, 4.6, -3.6],
      ["jejuCitrusGift", "감귤 선물 상자 포장대", 14e5],
      ["gold", "제주 대표 선물가게 간판", 3e6, 2.9, 3.4]
    ],
    ranks: [
      [0, "새내기 특산물 가게"],
      [12e4, "항구의 단골 가게"],
      [7e5, "시장에 소문난 가게"],
      [3e6, "제주 명물 가게"],
      [9e6, "제주 대표 선물가게"]
    ]
  },
  courses: {
    main: {
      name: "제주 항구 투어", departure: "여객선", start: "제주 항구", storeDescription: "항구 시장부터 애월 공방까지 4곳",
      settings: [
        { n: "여유", t: 820, l: { jejuMandarin: 2, jejuOmegi: 1, jejuPorkCroquette: 1, jejuCheonhyehyang: 1, jejuTangerineDdeok: 1, jejuHeartSand: 1, jejuPeanutCookie: 1, jejuHallabong: 1, jejuMochi: 1, jejuCitrusGift: 1 }, k: 0.8 },
        { n: "보통", t: 640, l: { jejuMandarin: 2, jejuOmegi: 2, jejuOilCake: 1, jejuPorkCroquette: 1, jejuCheonhyehyang: 1, jejuRedhyang: 1, jejuTangerineDdeok: 1, jejuHeartSand: 1, jejuPeanutCookie: 2, jejuCarrotCake: 1, jejuHallabong: 2, jejuCitrusGift: 1, jejuMochi: 1, jejuDolhareubangChoco: 1 }, k: 1 },
        { n: "급행", t: 520, l: { jejuMandarin: 3, jejuOmegi: 2, jejuOilCake: 2, jejuPorkCroquette: 2, jejuCheonhyehyang: 2, jejuRedhyang: 2, jejuTangerineDdeok: 1, jejuHeartSand: 2, jejuPeanutCookie: 2, jejuCarrotCake: 2, jejuHallabong: 2, jejuCitrusGift: 2, jejuMochi: 2, jejuDolhareubangChoco: 2 }, k: 1.5 }
      ],
      steps: [
        { leg: 7 }, { store: "jejuMarket" },
        { leg: 8 }, { store: "jejuOlle" },
        { leg: 9 }, { store: "jejuAewol" },
        { leg: 10 }, { store: "jejuGifts", repack: true },
        { leg: 11 }
      ],
      map: {
        harbor: [178, 166, 24], jejuMarket: [63, 78, 24], jejuOlle: [112, 28, 24],
        jejuAewol: [214, 24, 24], jejuGifts: [292, 70, 24]
      },
      mapPaths: ["M0 118 Q120 100 240 116 T360 108", "M40 190 Q180 150 330 186"]
    }
  },
  stops: [
    { n: "제주 항구", k: "달리기", s: "항구에서 다섯 주자와 출발해 돌담길과 상가 거리를 거쳐 바람시장으로 갑니다.", course: "main", step: 0, time: 1, label: "제주 항구에서 출발" },
    { n: "바람시장", k: "특산물 구매", s: "다른 손님들과 감귤, 전통 떡, 흑돼지 고로케를 고른 뒤 계산대에서 결제하세요.", course: "main", step: 1, time: 0.85 },
    { n: "올레 장터", k: "특산물 구매", s: "남쪽 해안로를 돌아 올레 장터로. 천혜향, 레드향, 감귤 찹쌀떡을 챙깁니다.", course: "main", step: 2, time: 0.64 },
    { n: "애월 공방", k: "특산물 구매", s: "마을 중심로를 지나 애월 샌드 공방으로. 바람샌드, 우도 땅콩 쿠키, 당근 케이크를 삽니다.", course: "main", step: 4, time: 0.46 },
    { n: "선물가게", k: "특산물 구매", s: "애월 카페 길을 지나 바다 선물가게로. 한라봉, 감귤모찌, 돌하르방 초콜릿, 감귤 선물 상자를 챙깁니다.", course: "main", step: 6, time: 0.33 },
    { n: "여객선", k: "돌아가기", s: "해안길을 달려 부두의 여객선 탑승구에 도착하세요.", course: "main", step: 8, time: 0.2 },
    { n: "특산물 타이쿤", k: "가게 운영", s: "제주 항구에 가게를 열고 특산물을 포장·진열해 손님에게 판매하세요.", mode: "tycoon", label: "내 특산물 가게 열기" }
  ],
  legs: {
    7: {
      z: JEJU_ZONE, p: [[0, 123], [0, 106], [-15, 91], [-49, 87], [-178, 87], [-205, 81], [-221, 57], [-222, 34], [-222, -187], [-221, -218], [-204, -239], [-178, -244], [-152, -244]],
      goal: "바람시장", near: "바람시장 입구", win: "바람시장 도착!", race: 1, bike: 0, stations: [80, 430], empty: true,
      intro: [1, "돌담길을 따라 바람시장으로"], markName: "바람시장 가는 길", at0: ["제주 항구", "Jeju Harbor"]
    },
    8: {
      z: JEJU_ZONE, p: [[-152, -244], [-138, -260], [-137, -298], [-123, -318], [-95, -321], [0, -321], [46, -315], [64, -296], [68, -264], [68, -236], [68, -212], [76, -200], [90, -193], [104, -190]],
      goal: "올레 장터", near: "올레 장터 입구", win: "올레 장터 도착!", race: 1, bike: 0, stations: [80, 290],
      intro: [2, "남쪽 해안로를 돌아 올레 장터로"], markName: "올레 장터 가는 길", at0: ["바람시장", "Market"],
      transition: { from: "jejuMarket", to: "jejuOlle", via: [60, 34], detail: "시장 남쪽과 해안로" }
    },
    9: {
      z: JEJU_ZONE, p: [[104, -190], [112, -172], [110, -140], [104, -104], [96, -70], [88, -40], [90, -12], [94, 10], [86, 23], [70, 27], [58, 26]],
      goal: "애월 샌드 공방", near: "애월 샌드 공방 입구", win: "애월 샌드 공방 도착!", race: 1, bike: 0, stations: [70, 180],
      intro: [3, "마을 중심로를 지나 애월 샌드 공방으로"], markName: "애월 샌드 공방 가는 길", at0: ["올레 장터", "Olle Market"],
      transition: { from: "jejuOlle", to: "jejuAewol", via: [163, 2], detail: "올레 장터와 마을 중심로" }
    },
    10: {
      z: JEJU_ZONE, p: [[58, 26], [80, 30], [110, 28], [136, 20], [156, 4], [170, -18], [182, -44], [191, -76], [196, -106], [192, -124], [187, -133]],
      goal: "바다 선물가게", near: "선물가게 입구", win: "선물가게 도착!", race: 1, bike: 0, stations: [70, 170],
      intro: [4, "애월 카페 길을 지나 선물가게로"], markName: "선물가게 가는 길", at0: ["애월 샌드 공방", "Aewol Sand"],
      transition: { from: "jejuAewol", to: "jejuGifts", via: [280, 22], detail: "애월 바닷길과 선물가게 거리" }
    },
    11: {
      z: JEJU_ZONE, p: [[187, -133], [213, -133], [255, -133], [276, -117], [277, -91], [277, 22], [277, 71], [261, 93], [233, 103], [105, 104], [65, 106], [39, 120], [16, 133], [0, 143]],
      goal: "여객선 탑승구", near: "여객선 선착장", win: "여객선 도착!", race: 1, bike: 0, stations: [100, 430], returnLeg: true,
      intro: [5, "여객선이 떠나기 전에 항구로"], markName: "여객선 가는 길", at0: ["바다 선물가게", "Souvenir Shop"],
      transition: { from: "jejuGifts", to: "harbor", via: [322, 140], detail: "제주 항구로 돌아가는 길" }
    }
  },
  resultZone: JEJU_ZONE,
  resultView: () => [[-12, 109], [2, 153], 4.5, 6]
};
