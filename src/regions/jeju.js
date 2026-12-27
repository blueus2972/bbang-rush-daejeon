/* A fictional walking route inspired by Jeju's harbor and markets. */
const JEJU_ZONE = 5;

const JEJU_REGION = {
  id: "jeju",
  name: "제주",
  title: "특산물 러쉬",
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
    jejuMandarin: { n: "제주 감귤", p: 1600, c: "#f9942b", h: 0.08, model: "citrus" },
    jejuOmegi: { n: "오메기떡", p: 2800, c: "#835a67", h: 0.07, model: "riceCake" },
    jejuOilCake: { n: "제주 기름떡", p: 3400, c: "#e3b377", h: 0.065, model: "flowerCake" },
    jejuHallabong: { n: "한라봉", p: 4200, c: "#ed792a", h: 0.11, model: "hallabong" },
    jejuCitrusGift: { n: "감귤 선물 상자", p: 9600, c: "#c56639", h: 0.105, model: "parcel" },
    jejuMochi: { n: "감귤모찌", p: 3000, c: "#ffdeb2", h: 0.075, model: "mochi" }
  },
  stores: {
    jejuMarket: {
      n: "바람시장", s: "바람시장", area: "제주 항구 시장 골목",
      only: ["jejuMandarin", "jejuOmegi", "jejuOilCake"],
      st: [["jejuMandarin", 20], ["jejuOmegi", 14], ["jejuOilCake", 12], ["jejuMandarin", 18], ["jejuOmegi", 12], ["jejuOilCake", 15]],
      interior: { width: 22, depth: 14, wall: "#f9e5c7", accent: "#bc5a31", sign: "바람시장", subtitle: "감귤과 제주 전통 간식", crowd: 7 }
    },
    jejuGifts: {
      n: "바다 선물가게", s: "선물가게", area: "해안 산책로",
      only: ["jejuHallabong", "jejuCitrusGift", "jejuMochi"],
      st: [["jejuHallabong", 16], ["jejuCitrusGift", 8], ["jejuMochi", 14], ["jejuHallabong", 14], ["jejuCitrusGift", 6], ["jejuMochi", 12]],
      interior: { width: 21, depth: 14, wall: "#d8eee6", accent: "#236b69", sign: "바다 선물가게", subtitle: "제주에서 가져가는 작은 선물", crowd: 5 }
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
    { id: "rank_s", title: "제주 S등급", desc: "제주 코스 최종 평가 S등급 달성", reward: 20000, icon: "S" }
  ],
  collectionAchievement: { product: "jejuMandarin", count: 10, id: "mandarin10" },
  rivals: {},
  marks: [],
  courses: {
    main: {
      name: "제주 항구 투어", departure: "여객선", start: "제주 항구", storeDescription: "시장과 선물가게 2곳",
      settings: [
        { n: "여유", t: 420, l: { jejuMandarin: 2, jejuOmegi: 2, jejuHallabong: 1, jejuCitrusGift: 1 }, k: 0.8 },
        { n: "보통", t: 330, l: { jejuMandarin: 3, jejuOmegi: 2, jejuOilCake: 1, jejuHallabong: 2, jejuCitrusGift: 1, jejuMochi: 2 }, k: 1 },
        { n: "급행", t: 255, l: { jejuMandarin: 4, jejuOmegi: 3, jejuOilCake: 2, jejuHallabong: 3, jejuCitrusGift: 2, jejuMochi: 3 }, k: 1.5 }
      ],
      steps: [
        { leg: 7 }, { store: "jejuMarket", rankQueue: false },
        { leg: 8 }, { store: "jejuGifts", repack: true, rankQueue: false },
        { leg: 9 }
      ],
      map: { harbor: [178, 165, 24], jejuMarket: [63, 77, -14], jejuGifts: [286, 36, -14] },
      mapPaths: ["M0 115 Q140 96 241 120 T360 112"]
    }
  },
  stops: [
    { n: "제주 항구", k: "달리기", s: "항구에서 출발해 돌담길을 따라 바람시장으로 갑니다.", course: "main", step: 0, time: 1, label: "제주 항구에서 출발" },
    { n: "바람시장", k: "특산물 구매", s: "감귤과 전통 떡을 고른 뒤 계산대에 들르세요.", course: "main", step: 1, time: 0.85 },
    { n: "선물가게", k: "특산물 구매", s: "해안 산책로를 지나 한라봉, 감귤모찌와 선물 상자를 챙깁니다.", course: "main", step: 2, time: 0.67 },
    { n: "여객선", k: "돌아가기", s: "부두의 탑승 표식으로 달려가면 여정이 끝납니다.", course: "main", step: 4, time: 0.32 }
  ],
  legs: {
    7: {
      z: JEJU_ZONE, p: [[0, 87], [-1, 66], [-22, 51], [-65, 47], [-83, 34], [-84, 8], [-84, -32]],
      goal: "바람시장", near: "바람시장 입구", win: "바람시장 도착!", race: 0, bike: 0, empty: true,
      intro: [1, "돌담길을 따라 바람시장으로"], markName: "바람시장 가는 길", at0: ["제주 항구", "Jeju Harbor"]
    },
    8: {
      z: JEJU_ZONE, p: [[-84, -32], [-84, -37], [-64, -54], [-22, -57], [19, -56], [55, -56], [73, -62]],
      goal: "바다 선물가게", near: "선물가게 입구", win: "선물가게 도착!", race: 0, bike: 0,
      intro: [2, "해안 산책로를 따라 선물가게로"], markName: "선물가게 가는 길", at0: ["바람시장", "Market"],
      transition: { from: "jejuMarket", to: "jejuGifts", via: [154, 17], detail: "해안 산책로" }
    },
    9: {
      z: JEJU_ZONE, p: [[73, -62], [84, -42], [85, -1], [84, 33], [72, 63], [46, 77], [13, 84], [0, 89], [0, 101]],
      goal: "여객선 탑승구", near: "여객선 선착장", win: "여객선 도착!", race: 0, bike: 0, returnLeg: true,
      intro: [3, "여객선이 떠나기 전에 항구로"], markName: "여객선 가는 길", at0: ["바다 선물가게", "Souvenir Shop"],
      transition: { from: "jejuGifts", to: "harbor", via: [310, 150], detail: "제주 항구로 돌아가는 길" }
    }
  },
  resultZone: JEJU_ZONE,
  resultView: () => [[-7, 77], [2, 109], 4.5, 6]
};
