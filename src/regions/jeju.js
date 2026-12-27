/* A fictional walking route inspired by Jeju's harbor and markets. */
const JEJU_ZONE = 5;

const JEJU_REGION = {
  id: "jeju",
  name: "제주",
  item: "특산물",
  shopMenu: "특산물 도감",
  dexTitle: "제주 특산물 도감",
  routeTitle: "제주 항구 노선",
  kicker: "제주 항구에서 출발하는 3D 특산물 투어",
  intro: "시장과 선물가게에서 제주 특산물을 모으고,<br>여객선이 떠나기 전에 항구로 돌아오세요.",
  cover: "./assets/jeju-market.webp",
  coverAlt: "제주 항구의 감귤 가판대를 지나 여객선을 향해 달리는 러너",
  footer: "제주 항구에서 영감을 받은 가상 지형과 상점 · 상품 가격은 게임용입니다.",
  saveKey: "bbangrush_v2_jeju",
  products: {
    jejuMandarin: { n: "제주 감귤", p: 1600, c: "#f9942b", h: 0.08, bake: 1.5, model: "citrus" },
    jejuOmegi: { n: "오메기떡", p: 2800, c: "#835a67", h: 0.07, bake: 2.1, model: "riceCake" },
    jejuOilCake: { n: "제주 기름떡", p: 3400, c: "#e3b377", h: 0.065, bake: 2.3, model: "flowerCake" },
    jejuHallabong: { n: "한라봉", p: 4200, c: "#ed792a", h: 0.11, bake: 2.9, model: "hallabong" },
    jejuCitrusGift: { n: "감귤 선물 상자", p: 9600, c: "#c56639", h: 0.105, bake: 4.6, model: "parcel" },
    jejuMochi: { n: "감귤모찌", p: 3000, c: "#ffdeb2", h: 0.075, bake: 3.5, model: "mochi" }
  },
  stores: {
    jejuMarket: {
      n: "바람시장", s: "바람시장", area: "제주 항구 시장 골목",
      only: ["jejuMandarin", "jejuOmegi", "jejuOilCake"],
      st: [["jejuMandarin", 20], ["jejuOmegi", 14], ["jejuOilCake", 12], ["jejuMandarin", 18], ["jejuOmegi", 12], ["jejuOilCake", 15]],
      interior: { width: 24, depth: 15, wide: true, wall: "#f9e5c7", accent: "#bc5a31", sign: "바람시장", subtitle: "감귤과 제주 전통 간식", crowd: 14, crowdLimit: 24 }
    },
    jejuGifts: {
      n: "바다 선물가게", s: "선물가게", area: "해안 산책로",
      only: ["jejuHallabong", "jejuCitrusGift", "jejuMochi"],
      st: [["jejuHallabong", 16], ["jejuCitrusGift", 8], ["jejuMochi", 14], ["jejuHallabong", 14], ["jejuCitrusGift", 6], ["jejuMochi", 12]],
      interior: { width: 23, depth: 15, wide: true, wall: "#d8eee6", accent: "#236b69", sign: "바다 선물가게", subtitle: "제주에서 가져가는 작은 선물", crowd: 12, crowdLimit: 22 }
    }
  },
  lore: {
    jejuMandarin: { desc: "귤빛 상자에 담아 가기 좋은 제주 감귤입니다.", branch: "바람시장" },
    jejuOmegi: { desc: "쫀득한 떡에 고물을 묻힌 제주 전통 간식입니다.", branch: "바람시장" },
    jejuOilCake: { desc: "꽃 모양으로 빚어 노릇하게 익힌 제주 떡입니다.", branch: "바람시장" },
    jejuHallabong: { desc: "꼭지가 볼록한 향긋한 감귤류입니다.", branch: "선물가게" },
    jejuCitrusGift: { desc: "여객선에 들고 갈 감귤을 담은 게임 속 선물 상자입니다.", branch: "선물가게" },
    jejuMochi: { desc: "쫀득한 떡 속에 감귤을 넣은 디저트입니다.", branch: "선물가게" }
  },
  achievements: [
    { id: "first_clear", title: "제주 첫 심부름", desc: "모든 주문을 채우고 배에 탑승", reward: 10000, icon: "1ST" },
    { id: "mandarin10", title: "감귤 장바구니", desc: "제주 감귤 누적 10개 구매", reward: 8000, icon: "10X" },
    { id: "perfect_box", title: "온전한 선물", desc: "상품 상태 95% 이상으로 완주", reward: 12000, icon: "95%" },
    { id: "coupon30", title: "해안길 쿠폰 수집가", desc: "한 번의 여정에서 쿠폰 30장 획득", reward: 10000, icon: "30+" },
    { id: "first_place", title: "항구의 선두", desc: "제주 달리기 구간에서 1등으로 도착", reward: 12000, icon: "#1" },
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
    supplyHint: "준비대 앞에서 <b>포장된 특산물</b>을 받으세요",
    supplyUpgrade: ["포장 작업대", "준비 속도 {v}%"],
    firstProduct: "jejuMandarin",
    production: {
      jejuMandarin: [-10, -9], jejuOmegi: [-6.4, -5.2], jejuHallabong: [-2.8, -1.4],
      jejuOilCake: [0.8, 2.4], jejuMochi: [6.6, 6.7], jejuCitrusGift: [10.2, 10.3]
    },
    wingRequired: ["jejuMochi", "jejuCitrusGift", "run3"],
    facilities: [
      ["cash1", "계산 직원", 12e3, -10.7, 1.7],
      ["jejuOmegi", "오메기떡 포장대", 26e3],
      ["run1", "진열 직원", 48e3, -10.6, -3.6],
      ["jejuHallabong", "한라봉 포장대", 9e4],
      ["reg2", "계산대 하나 더", 15e4, -0.6, 4.4],
      ["jejuOilCake", "제주 기름떡 포장대", 24e4],
      ["run2", "진열 직원 둘째", 33e4, -4.6, -3.6],
      ["wing", "선물 코너 확장", 52e4, 2.9, 1.6],
      ["jejuMochi", "감귤모찌 포장대", 7e5],
      ["run3", "진열 직원 셋째", 95e4, 4.6, -3.6],
      ["jejuCitrusGift", "감귤 선물 상자 작업대", 14e5],
      ["gold", "제주 대표 선물가게 간판", 3e6, 2.9, 3.4]
    ],
    ranks: [
      [0, "새내기 특산물 가게"],
      [1e5, "항구의 단골 가게"],
      [6e5, "시장에 소문난 가게"],
      [25e5, "제주 명물 가게"],
      [8e6, "제주 대표 선물가게"]
    ]
  },
  courses: {
    main: {
      name: "제주 항구 투어", departure: "여객선", start: "제주 항구", storeDescription: "시장과 선물가게 2곳",
      settings: [
        { n: "여유", t: 590, l: { jejuMandarin: 2, jejuOmegi: 2, jejuHallabong: 1, jejuCitrusGift: 1 }, k: 0.8 },
        { n: "보통", t: 470, l: { jejuMandarin: 3, jejuOmegi: 2, jejuOilCake: 1, jejuHallabong: 2, jejuCitrusGift: 1, jejuMochi: 2 }, k: 1 },
        { n: "급행", t: 380, l: { jejuMandarin: 4, jejuOmegi: 3, jejuOilCake: 2, jejuHallabong: 3, jejuCitrusGift: 2, jejuMochi: 3 }, k: 1.5 }
      ],
      steps: [
        { leg: 7 }, { store: "jejuMarket" },
        { leg: 8 }, { store: "jejuGifts", repack: true },
        { leg: 9 }
      ],
      map: { harbor: [178, 165, 24], jejuMarket: [63, 77, -14], jejuGifts: [286, 36, -14] },
      mapPaths: ["M0 115 Q140 96 241 120 T360 112"]
    }
  },
  stops: [
    { n: "제주 항구", k: "달리기", s: "항구에서 다섯 주자와 출발해 돌담길과 상가 거리를 거쳐 바람시장으로 갑니다.", course: "main", step: 0, time: 1, label: "제주 항구에서 출발" },
    { n: "바람시장", k: "특산물 구매", s: "다른 손님들과 감귤과 전통 떡을 고른 뒤 계산대에서 결제하세요.", course: "main", step: 1, time: 0.68 },
    { n: "선물가게", k: "특산물 구매", s: "시장 골목과 마을 중심로를 지나 한라봉, 감귤모찌와 선물 상자를 챙깁니다.", course: "main", step: 2, time: 0.62 },
    { n: "여객선", k: "돌아가기", s: "해안길을 달려 부두의 여객선 탑승구에 도착하세요.", course: "main", step: 4, time: 0.34 },
    { n: "특산물 타이쿤", k: "가게 운영", s: "제주 항구에 가게를 열고 특산물을 포장·진열해 손님에게 판매하세요.", mode: "tycoon", label: "내 특산물 가게 열기" }
  ],
  legs: {
    7: {
      z: JEJU_ZONE, p: [[0, 123], [0, 106], [-15, 91], [-49, 87], [-178, 87], [-205, 81], [-221, 57], [-222, 34], [-222, -187], [-221, -218], [-204, -239], [-178, -244], [-152, -244]],
      goal: "바람시장", near: "바람시장 입구", win: "바람시장 도착!", race: 1, bike: 0, empty: true,
      intro: [1, "돌담길을 따라 바람시장으로"], markName: "바람시장 가는 길", at0: ["제주 항구", "Jeju Harbor"]
    },
    8: {
      z: JEJU_ZONE, p: [[-152, -244], [-138, -260], [-137, -298], [-123, -318], [-95, -321], [105, -321], [196, -321], [216, -307], [217, -278], [217, -165], [207, -143], [187, -133]],
      goal: "바다 선물가게", near: "선물가게 입구", win: "선물가게 도착!", race: 1, bike: 0,
      intro: [2, "시장 거리를 가로질러 선물가게로"], markName: "선물가게 가는 길", at0: ["바람시장", "Market"],
      transition: { from: "jejuMarket", to: "jejuGifts", via: [154, 17], detail: "시장 뒤편과 마을 중심로" }
    },
    9: {
      z: JEJU_ZONE, p: [[187, -133], [213, -133], [255, -133], [276, -117], [277, -91], [277, 22], [277, 71], [261, 93], [233, 103], [105, 104], [65, 106], [39, 120], [16, 133], [0, 143]],
      goal: "여객선 탑승구", near: "여객선 선착장", win: "여객선 도착!", race: 1, bike: 0, returnLeg: true,
      intro: [3, "여객선이 떠나기 전에 항구로"], markName: "여객선 가는 길", at0: ["바다 선물가게", "Souvenir Shop"],
      transition: { from: "jejuGifts", to: "harbor", via: [310, 150], detail: "제주 항구로 돌아가는 길" }
    }
  },
  resultZone: JEJU_ZONE,
  resultView: () => [[-12, 109], [2, 153], 4.5, 6]
};
