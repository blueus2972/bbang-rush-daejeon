/* =========================================================
   장터 러쉬 · Game logic and interface
   ========================================================= */

var e9,
  oe = class {
    constructor(e, t, s = Hd) {
      e9 ||= Gd();
      let i = new a1();
      for (let r in e9.attributes) i.setAttribute(r, e9.attributes[r]);
      i.setIndex(e9.index);
      this.a = {};
      for (let [r, o] of [
        ["iTop", 3],
        ["iBot", 3],
        ["iHair", 3],
        ["iAcc", 3],
        ["iAnim", 4],
        ["iSt", 4]
      ]) {
        let a = (this.a[r] = new o3(new Float32Array(e * o), o));
        a.setUsage(i6);
        i.setAttribute(r, a);
      }
      this.m = new E2(i, s, e);
      this.m.customDepthMaterial = Bn;
      this.m.castShadow = this.m.receiveShadow = !0;
      this.m.frustumCulled = !1;
      this.n = e;
      this.k = 0;
      t.add(this.m);
      this.e = new p2(0, 0, 0, "YXZ");
      this.q = new f2();
      this.v = new D();
      this.s = new D();
      this.t = new K0();
    }
    begin() {
      this.k = 0;
    }
    put(e, t, s, i, r, o = {}) {
      if (this.k >= this.n) return;
      let a = this.k++,
        f = this.a,
        p = (o.s || 1) * r.s;
      this.e.set(o.rx || 0, i, o.rz || 0);
      this.m.setMatrixAt(
        a,
        this.t.compose(this.v.set(e, t, s), this.q.setFromEuler(this.e), this.s.set(p, p, p))
      );
      f.iTop.setXYZ(a, ...r.top);
      f.iBot.setXYZ(a, ...r.bot);
      f.iHair.setXYZ(a, ...r.hair);
      f.iAcc.setXYZ(a, ...r.acc);
      f.iAnim.setXYZW(a, o.ph || 0, o.am || 0, o.ca || 0, o.le || 0);
      f.iSt.setXYZW(a, r.fl | (o.fl || 0), o.sit || 0, r.sd, 0);
    }
    end() {
      this.m.count = this.k;
      this.m.visible = this.k > 0;
      this.m.instanceMatrix.needsUpdate = !0;
      for (let e in this.a) this.a[e].needsUpdate = !0;
    }
  },
  Wd = [
    "#e8e3da", "#2c3440", "#b23a34", "#3f6b8f", "#d8a23c", "#5a7a52", "#8f7a68",
    "#f4f1ea", "#6f4a6d", "#38424c", "#c97f55", "#9fb4c4", "#dcc6a8", "#27304a"
  ].map(S0),
  Xd = ["#262a33", "#3d4d68", "#5a5148", "#8a7c68", "#1d1f24", "#6c7686", "#c4b89e"].map(S0),
  qd = ["#17130f", "#2a1d14", "#3d2817", "#1d1a18", "#5b3a20", "#8d8a86"].map(S0),
  $d = ["#e0b030", "#c8352c", "#2f6db3", "#3d8a55", "#30343a", "#e58a5a"].map(S0);

function $e(n, e = {}) {
  let t = o => {
      let a = Math.sin(n * 12.9898 + o * 78.233) * 43758.5453;
      return a - Math.floor(a);
    },
    s = (o, a) => o[Math.floor(t(a) * o.length)],
    i = t(1) < 0.5,
    r = 0;
  i && (t(2) < 0.75 && (r |= _1.long), t(3) < 0.4 && (r |= _1.skirt));
  t(4) < 0.38 && (r |= _1.coat);
  t(5) < 0.2 && (r |= _1.cap);
  t(6) < 0.35 && (r |= _1.pack);
  t(7) < 0.4 && (r |= _1.bag);
  return {
    top: s(Wd, 8),
    bot: s(Xd, 9),
    hair: s(qd, 10),
    acc: s($d, 11),
    sd: t(12),
    s: (i ? 0.94 : 1.01) * (0.96 + t(13) * 0.08),
    fl: r,
    ...e
  };
}

var L4 = (n, e, t, s, i, r = 1, o = 0.3) => ({
    top: S0(n),
    bot: S0(e),
    hair: S0(t),
    acc: S0(s),
    fl: i,
    s: r,
    sd: o
  }),
  H3 = L4("#f2b51d", "#2f3e57", "#2b1a10", "#c8352c", _1.pack, 1.02, 0.12);

/* ---------------- Vehicles & Tashu Bikes ---------------- */
var Vn = 24,
  P1 = (n, e, t, s, i, r = 4.2) =>
    Array.from({ length: Vn }, (o, a) => {
      let f = (a / Vn) * 6.2832 + 0.131,
        p = Math.cos(f),
        c = Math.sin(f),
        l = Math.sign(p) * Math.abs(p) ** (2 / r),
        h = Math.sign(c) * Math.abs(c) ** (2 / r),
        u = h * 0.5 + 0.5;
      return [l * (e + (t - e) * u), s + (i - s) * u, n];
    }),
  Yd = n => Math.sin(((n + 0.5) / Vn) * 6.2832 + 0.131),
  ae = { r: 0.28, me: 0.25, pt: 1 },
  Bt = { r: 0.06, me: 0.5 },
  s9 = { r: 0.7 };

function Gn(n, e, t, s, i = 0.23) {
  for (let r of e)
    for (let o of [-1, 1]) {
      n.set("#101113", { r: 0.9 }).cyl(o * (t - 0.015), s + 0.03, r, s + 0.075, s + 0.075, i * 0.7, 16, 0, Math.PI / 2);
      n.set("#17181a", { r: 0.85 }).cyl(o * t, s, r, s, s, i, 16, 0, Math.PI / 2);
      n.set("#b9bdc1", { r: 0.3, me: 0.8 }).cyl(o * (t + 0.012), s, r, s * 0.64, s * 0.64, i, 14, 0, Math.PI / 2);
      n.set("#2a2c2f", { r: 0.6, me: 0.4 });
      for (let a = 0; a < 5; a++) {
        let f = a * 1.2566;
        n.add(
          new $2(0.02, s * 0.42, 0.045),
          y1(o * (t + i / 2 + 0.014), s + Math.cos(f) * s * 0.38, r + Math.sin(f) * s * 0.38, 0, 1, f, 0)
        );
      }
    }
}

function t9(n) {
  let e = new A0(),
    { L: t, w: s, h: i, hood: r, nose: o = 0.72, tail: a = 0.9, belt: f = 0.93, rear: p, roofA: c, roofB: l, wh: h = 0.33, taxi: u } = n,
    d = t / 2,
    x = 0.23;
  e.set("#fff", ae).loft([
    P1(-d, s - 0.16, s - 0.2, 0.4, a - 0.14, 3.4),
    P1(-d + 0.09, s - 0.05, s - 0.07, 0.3, a - 0.02),
    P1(-d + 0.5, s, s - 0.03, x, f + 0.02),
    P1(-0.6, s + 0.01, s - 0.02, x, f),
    P1(0.5, s + 0.01, s - 0.02, x, f - 0.01),
    P1(r, s, s - 0.05, x, f - 0.04),
    P1(d - 0.45, s - 0.03, s - 0.1, x + 0.02, o + 0.06),
    P1(d - 0.1, s - 0.11, s - 0.19, 0.3, o - 0.03, 3.6),
    P1(d, s - 0.24, s - 0.3, 0.38, o - 0.12, 3.2)
  ]);
  let g = f - 0.1,
    m = s - 0.27,
    _ = s - 0.09,
    y = (c + l) / 2,
    v = [
      P1(p, _ - 0.06, _ - 0.1, g, f + 0.015, 5),
      P1(c, _, m, g, i - 0.05, 5),
      P1(c + 0.3, _, m + 0.01, g, i, 5),
      P1(y - 0.05, _, m + 0.015, g, i + 0.005, 5),
      P1(y + 0.05, _, m + 0.015, g, i + 0.005, 5),
      P1(l - 0.25, _, m + 0.01, g, i - 0.005, 5),
      P1(l, _, m, g, i - 0.06, 5),
      P1(r + 0.06, _ - 0.04, _ - 0.08, g, f, 5)
    ];
  e.loft(
    v,
    (E, T) => {
      let A = Yd(T),
        I = E === 0 || E === 6;
      if (E === 3 || (I ? A > 0.45 && A < 0.93 : A > 0.55)) return void e.set("#fff", ae);
      e.set("#0e1317", Bt);
    },
    !1
  );
  Gn(e, [d - 0.88, -d + 0.92], s - 0.1, h);
  for (let E of [-1, 1]) {
    e.set("#eef4ff", { r: 0.15, e: 7 }).rbox(E * (s - 0.4), o - 0.13, d - 0.15, 0.36, 0.11, 0.2, 0.04);
    e.set("#d81e1e", { r: 0.25, e: 4.2 }).rbox(E * (s - 0.3), a - 0.13, -d + 0.05, 0.44, 0.12, 0.1, 0.03);
    e.set("#fff", ae).rbox(E * (s + 0.09), f + 0.06, r - 0.18, 0.2, 0.13, 0.1, 0.04);
    e.set("#1a1c1e", s9)
      .rbox(E * (s - 0.005), f - 0.17, -0.12, 0.012, 0.03, 0.16, 0.004)
      .rbox(E * (s - 0.005), f - 0.17, -0.95, 0.012, 0.03, 0.16, 0.004);
    e.set("#14161a", { r: 0.6 })
      .box(E * (s + 0.004), 0.62, 0.37, 0.006, 0.5, 0.012)
      .box(E * (s + 0.004), 0.62, -0.52, 0.006, 0.5, 0.012);
  }
  return (
    e.set("#15171a", { r: 0.4, me: 0.3 }).rbox(0, o - 0.2, d - 0.045, s * 0.85, 0.2, 0.1, 0.04),
    e
      .set("#0f1012", s9)
      .rbox(0, 0.33, d - 0.03, s * 1.2, 0.1, 0.1, 0.03)
      .rbox(0, 0.36, -d + 0.04, s * 1.2, 0.14, 0.1, 0.03),
    e
      .set("#f3f3ee", { r: 0.5 })
      .rbox(0, 0.42, d + 0.012, 0.5, 0.11, 0.02, 0.005)
      .rbox(0, a - 0.27, -d - 0.01, 0.5, 0.11, 0.02, 0.005),
    u &&
      (e.set("#ffcf3a", { r: 0.4, e: 4 }).rbox(0, i + 0.09, y, 0.62, 0.17, 0.2, 0.05),
      e
        .set("#1c6fc0", { r: 0.5 })
        .box(s + 0.012, 0.64, -0.1, 0.004, 0.18, 1.6)
        .box(-s - 0.012, 0.64, -0.1, 0.004, 0.18, 1.6)),
    e.build()
  );
}

function Zd() {
  let n = new A0(),
    e = 5.3,
    t = 1.24,
    s = [
      P1(-e, 1.12, 1.08, 0.5, 2.95, 7),
      P1(-e + 0.12, t, t - 0.04, 0.34, 3.08, 9),
      P1(-e + 1, t, t - 0.03, 0.32, 3.12, 9),
      P1(e - 1, t, t - 0.03, 0.32, 3.12, 9),
      P1(e - 0.14, t, t - 0.05, 0.34, 3.06, 9),
      P1(e, 1.12, 1.06, 0.5, 2.88, 7)
    ];
  n.set("#fff", ae).loft(s);
  for (let i of [-1, 1]) {
    n.set("#0d1216", Bt).box(i * (t - 0.012), 2.02, -0.1, 0.05, 0.95, 9.4);
    n.set("#fff", ae);
    for (let r = 0; r < 6; r++) n.box(i * (t + 0.002), 2.02, -4.1 + r * 1.62, 0.05, 0.97, 0.07);
    n.set("#f4f4f0", { r: 0.5 }).box(i * (t + 0.006), 1.1, -0.2, 0.03, 0.12, 9.6);
    n.set("#eef4ff", { r: 0.2, e: 6 }).rbox(i * 0.86, 0.78, e - 0.03, 0.36, 0.2, 0.1, 0.05);
    n.set("#d81e1e", { r: 0.3, e: 4 }).rbox(i * 0.98, 1, -e + 0.02, 0.16, 0.42, 0.08, 0.03);
    n.set("#151719", s9).rbox(i * 1.36, 2.3, e - 0.1, 0.16, 0.42, 0.12, 0.04);
  }
  return (
    n.set("#0d1216", Bt).rbox(0, 1.9, e - 0.02, 2.1, 1.35, 0.06, 0.05),
    n.set("#10130f", { r: 0.5 }).rbox(0, 2.78, e - 0.04, 1.9, 0.3, 0.1, 0.04),
    n.set("#ffb52e", { e: 1 }).box(-0.1, 2.78, e + 0.02, 1.1, 0.13, 0.01).box(0.72, 2.78, e + 0.02, 0.24, 0.16, 0.01),
    n.set("#0d1216", Bt).rbox(0, 2.1, -e + 0.02, 1.8, 0.8, 0.06, 0.05),
    n.set("#e9e9e6", { r: 0.6 }).rbox(0, 3.2, -1.4, 1.7, 0.24, 2.6, 0.08),
    Gn(n, [e - 2.2, -e + 2.6], t - 0.1, 0.48, 0.28),
    n.build()
  );
}

function Jd() {
  let n = new A0(),
    e = 2.6;
  n.set("#fff", ae).loft([
    P1(0.9, 0.84, 0.78, 0.5, 1.95, 6),
    P1(1.1, 0.88, 0.8, 0.42, 2.02, 6),
    P1(1.9, 0.88, 0.78, 0.4, 1.98, 6),
    P1(2.35, 0.87, 0.72, 0.4, 1.5, 5),
    P1(e, 0.8, 0.7, 0.45, 1.1, 5)
  ]);
  n.set("#0d1216", Bt).rbox(0, 1.55, 2.2, 1.45, 0.62, 0.42, 0.1);
  for (let t of [-1, 1]) {
    n.rbox(t * 0.82, 1.52, 1.55, 0.1, 0.5, 0.8, 0.05);
    n.set("#eef4ff", { r: 0.2, e: 6 }).rbox(t * 0.6, 0.82, e - 0.03, 0.3, 0.16, 0.08, 0.03);
    n.set("#d81e1e", { r: 0.3, e: 4 }).rbox(t * 0.75, 0.62, -e - 0.01, 0.28, 0.12, 0.06, 0.02);
    n.set("#0d1216", Bt);
  }
  return (
    n.set("#eceae4", { r: 0.55 }).rbox(0, 1.55, -0.95, 1.86, 1.9, 3.35, 0.05),
    n.set("#c9502f", { r: 0.6 }).box(0.935, 1.7, -0.95, 0.006, 0.42, 2.9).box(-0.935, 1.7, -0.95, 0.006, 0.42, 2.9),
    n.set("#2a2c2e", s9).box(0, 0.5, -0.6, 1.5, 0.16, 4),
    Gn(n, [1.75, -1.7], 0.78, 0.34),
    n.build()
  );
}

function jd() {
  let n = new A0();
  for (let e of [0.62, -0.6]) {
    n.set("#141517", { r: 0.9 }).add(new A2(0.22, 0.06, 8, 18), y1(0, 0.28, e, Math.PI / 2));
    n.set("#a9adb0", { r: 0.3, me: 0.8 }).cyl(0, 0.28, e, 0.13, 0.13, 0.05, 12, 0, Math.PI / 2);
  }
  return (
    n
      .set("#fff", ae)
      .rbox(0, 0.4, 0, 0.3, 0.1, 0.7, 0.04)
      .rbox(0, 0.66, -0.4, 0.32, 0.4, 0.62, 0.13)
      .rbox(0, 0.72, 0.42, 0.34, 0.7, 0.1, 0.05)
      .rbox(0, 0.5, 0.62, 0.2, 0.1, 0.42, 0.04),
    n.set("#1d1b1a", { r: 0.7 }).rbox(0, 0.9, -0.32, 0.28, 0.1, 0.66, 0.05),
    n.set("#33363a", { r: 0.4, me: 0.6 }).bar([0, 0.5, 0.58], [0, 1.08, 0.4], 0.03).bar([-0.34, 1.06, 0.36], [0.34, 1.06, 0.36], 0.022),
    n.set("#eef4ff", { e: 5, r: 0.2 }).ball(0, 0.86, 0.5, 0.09, 0.09, 0.06, 10),
    n
  );
}

var la = (n = "#1fb6a6") => {
  let e = jd();
  return e.set(n, { r: 0.55 }).rbox(0, 1.2, -0.55, 0.46, 0.44, 0.46, 0.05), e.build();
};

// Rideable transport models. Daejeon's Tashu uses the green shared bike (i9);
// Jeju's electric bike reuses the frame with a mint finish, tangerine basket, battery pack and headlight.
function i9(n = "#1ea35a", e = "#d8dcde", t = null) {
  let s = new A0();
  for (let i of [0.55, -0.53]) {
    s.set("#16181a", { r: 0.9 }).add(new A2(0.325, 0.026, 8, 28), y1(0, 0.35, i, Math.PI / 2));
    s.set("#c9cdd0", { r: 0.3, me: 0.8 }).add(new A2(0.3, 0.012, 6, 28), y1(0, 0.35, i, Math.PI / 2));
    for (let r = 0; r < 9; r++) {
      let o = r * 0.698;
      s.bar([0, 0.35, i], [0, 0.35 + Math.cos(o) * 0.3, i + Math.sin(o) * 0.3], 0.003, 3);
    }
    s.set("#f4f6f4", { r: 0.4 }).add(new A2(0.365, 0.02, 6, 14, 2.2), y1(0, 0.35, i, Math.PI / 2, [1, 1, 2.6], 0, 0.6));
  }
  return (
    s
      .set(n, { r: 0.3, me: 0.2 })
      .tube([[0, 0.82, 0.42], [0, 0.5, 0.22], [0, 0.34, -0.04], [0, 0.36, -0.5]], 0.034, 8)
      .bar([0, 0.34, -0.04], [0, 0.86, -0.2], 0.024)
      .bar([0, 0.82, 0.42], [0, 0.35, 0.55], 0.022)
      .bar([0, 0.82, 0.42], [0, 1, 0.36], 0.022)
      .bar([0, 0.62, -0.13], [0, 0.36, -0.53], 0.014),
    s
      .set("#1a1b1d", { r: 0.6 })
      .rbox(0, 0.9, -0.22, 0.16, 0.06, 0.27, 0.03)
      .tube([[-0.3, 1.03, 0.22], [-0.16, 1.04, 0.34], [0.16, 1.04, 0.34], [0.3, 1.03, 0.22]], 0.016, 6),
    s.set(e, { r: 0.4, me: 0.6 }).rbox(0, 0.82, 0.62, 0.36, 0.22, 0.26, 0.03),
    s.set("#33363a", { r: 0.4, me: 0.7 }).cyl(0, 0.34, -0.04, 0.1, 0.1, 0.02, 16, 0, Math.PI / 2),
    s.set("#ff3a2a", { r: 0.3, e: 1 }).ball(0, 0.72, -0.72, 0.03, 0.03, 0.02, 6),
    t && s.set(t, { r: 0.45, me: 0.35 }).rbox(0, 0.58, -0.1, 0.19, 0.3, 0.46, 0.05),
    t && s.set("#fff2c4", { r: 0.3, e: 1.4 }).ball(0, 0.98, 0.57, 0.075, 0.075, 0.06, 10),
    s.build()
  );
}

var jejuEbike = () => i9("#1b9a84", "#f6a13a", "#f6a13a");
// Busan coastal shared bike: blue frame, warm white basket and camellia-red accent.
var busanBike = () => i9("#1f77c9", "#fff8e8", "#ff675c");
// Chuncheon lakeside shared bike: lake-blue frame, warm white basket and ITX-Cheongchun green accent.
var chuncheonBike = () => i9("#2b78c5", "#f4fbff", "#37b366");

/* ---------------- Traffic Simulation ---------------- */
var Kd = ["#f2f2ef", "#f2f2ef", "#1a1c20", "#8d9298", "#c4c8cb", "#2a3a58", "#6d1f22", "#3c4a42", "#dcdcd8", "#4a4e54"].map(S0),
  n9 = class {
    constructor(e, t = 70) {
      let s = {
        sedan: t9({ L: 4.75, w: 0.92, h: 1.45, hood: 1.05, rear: -1.95, roofA: -1.05, roofB: 0.35 }),
        suv: t9({ L: 4.65, w: 0.94, h: 1.68, hood: 1.15, nose: 0.92, tail: 1.05, belt: 1.05, rear: -2.18, roofA: -1.85, roofB: 0.42, wh: 0.37 }),
        mini: t9({ L: 3.6, w: 0.8, h: 1.5, hood: 0.95, nose: 0.78, tail: 0.98, belt: 0.95, rear: -1.62, roofA: -1.3, roofB: 0.35, wh: 0.29 }),
        taxi: t9({ L: 4.75, w: 0.92, h: 1.46, hood: 1.05, rear: -1.95, roofA: -1.05, roofB: 0.35, taxi: 1 }),
        bus: Zd(),
        truck: Jd()
      };
      this.len = { sedan: 4.75, suv: 4.65, mini: 3.6, taxi: 4.75, bus: 10.7, truck: 5.3 };
      this.wid = { sedan: 0.95, suv: 0.97, mini: 0.83, taxi: 0.95, bus: 1.28, truck: 0.97 };
      this.pool = {};
      for (let i in s) this.pool[i] = new R1(s[i], i === "bus" ? 12 : t, e);
      this.bulb = new R1(new A0().set("#fff", { r: 0.4, e: 1, pt: 1 }).ball(0, 0, 0, 0.17, 0.17, 0.1, 12).build(), 120, e, { cast: !1 });
    }
    zone(e) {
      this.near = [];
      if (e.lanes) {
        this.lanes = e.lanes;
        this.crossings = e.crossings || (e.crossings = new Map());
        return;
      }
      I1(99);
      e.crossings = new Map();
      this.crossings = e.crossings;
      this.lanes = e.lanes = f0.lanes.map((t, s) => {
        let i = [];
        for (let f = 0; f < t.p.length; f += 2) i.push([t.p[f] / 10, t.p[f + 1] / 10]);
        let r = [0];
        for (let f = 1; f < i.length; f++) r.push(r[f - 1] + Math.hypot(i[f][0] - i[f - 1][0], i[f][1] - i[f - 1][1]));
        let o = { p: i, s: r, len: r[r.length - 1], cars: [], stops: [] };
        for (let f of f0.zebra)
          if (f.length > 6) {
            let [p, c, l, h, u, b] = f, d = 9, x = 0;
            for (let _ = 0; _ < o.len; _ += 1) {
              let [y, v] = this.at(o, _), E = Math.hypot(y - p, v - c);
              E < d && ((d = E), (x = _));
            }
            let [, , g, m] = this.at(o, x), Q = Math.abs(g * l + m * h),
              // Crosswalk data may give its axis along the lane (Daejeon: l,h parallel to the lane)
              // or across it (Jeju): "spans" is the extent across the lane (road width), "depth" the extent along the lane.
              spans = Q > 0.7 ? u : b, depth = Q > 0.7 ? b : u;
            if (d >= spans / 2) continue;
            let ax = zt(g, m);
            e.crossings.set(f, ax);
            f[7] && this.appr(f, g, m, o, x) && o.stops.push({ s: x - depth / 2 - 1.4, e: x + depth / 2, j: f[6], ax });
          }
        let a = x0(5, 30);
        for (; a < o.len - 6; ) {
          let f = M1(["sedan", "sedan", "suv", "suv", "mini", "taxi", "taxi", "truck", s % 3 === 0 ? "bus" : "sedan"]);
          // Never start a parked car inside a crosswalk; push it past the stop zone first.
          for (let g of o.stops) if (a + this.len[f] / 2 > g.s - 1 && a - this.len[f] / 2 < g.e + 1) a = g.e + 2 + this.len[f] / 2;
          if (a >= o.len - 6) break;
          o.cars.push({
            s: a,
            v: 6,
            vm: x0(8.5, 12.5),
            ty: f,
            col:
              f === "taxi"
                ? M1([S0("#f1a22a"), S0("#e9eaec"), S0("#e9eaec")])
                : f === "bus"
                ? M1([S0("#1f66c4"), S0("#2f9e58"), S0("#d23b30")])
                : M1(Kd),
            hk: 0
          });
          a += this.len[f] + (R2 === 2 ? x0(16, 70) : x0(9, 42));
        }
        return o.cars.reverse(), o;
      });
    }
    at(e, t) {
      let s = e.s, i = 1;
      for (; i < s.length - 1 && s[i] < t; ) i++;
      let r = e.p[i - 1], o = e.p[i], a = s[i] - s[i - 1] || 1, f = (t - s[i - 1]) / a;
      return [r[0] + (o[0] - r[0]) * f, r[1] + (o[1] - r[1]) * f, (o[0] - r[0]) / a, (o[1] - r[1]) / a];
    }
    appr(e, t, s, i, r) {
      let o = f0.junc[e[6]], a = this.at(i, Math.min(i.len, r + 9)), f = Math.hypot(o[0] - e[0], o[1] - e[1]);
      return f < 9 || Math.hypot(a[0] - o[0], a[1] - o[1]) < f;
    }
    // Pedestrian "walk" signal. Vehicles on the same axis are red for the whole walk window, with a
    // 1.8 s clearance after vehicle green ends and a 0.8 s buffer before vehicle green starts again.
    walk(e, t, s) {
      return !this.green(e, t, s) && !this.green(e, t, s - 1.8) && !this.green(e, t, s + 0.8);
    }
    green(e, t, s) {
      let i = (((s + e * 5) % 22) + 22) % 22;
      return t === 0 ? i < 7.5 : i > 11 && i < 18;
    }
    // Single source of truth: the axis of the vehicle lanes a crosswalk actually crosses (from zone()).
    crossingAxis(e) {
      let t = this.crossings && this.crossings.get(e);
      return t === void 0 ? zt(e[2], e[3]) : t;
    }
    walkCross(e, t) {
      return this.walk(e[6], this.crossingAxis(e), t);
    }
    // Speed cap (m/s) for a car whose front bumper is `d` metres before a crosswalk stop line.
    // null = no cap: vehicle green, already at/past the stop line (clear the crosswalk), or too close to stop safely.
    stopSpeed(e, d, v, t) {
      if (this.green(e.j, e.ax, t)) return null;
      if (d <= 0.05) return null;
      let s = (v * v) / 26;
      return v > 3.5 && d < s + 0.6 ? null : Math.max(0, (d - 0.35) * 1.3);
    }
    update(e, t, s, i, r) {
      for (let o in this.pool) this.pool[o].begin();
      this.near = [];
      for (let o of this.lanes) {
        let a = null;
        for (let f of o.cars) {
          let p = f.vm, c = this.len[f.ty] / 2;
          if (a) {
            let g = a.s - this.len[a.ty] / 2 - f.s - c;
            p = Math.min(p, Math.max(0, (g - 2.2) * 0.9));
          }
          for (let g of o.stops) {
            let m = g.s - c - f.s;
            if (m < -3 || m > 30) continue;
            let _ = this.stopSpeed(g, m, f.v, t);
            _ !== null && (p = Math.min(p, _));
          }
          let [l, h, u, d] = this.at(o, f.s), x = Math.hypot(l - i.x, h - i.z);
          if (x < 60)
            for (let g of s) {
              let m = g.x - l, _ = g.z - h, y = m * u + _ * d, v = Math.abs(m * d - _ * u);
              y > 0 && y <= c + 0.1 && v < 1.7
                ? (p = Math.min(p, 2.2))
                : y > c + 0.1 &&
                  y < c + 9 &&
                  v < 1.7 &&
                  ((p = Math.min(p, Math.max(0, (y - c - 2.4) * 1.3))), g.me && f.v > 2 && t > f.hk && ((f.hk = t + 4), r && r(x)));
            }
          f.v += Math.max(-13 * e, Math.min(3.2 * e, p - f.v));
          f.s += f.v * e;
          a = f;
          f.x = l;
          f.z = h;
          f.hx = u;
          f.hz = d;
          if (x < 230) {
            let g = Math.min(1, (f.s + 1) / 5, (o.len - f.s) / 5);
            if (g > 0.02) {
              let m = Math.atan2(u, d);
              f.ry = f.ry === void 0 ? m : f.ry + Math.atan2(Math.sin(m - f.ry), Math.cos(m - f.ry)) * Math.min(1, e * 7);
              this.pool[f.ty].put(l, 0.01, h, f.ry, g, 0, 0, f.col);
              x < 40 && this.near.push(f);
            }
          }
        }
        if (o.cars.length && o.cars[0].s > o.len) {
          let f = o.cars.shift(), p = o.cars[o.cars.length - 1];
          f.s = Math.min(0, p ? p.s - this.len[p.ty] / 2 - this.len[f.ty] / 2 - 8 : 0);
          f.ry = void 0;
          o.cars.push(f);
        }
      }
      for (let o in this.pool) this.pool[o].end();
      this.bulb.begin();
      for (let o of $8) {
        if (Math.hypot(o.x - i.x, o.z - i.z) > 170) continue;
        let a = zt(o.dx, o.dz), f = this.green(o.j, a, t), p = Math.atan2(-o.dx, -o.dz);
        [
          [-0.56, f ? null : [2.4, 0.12, 0.06]],
          [0, null],
          [0.56, f ? [0.1, 2.2, 0.9] : null]
        ].forEach(([c, l]) => this.bulb.put(o.x + o.rx * c * -1, 6.3, o.z + o.rz * c * -1, p, 1, 0, 0, l || [0.03, 0.03, 0.03]));
      }
      this.bulb.end();
    }
    hit(e, t, s) {
      for (let i of this.near) {
        let r = e - i.x, o = t - i.z, a = r * i.hx + o * i.hz, f = r * i.hz - o * i.hx, p = this.len[i.ty] / 2 + s, c = this.wid[i.ty] + s;
        if (Math.abs(a) < p && Math.abs(f) < c) {
          let l = p - Math.abs(a), h = c - Math.abs(f);
          return l < h
            ? { x: i.hx * Math.sign(a) * l, z: i.hz * Math.sign(a) * l, v: i.v, c: i, front: a > 0 }
            : { x: i.hz * Math.sign(f) * h, z: -i.hx * Math.sign(f) * h, v: i.v, c: i };
        }
      }
      return null;
    }
  };

/* ---------------- Outdoor Scene, Lighting, Weather ---------------- */
var l1 = new M3();
l1.fog = new N5("#b4c9da", 0.0016);
var Wn = So();
l1.add(Wn);
l1.add(Dn);
var J2 = new De("#fff", 3);
J2.castShadow = !0;
var Vt = U1.tier >= 2 ? 74 : 52;
Object.assign(J2.shadow.camera, { left: -Vt, right: Vt, top: Vt, bottom: -Vt, near: 10, far: 420 });
J2.shadow.mapSize.setScalar(U1.tier >= 2 ? 4096 : U1.tier ? 2048 : 1024);
J2.shadow.normalBias = 0.06;
J2.shadow.bias = -4e-4;
J2.shadow.radius = 2;
l1.add(J2, J2.target);
var o9 = new Pe("#cfe0f0", "#6b6255", 0.5);
l1.add(o9);

var f9 = {
    day: { n: "한낮", sun: [0.52, 0.62, 0.38], sc: "#fff0d8", si: 4.1, top: "#2f74c4", hor: "#c3dcee", gnd: "#8d8f88", fog: "#b7cbdb", fd: 0.0015, cloud: 0.95, star: 0, hs: "#c6dcf2", hg: "#8a7c68", hi: 1.25, env: 1, night: 0, wet: 0, ex: 1.62, bloom: 0.26, sat: 1.1, tint: [1.02, 1, 0.97], lift: [0.004, 0.006, 0.012] },
    sunset: { n: "노을", sun: [-0.86, 0.2, 0.33], sc: "#ff9d58", si: 4.3, top: "#3d5590", hor: "#ffb884", gnd: "#6d5a50", fog: "#d9a88c", fd: 0.0021, cloud: 1.1, star: 0, hs: "#b9a6c4", hg: "#7a5a48", hi: 1.15, env: 1, night: 0.5, wet: 0, ex: 1.6, bloom: 0.5, sat: 1.14, tint: [1.05, 0.99, 0.94], lift: [0.014, 0.006, 0.02] },
    night: { n: "밤비", sun: [0.3, 0.8, -0.4], sc: "#9db4e6", si: 0.95, top: "#070b18", hor: "#242b46", gnd: "#0d0e14", fog: "#171b2b", fd: 0.0042, cloud: 0.7, star: 0, hs: "#5a6da0", hg: "#3a3230", hi: 1.7, env: 1.25, night: 1, wet: 1, ex: 2.05, bloom: 0.7, sat: 1.12, tint: [1, 1, 1.03], lift: [0.006, 0.008, 0.02] }
  },
  Qd = "day",
  Ze = new D();

function x6(n) {
  Qd = n;
  let e = f9[n] || f9.day, t = Wn.userData.u;
  // Regional atmosphere tint (Jeju turquoise coast, Busan sea-blue, Chuncheon crisp lake air).
  if (f0 && f0.atmo && f0.atmo[n]) e = { ...e, ...f0.atmo[n] };
  Ze.set(...e.sun).normalize();
  t.sun.value.copy(Ze);
  t.sc.value.set(e.sc).multiplyScalar(e.night > 0.9 ? 0.04 : 1);
  t.top.value.set(e.top);
  t.hor.value.set(e.hor);
  t.gnd.value.set(e.gnd);
  t.cloud.value = e.cloud;
  t.star.value = e.star;
  l1.fog.color.set(e.fog);
  l1.fog.density = e.fd;
  J2.color.set(e.sc);
  J2.intensity = e.si;
  o9.color.set(e.hs);
  o9.groundColor.set(e.hg);
  o9.intensity = e.hi;
  l1.environment && l1.environment.dispose();
  l1.environment = wo(Wn);
  l1.environmentIntensity = e.env;
  J0.uNight.value = e.night;
  J0.uWet.value = e.wet;
  qn(e);
  $n.visible = e.wet > 0;
}

function qn(n) {
  C2.exposure.value = n.ex;
  C2.bloom.value = n.bloom;
  C2.sat.value = n.sat;
  C2.tint.value.set(...n.tint);
  C2.lift.value.set(...n.lift);
}

var ha = U1.tier >= 2 ? 5200 : 2200,
  v6 = new j5();
v6.setAttribute("position", new M0([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3));
v6.setIndex([0, 1, 2, 0, 2, 3]);
{
  let n = new Float32Array(ha * 3);
  for (let e = 0; e < n.length; e++) n[e] = Math.random();
  v6.setAttribute("o", new o3(n, 3));
}
v6.instanceCount = ha;
var $n = new O0(
  v6,
  new B1({
    transparent: !0,
    depthWrite: !1,
    uniforms: { uTime: J0.uTime },
    vertexShader:
      "attribute vec3 o;uniform float uTime;varying float a;void main(){vec3 b=vec3(26.,15.,26.);vec3 p=o*b*2.;p.y-=uTime*(17.+o.x*5.);p.x+=uTime*1.6;p=mod(p-cameraPosition,b*2.)-b+cameraPosition;vec4 v=viewMatrix*vec4(p,1.);vec4 w=viewMatrix*vec4(p+vec3(.05,.62,0.),1.);v=mix(v,w,position.y);v.x+=position.x*.0055;a=.28*(1.-smoothstep(8.,26.,-v.z))*smoothstep(.6,2.2,-v.z);gl_Position=projectionMatrix*v;}",
    fragmentShader: "varying float a;void main(){gl_FragColor=vec4(.75,.82,1.,a);}"
  })
);
$n.frustumCulled = !1;
l1.add($n);

/* ---------------- Surface Mask, Street Names & Walkers ---------------- */
var W3, U4, fe, Gt;
function em() {
  W3 = f0.b;
  U4 = W3[2] - W3[0];
  fe = W3[3] - W3[1];
  let n = document.createElement("canvas");
  n.width = U4;
  n.height = fe;
  let e = n.getContext("2d", { willReadFrequently: !0 });
  e.imageSmoothingEnabled = !1;
  let t = (i, r) => {
    e.fillStyle = `rgb(${r * 40},0,0)`;
    for (let o of i) {
      e.beginPath();
      for (let a of o) {
        for (let f = 0; f < a.length; f += 2) e[f ? "lineTo" : "moveTo"](a[f] / 10 - W3[0], a[f + 1] / 10 - W3[1]);
        e.closePath();
      }
      e.fill("evenodd");
    }
  };
  e.fillStyle = "rgb(40,0,0)";
  e.fillRect(0, 0, U4, fe);
  t(f0.void, 4);
  t(f0.ped, 3);
  t(f0.plaza, 3);
  t(f0.road, 2);
  t(f0.blds.map(i => [i.p]), 0);
  let s = e.getImageData(0, 0, U4, fe).data;
  Gt = new Uint8Array(U4 * fe);
  for (let i = 0; i < Gt.length; i++) Gt[i] = Math.round(s[i * 4] / 40);
}

var r2 = (n, e) => {
    let t = Math.floor(n - W3[0]), s = Math.floor(e - W3[1]);
    return t < 0 || s < 0 || t >= U4 || s >= fe ? 0 : Gt[s * U4 + t];
  },
  m3 = (n, e) => (r2(n, e) === 2 ? 0 : 0.15);

function ua(n, e) {
  let t = 1e9, s = null;
  for (let i of f0.names) {
    let r = i.p;
    for (let o = 0; o < r.length - 2; o += 2) {
      let a = r[o + 2] - r[o],
        f = r[o + 3] - r[o + 1],
        p = Math.max(0, Math.min(1, ((n - r[o]) * a + (e - r[o + 1]) * f) / (a * a + f * f || 1))),
        c = Math.hypot(n - r[o] - a * p, e - r[o + 1] - f * p) - i.w;
      c < t && ((t = c), (s = i));
    }
  }
  return t < 14 ? s : null;
}

var ca = n => n.includes("스카이") || n.includes("엑스포다리"),
  Xn = class {
    constructor(e) {
      this.n = e;
      this.L = [];
      this.id = 0;
    }
    zone(e) {
      if (((this.L = []), (this.near = null), e.wp)) {
        this.paths = e.wp;
        return;
      }
      this.paths = e.wp = [];
      for (let t of f0.names) {
        let s = [];
        for (let r = 0; r < t.p.length; r += 2) s.push([t.p[r], t.p[r + 1]]);
        let i = [0];
        for (let r = 1; r < s.length; r++) i.push(i[r - 1] + Math.hypot(s[r][0] - s[r - 1][0], s[r][1] - s[r - 1][1]));
        i[i.length - 1] > 14 && this.paths.push({ p: s, s: i, len: i[i.length - 1], w: t.w, maj: t.w > 5 && !ca(t.n), sky: ca(t.n) });
      }
    }
    spawn(e, t) {
      for (let s = 0; s < 14; s++) {
        let i = this.near[Math.floor(Math.random() * this.near.length)];
        if (!i) return null;
        let r = Math.random() * i.len,
          o = Math.random() < 0.5 ? 1 : -1,
          a = i.maj ? o * (i.w + 1.7 + Math.random() * 2) : o * Math.random() * (i.w - 0.5),
          f = this.pt(i, r, a),
          p = Math.hypot(f[0] - e.x, f[1] - e.z);
        if (p > 115 || (!t && p < 45) || p < 5) continue;
        let c = r2(f[0], f[1]);
        if (!(c === 0 || c === 4 || (c === 2 && i.maj)))
          return {
            q: i, s: r, off: a, dir: Math.random() < 0.5 ? 1 : -1, v: x0(1, 1.6),
            ph: Math.random() * 6, L: $e(++this.id), x: f[0], z: f[1], ry: 0, kx: 0, kz: 0, st: 0, stand: Math.random() < 0.14
          };
      }
      return null;
    }
    pt(e, t, s) {
      let i = 1;
      for (; i < e.s.length - 1 && e.s[i] < t; ) i++;
      let r = e.p[i - 1], o = e.p[i], a = e.s[i] - e.s[i - 1] || 1, f = (t - e.s[i - 1]) / a, p = (o[0] - r[0]) / a, c = (o[1] - r[1]) / a;
      return [r[0] + p * a * f - c * s, r[1] + c * a * f + p * s, p, c];
    }
    update(e, t, s, i) {
      if (i || !this.near || (this.tk = (this.tk || 0) + e) > 0.7) {
        this.tk = 0;
        this.near = this.paths.filter(a =>
          a.p.some((f, p) => {
            let c = a.p[p + 1] || f, l = c[0] - f[0], h = c[1] - f[1], u = Math.max(0, Math.min(1, ((t.x - f[0]) * l + (t.z - f[1]) * h) / (l * l + h * h || 1)));
            return Math.hypot(t.x - f[0] - l * u, t.z - f[1] - h * u) < 105;
          })
        );
        let o = [];
        for (let a of this.near) for (let f = 0; f < (a.sky ? 6 : a.maj ? 3 : 1); f++) o.push(a);
        this.near = o;
        i && (this.L = []);
      }
      let r = i ? 400 : 3;
      const capacity = f0.pedestrianCapacity?.[U1.tier] ?? (R2 === 4 ? this.n * 0.55 : this.n);
      for (; this.L.length < capacity && r-- > 0; ) {
        let o = this.spawn(t, i);
        o && this.L.push(o);
      }
      this.L = this.L.filter(o => {
        if ((o.x - t.x) ** 2 + (o.z - t.z) ** 2 > 17e3) return !1;
        o.st > 0 && (o.st -= e);
        let f = !o.stand && o.st <= 0;
        f &&
          ((o.s += o.v * o.dir * e),
          (o.ph += o.v * e * 4.4),
          (o.s < 0 || o.s > o.q.len) && ((o.dir *= -1), (o.s = Math.max(0, Math.min(o.q.len, o.s)))));
        o.kx *= Math.exp(-e * 1.2);
        o.kz *= Math.exp(-e * 1.2);
        let p = this.pt(o.q, o.s, o.off), c = p[0] + o.kx, l = p[1] + o.kz, h = r2(p[0] + p[2] * o.dir, p[1] + p[3] * o.dir);
        f && (h === 0 || h === 4 || (h === 2 && o.q.maj && r2(p[0], p[1]) !== 2)) && ((o.dir *= -1), (o.s += o.dir * 0.5));
        o.x = c;
        o.z = l;
        let u = o.stand ? o.ph : Math.atan2(p[2] * o.dir, p[3] * o.dir),
          d = Math.atan2(Math.sin(u - o.ry), Math.cos(u - o.ry));
        o.ry += d * Math.min(1, e * 6);
        s.put(c, m3(c, l), l, o.ry, o.L, { ph: o.ph, am: f ? 0.72 : 0, le: o.st > 0 ? -0.28 : 0, rz: o.st > 0 ? Math.sin(o.st * 18) * 0.06 : 0 });
        return !0;
      });
    }
  },
  j2, X3, N4,
  Yn = [],
  tm = (n, e, t) => (Yn[n] || []).every(s => s.every(i => (i[0] - e) ** 2 + (i[1] - t) ** 2 > 3.2)),
  a9 = [],
  p9 = n => !!a9[n];

function l9(n) {
  let e = a9[n];
  R2 !== n && Y8(n);
  W3 = e.B;
  U4 = e.MW;
  fe = e.MH;
  Gt = e.mask;
  X3.zone(e);
  N4.zone(e);
}

async function y6(n, e = async () => {}) {
  if (!a9[n]) {
    Y8(n);
    const decorate = cd[n].decorate;
    if (!decorate) aa(n);
    await Wo(e);
    await e("성심당 불을 켜는 중", 0.7);
    if (decorate) decorate();
    else fa(n);
    em();
    a9[n] = { B: W3, MW: U4, MH: fe, mask: Gt };
    im(n);
    await e("차와 사람을 내보내는 중", 0.8);
  }
  l9(n);
}

async function da(n) {
  X3 = new n9(l1, U1.tier >= 2 ? 64 : 34);
  j2 = new oe(U1.tier >= 2 ? 190 : 96, l1);
  N4 = new Xn(U1.tier >= 2 ? 120 : U1.tier ? 62 : 36);
  await y6(0, n);
}

var sm, nm;
function im(n) {
  I1(55 + n);
  let q = transportConfig(zoneRegions[n] || activeRegion),
    e = new R1((transportGeo["scooter:" + q.id] ||= la(q.model === "ebike" ? q.color : "#1fb6a6")).clone(), 46, x1),
    t = new R1((transportGeo["bike:" + q.id] ||= transportModel(q)).clone(), 40, x1);
  e.begin();
  t.begin();
  let s = 0;
  for (let i of f0.trees)
    if (s++ % 9 === 4)
      for (let r = 0; r < 2; r++) {
        let o = i[0] + x0(-0.4, 0.4) + r * 0.9, a = i[1] + 2.4;
        if (r2(o, a) === 1 && n !== 2 && tm(n, o, a)) {
          e.put(o, 0.15, a, x0(-0.3, 0.3) + 1, 1, 0, 0.08, M1([S0("#e8e8e4"), S0("#c8352c"), S0("#2a5fae"), S0("#26282c")]));
          c1(o, a, 0.5);
        }
      }
  if (!n) {
    for (let r = 0; r < 9; r++) {
      let [o, a] = c0(u1, -22 + r * 0.75, 36);
      t.put(o, 0.15, a, u1.ry + 0.2, 1);
      c1(o, a, 0.35);
    }
    let i = f0.sky[0];
    for (let r = 0; r < 6; r++) {
      let o = i[0] + 14 + r * 0.8, a = i[1] + 4 - r * 0.36;
      t.put(o, 0.15, a, 0.4, 1);
      c1(o, a, 0.35);
    }
  }
  e.end();
  t.end();
}

var Ye = new D(), r9 = new D(), Hn = new D();
function c9(n, e, t, s) {
  let i = Vt * 0.62;
  Ye.set(n + t * i, 0, e + s * i);
  let r = ((Vt * 2) / J2.shadow.mapSize.x) * 4;
  r9.set(0, 1, 0).cross(Ze).normalize();
  Hn.copy(Ze).cross(r9);
  let o = Math.round(Ye.dot(r9) / r) * r,
    a = Math.round(Ye.dot(Hn) / r) * r,
    f = Ye.dot(Ze);
  Ye.set(0, 0, 0).addScaledVector(r9, o).addScaledVector(Hn, a).addScaledVector(Ze, f);
  J2.target.position.copy(Ye);
  J2.position.copy(Ye).addScaledVector(Ze, 210);
  J2.target.updateMatrixWorld();
}

/* ---------------- Korean Grammar & Utility Helpers ---------------- */
function eulReul(word) {
  if (!word) return "을";
  const code = word.charCodeAt(word.length - 1);
  if (code >= 0xac00 && code <= 0xd7a3) {
    return (code - 0xac00) % 28 !== 0 ? "을" : "를";
  }
  return "을";
}

/* ---------------- Save Data, Settings & Persistence ---------------- */
const REGION_KEY = "bbangrush_region";
const regionSaves = new Map();
let activeRegion = DAEJEON_REGION;
try {
  activeRegion = REGIONS.find(region => region.id === localStorage.getItem(REGION_KEY)) ?? activeRegion;
} catch {}

var ri = {
    won: 0,
    best: 0,
    bestx: 0,
    runs: 0,
    up: { shoes: 0, bag: 0, tray: 0, boost: 0, spring: 0 },
    bike: 0,
    useBike: 0,
    tod: "day",
    diff: 1,
    mute: 0,
    bgmVol: 0.7,
    sfxVol: 0.85,
    qual: "auto",
    autoRun: 0,
    showFps: 0,
    camMode: 0,
    seen: 0,
    nick: "",
    pid: "",
    mk: 0,
    ty: null,
    dex: {},
    ach: [],
    grades: {},
    localScores: { main: [], extra: [] },
    localMarks: [],
    history: []
  };

function loadSave(region) {
  if (regionSaves.has(region.id)) return regionSaves.get(region.id);
  let save;
  try {
    const legacy = region.legacySaveKey;
    const raw = localStorage.getItem(region.saveKey) || (legacy && localStorage.getItem(legacy)) || "{}";
    const parsed = JSON.parse(raw);
    save = {
      ...structuredClone(ri),
      ...parsed,
      up: { ...ri.up, ...(parsed.up || {}) },
      dex: { ...(parsed.dex || {}) },
      ach: Array.isArray(parsed.ach) ? parsed.ach : [],
      grades: { ...(parsed.grades || {}) },
      localScores: {
        main: Array.isArray(parsed.localScores?.main) ? parsed.localScores.main : [],
        extra: Array.isArray(parsed.localScores?.extra) ? parsed.localScores.extra : []
      },
      localMarks: Array.isArray(parsed.localMarks) ? parsed.localMarks : [],
      history: Array.isArray(parsed.history) ? parsed.history : []
    };
  } catch {
    save = structuredClone(ri);
  }
  if (save.bike) {
    save.won += 8e4;
    save.bike = save.useBike = 0;
  }
  save.won = Math.max(0, Math.round(save.won || 0));
  if (!region.courses.main.settings[save.diff]) save.diff = ri.diff;
  regionSaves.set(region.id, save);
  return save;
}

var p0 = loadSave(activeRegion),
  Pa,
  flushSave = () => {
    clearTimeout(Pa);
    p0.won = Math.max(0, Math.round(p0.won || 0));
    try {
      localStorage.setItem(activeRegion.saveKey, JSON.stringify(p0));
    } catch {}
  },
  m2 = () => {
    clearTimeout(Pa);
    Pa = setTimeout(flushSave, 120);
  };

addEventListener("pagehide", flushSave);
addEventListener("beforeunload", flushSave);

var K1 = n => Math.round(n).toLocaleString("ko-KR") + "원",
  Ke = n => {
    n = Math.max(0, n);
    return Math.floor(n / 60) + ":" + String(Math.floor(n % 60)).padStart(2, "0");
  };

function recordBreadBought(key, count = 1) {
  if (!key || !S1[key]) return;
  p0.dex[key] = (p0.dex[key] || 0) + count;
  const achievement = activeRegion.collectionAchievement;
  if (achievement?.product === key && p0.dex[key] >= achievement.count) unlockAch(achievement.id);
  m2();
}

function unlockAch(id) {
  if (p0.ach.includes(id)) return false;
  const item = activeRegion.achievements.find(a => a.id === id);
  if (!item) return false;
  p0.ach.push(id);
  p0.won += item.reward;
  m2();
  N0("unlock");
  F1(`🏆 스탬프 획득! <b>${item.title}</b> (+${K1(item.reward)})`, "ach", 3400);
  return true;
}

function applyGraphicsQuality(q) {
  p0.qual = q;
  if (q === "auto") {
    k2.auto = !0;
    U1.tier = /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 1 : 2;
  } else {
    k2.auto = !1;
    U1.tier = q === "high" ? 2 : q === "mid" ? 1 : 0;
  }
  j1.shadowMap.enabled = U1.tier > 0;
  gn();
  m2();
}

/* ---------------- Input System (With Modal / Input Guard) ---------------- */
var n1 = { x: 0, y: 0, boost: !1, jump: !1, act: !1, back: !1, touch: !1, any: 0 },
  q3 = {},
  u9 = {
    KeyW: "u", ArrowUp: "u",
    KeyS: "d", ArrowDown: "d",
    KeyA: "l", ArrowLeft: "l",
    KeyD: "r", ArrowRight: "r",
    ShiftLeft: "b", ShiftRight: "b"
  },
  Je = new Map(),
  modalStack = [];

function isTypingTarget(el) {
  return el && (el.matches("input, textarea, select") || el.isContentEditable);
}

addEventListener("keydown", n => {
  // Escape always closes topmost modal first, then Tycoon upgrade panel, then triggers Je Escape / Pause
  if (n.code === "Escape" || n.key === "Escape") {
    if (n.repeat || n.isComposing) return;
    if (modalStack.length > 0) {
      n.preventDefault();
      closeTopModal();
      return;
    }
    if (a2 && a2.pn && typeof a2.panel === "function") {
      n.preventDefault();
      a2.panel();
      return;
    }
    let escHandler = Je.get("Escape") || ((O2 === "run" || O2 === "in") && a2 ? O9 : null);
    if (escHandler) {
      n.preventDefault();
      escHandler(n);
    }
    return;
  }

  if (modalStack.length > 0) {
    if (n.key === "Tab") keepFocusInModal(n);
    return;
  }

  if (isTypingTarget(document.activeElement) || d5 || (O2 !== "run" && O2 !== "in")) return;
  if (u9[n.code]) {
    q3[u9[n.code]] = 1;
    n.preventDefault();
  }
  if (n.repeat) return;

  if (n.code === "Space" && !n.target.closest?.("button, a[href]")) {
    n1.jump = !0;
    n.preventDefault();
  }
  if ((n.code === "KeyE" || n.code === "KeyQ") && (O2 === "run" || O2 === "in")) {
    n1.act = !0;
  }
  if (n.code === "KeyR" && O2 === "run") {
    n1.back = !0;
  }
  if (n.code === "KeyV" && O2 === "run" && a2 && !d5) {
    cycleCamMode();
  }
  let e = Je.get(n.code);
  if (e && !d5) e(n);
});

addEventListener("keyup", n => {
  u9[n.code] && (q3[u9[n.code]] = 0);
});

function clearInput() {
  for (let n in q3) q3[n] = 0;
  o2.id = null;
  o2.x = o2.y = 0;
  d9 = 0;
  if (Ht) Ht.style.opacity = 0;
  if (h9) h9.style.transform = "";
  ni?.querySelectorAll(".on").forEach(button => button.classList.remove("on"));
  Jn();
}

addEventListener("blur", clearInput);

var o2 = { id: null, x: 0, y: 0, ox: 0, oy: 0 },
  d9 = 0,
  Ht,
  h9;

function ma(n) {
  Ht = document.createElement("div");
  Ht.className = "joy";
  h9 = document.createElement("i");
  Ht.append(h9);
  n.append(Ht);
  let e = document.createElement("div");
  e.className = "joyz";
  n.prepend(e);
  e.addEventListener("pointerdown", s => {
    if (s.pointerType === "mouse" || o2.id !== null) return;
    n1.touch = !0;
    o2.id = s.pointerId;
    o2.ox = s.clientX;
    o2.oy = s.clientY;
    e.setPointerCapture(s.pointerId);
    Ht.style.cssText = `left:${s.clientX}px;top:${s.clientY}px;opacity:1`;
  });
  e.addEventListener("pointermove", s => {
    if (s.pointerId !== o2.id) return;
    let i = (s.clientX - o2.ox) / 52,
      r = (o2.oy - s.clientY) / 52,
      o = Math.hypot(i, r);
    if (o > 1) {
      i /= o;
      r /= o;
    }
    o2.x = i;
    o2.y = r;
    h9.style.transform = `translate(${i * 40}px,${-r * 40}px)`;
  });
  let t = s => {
    if (s.pointerId === o2.id) {
      o2.id = null;
      o2.x = o2.y = 0;
      h9.style.transform = "";
      Ht.style.opacity = 0;
    }
  };
  e.addEventListener("pointerup", t);
  e.addEventListener("pointercancel", t);
}

function m9(n, e, t) {
  n.addEventListener("pointerdown", s => {
    s.preventDefault();
    n1.touch = n1.touch || s.pointerType !== "mouse";
    e();
    n.classList.add("on");
  });
  for (let s of ["pointerup", "pointercancel", "pointerleave"])
    n.addEventListener(s, () => {
      n.classList.remove("on");
      t && t();
    });
}

var Zn = n => {
  d9 = n;
};

function Wt() {
  let n = (q3.r || 0) - (q3.l || 0),
    e = (q3.u || 0) - (q3.d || 0),
    t = !!q3.b || !!d9;
  if (o2.id !== null) {
    n = o2.x;
    e = o2.y;
  }
  let s = navigator.getGamepads && [...navigator.getGamepads()].find(i => i);
  if (s) {
    let i = o => (Math.abs(o) < 0.18 ? 0 : o);
    n = n || i(s.axes[0]);
    let r = (s.buttons[7]?.value || 0) - (s.buttons[6]?.value || 0);
    e = e || r || -i(s.axes[1]);
    t = t || s.buttons[1]?.pressed || s.buttons[5]?.pressed;
    s.buttons[0]?.pressed && !Wt.a && (n1.jump = !0);
    Wt.a = s.buttons[0]?.pressed;
    s.buttons[2]?.pressed && !Wt.x && (n1.act = !0);
    Wt.x = s.buttons[2]?.pressed;
  }
  n1.x = n;
  n1.y = e;
  n1.boost = t;
  n1.joy = o2.id !== null;
}

function Jn() {
  n1.jump = n1.act = n1.back = !1;
}

function ga() {
  for (let n in q3) q3[n] = 0;
  d9 = 0;
  Jn();
}

/* ---------------- Audio Engine (Separate BGM / SFX Volume) ---------------- */
var D1, n2, sfxGain, u4, x9,
  Kn = { on: !p0.mute };

function syncAudioGains() {
  if (!D1 || !n2) return;
  const now = D1.currentTime;
  n2.gain.setTargetAtTime(Kn.on ? 0.85 : 0, now, 0.04);
  if (sfxGain) sfxGain.gain.setTargetAtTime(p0.sfxVol ?? 0.85, now, 0.04);
  if (u4) u4.gain.setTargetAtTime((p0.bgmVol ?? 0.7) * 0.42, now, 0.04);
}

function y9() {
  if (D1) {
    D1.resume();
    return;
  }
  let n = window.AudioContext || window.webkitAudioContext;
  if (!n) return;
  D1 = new n();
  let e = D1.createDynamicsCompressor();
  n2 = D1.createGain();
  n2.gain.value = Kn.on ? 0.85 : 0;
  n2.connect(e);
  e.connect(D1.destination);

  sfxGain = D1.createGain();
  sfxGain.gain.value = p0.sfxVol ?? 0.85;
  sfxGain.connect(n2);

  u4 = D1.createGain();
  u4.gain.value = (p0.bgmVol ?? 0.7) * 0.42;
  u4.connect(n2);

  x9 = D1.createBuffer(1, D1.sampleRate * 2, D1.sampleRate);
  let t = x9.getChannelData(0);
  for (let s = 0; s < t.length; s++) t[s] = Math.random() * 2 - 1;
  rm();
  setInterval(am, 60);
}

function _9(n) {
  Kn.on = !n;
  syncAudioGains();
}

var w1 = (n, e, t, s = 0.2, i = "sine", r = sfxGain || n2, o) => {
    let a = D1.createOscillator(), f = D1.createGain();
    a.type = i;
    a.frequency.setValueAtTime(n, e);
    o && a.frequency.exponentialRampToValueAtTime(o, e + t);
    f.gain.setValueAtTime(0, e);
    f.gain.linearRampToValueAtTime(s, e + 0.006);
    f.gain.exponentialRampToValueAtTime(8e-4, e + t);
    a.connect(f);
    f.connect(r);
    a.start(e);
    a.stop(e + t + 0.02);
  },
  K2 = (n, e, t, s, i = 1, r = "bandpass", o = sfxGain || n2, a) => {
    let f = D1.createBufferSource(), p = D1.createBiquadFilter(), c = D1.createGain();
    f.buffer = x9;
    f.loop = !0;
    p.type = r;
    p.frequency.setValueAtTime(s, n);
    a && p.frequency.exponentialRampToValueAtTime(a, n + e);
    p.Q.value = i;
    c.gain.setValueAtTime(t, n);
    c.gain.exponentialRampToValueAtTime(8e-4, n + e);
    f.connect(p);
    p.connect(c);
    c.connect(o);
    f.start(n, Math.random());
    f.stop(n + e + 0.02);
  },
  xa = {
    step: n => K2(n, 0.05, 0.1, 900 + Math.random() * 500, 1.2),
    wheel: n => K2(n, 0.03, 0.03, 3800, 4),
    jump: n => w1(260, n, 0.16, 0.12, "triangle", sfxGain, 520),
    land: n => K2(n, 0.09, 0.22, 260, 0.8, "lowpass"),
    bump: n => { K2(n, 0.12, 0.35, 420, 0.7, "lowpass"); w1(190, n, 0.1, 0.14, "square", sfxGain, 120); },
    crash: n => { K2(n, 0.5, 0.6, 1400, 0.5, "lowpass", sfxGain, 160); w1(110, n, 0.35, 0.35, "sawtooth", sfxGain, 45); K2(n + 0.1, 0.3, 0.2, 4200, 2); },
    boost: n => { K2(n, 0.7, 0.3, 380, 0.6, "bandpass", sfxGain, 3200); w1(180, n, 0.5, 0.16, "sawtooth", sfxGain, 720); },
    spring: n => { w1(170, n, 0.34, 0.22, "triangle", sfxGain, 980); w1(340, n + 0.03, 0.3, 0.1, "square", sfxGain, 1500); },
    coin: n => { w1(1180, n, 0.09, 0.12, "square"); w1(1770, n + 0.06, 0.16, 0.1, "square"); },
    grab: n => { w1(520 + Math.random() * 60, n, 0.07, 0.16, "triangle", sfxGain, 820); K2(n, 0.03, 0.08, 2600, 2); },
    drop: n => w1(420, n, 0.06, 0.12, "triangle", sfxGain, 300),
    fall: n => { w1(600, n, 0.3, 0.16, "triangle", sfxGain, 140); K2(n + 0.22, 0.1, 0.2, 300, 1, "lowpass"); },
    cash: n => { K2(n, 0.06, 0.16, 5200, 3); w1(1567, n + 0.05, 0.22, 0.12, "triangle"); w1(2093, n + 0.12, 0.3, 0.11, "triangle"); },
    bell: n => { for (let [e, t] of [[1318, 0.16], [2637, 0.07], [3950, 0.03]]) { w1(e, n, 0.9, t); w1(e * 1.26, n + 0.22, 1.1, t); } },
    unlock: n => [523, 659, 784, 1047].forEach((e, t) => w1(e, n + t * 0.075, 0.26, 0.14, "triangle")),
    win: n => [523, 659, 784, 1047, 784, 1047, 1319].forEach((e, t) => { w1(e, n + t * 0.12, 0.34, 0.16, "triangle"); w1(e / 2, n + t * 0.12, 0.3, 0.08, "square"); }),
    lose: n => [440, 392, 330, 262].forEach((e, t) => w1(e, n + t * 0.2, 0.4, 0.15, "triangle")),
    count: n => w1(660, n, 0.16, 0.18, "square"),
    go: n => w1(1320, n, 0.45, 0.2, "square"),
    horn: n => { w1(415, n, 0.32, 0.07, "sawtooth"); w1(523, n, 0.32, 0.07, "sawtooth"); },
    itxHorn: n => { for (const f of [311, 370, 466]) w1(f, n, 0.82, f === 370 ? 0.1 : 0.07, "sawtooth"); w1(233, n, 0.82, 0.06, "triangle"); },
    itxDoor: n => { w1(988, n, 0.1, 0.12, "square"); w1(988, n + 0.17, 0.1, 0.12, "square"); w1(1319, n + 0.34, 0.16, 0.12, "square"); },
    ui: n => w1(880, n, 0.05, 0.07, "triangle"),
    whoosh: n => K2(n, 0.4, 0.12, 500, 0.7, "bandpass", sfxGain, 2600),
    chime: n => [784, 659, 523, 659].forEach((e, t) => w1(e, n + t * 0.28, 0.7, 0.12)),
    puff: n => K2(n, 0.25, 0.1, 1800, 0.5, "highpass")
  };

function N0(n, e = 0) {
  !D1 || !Kn.on || !xa[n] || xa[n](D1.currentTime + e);
}

var va, ya, _a;
function rm() {
  let n = (e, t, s, i) => {
    let r = D1.createBufferSource(), o = D1.createBiquadFilter(), a = D1.createGain();
    r.buffer = x9;
    r.loop = !0;
    o.type = s;
    o.frequency.value = e;
    o.Q.value = t;
    a.gain.value = i;
    r.connect(o);
    o.connect(a);
    a.connect(sfxGain);
    r.start();
    return a;
  };
  va = n(260, 0.5, "lowpass", 0);
  ya = n(700, 0.6, "bandpass", 0);
  _a = n(3600, 0.3, "highpass", 0);
}

function Qn(n, e, t) {
  if (!D1) return;
  let s = D1.currentTime;
  va.gain.setTargetAtTime(n, s, 0.3);
  ya.gain.setTargetAtTime(e, s, 0.1);
  _a.gain.setTargetAtTime(t, s, 0.4);
}

var v9 = null, jn = 0, Xt = 0,
  g9 = n => 440 * 2 ** ((n - 69) / 12),
  om = {
    run: { bpm: 152, ch: [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 60, 64], [55, 59, 62, 67]], mel: [76, 0, 79, 76, 0, 74, 72, 0, 74, 0, 76, 72, 0, 69, 0, 0, 72, 0, 76, 72, 0, 71, 69, 0, 71, 72, 74, 0, 79, 0, 76, 0], k: 1 },
    shop: { bpm: 112, ch: [[60, 64, 67, 71], [57, 60, 64, 67], [62, 65, 69, 72], [55, 59, 62, 65]], mel: [79, 0, 0, 76, 0, 72, 0, 74, 76, 0, 0, 0, 72, 0, 69, 0, 77, 0, 0, 74, 0, 69, 0, 72, 71, 0, 74, 0, 67, 0, 0, 0], k: 0.5, sw: 1 },
    menu: { bpm: 92, ch: [[60, 64, 67, 71], [65, 69, 72, 76], [57, 60, 64, 67], [55, 60, 62, 67]], mel: [0, 0, 79, 0, 0, 76, 0, 0, 0, 0, 72, 0, 74, 0, 0, 0, 0, 0, 76, 0, 0, 72, 0, 0, 0, 0, 71, 0, 67, 0, 0, 0], k: 0 }
  };

function F4(n) {
  v9 !== n && ((v9 = n), (jn = 0), (Xt = 0));
}

function am() {
  if (!D1 || !v9 || D1.state !== "running") return;
  let n = om[v9], e = 60 / n.bpm / 2;
  for (Xt < D1.currentTime && (Xt = D1.currentTime + 0.05); Xt < D1.currentTime + 0.2; ) {
    let t = jn % 32, s = n.ch[Math.floor(t / 8)], i = Xt + (n.sw && t % 2 ? e * 0.28 : 0);
    t % 2 === 0 && s.forEach(o => w1(g9(o + (t % 4 ? 12 : 0)), i, 0.22, 0.028, "triangle", u4));
    (t % 8 === 0 || t % 8 === 3 || t % 8 === 6) && w1(g9(s[0] - 12), i, 0.3, 0.16, "sine", u4);
    let r = n.mel[t];
    r && (w1(g9(r), i, 0.34, 0.075, "triangle", u4), w1(g9(r + 12), i, 0.16, 0.018, "sine", u4));
    n.k && (t % 4 === 0 && w1(130, i, 0.13, 0.26 * n.k, "sine", u4, 42), t % 4 === 2 && K2(i, 0.09, 0.1 * n.k, 1900, 0.8, "bandpass", u4), K2(i, 0.028, 0.045 * n.k, 8200, 1, "highpass", u4));
    jn++;
    Xt += e;
  }
}

/* ---------------- DOM Scaffolding & Unified Modal Manager ---------------- */
var b9 = document.querySelector("#app"),
  r0 = (n, e, t, s) => {
    let i = document.createElement(n);
    e && (i.className = e);
    t !== void 0 && (i.innerHTML = t);
    s && s.append(i);
    return i;
  },
  d1 = (n, e, t, s) => {
    let i = r0("button", n, e, t);
    i.addEventListener("click", r => {
      r.stopPropagation();
      N0("ui");
      s(r);
    });
    return i;
  },
  G2 = r0("div", "ui", void 0, b9),
  T1 = r0("div", "hud", void 0, G2),
  $3 = r0("div", "scr", void 0, G2),
  fm = r0("div", "tags", void 0, G2);

var fpsEl = r0("div", "fps-badge", "", G2);
fpsEl.style.display = "none";

var si = r0("div", "touch", void 0, G2);
ma(si);
var ni = r0("div", "tb", void 0, si),
  Sa = r0("button", "tbig", "달리기", ni),
  pm = r0("button", "tsm", "점프", ni),
  lm = r0("button", "tsm bo", "부스터", ni),
  xm = r0("button", "tsm out", "하차", ni);
m9(lm, () => { n1.act = !0; });
m9(Sa, () => Zn(1), () => Zn(0));
m9(pm, () => { n1.jump = !0; });
m9(xm, () => { O2 === "run" && a2 && a2.bike && a2.dismount(); });

var d4 = n => {
  si.className = "touch " + (n || "off");
  Sa.textContent = n === "in" ? "빨리" : "달리기";
};
d4();

function syncModalLayers() {
  const top = modalStack.at(-1);
  for (const layer of [T1, $3, si]) layer.inert = Boolean(top);
  for (const modal of modalStack) modal.overlay.inert = modal !== top;
}

function keepFocusInModal(event) {
  const panel = modalStack.at(-1).panel;
  const controls = [...panel.querySelectorAll("button, input, select, textarea, a[href], [tabindex]")].filter(el =>
    !el.disabled && el.tabIndex >= 0 && el.getClientRects().length
  );
  const index = controls.indexOf(document.activeElement);
  if (index === -1 || (event.shiftKey ? index === 0 : index === controls.length - 1)) {
    event.preventDefault();
    (event.shiftKey ? controls.at(-1) : controls[0])?.focus();
  }
}

let modalSequence = 0;

function openModal(title, opts = {}) {
  const { cls = "", onClose = null, backdropClose = true } = opts;
  const previousFocus = document.activeElement;
  const overlay = r0("div", "modal", "", G2);
  const panel = r0("div", "panel " + cls, "", overlay);
  const headingId = `dialog-title-${++modalSequence}`;
  const hd = r0("div", "panel-hd", `<h2 id="${headingId}">${title}</h2>`, panel);
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-labelledby", headingId);
  const close = () => {
    if (modalStack.at(-1)?.overlay !== overlay) return;
    modalStack.pop();
    overlay.remove();
    syncModalLayers();
    onClose?.();
    if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
  };
  const closeButton = d1("panel-x", "×", hd, close);
  closeButton.setAttribute("aria-label", "닫기");
  if (backdropClose) {
    overlay.addEventListener("click", e => {
      if (e.target === overlay) {
        N0("ui");
        close();
      }
    });
  }
  modalStack.push({ overlay, panel, close });
  clearInput();
  syncModalLayers();
  closeButton.focus({ preventScroll: true });
  return [panel, close];
}

function closeTopModal() {
  const top = modalStack[modalStack.length - 1];
  if (top) top.close();
}

function closeAllModals() {
  while (modalStack.length > 0) {
    const top = modalStack.pop();
    top.overlay.remove();
  }
  syncModalLayers();
  d5 = !1;
}

var je = matchMedia("(pointer:coarse)").matches,
  qt = new Map(),
  $t = new D(),
  ba = 1,
  Ma = 1,
  G1 = {
    begin() {
      ba = innerWidth;
      Ma = innerHeight;
      for (let n of qt.values()) n.u = 0;
    },
    put(n, e, t, s, i, r = "", o = 90) {
      if ($t.set(t, s, i).project(f1), $t.z > 1 || Math.abs($t.x) > 1.15 || Math.abs($t.y) > 1.15 || f1.position.distanceTo(cm.set(t, s, i)) > o) return;
      let f = qt.get(n);
      if (!f) {
        f = { e: r0("div", "tag", "", fm), h: null };
        qt.set(n, f);
      }
      if (f.h !== e) { f.e.innerHTML = e; f.h = e; }
      if (f.c !== r) { f.e.className = "tag " + r; f.c = r; }
      f.u = 1;
      if (!f.v) { f.e.style.display = ""; f.v = 1; }
      f.e.style.transform = `translate(-50%,-100%) translate(${((($t.x + 1) / 2) * ba).toFixed(1)}px,${(((1 - $t.y) / 2) * Ma).toFixed(1)}px)`;
    },
    end() {
      for (let [, e] of qt) !e.u && e.v && ((e.e.style.display = "none"), (e.v = 0));
    },
    clear() {
      for (let n of qt.values()) n.e.remove();
      qt.clear();
    }
  },
  cm = new D(),
  ei = r0("div", "toasts", void 0, G2);

function F1(n, e = "", t = 1900) {
  let s = [...ei.children];
  s.length > 2 && s[0].remove();
  let i = r0("div", "toast " + e, n, ei);
  setTimeout(() => i.classList.add("out"), t);
  setTimeout(() => i.remove(), t + 350);
}

var ti = r0("div", "bigL", void 0, G2);
function H2(n, e = "", t = 1100) {
  ti.innerHTML = "";
  let s = r0("div", "big " + e, n, ti);
  setTimeout(() => s.classList.add("out"), t);
  setTimeout(() => s.remove(), t + 400);
}

var wa = () => {
    closeAllModals();
    clearInput();
    T1.innerHTML = "";
    $3.innerHTML = "";
    $3.className = "scr";
    T1.className = "hud";
    G1.clear();
    ei.innerHTML = "";
    ti.innerHTML = "";
  },
  m4 = (...n) => n.map(e => `<kbd>${e}</kbd>`).join(""),
  ii = n => {
    n ? Je.set("Escape", n) : Je.delete("Escape");
  };

/* ---------------- Boost Pads, Rideable Transport Stations & Particles ---------------- */
var hm = S0("#ff8a1e"), um = S0("#35e0b0"), dm = S0("#ffd34a"),
  Zt, _6, b6, Jt, S6 = null;

function Ea() {
  if (Zt) return;
  let n = new A0().set("#2a1a12", { r: 0.5, me: 0.2 }).rbox(0, 0.03, 0, 2.5, 0.06, 3.6, 0.03);
  n.set("#ffd34a", { r: 0.4, e: 1 });
  for (let r of [-1, 1]) n.box(r * 1.2, 0.066, 0, 0.07, 0.012, 3.5);
  for (let r = 0; r < 3; r++) {
    n.set(["#ff5a1e", "#ff8a1e", "#ffc23a"][r], { r: 0.4, e: 1 });
    for (let o of [-1, 1]) n.at(y1(o * 0.46, 0.068, -1 + r * 1.05, o * 0.72)).box(0, 0, 0, 1.25, 0.014, 0.34);
  }
  n.at(null);
  Zt = new R1(n.build(), 24, l1, { cast: !1 });

  let e = new A0().set("#1c3a34", { r: 0.5, me: 0.3 }).cyl(0, 0.04, 0, 1.35, 1.45, 0.08, 28);
  e.set("#d5dde0", { r: 0.3, me: 0.8 });
  for (let r = 0; r < 4; r++) e.add(new A2(0.62 - r * 0.03, 0.035, 6, 22), y1(0, 0.12 + r * 0.075, 0, 0, 1, Math.PI / 2 + 0.07, 0));
  _6 = new R1(e.build(), 16, l1, { cast: !1 });

  let t = new A0().set("#35e0b0", { r: 0.35, e: 0.85 }).cyl(0, 0, 0, 1.12, 1.05, 0.1, 28);
  t.set("#f4fffb", { r: 0.4, e: 1 });
  for (let r of [-1, 1]) t.at(y1(r * 0.27, 0.056, 0.05, r * 0.8)).box(0, 0, 0, 0.74, 0.012, 0.2);
  t.at(null).box(0, 0.056, -0.34, 0.2, 0.012, 0.62);
  b6 = new R1(t.build(), 16, l1, { cast: !1 });

  let i = new A0().set("#fff", { r: 0.4, e: 1, pt: 1 }).add(new A2(RENTAL_RING_RADIUS, 0.07, 6, 40), y1(0, 0.05, 0, 0, 1, Math.PI / 2, 0));
  Jt = new R1(i.build(), 6, l1, { cast: !1 });
  S6 = new R1(new A0().set("#fff", { r: 1, e: 1, pt: 1 }).ball(0, 0, 0, 0.13, 0.13, 0.13, 7).build(), 90, l1, { cast: !1 });
  S2.push(Jt.m);
}

/* ---------------- Rental Station Rings (shared by the run loop and tests) ---------------- */
// The glowing ring on the ground is the source of truth: its torus radius is RENTAL_RING_RADIUS and the
// mount check accepts the whole visible ring plus a small step tolerance.
var RENTAL_RING_RADIUS = 1.5,
  RENTAL_MOUNT_RADIUS = RENTAL_RING_RADIUS + 0.2;
// The crash knock-down timer decays to exactly 0 (never negative), so being knocked down always ends.
function decayDownTimer(down, dt) {
  return down > 0 ? Math.max(0, down - dt) : 0;
}
function rentalStationAt(stations, x, z, radius = RENTAL_MOUNT_RADIUS) {
  for (const station of stations || []) if (Math.hypot(station.rx - x, station.rz - z) <= radius) return station;
  return null;
}
// Standing inside a rental ring mounts the runner unless counting down, finished, knocked down (down > 0),
// already riding, airborne (they mount when they land) or holding a just-dismounted ring until stepping out.
function rentalMountTarget(run, x, z) {
  if (run.cd > 0 || run.done || run.down > 0 || run.bike || run.air > 0 || run.ringHold) return null;
  return rentalStationAt(run.dev.sta, x, z);
}

/* Region rideable transport: each region declares region.transport (name, sign, colors, model, messages). */
var TRANSPORT_DEFAULT = {
    id: "tashu", name: "타슈", sign: "타슈", color: "#1ea35a", accent: "#f4fffb", ring: "#35e0b0", model: "bike",
    hint: "원 안에 들어가면 탑니다", dismountHint: "X 키를 누르면 내립니다", touchDismountHint: "하차 버튼을 누르면 내립니다",
    mount: "타슈를 탔습니다. 빨라지는 대신 크게 돕니다", dismount: "타슈에서 내렸습니다", ach: "tashu_rider"
  },
  transportRacks = {},
  transportLabels = {},
  transportPools = {},
  transportGeo = {},
  transportModels = { bike: () => i9(), ebike: () => jejuEbike() };
transportModels.coastalBike = () => busanBike();
transportModels.lakeBike = () => chuncheonBike();

function transportConfig(e = activeRegion) {
  let n = { ...TRANSPORT_DEFAULT, ...(e.transport || {}) };
  return je ? { ...n, dismountHint: n.touchDismountHint } : n;
}
function transportModel(n) {
  return (transportModels[n.model] || transportModels.bike)();
}
function transportRack(n) {
  if (!transportRacks[n.id]) {
    let e = new A0().set("#e9eeec", { r: 0.4, me: 0.3 }).cyl(0, 1.5, 0, 0.06, 0.06, 3, 10).rbox(0, 0.06, 0, 5.4, 0.12, 0.5, 0.03);
    for (let t = 0; t < 6; t++) e.set(n.color, { r: 0.4 }).rbox(-2.3 + t * 0.92, 0.4, 0, 0.12, 0.7, 0.16, 0.03);
    e.set(n.color, { r: 0.4, e: 0.5 }).rbox(0, 2.95, 0, 0.14, 0.74, 1.7, 0.05);
    transportRacks[n.id] = new R1(e.build(), 6, l1);
  }
  return transportRacks[n.id];
}
function transportLabel(n) {
  if (!transportLabels[n.id]) {
    let e = N1({ map: p1(n.sign, { w: 512, h: 216, size: 168, fg: n.accent, bg: n.color }), roughness: 0.5 }, { key: "transportSign", emis: "totalEmissiveRadiance+=diffuseColor.rgb*(.12+uNight*.9);" });
    transportLabels[n.id] = Array.from({ length: 6 }, () => {
      let t = new O0(new a3(1.56, 0.66), e);
      t.visible = !1;
      l1.add(t);
      return t;
    });
  }
  for (let e in transportLabels) if (e !== n.id) transportLabels[e].forEach(t => (t.visible = !1));
  return transportLabels[n.id];
}
function transportPool(n) {
  return (transportPools[n.id] ||= new R1(transportModel(n), 30, l1));
}
var Ta = new Set();

function Aa(n, e, t) {
  let s = [], i = [], r = [];
  for (let l of f0.zebra) {
    if (l.length <= 6) continue;
    let h = 1e9, u = 0;
    for (let x = 0; x < n.p.length; x++) {
      let g = Math.hypot(n.p[x][0] - l[0], n.p[x][1] - l[1]);
      g < h && ((h = g), (u = n.s[x]));
    }
    if (h > 4) continue;
    let d = e(n, u);
    Math.abs(d[2] * l[2] + d[3] * l[3]) > 0.7 || r.push([u - l[4] / 2 - 1, u + l[4] / 2 + 1]);
  }
  r.sort((l, h) => l[0] - h[0]);
  let o = [];
  for (let l of r) {
    let h = o.at(-1);
    h && l[0] - h[1] < 9 ? (h[1] = Math.max(h[1], l[1])) : o.push([...l]);
  }
  let a = (l, h) => {
      let u = e(n, l), d = e(n, Math.min(n.len - 1, l + h));
      return Math.abs(Math.atan2(u[2] * d[3] - u[3] * d[2], u[2] * d[2] + u[3] * d[3]));
    },
    f = (l, h) => s.every(u => Math.abs(u.s - l) > h) && i.every(u => Math.abs(u.s - l) > 13) && o.every(u => l < u[0] - 9 || l > u[1] + 5),
    p = (l, h, u, d) => {
      let x = e(n, l);
      s.push({ s: l, x: x[0], z: x[1], ry: Math.atan2(x[2], x[3]), t: h, vy: u, span: d, cd: 0, k: 0 });
    };
  for (let l of o) {
    let h = l[0] - 2.6, u = l[1] - h + 3, d = e(n, h), x = e(n, h + u), g = d[0] + d[2] * u, m = d[1] + d[3] * u;
    h > 16 && u < 42 && (a(h, u) < 0.5 || (Math.hypot(g - x[0], m - x[1]) < 6 && [1, 3].includes(r2(g, m)))) && p(h, "j", Math.max(8.2, Math.min(14.5, (11 * u) / 13.6 / 2)), u);
  }
  {
    let l = [];
    for (let h = 18; h < n.len - 12; h++) {
      let u = e(n, h);
      if (r2(u[0], u[1]) !== 2 || o.some(x => h > x[0] - 8 && h < x[1] + 8)) continue;
      let d = l.at(-1);
      d && h - d[1] < 5 ? (d[1] = h) : l.push([h, h]);
    }
    for (let [h, u] of l) {
      let d = h - 2.6, x = u - d + 3;
      u - h >= 4 && u - h < 26 && [x * 0.5, x].every(g => a(d, g) < 0.3) && s.every(g => Math.abs(g.s - d) > 24) && p(d, "j", Math.max(7.6, Math.min(14, (11 * x) / 13.6 / 2)), x);
    }
  }
  for (let l of t.stations || t.tashu || []) {
    let h = null;
    for (let u of [0, 1])
      for (let d = -10; d < 44 && !h; d++)
        for (let x of [1, -1])
          for (let g of u ? [2.3, 2, 1.8, 1.6] : [4.4, 3.8, 3.2, 2.8, 2.5]) {
            if (h) break;
            let m = l + d, _ = e(n, m), y = A => _[0] - _[3] * x * g + _[2] * A, v = A => _[1] + _[2] * x * g + _[3] * A, E = u ? 0.35 : 0.8;
            if (
              !f(m, 12) ||
              a(m - 5, 10) > 0.25 ||
              m < 12 ||
              ![-2.6, -1.3, 0, 1.3, 2.6].every(A => [-E, E].every(I => { let b = r2(y(A) - _[3] * x * I, v(A) + _[2] * x * I); return b === 1 || b === 3; })) ||
              f0.trees.concat(f0.lamps).some(A => { let I = A[0] - y(0), b = A[1] - v(0); return Math.abs(I * _[2] + b * _[3]) < 2.9 && Math.abs(I * _[3] - b * _[2]) < E + 0.4; })
            )
              continue;
            h = { s: m, x: y(0), z: v(0), ry: Math.atan2(_[2], _[3]), rx: _[0] - _[3] * x * (u ? 0 : 0.5), rz: _[1] + _[2] * x * (u ? 0 : 0.5), side: x, slim: u, ox: _[3] * x * 0.34, oz: -_[2] * x * 0.34 };
            let T = R2 + ":" + m;
            if (!Ta.has(T)) {
              Ta.add(T);
              for (let A of [-2.1, -1, 0, 1, 2.1]) c1(y(A), v(A), u ? 0.42 : 0.75);
            }
          }
    h && i.push(h);
  }
  let c = 0;
  for (let l = 30; l < n.len - 40; l += 4)
    if (f(l, 36) && s.every(h => h.t === "j" || Math.abs(h.s - l) > 70) && [12, 26, 40, 54].every(h => a(l, h) < 0.3)) {
      let h = [0, 6, 12, 18, 24].every(u => { let d = e(n, l + u); return f0.trees.every(x => Math.abs(x[0] - d[0]) > 6 || Math.abs(x[1] - d[1]) > 6); });
      p(l, ++c % 3 === 0 && h && f(l, 60) ? "j" : "b", 9, 26);
      l += 30;
    }
  return { pads: s, sta: i, zs: o };
}

var Ca = (n, e, t) => {
    let s = [];
    for (let i of n.pads)
      if (i.t === "j")
        for (let r = 1; r < 6; r++) {
          let o = (r / 6) * ((2 * i.vy) / 11), a = t(e, i.s + 13.4 * o);
          s.push({ x: a[0], z: a[1], y: Math.max(0, i.vy * o - 5.5 * o * o) + 0.15, on: !0, air: 1 });
        }
    return s;
  },
  jt = [];

function pe(n, e, t, s, i, r, o, a = 1) {
  for (let f = 0; f < a; f++)
    jt.length < 88 &&
      jt.push({
        x: n + (Math.random() - 0.5) * 0.3,
        y: e + Math.random() * 0.2,
        z: t + (Math.random() - 0.5) * 0.3,
        vx: s + (Math.random() - 0.5) * 2,
        vy: i + Math.random() * 1.2,
        vz: r + (Math.random() - 0.5) * 2,
        t: 0,
        d: 0.16 + Math.random() * 0.2,
        c: o
      });
}

var le = { b: hm, j: um, y: dm };

function Ra(n, e, t, s, i) {
  let q = transportConfig(), C = transportRack(q), Yt = transportLabel(q), R = S0(q.ring);
  for (let o of [Zt, _6, b6, C, Jt, S6]) o.begin();
  let r = 0;
  for (let o of n.pads) {
    o.cd -= t;
    o.k = Math.max(0, o.k - t * 2.6);
    let a = Math.hypot(o.x - e.x, o.z - e.z);
    if (a > 130) continue;
    let f = m3(o.x, o.z);
    o.t === "b"
      ? Zt.put(o.x, f, o.z, o.ry, [1, 1, 1 + o.k * 0.12])
      : (_6.put(o.x, f, o.z, o.ry, [1, 1 + o.k * 2.4, 1]), b6.put(o.x, f + 0.42 + o.k * 0.75 + Math.sin(s * 5 + o.x) * 0.02, o.z, o.ry));
    a < 42 && a > 8 && G1.put("pd" + o.s, o.t === "b" ? "부스터" : "점프 부스터", o.x, f + 1.35, o.z, "pd " + o.t, 44);
  }
  for (let o of n.sta) {
    let a = Math.hypot(o.x - e.x, o.z - e.z), f = Yt[r];
    if (a > 150) continue;
    r++;
    let p = m3(o.x, o.z), c = o.ry + Math.PI / 2;
    C.put(o.x, p, o.z, c);
    let l = Math.sin(o.ry), h = Math.cos(o.ry);
    if (o.slim) for (let u of o.used ? [1.5] : [-1.5, 1.5]) i.put(o.x + l * u + o.ox, p, o.z + h * u + o.oz, o.ry, 1);
    else for (let u = 0; u < 5; u++) { let d = -1.84 + u * 0.92; (u === 2 && o.used) || i.put(o.x + l * d, p, o.z + h * d, c, 1); }
    f.visible = !0;
    f.position.set(o.x - l * 0.08, p + 2.95, o.z - h * 0.08);
    f.rotation.y = o.ry + Math.PI;
    if (!e.bike) {
      Jt.put(o.rx, p, o.rz, 0, 1 + Math.sin(s * 4) * 0.05, 0, 0, R);
      a < 46 && G1.put("ts" + o.s, `<b>${q.name}</b><i>${q.hint}</i>`, o.rx, p + 1.5, o.rz, "tb gn", 46);
    } else a < 32 && G1.put("ts" + o.s, `<b>${q.name}</b><i>${q.dismountHint}</i>`, o.rx, p + 1.5, o.rz, "tb gn", 32);
  }
  for (let o = r; o < Yt.length; o++) Yt[o].visible = !1;
  for (let o = jt.length; o--; ) {
    let a = jt[o];
    if (((a.t += t), a.t > a.d)) { jt.splice(o, 1); continue; }
    a.x += a.vx * t;
    a.y += a.vy * t;
    a.z += a.vz * t;
    let f = 1 - a.t / a.d;
    S6.put(a.x, a.y, a.z, 0, 0.25 + f * 0.75, 0, 0, [a.c[0] * (1 + f), a.c[1] * (0.6 + f * 0.8), a.c[2]]);
  }
  for (let o of [Zt, _6, b6, C, Jt, S6]) o.end();
}

function Ia() {
  for (let n of [Zt, _6, b6, Jt, S6]) n && (n.begin(), n.end());
  for (let n in transportRacks) transportRacks[n].begin(), transportRacks[n].end();
  for (let n in transportLabels) transportLabels[n].forEach(e => (e.visible = !1));
  for (let n in transportPools) transportPools[n].begin(), transportPools[n].end();
  jt.length = 0;
}

/* ---------------- Hybrid Standalone Leaderboard & Local Ghosts ---------------- */
var w6 = [
    "여기서 점프하세요", "왼쪽으로 피하세요", "오른쪽으로 피하세요", "신호를 기다리세요",
    "부스터는 여기서!", "빵이 다 눌렸어요", "끝까지 힘내세요", "이 길이 맞아요",
    "한눈팔다 넘어졌어요", "튀소가 기다려요"
  ],
  Ua = [[0, 1, 2, 3, 8, 5], [4, 7, 6, 0, 3, 9]],
  Qt = !0,
  M9 = () => (p0.pid || ((p0.pid = [...crypto.getRandomValues(new Uint8Array(12))].map(n => n.toString(36).padStart(2, "0")).join("")), m2()), p0.pid);

function computeRunScore(runObj) {
  let n = runObj.list, e = 0, t = 0, s = 0;
  for (let u in n) {
    let d = Math.min(n[u], runObj.got[u] || 0);
    e += d * S1[u].p;
    t += n[u];
    s += d;
  }
  let i = Math.round((e * 0.35 * (runObj.ok / 100) * runObj.d.k) / 100) * 100,
    r = Math.round((runObj.time * 60 * runObj.d.k) / 100) * 100,
    o = runObj.coins * 100,
    a = runObj.rk.reduce((u, d) => u + (6 - d) * 1200, 0),
    comboBonus = (runObj.comboBonus || 0);
  return { i, r, o, a, comboBonus, total: i + r + o + a + comboBonus, gotCount: s, totalCount: t };
}

var Q2 = {
  M: null,
  marks() {
    const grouped = {};
    const all = [
      ...activeRegion.marks.map(m => [m.id, m.n, m.s, m.o, m.k, m.msg, 0, 0, m.l]),
      ...(p0.localMarks || []).map(m => [m.id, m.n || p0.nick || "나", m.s, m.o, m.kind, m.msg, 0, 1, m.leg])
    ];
    for (let row of all) {
      const leg = row[8];
      if (!grouped[leg]) grouped[leg] = { l: leg, m: [], w: [] };
      grouped[leg].m.push(row);
    }
    this.M = grouped;
  },
  async top(course = "main") {
    const mine = (p0.localScores[course] || []).map(s => ({ ...s, me: true }));
    const combined = [...(activeRegion.rivals[course] || []).map(s => ({ ...s, me: false })), ...mine]
      .sort((a, b) => b.s - a.s);
    const todayStr = new Date().toISOString().slice(0, 10);
    const todayList = combined.filter(x => !x.me || x.day === todayStr);
    const meAllIdx = combined.findIndex(x => x.me);
    const meTodayIdx = todayList.findIndex(x => x.me);
    return {
      today: {
        top: todayList.slice(0, 10),
        me: meTodayIdx >= 0 ? { rank: meTodayIdx + 1, score: todayList[meTodayIdx].s } : null
      },
      all: {
        top: combined.slice(0, 10),
        me: meAllIdx >= 0 ? { rank: meAllIdx + 1, score: combined[meAllIdx].s } : null
      }
    };
  },
  async post(payload) {
    if (payload.score) {
      const sc = payload.score;
      const course = sc.course || "main";
      const calc = computeRunScore(D0);
      const entry = {
        n: p0.nick || "빵러너",
        d: sc.diff,
        h: calc.gotCount,
        t: calc.totalCount,
        s: calc.total,
        day: new Date().toISOString().slice(0, 10)
      };
      p0.localScores[course] = [...(p0.localScores[course] || []), entry]
        .sort((a, b) => b.s - a.s)
        .slice(0, 15);
      m2();
      const board = await this.top(course);
      return { nick: entry.n, ...board };
    }
    if (payload.mark) {
      const mk = payload.mark;
      p0.localMarks = [
        ...(p0.localMarks || []).slice(-14),
        { id: "lm_" + Date.now(), n: p0.nick || "나", leg: mk.leg, s: mk.s, o: mk.o, kind: mk.kind, msg: mk.msg }
      ];
      p0.mk = 1;
      m2();
      this.marks();
      return { ok: true };
    }
    return { ok: true };
  },
  help() {},
  async news() { return null; },
  async forget() {
    p0.localScores = { main: [], extra: [] };
    p0.localMarks = [];
    p0.mk = 0;
    m2();
    this.marks();
    return { ok: true };
  }
};

/* ---------------- Ghost Runners & Trace Pillars ---------------- */
var g3, Y3, Qe, ym = new K0(), oi = 34,
  _m = n => String(n).replace(/[&<>"']/g, e => `&#${e.charCodeAt(0)};`);

function bm() {
  if (g3) return;
  g3 = new oe(oi, l1, pa);
  g3.m.castShadow = !1;
  g3.m.receiveShadow = !1;
  g3.m.renderOrder = 3;
  Y3 = new E2(
    new S3(0.26, 0.32, 13, 18, 1, !0).translate(0, 6.5, 0),
    new B1({
      transparent: !0,
      depthWrite: !1,
      side: V1,
      blending: Le,
      uniforms: { uTime: J0.uTime },
      vertexShader: "varying vec2 v;varying float d;void main(){v=uv;vec4 p=viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;}",
      fragmentShader: "varying vec2 v;varying float d;uniform float uTime;void main(){float a=pow(max(0.,1.-v.y),1.7)*(.5+.12*sin(v.y*40.-uTime*4.))*smoothstep(7.,28.,d);gl_FragColor=vec4(vec3(.22,.72,2.),a);}"
    }),
    oi
  );
  Y3.frustumCulled = !1;
  Y3.renderOrder = 6;
  l1.add(Y3);
  let n = new A0().set("#4a4f54", { r: 0.5, me: 0.5 }).cyl(0, 0.75, 0, 0.035, 0.035, 1.5, 8);
  n.set("#20242a", { r: 0.6 }).add(new S3(0.56, 0.56, 0.05, 3), y1(0, 1.62, 0, 0, 1, Math.PI / 2, 0));
  n.set("#ffc93c", { r: 0.5, e: 0.7 }).add(new S3(0.47, 0.47, 0.07, 3), y1(0, 1.62, 0, 0, 1, Math.PI / 2, 0));
  n.set("#20242a", { r: 0.6 }).box(0, 1.68, 0.04, 0.07, 0.26, 0.02).box(0, 1.47, 0.04, 0.07, 0.07, 0.02);
  Qe = new R1(n.build(), 8, l1);
  S2.push(g3.m, Y3, Qe.m);
}

function Na(n, e, t) {
  bm();
  let s = (o, a) => {
      let f = t(e, Math.min(e.len - 9, Math.max(6, o)));
      for (let p of [1, 0.6, 0.2, 0]) {
        let c = f[0] - f[3] * a * p, l = f[1] + f[2] * a * p;
        if (r2(c, l) !== 0 || !p) return { x: c, z: l, ry: Math.atan2(f[2], f[3]) };
      }
    },
    i = [],
    r = o => (i.filter(f => Math.abs(f - o[2]) < 9).length < 3 || o[7] ? (i.push(o[2]), !0) : !1);
  return {
    m: n.m.filter(r).map(o => ({ id: o[0], n: _m(o[1]), s: o[2], k: o[4], t: w6[o[5]] || w6[6], h: o[6], me: o[7], ...s(o[2], o[3]) })),
    w: (n.w || []).map(([o, a]) => ({ n: a, s: o, ...s(o - 7, 2.6) }))
  };
}

function Fa(n, e, t) {
  g3.begin();
  Qe.begin();
  let s = 0, i = [];
  for (let o of n.m) {
    let a = Math.hypot(o.x - e.x, o.z - e.z);
    o.d = a;
    if (a > 220) continue;
    let f = m3(o.x, o.z);
    if (a < 75) {
      o.k ? g3.put(o.x, f + 0.02, o.z, o.ry, H3, { ph: t * 5 + (typeof o.id === "number" ? o.id : 3), am: 0.95, le: 0.05 }) : g3.put(o.x, f + 0.16, o.z, o.ry, H3, { ph: 1.1, am: 0.5, rx: 1.38 });
    }
    s < oi && Y3.setMatrixAt(s++, ym.makeTranslation(o.x, f, o.z));
    a < 30 && i.push(o);
  }
  i.sort((o, a) => o.d - a.d);
  let r = [];
  for (let o of i.slice(0, 4)) {
    let a = o.k ? 2.35 : 1.5, f = 0.32 + o.d * 0.035;
    for (; r.some(p => Math.abs(p[0] - a) < f && Math.hypot(p[1] - o.x, p[2] - o.z) < 5 + o.d * 0.3); ) a += f;
    r.push([a, o.x, o.z]);
    G1.put("gh" + o.id, `<b>${o.me ? "내 흔적" : o.n}</b><i>${o.t}</i>`, o.x, a, o.z, "tb gh", 30);
  }
  for (let o of n.w) {
    let a = Math.hypot(o.x - e.x, o.z - e.z);
    if (a <= 90) {
      Qe.put(o.x, m3(o.x, o.z), o.z, o.ry + Math.PI);
      a < 38 && G1.put("gw" + o.s, `<b>조심!</b><i>${o.n}명이 넘어진 곳</i>`, o.x, 2.5, o.z, "tb gw", 38);
    }
  }
  g3.end();
  Qe.end();
  Y3.count = s;
  Y3.visible = s > 0;
  Y3.instanceMatrix.needsUpdate = !0;
}

function za() {
  if (g3) {
    g3.begin(); g3.end();
    Qe.begin(); Qe.end();
    Y3.count = 0; Y3.visible = !1;
  }
}

/* ---------------- Course Splines & Legs ---------------- */
const mapAnchors = {
  point: c0, station: u1, bakery: I2, lotte: u2, lotteOffset: u3,
  dcc: D4, westStation: d2, northStation: R3, bridge: f0.sky
};
const x3 = Object.assign({}, ...REGIONS.map(region => region.createLegs?.(mapAnchors) ?? region.legs));
const zoneRegions = {};
for (const region of REGIONS) {
  const regionLegs = region.createLegs?.(mapAnchors) ?? region.legs;
  for (const leg of Object.values(regionLegs)) if (zoneRegions[leg.z] === undefined) zoneRegions[leg.z] = region;
}
for (const leg of Object.values(x3)) {
  const spline = new J4(leg.p.map(([x, z]) => new D(x, 0, z)), false, "catmullrom", 0.12);
  leg.p = spline.getSpacedPoints(Math.max(1, Math.round(spline.getLength() / 1.6))).map(point => [point.x, point.z]);
}
function Tm(points) {
  const distances = [0];
  for (let index = 1; index < points.length; index++) {
    distances.push(distances[index - 1] + Math.hypot(
      points[index][0] - points[index - 1][0], points[index][1] - points[index - 1][1]
    ));
  }
  return distances;
}

for (let n in x3) (Yn[x3[n].z] ||= []).push(x3[n].p);
var n5 = {};
for (let n in x3) {
  let e = x3[n].p, t = (n5[n] = { p: e, s: Tm(e) });
  t.len = t.s.at(-1);
}

var e3 = (n, e) => {
    let t = n.s, s = 0, i = t.length - 1;
    for (e = Math.max(0, Math.min(n.len - 0.01, e)); i - s > 1; ) {
      let p = (s + i) >> 1;
      t[p] <= e ? (s = p) : (i = p);
    }
    let r = (e - t[s]) / (t[i] - t[s]), o = n.p[s], a = n.p[i], f = t[i] - t[s];
    return [o[0] + (a[0] - o[0]) * r, o[1] + (a[1] - o[1]) * r, (a[0] - o[0]) / f, (a[1] - o[1]) / f];
  },
  ai = (n, e, t, s) => {
    let i = 0, r = 1e9, o = n.p.length, a = s === void 0 ? 0 : Math.max(0, s - 40), f = s === void 0 ? o : Math.min(o, s + 60);
    for (let p = a; p < f; p++) {
      let c = (n.p[p][0] - e) ** 2 + (n.p[p][1] - t) ** 2;
      c < r && ((r = c), (i = p));
    }
    return [i, Math.sqrt(r)];
  },
  Ga = { uTime: J0.uTime, me: { value: new D() }, col: { value: new U0("#ffb936") } },
  Dm = new B1({
    transparent: !0,
    depthWrite: !1,
    side: V1,
    uniforms: Ga,
    vertexShader: "varying vec2 v;varying vec3 w;uniform float uTime;void main(){v=uv;vec3 p=position;p.y+=sin(uv.y*.5-uTime*2.)*.06;w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",
    fragmentShader: "varying vec2 v;varying vec3 w;uniform float uTime;uniform vec3 me,col;void main(){float d=distance(w,me);float e=smoothstep(0.,.28,v.x)*(1.-smoothstep(.72,1.,v.x));float s=.5+.5*sin(v.y*1.15-uTime*7.+sin(v.x*6.)*.8);float ch=smoothstep(.55,1.,s);float a=e*(.16+.62*ch)*smoothstep(2.,7.,d)*(1.-smoothstep(35.,95.,d));gl_FragColor=vec4(mix(vec3(1.,.5,.05),vec3(1.5,1.05,.35),ch)*1.25,a*.95);}"
  });

function Lm(n) {
  let e = [], t = [], s = [];
  n.p.forEach((a, f) => {
    let p = n.p[Math.max(0, f - 1)], c = n.p[Math.min(n.p.length - 1, f + 1)],
      l = Math.hypot(c[0] - p[0], c[1] - p[1]), h = (-(c[1] - p[1]) / l) * 0.85, u = ((c[0] - p[0]) / l) * 0.85;
    e.push(a[0] - h, 0.34, a[1] - u, a[0] + h, 0.34, a[1] + u);
    t.push(0, n.s[f], 1, n.s[f]);
    if (f) { let d = f * 2; s.push(d - 2, d - 1, d + 1, d - 2, d + 1, d); }
  });
  let r = new a1();
  r.setAttribute("position", new M0(e, 3));
  r.setAttribute("uv", new M0(t, 2));
  r.setIndex(s);
  let o = new O0(r, Dm);
  o.frustumCulled = !1;
  o.renderOrder = 5;
  o.visible = !1;
  l1.add(o);
  S2.push(o);
  return o;
}

var s5, he, ce, e5, ka,
  Um = [
    ["튀소 원정대장", "#e8553a", "#30343a", _1.cap | _1.pack],
    ["부산 빵순이", "#e58fb0", "#f0ede6", _1.long | _1.pack],
    ["첫차 민수", "#3f7fc4", "#2b2f38", _1.pack],
    ["명란 지은", "#54a878", "#4a4038", _1.long | _1.cap],
    ["캐리어 준", "#8a6fc0", "#1f2126", _1.pack | _1.coat]
  ];

function pi() {
  if (!ka) {
    ka = 1;
    s5 = {};
    for (let n in n5) s5[n] = Lm(n5[n]);
    he = new O0(
      new S3(2.6, 2.6, 46, 32, 1, !0).translate(0, 23, 0),
      new B1({
        transparent: !0,
        depthWrite: !1,
        side: V1,
        blending: Le,
        uniforms: { uTime: J0.uTime },
        vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: "varying vec2 v;uniform float uTime;void main(){float a=pow(max(0.,1.-v.y),2.4)*(.42+.1*sin(v.y*50.-uTime*5.));gl_FragColor=vec4(vec3(1.6,1.0,.3),a);}"
      })
    );
    he.visible = !1;
    l1.add(he);
    S2.push(he);
    Ea();
    e5 = new R1(re("soboro"), 90, l1);
  }
}

var Nm = {}, Oa, S9 = 1.6;
function Fm() {
  let n = f0.b, e = document.createElement("canvas");
  e.width = (n[2] - n[0]) * S9;
  e.height = (n[3] - n[1]) * S9;
  let t = e.getContext("2d");
  t.scale(S9, S9);
  t.translate(-n[0], -n[1]);
  let s = (o, a) => {
    t.fillStyle = a;
    for (let f of o) {
      t.beginPath();
      for (let p of f) {
        for (let c = 0; c < p.length; c += 2) t[c ? "lineTo" : "moveTo"](p[c] / 10, p[c + 1] / 10);
        t.closePath();
      }
      t.fill("evenodd");
    }
  };
  t.fillStyle = "#ebe7dd";
  t.fillRect(n[0], n[1], n[2] - n[0], n[3] - n[1]);
  f0.grass && s(f0.grass, "#d6e3b8");
  s(f0.bed, "#cbdcae");
  s(f0.water, "#8fc3e8");
  s(f0.blds.map(o => [o.p]), "#d8d2c5");
  s(f0.ped, "#f3d9b4");
  s(f0.plaza, "#f1dfc2");
  s(f0.road, "#ffffff");
  if (f0.sites) {
    for (let o in f0.sites) {
      let a = f0.sites[o];
      t.fillStyle = o !== "tower" && o !== "ssg" ? "#e39a8c" : "#c8b9a4";
      t.beginPath();
      for (let f = 0; f < a.length; f += 2) t[f ? "lineTo" : "moveTo"](a[f], a[f + 1]);
      t.fill();
    }
    return e;
  }
  t.fillStyle = "#c8b9a4";
  let i = [[-62, -4], [62, -4], [62, -44], [-62, -44]].map(o => c0(u1, ...o));
  t.beginPath();
  i.forEach((o, a) => t[a ? "lineTo" : "moveTo"](...o));
  t.fill();
  t.fillStyle = "#c8352c";
  let r = [[-11, 9], [11, 9], [11, -9], [-11, -9]].map(o => c0(I2, ...o));
  t.beginPath();
  r.forEach((o, a) => t[a ? "lineTo" : "moveTo"](...o));
  t.fill();
  return e;
}

/* ---------------- Camera View Modes & Photo Snapshot ---------------- */
var CAM_NAMES = ["기본 시점", "다이내믹 로우", "와이드 뷰"];
function cycleCamMode() {
  p0.camMode = ((p0.camMode || 0) + 1) % 3;
  m2();
  N0("ui");
  F1(`🎥 카메라: <b>${CAM_NAMES[p0.camMode]}</b>`, "", 1100);
}

function takeSnapshot() {
  try {
    // Render one clean frame right before grabbing canvas
    z8(O2 === "run" || O2 === "menu" ? l1 : g2, O2 === "run" && J0.uWet.value > 0);
    const dataUrl = j1.domElement.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `bbang-rush-daejeon-${Date.now()}.png`;
    a.click();
    N0("coin");
    F1("📸 대전 빵지순례 스냅샷을 저장했어요!", "good", 2200);
  } catch {
    F1("스냅샷 저장에 실패했습니다", "bad", 1800);
  }
}

/* ---------------- Busan Seagull Swarm & Warmth Helpers ---------------- */
const SEAGULL_DEFAULTS = {
  enabled: true, firstDelay: 5.5, interval: 10.5, warnTime: 1.6, diveTime: 4,
  maxActive: 2, orbitAhead: 8.5, orbitSide: 4.8, orbitHeight: 4.8,
  diveSpeed: 9.6, diveAccel: 18, strikeRadius: 1.6, scareRadius: 4.4,
  loseDistance: 32, retreatTime: 1.2, damage: 4, scareToAchieve: 5,
  hint: "갈매기 떼가 특산물을 노려요! 가까울 때 Space 점프로 쫓아내세요"
};
const WARMTH_DEFAULTS = {
  enabled: true, startTemp: 100, minTemp: 40, coolPerSecond: 0.36, rideCoolMul: 0.58,
  lukewarmTemp: 55, warmThreshold: 70, bonusCondition: 8, mildPenalty: 5,
  warmProducts: []
};
function seagullConfig(region) {
  const cfg = region && region.gimmicks && region.gimmicks.seagulls;
  if (!cfg || cfg.enabled === false) return null;
  return { ...SEAGULL_DEFAULTS, ...cfg };
}
function warmthConfig(region) {
  const cfg = region && region.gimmicks && region.gimmicks.warmth;
  if (!cfg || cfg.enabled === false) return null;
  const merged = { ...WARMTH_DEFAULTS, ...cfg };
  merged.warmProducts = Array.isArray(cfg.warmProducts) ? cfg.warmProducts : WARMTH_DEFAULTS.warmProducts;
  return merged;
}
function seagullBegin(player, heading, side, config) {
  const c = config && config.warnTime !== undefined ? config : { ...SEAGULL_DEFAULTS, ...(config || {}) };
  const fx = Math.sin(heading), fz = Math.cos(heading), rx = fz, rz = -fx, s = side || 1;
  return {
    state: "warn", t: 0, side: s,
    x: player.x + fx * c.orbitAhead + rx * s * c.orbitSide,
    z: player.z + fz * c.orbitAhead + rz * s * c.orbitSide,
    y: c.orbitHeight, vx: 0, vz: 0, vy: 1.2, ry: heading,
    warned: false, done: false, config: c
  };
}
function seagullStep(g, p, dt, input, config) {
  const c = config && config.warnTime !== undefined ? config : g.config || SEAGULL_DEFAULTS;
  g.t += dt;
  if (g.state === "warn") {
    const h = Number.isFinite(p.h) ? p.h : g.ry;
    const fx = Math.sin(h), fz = Math.cos(h), rx = fz, rz = -fx, s = g.side;
    const sway = Math.sin(g.t * 4.2) * 0.8;
    g.x = p.x + fx * c.orbitAhead + rx * s * (c.orbitSide + sway);
    g.z = p.z + fz * c.orbitAhead + rz * s * (c.orbitSide + sway);
    g.y = c.orbitHeight + Math.sin(g.t * 6) * 0.22;
    g.ry = h;
    if (g.t >= c.warnTime) {
      g.state = "dive"; g.t = 0; g.vx = 0; g.vz = 0;
      return { event: "dive", gull: g };
    }
    return { event: g.warned ? null : "warn", gull: g };
  }
  if (g.state === "dive") {
    const dx = p.x - g.x, dz = p.z - g.z, d = Math.hypot(dx, dz) || 1e-6;
    const steer = Math.min(1, dt * c.diveAccel);
    g.vx += (dx / d * c.diveSpeed - g.vx) * steer;
    g.vz += (dz / d * c.diveSpeed - g.vz) * steer;
    g.x += g.vx * dt;
    g.z += g.vz * dt;
    g.y += (1.45 - g.y) * Math.min(1, dt * 2.2);
    g.ry = Math.atan2(g.vx, g.vz);
    const nd = Math.hypot(p.x - g.x, p.z - g.z);
    if ((input && input.jump || (p.air || 0) > 0.18) && nd <= c.scareRadius) {
      g.state = "retreat"; g.t = 0; g.vy = 2.8;
      return { event: "scared", gull: g };
    }
    if (p.boost && nd <= c.strikeRadius * 1.8) {
      g.state = "retreat"; g.t = 0; g.vy = 2.2;
      return { event: "dodged", gull: g };
    }
    if (nd <= c.strikeRadius) {
      g.state = "retreat"; g.t = 0; g.vy = 2.2;
      return { event: "hit", gull: g };
    }
    if (g.t >= c.diveTime || d > c.loseDistance) {
      g.state = "retreat"; g.t = 0; g.vy = 1.4;
      return { event: "miss", gull: g };
    }
    return { event: null, gull: g };
  }
  if (g.state === "retreat") {
    g.x += g.vx * dt * 0.55;
    g.z += g.vz * dt * 0.55;
    g.y += (g.vy || 1.2) * dt;
    if (g.t >= c.retreatTime) g.done = true;
    return { event: null, gull: g };
  }
  return { event: null, gull: g };
}
function seagullWingFrame(g) {
  const rate = g.state === "dive" ? 17 : g.state === "warn" ? 11 : 14;
  return Math.floor(g.t * rate) % 3;
}
function warmthInit(config, startTemp) {
  const c = config && config.startTemp !== undefined ? config : { ...WARMTH_DEFAULTS, ...(config || {}) };
  const raw = Number.isFinite(startTemp) ? startTemp : c.startTemp;
  return { active: true, temp: Math.max(c.minTemp, Math.min(c.startTemp, raw)) };
}
function warmthStep(state, dt, config, riding) {
  if (!state || !state.active) return state;
  const c = config || WARMTH_DEFAULTS;
  const rate = c.coolPerSecond * (riding ? c.rideCoolMul : 1);
  state.temp = Math.max(c.minTemp, state.temp - rate * Math.max(0, dt));
  return state;
}
function warmthMood(temp, config) {
  const c = config || WARMTH_DEFAULTS;
  if (temp > c.lukewarmTemp) return temp >= c.warmThreshold ? { kind: "warm", label: "따뜻해요" } : { kind: "mild", label: "식는 중" };
  return { kind: "lukewarm", label: "미지근해요" };
}
function warmthOutcome(state, config, ok = 100) {
  if (!state || !state.active) return { kind: "none", temp: null, ok, bonus: 0, penalty: 0 };
  const c = config || WARMTH_DEFAULTS;
  const temp = Math.round(state.temp * 10) / 10;
  if (temp >= c.warmThreshold) {
    const bonus = Math.min(c.bonusCondition, Math.max(0, 100 - ok));
    return { kind: "warm", temp, ok: Math.min(100, ok + bonus), bonus, penalty: 0 };
  }
  if (temp <= c.lukewarmTemp) {
    const penalty = Math.min(c.mildPenalty, Math.max(0, ok - 10));
    return { kind: "lukewarm", temp, ok: Math.max(10, ok - penalty), bonus: 0, penalty };
  }
  return { kind: "mild", temp, ok, bonus: 0, penalty: 0 };
}

/* ---------------- Busan Seagull 3D Visuals ---------------- */
var gullPools = null, gullShadows = [];
function busanSeagullGeo(roll) {
  const s = new A0();
  s.set("#f7f9f7", { r: 0.82 })
    .rbox(0, 0.055, 0, 0.16, 0.11, 0.42, 0.055)
    .rbox(0, 0.06, -0.19, 0.13, 0.075, 0.18, 0.035)
    .ball(0, 0.095, 0.25, 0.075, 0.075, 0.075, 9)
    .set("#f0ad2e", { r: 0.55 }).box(0, 0.075, 0.335, 0.036, 0.028, 0.11)
    .set("#23282d", { r: 0.6 }).ball(0.043, 0.112, 0.282, 0.012, 0.012, 0.012, 6)
    .ball(-0.043, 0.112, 0.282, 0.012, 0.012, 0.012, 6);
  for (const side of [-1, 1]) {
    const t = y1(0, 0.085, 0, 0, 1, 0, side * roll);
    s.set(side > 0 ? "#f6f8f8" : "#eef1f2", { r: 0.84 }).at(t)
      .rbox(side * 0.35, 0, -0.01, 0.66, 0.028, 0.25, 0.018);
    s.set("#b8c1c9", { r: 0.88 }).at(t)
      .rbox(side * 0.58, 0, -0.01, 0.24, 0.032, 0.24, 0.014);
  }
  s.at(null);
  return s.build();
}
function ensureGullVisuals() {
  if (gullPools) return;
  gullPools = [0.64, 0.08, -0.42].map(roll => new R1(busanSeagullGeo(roll), 10, l1, { cast: !1 }));
  for (let i = 0; i < 4; i++) {
    const shadow = new O0(new C4(1, 16, 8), N1({ color: "#14222c", transparent: !0, opacity: 0.24, depthWrite: !1, roughness: 1 }));
    shadow.scale.set(0.7, 0.01, 1.05);
    shadow.visible = !1;
    l1.add(shadow);
    gullShadows.push(shadow);
  }
}
function hideGullVisuals() {
  if (gullPools) for (const p of gullPools) { p.begin(); p.end(); }
  for (const shadow of gullShadows) shadow.visible = !1;
}
function renderBusanGulls(gulls) {
  if (!gullPools) return;
  for (const p of gullPools) p.begin();
  let shadowIndex = 0;
  for (const g of gulls) {
    gullPools[seagullWingFrame(g)].put(g.x, g.y, g.z, g.ry, 1.35);
    if (shadowIndex < gullShadows.length) {
      const shadow = gullShadows[shadowIndex++];
      shadow.visible = !0;
      shadow.position.set(g.x, 0.185, g.z);
      const sc = 1.18 / (1 + Math.max(0, g.y) * 0.22);
      shadow.scale.set(sc, 0.01, sc * 1.38);
    }
  }
  for (const p of gullPools) p.end();
  for (let i = shadowIndex; i < gullShadows.length; i++) gullShadows[i].visible = !1;
}

/* ---------------- Chuncheon ITX-Cheongchun Train Helpers ---------------- */
// The 2층 ITX-Cheongchun train at ITX Chuncheon station reinforces the departure deadline:
// it glides into the platform when the return leg starts (arriving), waits with open doors while the
// countdown runs (docked), slides its doors shut (closing -> closed), sounds its horn as departure nears
// (horn) and rolls out of the station (departing -> gone). Reaching the platform in time boards the train
// (boarded) and the train then leaves with the runner on board.
const ITX_DEFAULTS = {
  enabled: true, platformX: 72, startOffset: 92, arriveTime: 4.5, doorCloseLead: 24, hornLead: 10,
  doorTime: 1.8, boardDelay: 0.7, departTime: 3.4,
  hint: "2층 ITX 청춘 열차가 들어옵니다! 문이 닫히기 전에 타세요",
  dockHint: "ITX 청춘 열차가 승강장에 섰습니다. 출발까지 남은 시간을 지켜보세요",
  doorHint: "ITX 청춘 문이 닫힙니다! 얼른 타세요",
  hornHint: "ITX 청춘 출발 기적 소리! 지금 승강장으로!",
  boardHint: "ITX 청춘 2층 열차에 탔습니다!",
  tightHint: "문이 닫히기 직전! 간신히 ITX 청춘에 탔어요"
};
function itxTrainConfig(region) {
  const cfg = region && region.gimmicks && region.gimmicks.itxTrain;
  if (!cfg || cfg.enabled === false) return null;
  return { ...ITX_DEFAULTS, ...cfg };
}
function itxTrainInit(config) {
  return { phase: "away", t: 0, offset: 1, doors: 0, horned: false, boarded: false, tight: false };
}
function itxTrainStep(state, ctx, dt, config) {
  const c = config && config.arriveTime !== undefined ? config : { ...ITX_DEFAULTS, ...(config || {}) };
  const step = Math.max(0, dt || 0);
  const ctxSafe = ctx || {};
  const tm = Number.isFinite(ctxSafe.tm) ? ctxSafe.tm : Infinity;
  const events = [];
  state.t += step;
  if (state.phase === "away") {
    if (ctxSafe.onReturn) { state.phase = "arriving"; state.t = 0; events.push("arrive"); }
    return events;
  }
  if (state.phase === "arriving") {
    const k = Math.min(1, state.t / c.arriveTime);
    state.offset = (1 - k) ** 3;
    if (ctxSafe.finished) {
      state.offset = 0; state.phase = "boarded"; state.t = 0; state.boarded = true; state.tight = false;
      events.push("board"); if (!state.horned) { state.horned = true; events.push("horn"); }
      return events;
    }
    if (k >= 1) { state.offset = 0; state.phase = "docked"; state.t = 0; events.push("docked"); }
    return events;
  }
  if (state.phase === "docked") {
    if (ctxSafe.expired) { state.phase = "departing"; state.t = 0; events.push("depart"); return events; }
    if (ctxSafe.finished) {
      state.boarded = true; state.tight = tm <= c.doorCloseLead; state.phase = "boarded"; state.t = 0;
      events.push("board"); if (!state.horned) { state.horned = true; events.push("horn"); }
      return events;
    }
    if (tm <= c.doorCloseLead) { state.phase = "closing"; state.t = 0; events.push("doorClose"); }
    return events;
  }
  if (state.phase === "closing") {
    state.doors = Math.min(1, state.t / c.doorTime);
    if (!state.horned && tm <= c.hornLead) { state.horned = true; events.push("horn"); }
    if (ctxSafe.finished) {
      state.boarded = true; state.tight = true; state.phase = "boarded"; state.t = 0;
      events.push("board"); if (!state.horned) { state.horned = true; events.push("horn"); }
      return events;
    }
    if (ctxSafe.expired) { state.phase = "departing"; state.t = 0; events.push("depart"); return events; }
    if (state.doors >= 1) { state.phase = "closed"; state.t = 0; events.push("doorShut"); }
    return events;
  }
  if (state.phase === "closed") {
    if (!state.horned && tm <= c.hornLead) { state.horned = true; events.push("horn"); }
    if (ctxSafe.finished) {
      state.boarded = true; state.tight = true; state.phase = "boarded"; state.t = 0;
      events.push("board"); if (!state.horned) { state.horned = true; events.push("horn"); }
      return events;
    }
    if (ctxSafe.expired) { state.phase = "departing"; state.t = 0; events.push("depart"); }
    return events;
  }
  if (state.phase === "boarded") {
    // doors close again behind the runner and the train rolls out with them aboard
    state.doors = Math.min(1, state.doors + (c.doorTime > 0 ? step / c.doorTime : 1));
    if (state.t >= c.boardDelay) { state.phase = "departing"; state.t = 0; events.push("depart"); }
    return events;
  }
  if (state.phase === "departing") {
    const k = Math.min(1, state.t / c.departTime);
    state.offset = k * k;
    if (k >= 1) { state.phase = "gone"; state.offset = 1; events.push("gone"); }
    return events;
  }
  return events;
}
// HUD countdown for the ITX train: phase label, seconds left until departure and the remaining-time bar.
function itxTrainHudState(state, tm, span, config) {
  const c = config || ITX_DEFAULTS;
  const phase = state ? state.phase : "away";
  const safeTm = Number.isFinite(tm) ? tm : 0;
  const left = Math.max(0, Math.ceil(safeTm));
  const pct = Math.max(0, Math.min(1, span > 0 ? safeTm / span : 0));
  const table = {
    away: { on: false, tone: "wait", label: "대기 중" },
    arriving: { on: true, tone: "arriving", label: "들어오는 중" },
    docked: { on: true, tone: "docked", label: "탑승 시간" },
    closing: { on: true, tone: "closing", label: "문 닫힘!" },
    closed: { on: true, tone: "closed", label: "탑승 마감" },
    boarded: { on: true, tone: "boarded", label: "탑승 완료!" },
    departing: { on: true, tone: "gone", label: "출발!" },
    gone: { on: true, tone: "gone", label: "출발" }
  };
  const row = table[phase] || table.away;
  const showClock = phase !== "boarded" && phase !== "departing" && phase !== "gone";
  return {
    on: row.on, tone: row.tone, label: row.label, left, pct,
    text: showClock ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` : "ITX",
    closingSoon: safeTm <= c.doorCloseLead
  };
}
// Move the 2층 ITX-Cheongchun train and slide its platform-side door panels (0 = open, 1 = closed).
function renderItxTrain(state, config) {
  if (!chuncheonTrain || !chuncheonTrain.root) return;
  const c = config || ITX_DEFAULTS;
  chuncheonTrain.root.position.x = (c.platformX ?? ITX_DEFAULTS.platformX) + state.offset * (c.startOffset ?? ITX_DEFAULTS.startOffset);
  const slide = chuncheonTrain.doors.length ? ITX_DOOR_SLIDE : 0;
  for (const door of chuncheonTrain.doors) door.mesh.position.x = door.baseX + door.dir * (1 - state.doors) * slide;
}

/* ---------------- AI Racer Transport ---------------- */
// Any region with region.transport can place rental stations along a leg (leg.stations, placed by Aa()).
// Riders marked in AI_BIKE_PREF hop on the region's transport model when they pass a station, ride up to the
// store approach and dismount there; the rest keep running on foot so every race stays a mixed pack like Daejeon.
// Legs that start mounted (leg.bike) put every racer on a bike from the start, as before.
var AI_BIKE_PREF = [1, 0, 1, 0, 1],
  AI_RACER_DISMOUNT = 20;
function aiRacerTransportInit(leg, stations, index, legLen) {
  let bike = !!(leg && leg.bike),
    limit = (Number.isFinite(legLen) ? legLen : 1e9) - AI_RACER_DISMOUNT - 4,
    list = (stations || []).map(st => st.s).filter(s => Number.isFinite(s) && s > 8 && s < limit).sort((a, b) => a - b),
    mountAt = list.length ? list[0] : -1;
  return { bike, canRide: bike || (!!AI_BIKE_PREF[index % AI_BIKE_PREF.length] && mountAt >= 0), rode: bike, mountAt };
}
function aiRacerTransportStep(P, legLen) {
  if (!P.bike && P.canRide && !P.rode && P.mountAt >= 0 && P.s >= P.mountAt) {
    P.bike = P.rode = true;
    P.b = P.vB;
    return 1;
  }
  if (P.bike && P.s > legLen - AI_RACER_DISMOUNT) {
    P.bike = false;
    P.b = P.vF;
    return -1;
  }
  return 0;
}

/* ---------------- Outdoor Running Mode (w9) ---------------- */
var w9 = class {
  constructor(e) {
    pi();
    hideGullVisuals();
    Oa = Nm[R2] ||= Fm();
    this.o = e;
    this.leg = e.leg;
    this.L = x3[e.leg];
    this.returning = Boolean(this.L.returnLeg);
    this.ld = e.leg > 1 && !this.L.empty;
    this.P = n5[e.leg];
    let t = e3(this.P, 1.5);
    ce = transportPool(transportConfig());
    this.ride(!!this.L.bike);
    this.bn = 1 + p0.up.boost;
    this.bt = 0;
    this.fly = 0;
    this.bc = 0;
    this.dev = Aa(this.P, e3, this.L);
    this.p = { x: t[0], z: t[1], y: 0.15, me: 1 };
    this.h = Math.atan2(t[2], t[3]);
    this.v = 0;
    this.vy = 0;
    this.air = 0;
    this.ph = 0;
    this.st = 100;
    this.down = 0;
    this.ringHold = 0;
    this.inv = 0;
    this.ok = e.ok ?? 100;
    this.warmCfg = warmthConfig(activeRegion);
    this.warm = D0?.warm?.active ? D0.warm : null;
    this.gullCfg = seagullConfig(activeRegion);
    this.gulls = [];
    this.gullNext = this.gullCfg ? this.gullCfg.firstDelay : Infinity;
    this.gullSide = 1;
    this.gullDodged = D0?.gullDodged || 0;
    this.gullHits = 0;
    this.gullAlert = false;
    if (this.gullCfg) ensureGullVisuals();
    this.itxCfg = itxTrainConfig(activeRegion);
    this.itx = D0?.itx || null;
    this.itxSpan = e.time;
    this.t = 0;
    this.cd = 3.6;
    this.turn = 0;
    this.idx = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.comboBonus = 0;
    this.maxCombo = 0;
    this.coins = 0;
    this.done = 0;
    this.hits = 0;
    this.shake = 0;
    this.best = 0;
    this.rank = 6;
    this.topv = 9;
    this.rv = this.L.race
      ? (activeRegion.racers ?? Um).map((i, r) => {
          const bonus = (p0.runs > 2 ? 0.35 : 0) + [-0.5, 0, 1.1][p0.diff],
            vF = 9 + r * 0.34 + bonus,
            vB = 12.6 + r * 0.5 + bonus,
            transport = aiRacerTransportInit(this.L, this.dev.sta, r, this.P.len);
          return {
            n: i[0],
            L: L4(i[1], i[2], ["#17130f", "#3d2817", "#1d1a18", "#5b3a20", "#2a1d14"][r], ["#f0c23a", "#fff", "#c8352c", "#2f6db3", "#30343a"][r], i[3] ?? Um[r][3], 0.97 + r * 0.015, r * 0.17),
            s: 3 + (r % 3) * 1.6,
            o: -3 + r * 1.55,
            v: 0,
            vF,
            vB,
            b: transport.bike ? vB : vF,
            ...transport,
            ph: r,
            fin: 0,
            st: 0,
            c: i[1]
          };
        })
      : [];
    this.tok = [];
    for (let i = 22, r = 0; i < this.P.len - 16; i += 6.5, r++) {
      if (r % 9 > 4) continue;
      let o = e3(this.P, i), a = (Math.floor(r / 9) % 3) - 1;
      this.tok.push({ x: o[0] - o[3] * a * 2.1, z: o[1] + o[2] * a * 2.1, on: r2(o[0] - o[3] * a * 2.1, o[1] + o[2] * a * 2.1) > 0 });
    }
    this.tok.push(...Ca(this.dev, this.P, e3));
    this.near = ai(this.P, this.p.x, this.p.z)[0];
    this.first = 1;
    this.cam = new D();
    this.look = new D();
    this.tm = e.time;
    for (let i in s5) s5[i].visible = +i === e.leg;
    let s = this.P.p.at(-1);
    he.position.set(s[0], 0, s[1]);
    he.visible = !0;
    this.ui();
    F4("run");
    d4("run");
    si.classList.toggle("riding", !!this.bike);
    Je.set("KeyX", () => { if (!d5 && modalStack.length === 0) this.dismount(); });
    this.cs = "c";
    N0("chime");
  }
  ride(e) {
    this.bike = e;
    let t = p0.up.shoes;
    this.vR = e ? 13.2 + t * 0.3 : 8.4 + t * 0.55;
    this.vB = e ? 18.2 + t * 0.4 : 12.2 + t * 0.7;
    si && si.classList.toggle("riding", !!e);
  }
  dismount() {
    if (!this.bike || this.done || this.down > 0) return;
    let e = transportConfig();
    this.ride(!1);
    this.ringHold = 1;
    this.bt = 0;
    this.shake = Math.max(this.shake, 0.12);
    N0("bell");
    F1(e.dismount, "", 1700);
  }
  boost(e = 2.3) {
    this.bt = Math.max(this.bt, e + p0.up.boost * 0.15);
    this.shake = Math.max(this.shake, 0.25);
    N0("boost");
  }
  spring(e) {
    this.vy = e * (1 + p0.up.spring * 0.06);
    this.air = 0.01;
    this.fly = 1;
    this.leapt = 1;
    this.v = Math.max(this.v, 13.4);
    N0("spring");
    pe(this.p.x, this.p.y, this.p.z, 0, 1, 0, le.j, 14);
  }
  ui() {
    T1.innerHTML = "";
    T1.className = "hud run";
    let e = r0("div", "tl", "", T1);
    this.uR = this.L.race
      ? r0("div", "rank", "<b>1</b><i>/6</i>", e)
      : r0("div", "box", `<div class="bx"><span>${activeRegion.item} 상태</span><b id="okv">100%</b></div><div class="bar"><i id="okb"></i></div><em>부딪히면 상태가 나빠집니다</em>`, e);
    this.uL = this.L.race ? r0("div", "rl" + (this.ld ? " sm" : ""), "", e) : null;
    this.ld && this.L.race && r0("div", "okm", `${activeRegion.item} 상태 <b id="okv">100%</b><div class="bar"><i id="okb"></i></div>`, e);
    this.okvEl = e.querySelector("#okv");
    this.okbEl = e.querySelector("#okb");

    this.uN = r0("div", "nav", '<svg viewBox="0 0 48 48"><path d="M24 6 L38 22 H29 V42 H19 V22 H10Z"/></svg><span></span>', T1);
    this.uCombo = r0("div", "combo", '<b>2x</b><span>쿠폰 콤보!</span><div class="cbar"><i></i></div>', T1);
    this.uWarm = null;
    this.uGull = null;
    if (this.warmCfg && this.warm?.active) {
      this.uWarm = r0("div", "warm on", '<span class="wico">♨</span><div class="wmain"><div class="wtop"><b>어묵 보온</b><em>따뜻해요</em><strong><i>100</i>°C</strong></div><div class="wbar"><i></i><u></u></div></div>', T1);
    }
    if (this.gullCfg) {
      this.uGull = r0("div", "gull-alert", '<span>갈매기 떼!</span><b>Space 점프로 쫓아내기</b>', T1);
    }
    this.uItx = null;
    if (this.itxCfg) {
      this.uItx = r0("div", "itx", '<span class="iico">2F</span><div class="imain"><div class="itop"><b>ITX 청춘 2층 열차</b><em>대기 중</em></div><div class="ibar"><i></i></div></div><strong><i>0:00</i></strong>', T1);
    }

    let t = r0(
      "div",
      "tr",
      `<div class="tr-card"><div class="clk"><small>${this.o.practice ? "조작 연습 · 경과 시간" : D0.course.departure + " 출발까지"}</small><b></b></div><div class="goal"><em>${this.returning ? "돌아가기" : "도착지"}</em><span>${this.L.goal}</span><b></b></div><div class="cn"><span>쿠폰</span><b>0</b></div></div>`,
      T1
    );
    this.uT = t.querySelector(".clk b");
    this.uD = t.querySelector(".goal b");
    this.uC = t.querySelector(".cn b");
    this.uK = t.querySelector(".clk");

    let s = r0("div", "bl", '<div class="rd"><b></b><i></i></div><div class="map-wrap"><canvas width="416" height="416"></canvas></div>', T1);
    this.uM = s.querySelector("canvas").getContext("2d");
    this.uRd = s.querySelector(".rd");

    let i = r0(
      "div",
      "br",
      `<div class="spd"><b>0</b><i>km/h</i></div><div class="stm"><i></i></div><small>${activeRegion.stamina ?? "체력"}</small><div class="bst"><span>부스터</span><s></s><kbd>E</kbd></div>`,
      T1
    );
    this.uBr = i;
    this.uBn = i.querySelector(".bst s");
    this.uBb = i.querySelector(".bst");
    this.bnUp();
    this.uS = i.querySelector(".spd b");
    this.uB = i.querySelector(".stm i");
    this.uSt = i.querySelector(".stm");
    this.tip = r0(
      "div",
      "tip",
      je
        ? "왼쪽을 끌어 방향 · 앞으로는 저절로 달립니다"
        : `${m4("W")} 달리기 ${m4("A", "D")} 방향 ${m4("Shift")} 질주 ${m4("Space")} 점프(2단 가능) ${m4("E")} 부스터 ${m4("X")} 하차 ${m4("V")} 시점`,
      T1
    );
  }
  bnUp() {
    this.uBn.innerHTML = '<i class="f"></i>'.repeat(this.bn) + "<i></i>".repeat(Math.max(0, 5 - this.bn));
    this.uBb.classList.toggle("no", !this.bn);
  }
  mark(e) {
    let t = this.P.s[this.near], s = e3(this.P, t);
    return { leg: this.leg, s: +t.toFixed(1), o: +(-(this.p.x - s[0]) * s[3] + (this.p.z - s[1]) * s[2]).toFixed(1), kind: e };
  }
  crash(e) {
    this.fallen = this.mark(0);
    this.bt = 0;
    this.down = 1.25;
    this.inv = 2.6;
    this.v = 0;
    this.shake = 1;
    this.hits++;
    this.combo = 0;
    this.comboTimer = 0;
    N0("crash");
    F1(e, "bad");
    this.hurt(14);
  }
  hurt(e) {
    this.ld && (this.ok = Math.max(10, this.ok - e * 0.2 * (1 - p0.up.bag * 0.18)));
  }
  update(e, t) {
    let s = this.p, i = this.P;
    this.t += e;
    let r = this.cd > 0;
    if (r) {
      let P = Math.ceil(this.cd - 0.6);
      this.cd -= e;
      let k = Math.ceil(this.cd - 0.6);
      if (P !== k && k >= 0) {
        if (k > 0) { H2(k, "n", 600); N0("count"); }
        else { H2("출발!", "go", 700); N0("go"); this.cd = 0; }
      }
      this.cd <= 0 && (this.cd = 0);
    } else {
      if (!this.done && !this.o.practice) this.tm -= e;
    }
    if (this.warm && !this.done) warmthStep(this.warm, e, this.warmCfg, !!this.bike);

    // Combo decay
    if (this.comboTimer > 0) {
      this.comboTimer -= e;
      if (this.comboTimer <= 0) {
        this.combo = 0;
        this.comboTimer = 0;
      }
    }

    let o = r ? 0 : n1.x,
      a = r ? 0 : n1.y;
    if (!r && p0.autoRun && a >= 0) a = 1;
    if (n1.joy) a = Math.max(a, a > -0.55 ? 1 : a);

    if (this.auto) {
      let P = e3(i, i.s[this.near] + (this.nd > 3.2 ? 0.5 : 5 + this.v * 0.3)),
        k = !this.bike && this.dev.sta.find(H => H.s - i.s[this.near] > -1 && H.s - i.s[this.near] < 12);
      k && (P = [k.rx, k.rz]);
      this.bn && this.v > 6 && this.nd < 2 && !(this.bt > 0) && this.t > 8 && !this.dev.zs.some(H => H[1] > i.s[this.near] && H[0] - i.s[this.near] < 45) && (n1.act = !0);
      let Z = Math.atan2(P[0] - s.x, P[1] - s.z), J = Math.atan2(Math.sin(Z - this.h), Math.cos(Z - this.h));
      o = Math.max(-1, Math.min(1, -J * 2.4));
      a = 1;
      let e0 = 0;
      for (let H of this.zb || []) {
        let j = H[0] - s.x, v0 = H[1] - s.z, V0 = Math.abs(j * -H[3] + v0 * H[2]), R0 = Math.abs(j * H[2] + v0 * H[3]);
        V0 > H[4] / 2 + 0.6 && V0 < H[4] / 2 + 3 + this.v * 0.55 && R0 < 5 && j * Math.sin(this.h) + v0 * Math.cos(this.h) > 0 && (!X3.walkCross(H, t) || !X3.walkCross(H, t + 1.8)) && !this.dev.pads.some(e1 => e1.t === "j" && Math.abs(e1.s - i.s[this.near]) < 16) && !this.fly && (e0 = 1);
      }
      let u0 = i.s[this.near], F0 = e3(i, u0 + 1), r1 = e3(i, Math.min(i.len - 1, u0 + 4 + this.v * 0.9)),
        X0 = Math.abs(Math.atan2(F0[2] * r1[3] - F0[3] * r1[2], F0[2] * r1[2] + F0[3] * r1[3]));
      if (e0) a = this.v > 1.5 ? -1 : 0;
      else if ((X0 > 0.5 || Math.abs(J) > 0.5) && !this.dev.zs.some(H => u0 > H[0] - 6 && u0 < H[1] + 1)) {
        a = this.v > (this.bike ? 7.5 : 8) ? -1 : 1;
        n1.act = !1;
      } else if (this.st > 30 && this.nd < 3) n1.boost = !0;
      this.bk = !e0 && this.v < 2 && !r && !(this.down > 0) ? (this.bk || 0) + e : Math.max(Math.min(0, this.bk || 0), (this.bk || 0) - e * 0.25);
      if (this.t - (this.lk || 0) > 4) {
        this.near - (this.ln || 0) < 5 && !e0 && this.t > 9 && ((this.sd = 1.6), (this.sg = -(this.sg || 1)), (this.bk = -1.6));
        this.lk = this.t;
        this.ln = this.near;
      }
      if (this.bk > 0.5 && !(this.sd > 0)) {
        this.sd = 1.1;
        this.sg = -(this.sg || 1);
        this.bk = -1.6;
        this.lk = this.t;
        this.ln = this.near;
      }
      this.sd = (this.sd || 0) - e;
      this.sd > 0.6 && r2(s.x, s.z) !== 2 && (a = -1);
      if (this.sd > 0) {
        let H = Math.atan2(Math.sin(Z + this.sg * 1.25 - this.h), Math.cos(Z + this.sg * 1.25 - this.h));
        o = Math.max(-1, Math.min(1, -H * 2.4));
      }
    }

    this.done && ((o = 0), (a = 0));
    this.inv -= e;
    if (this.down > 0) {
      this.down = decayDownTimer(this.down, e);
      o = a = 0;
    }

    let p = n1.boost && this.st > 1 && a > 0 && !this.lock;
    if (p) {
      this.st -= (this.bike ? 17 : 20) * e;
      this.st <= 1 && (this.lock = 1);
    } else {
      this.st = Math.min(100, this.st + 8 * e);
    }
    this.lock && (this.st > 22 || !n1.boost) && (this.lock = this.st < 12 ? 1 : 0);

    let c = this.nd < 1.7;
    c && this.v > 3 && (this.st = Math.min(100, this.st + 9 * e));
    if (n1.act && this.bn > 0 && !r && !(this.down > 0) && !this.done && !(this.bt > 0.4)) {
      this.bn--;
      this.bnUp();
      this.boost();
      F1("부스터!", "hot", 700);
    }
    this.bt -= e;
    let l = this.bt > 0;
    this.uBr && this.uBr.classList.toggle("boosting", l);
    if (l) {
      a = Math.max(a, 1);
      pe(s.x - Math.sin(this.h) * 0.5, s.y + 0.35, s.z - Math.cos(this.h) * 0.5, Math.sin(this.h) * this.v * 0.55, 0.2, Math.cos(this.h) * this.v * 0.55, le.b, 2);
    }

    let h = (l ? Math.min(23, this.vB * 1.38) : p ? this.vB : this.vR) * (c ? 1.05 : 1) * (this.returning ? 0.97 : 1),
      u = a > 0 ? h * Math.min(1, a) : a < 0 ? -1.6 : 0,
      d = u > this.v ? (l ? 34 : this.bike ? 8.5 : 13) : a < 0 ? 24 : 9;
    this.v += Math.max(-d * e, Math.min(d * e, u - this.v));
    this.bo = p;
    this.turn += (o - this.turn) * Math.min(1, e * 9);
    let x = this.bike ? 2.5 / (1 + this.v * 0.035) : 3 / (1 + Math.max(0, this.v - 5) * 0.045);
    this.h -= this.turn * x * e * (this.bike ? Math.min(1, Math.abs(this.v) / 3 + 0.25) : 1);

    if (n1.jump && !r && !(this.down > 0) && !this.done) {
      if (this.air <= 0) {
        this.vy = 5.1;
        this.air = 0.01;
        this.fly = 0;
        N0("jump");
        this.leapt = 0;
      } else if (this.bn > 0 && !this.fly) {
        this.bn--;
        this.bnUp();
        this.spring(9.6);
        F1("점프 부스터!", "good", 700);
      }
    }

    if (this.ringHold && !rentalStationAt(this.dev.sta, s.x, s.z)) this.ringHold = 0;
    if (!r && !this.done && !(this.down > 0)) {
      for (let P of this.dev.pads) {
        if (P.cd <= 0 && this.air <= 0 && Math.abs(P.x - s.x) < 2 && Math.abs(P.z - s.z) < 2 && Math.hypot(P.x - s.x, P.z - s.z) < (P.t === "j" ? 1.45 : 1.75)) {
          P.cd = 1.6;
          P.k = 1;
          if (P.t === "b") this.boost();
          else {
            this.spring(P.vy);
            if (!this.sj) { this.sj = 1; F1("점프 부스터! 신호와 차를 넘어갑니다", "good", 1500); }
          }
        }
      }
      const station = rentalMountTarget(this, s.x, s.z);
      if (station) {
        let q = transportConfig();
        this.ride(!0);
        station.used = 1;
        this.shake = 0.2;
        N0("bell");
        F1(q.mount, "good", 2200);
        if (!this.o.practice) unlockAch(q.ach);
      }
    }

    let g = Math.sin(this.h), m = Math.cos(this.h);
    s.x += g * this.v * e;
    s.z += m * this.v * e;
    let _ = m3(s.x, s.z);
    if (this.air > 0) {
      s.y += this.vy * e;
      this.vy -= (this.fly ? 11 : 14.5) * e;
      this.fly && pe(s.x, s.y + 0.1, s.z, 0, -1.5, 0, le.j, 1);
      if (s.y <= _) {
        s.y = _;
        this.air = 0;
        if (this.fly) {
          this.fly = 0;
          this.shake = Math.max(this.shake, 0.35);
          pe(s.x, s.y, s.z, 0, 1, 0, le.y, 10);
        }
        N0("land");
      }
    } else {
      s.y += (_ - s.y) * Math.min(1, e * 16);
    }

    let y = Z8(s, 0.36);
    if (y) {
      let P = -(y.nx * g + y.nz * m) * Math.sign(this.v || 1);
      if (P > 0.25) {
        this.v > 7 && P > 0.72 && this.inv <= 0 && ((this.shake = 0.5), N0("bump"), this.hurt(4), (this.inv = 0.8));
        this.v *= 1 - Math.min(0.9, P * P * e * 22);
        let Z = -y.nz, J = y.nx, e0 = Math.sign(g * Z + m * J) || 1, u0 = Math.atan2(Z * e0, J * e0),
          F0 = Math.atan2(Math.sin(u0 - this.h), Math.cos(u0 - this.h));
        this.h += F0 * Math.min(1, e * 3.2);
      }
    }

    let v = f0.b;
    s.x = Math.max(v[0] + 8, Math.min(v[2] - 8, s.x));
    s.z = Math.max(v[1] + 8, Math.min(v[3] - 8, s.z));

    let E = X3.hit(s.x, s.z, 0.34);
    if (E && s.y < (E.c.ty === "bus" || E.c.ty === "truck" ? 2.6 : 1.3)) {
      s.x += E.x;
      s.z += E.z;
      if (this.inv <= 0 && ((E.v > 2.6 && E.front) || this.v > 8)) {
        this.crash(E.v > 2.6 ? "차에 부딪혔어요. 횡단보도 신호를 보세요" : "멈춘 차에 부딪혔어요");
        E.c.v = 0;
      } else if (!(this.air > 0)) {
        this.v *= 0.9;
        if (a > 0 && !(this.down > 0) && !this.done && (this.cj = (this.cj || 0) + e) > 0.7) {
          this.cj = 0;
          let P = E.c.ty === "bus" || E.c.ty === "truck";
          this.vy = P ? 10.5 : 7.4;
          this.air = 0.01;
          this.fly = 1;
          this.leapt = 1;
          this.v = 9.5;
          N0("spring");
          pe(s.x, s.y, s.z, 0, 1, 0, le.j, 10);
          if (!this.cq) { this.cq = 1; F1("멈춘 차를 뛰어넘었어요", "good", 1100); }
        }
      }
    } else {
      this.cj = Math.max(0, (this.cj || 0) - e * 0.5);
    }

    // Pedestrian collision (cleaned up dead comma expression!)
    if (this.inv < 0.8) {
      for (let P of N4.L) {
        let k = P.x - s.x, Z = P.z - s.z, J = k * k + Z * Z;
        if (J < 0.42) {
          if (s.y - 0.15 > 0.55) {
            if (!this.leapt) {
              this.leapt = 1;
              this.st = Math.min(100, this.st + 12);
              F1(`뛰어넘기! ${activeRegion.stamina ?? "체력"} +12`, "good", 900);
            }
            continue;
          }
          if (P.st > 0) continue;
          let e0 = Math.sqrt(J) || 1;
          P.st = 1.1;
          P.kx += (k / e0) * 0.9;
          P.kz += (Z / e0) * 0.9;
          if (this.v > 4) {
            this.v *= this.bt > 0 ? 0.86 : 0.5;
            this.shake = Math.max(this.shake, 0.3);
            N0("bump");
            this.hurt(3.5);
            this.hits++;
            this.combo = 0;
            this.comboTimer = 0;
            Math.random() < 0.6 && F1(["죄송합니다!", "앗, 지나갈게요!", "출발 시간이 얼마 안 남았어요!"][Math.floor(Math.random() * 3)], "", 900);
          }
        }
      }
    }

    this.updateBusanGimmicks(e, !!(this.bt > 0 || this.bo));
    this.updateChuncheonGimmicks(e);

    // Coupon pickup + Combo Streak Fever
    e5.begin();
    for (let P of this.tok) {
      if (!P.on) continue;
      let k = P.x - s.x, Z = P.z - s.z, J = k * k + Z * Z;
      if (J < (P.air ? 2.6 : 1.3) && Math.abs((P.y || 0.15) - s.y) < 1.9) {
        P.on = !1;
        this.coins++;
        this.combo++;
        this.comboTimer = 4.5;
        this.maxCombo = Math.max(this.maxCombo, this.combo);
        if (this.combo > 0 && this.combo % 5 === 0) {
          const bonus = this.combo * 100;
          this.comboBonus += bonus;
          this.st = Math.min(100, this.st + 15);
          F1(`🔥 ${this.combo} 콤보! ${activeRegion.stamina ?? "체력"} +15 · 보너스 +${K1(bonus)}`, "hot", 1400);
        }
        if (++this.bc >= 8) {
          this.bc = 0;
          if (this.bn < 5) {
            this.bn++;
            this.bnUp();
            F1("쿠폰 8장! 부스터 +1", "hot", 1100);
          }
        }
        this.st = Math.min(100, this.st + 5);
        N0("coin");
        this.uC.textContent = this.coins;
        continue;
      }
      J < 6400 && e5.put(P.x, (P.y ? P.y + 0.85 : 1) + Math.sin(t * 2.4 + P.x) * 0.1, P.z, t * 1.9 + P.z, 4.4, 0.5);
    }
    e5.end();

    let [T, A] = ai(i, s.x, s.z, this.first ? void 0 : this.near);
    this.near = T;
    this.nd = A;
    A > 45 && (this.near = ai(i, s.x, s.z)[0]);
    let I = i.len - i.s[T] + Math.max(0, A - 3);
    this.rem = I;
    !this.done && I < 4.2 + (this.returning ? 1 : 0) && this.finish();
    T > (this.pn ?? -9) + 2 ? ((this.pn = T), (this.pt = 0)) : !r && !this.done && (this.pt = (this.pt || 0) + e);

    let b = !r && !this.done && !(this.down > 0) && this.pt > 4 && (A > 7 || (a > 0 && Math.abs(this.v) < 3) || (this.pt > 9 && A > 3));
    if (b && !this.bkE) {
      this.bkE = r0("button", "backb", je ? "길로 돌아가기" : `${m4("R")} 길로 돌아가기`, T1);
      this.bkE.onpointerdown = P => { P.stopPropagation(); n1.back = 1; this.wb = 1; };
    } else if (this.bkE && !b && this.pt < 0.5) {
      this.bkE.remove();
      this.bkE = null;
    }
    this.bkE ? (this.lt = (this.lt || 0) + e) : (this.lt = 0);
    if (this.bkE && !this.done && (n1.back || this.wb || (this.auto && this.lt > 2))) {
      let P = e3(i, Math.min(i.len - 6, i.s[T] + 1));
      s.x = P[0];
      s.z = P[1];
      s.y = 0.15;
      this.h = this.ch = Math.atan2(P[2], P[3]);
      this.v = 0;
      this.vy = 0;
      this.air = 0;
      this.fly = 0;
      this.inv = 1.6;
      this.pn = T;
      this.pt = 0;
      this.wb = 0;
      if (!this.o.practice) this.tm = Math.max(0, this.tm - 2);
      this.bkE.remove();
      this.bkE = null;
      F1(this.o.practice ? "길로 돌아왔어요" : "길로 돌아왔어요. 2초 줄었습니다", "", 1300);
      N0("spring");
    }

    let M = 1, R = i.s[T];
    j2.begin();
    ce.begin();
    s.bike = this.bike;
    for (let P of this.rv) {
      if (!r && !P.fin) {
        let F0 = P.s - R,
          r1 = P.b * (F0 > 55 ? 0.8 : F0 > 22 ? 0.92 : F0 < -60 ? 1.5 : F0 < -28 ? 1.32 : F0 < -10 ? 1.14 : 1);
        F0 < -28 && F0 > -90 && P.x !== void 0 && Math.random() < 0.5 && pe(P.x, 0.5, P.z, 0, 0.3, 0, le.b, 1);
        P.st -= e;
        P.v += ((P.st > 0 ? 1.5 : r1) - P.v) * Math.min(1, e * 1.6);
        P.s += P.v * e;
        P.ph += P.v * e * 1.5;
        let moved = aiRacerTransportStep(P, i.len);
        moved && P.x !== void 0 && pe(P.x, 0.45, P.z, 0, moved > 0 ? 1.4 : 0.6, 0, moved > 0 ? le.j : le.b, moved > 0 ? 5 : 3);
        Math.random() < e * 0.035 && (P.st = 0.8);
        P.s > i.len - 4 && ((P.fin = 1), (P.v = 0), (P.ft = this.t));
      }
      let k = e3(i, P.s),
        Z = P.o * (P.s > i.len - 26 || P.s < 14 ? 0.6 : 1) + Math.sin(P.s * 0.05 + P.vB * 9) * 0.7,
        J = k[0] - k[3] * Z,
        e0 = k[1] + k[2] * Z;
      r2(J, e0) === 0 && ((J = k[0]), (e0 = k[1]));
      P.x = P.x === void 0 ? J : P.x + (J - P.x) * Math.min(1, e * 7);
      P.z = P.z === void 0 ? e0 : P.z + (e0 - P.z) * Math.min(1, e * 7);
      let u0 = Math.atan2(k[2], k[3]);
      if (P.s > R + (P.fin ? -99 : 0)) M++;
      if (P.bike) {
        let F0 = m3(P.x, P.z);
        ce.put(P.x, F0, P.z, u0, 1);
        j2.put(P.x, F0 + 0.06, P.z, u0, P.L, { ph: P.ph * 0.42, am: 0, sit: 1, le: 0.04 });
      } else {
        j2.put(P.x, m3(P.x, P.z), P.z, u0, P.L, { ph: P.ph, am: Math.min(1.45, P.v * 0.15), le: P.v * 0.012 });
      }
      P.fin || G1.put("r" + P.n, P.n, P.x, 2.05, P.z, "rv", 60);
    }

    this.done || (this.rank = M);
    N4.update(e, s, j2, this.first);
    !this.tr && Q2.M && Q2.M[this.leg] && (this.tr = Na(Q2.M[this.leg], i, e3));
    if (this.tr) {
      Fa(this.tr, s, t);
      if (!r && !this.done) {
        for (let P of this.tr.m) {
          if (P.d < 2.1 && !P.hit) {
            P.hit = 1;
            if (P.me) { F1("여기는 내가 흔적을 남긴 곳이에요", "", 1300); continue; }
            if (this.hp) continue;
            this.hp = 1;
            this.bn < 5 && (this.bn++, this.bnUp());
            this.st = 100;
            this.ld && (this.ok = Math.min(100, this.ok + 5));
            pe(P.x, 1, P.z, 0, 2, 0, le.j, 16);
            F1(`<b>${P.n}</b>님의 흔적이 도와줬어요. 부스터 +1`, "good", 2000);
            N0("chime");
            Q2.help(P.id);
          }
        }
      }
    }

    !r && this.v > this.topv && !(this.air > 0) && ((this.topv = this.v), (this.fast = this.mark(1)));
    this.ph += this.v * e * (this.bike ? 0.62 : 1.42);
    let F = this.down > 0 ? Math.min(1, (1.25 - this.down) * 5) * Math.min(1, this.down * 4) : 0,
      V = -this.turn * Math.min(1, this.v / 9) * (this.bike ? 0.34 : 0.13),
      W = this.ld ? _1.bag : 0;
    Ra(this.dev, s, e, t, ce);
    if (this.bike) {
      ce.put(s.x, s.y, s.z, this.h, 1, F * 0.3, V + F * 1.2);
      j2.put(s.x - Math.cos(this.h) * F * 0.6, s.y + 0.06 * (1 - F), s.z + Math.sin(this.h) * F * 0.6, this.h, H3, { ph: this.ph, am: 0, sit: 1 - F, le: 0.04, rz: V + F * 1.3, fl: W });
    } else {
      j2.put(s.x, s.y, s.z, this.h, H3, { ph: this.ph, am: this.air > 0 ? 0.9 : Math.min(1.55, Math.abs(this.v) * 0.155), le: this.v * 0.014, rx: F * 1.35, rz: V, fl: W, ca: 0 });
    }
    ce.end();
    j2.end();

    let G = Math.floor(this.ph / Math.PI);
    G !== this.pb && !this.air && this.v > 1 && ((this.pb = G), N0(this.bike ? "wheel" : "step"));
    X3.update(e, t, [s, ...N4.L.filter(P => r2(P.x, P.z) === 2), ...this.rv.filter(P => r2(P.x, P.z) === 2)], f1.position, () => N0("horn"));

    for (let P of (this.zb ||= f0.zebra.filter(k => k.length > 6 && k[7] && i.p.some(Z => Math.hypot(Z[0] - k[0], Z[1] - k[1]) < 7)))) {
      if (Math.hypot(P[0] - s.x, P[1] - s.z) > 34) continue;
      let J = X3.walkCross(P, t);
      G1.put("z" + P[0], J ? "<b>건너세요</b>" : "<b>기다리세요</b>", P[0], 2.5, P[1], "tb " + (J ? "gn" : "rd"), 40);
    }

    this.camera(e, r);
    this.first = 0;
    Qn(0.05, Math.max(0, this.v - 6) * 0.006, J0.uWet.value * 0.035);
    this.hudUp(e);
    for (let P of qe.l) P.rotation.y = t * 0.5;

    if (this.done) {
      this.done += e;
      if (this.done > 1.7 && !this.sent) {
        this.sent = 1;
        const travelers = activeRegion.racers ? this.rv.map(({ n, L }) => ({ name: n, look: L })) : [];
        this.o.end({ time: this.tm, rank: this.rank, coins: this.coins, ok: this.ok, hits: this.hits, comboBonus: this.comboBonus, maxCombo: this.maxCombo, travelers });
      }
    } else if (this.tm <= 0 && !this.sent) {
      this.sent = 1;
      this.o.fail(`${D0.course.departure}${D0.course.departure === "여객선" ? "이" : "가"} 떠났습니다`);
    }
  }
  updateBusanGimmicks(e, boosted) {
    const s = this.p, cfg = this.gullCfg;
    if (this.uGull) this.uGull.classList.toggle("on", this.gulls.some(g => g.state === "warn" || g.state === "dive"));
    if (!cfg || this.cd > 0) return;
    this.gullNext -= e;
    if (!this.done && this.gullNext <= 0 && this.gulls.filter(g => !g.done).length < cfg.maxActive && (this.rem ?? 1e9) > (cfg.endBuffer ?? 55)) {
      this.gulls.push(seagullBegin(s, this.h, this.gullSide, cfg));
      this.gullSide *= -1;
      this.gullNext = cfg.interval;
      F1(cfg.hint, "bad", 2200);
      N0("puff");
    }
    for (const g of this.gulls) {
      const res = seagullStep(g, { x: s.x, z: s.z, y: s.y, air: this.air > 0 ? 1 : 0, h: this.h, boost: boosted }, e, n1.jump, cfg);
      if (res.event === "dive" && !g.warned) {
        g.warned = true;
        F1("갈매기 떼가 내려옵니다! <b>Space 점프</b>로 쫓아내세요", "bad", 1600);
      } else if (res.event === "scared" || res.event === "dodged") {
        this.gullDodged++;
        if (D0) D0.gullDodged = this.gullDodged;
        this.shake = Math.max(this.shake, 0.12);
        N0("puff");
        F1(res.event === "scared" ? "갈매기를 쫓아냈어요! 특산물은 무사해요" : "빠르게 달려 갈매기를 따돌렸어요!", "good", 1300);
        if (!this.o.practice && this.gullDodged >= cfg.scareToAchieve) unlockAch("seagull_dodger");
      } else if (res.event === "hit") {
        this.gullHits++;
        this.shake = Math.max(this.shake, 0.38);
        this.combo = 0;
        this.comboTimer = 0;
        N0("bump");
        if (this.ok > 10) {
          const loss = Math.min(cfg.damage || 4, this.ok - 10);
          this.ok -= loss;
          F1(`갈매기가 특산물을 콕! 상태 -${Math.round(loss)}%`, "bad", 1800);
        } else {
          F1("갈매기 떼가 지나갔어요. 다음엔 점프로 쫓아내세요", "", 1500);
        }
        pe(s.x, 1.4, s.z, 0, 1.5, 0, le.j, 10);
      }
    }
    this.gulls = this.gulls.filter(g => !g.done);
    renderBusanGulls(this.gulls);
    if (this.uGull) this.uGull.classList.toggle("on", this.gulls.some(g => g.state === "warn" || g.state === "dive"));
  }
  updateChuncheonGimmicks(e) {
    const cfg = this.itxCfg, state = this.itx;
    if (!cfg || !state) return;
    const events = itxTrainStep(state, {
      tm: this.tm,
      onReturn: !!this.L.returnLeg,
      finished: this.done > 0,
      expired: this.tm <= 0
    }, e, cfg);
    for (const ev of events) this.itxEvent(ev, cfg);
    renderItxTrain(state, cfg);
    if (this.uItx) {
      const hud = itxTrainHudState(state, this.tm, this.itxSpan, cfg);
      this.uItx.className = "itx" + (hud.on ? " on " + hud.tone : "");
      if (hud.on) {
        this.uItx.querySelector(".itop em").textContent = hud.label;
        this.uItx.querySelector("strong i").textContent = hud.text;
        this.uItx.querySelector(".ibar i").style.transform = `scaleX(${hud.pct})`;
      }
    }
  }
  itxEvent(ev, cfg) {
    if (ev === "arrive") { N0("itxHorn"); F1(cfg.hint, "hot", 2400); }
    else if (ev === "docked") { N0("chime"); F1(cfg.dockHint, "", 2200); }
    else if (ev === "doorClose") { N0("itxDoor"); F1(cfg.doorHint, "bad", 2400); }
    else if (ev === "horn") { N0("itxHorn"); F1(cfg.hornHint, "bad", 2200); }
    else if (ev === "board") {
      N0("itxHorn");
      F1(cfg.boardHint, "good", 1800);
      if (this.itx && this.itx.tight) setTimeout(() => F1(cfg.tightHint, "hot", 2200), 900);
    } else if (ev === "depart") { N0("whoosh"); }
  }
  finish() {
    this.done = 0.001;
    N0("win");
    if (!this.o.practice && this.L.race && this.rank === 1) unlockAch("first_place");
    H2(this.L.race ? `${this.rank}등 도착!` : this.L.win, "go", 1400);
    he.visible = !1;
  }
  camera(e, t) {
    let s = this.p,
      cmode = p0.camMode || 0,
      baseDist = this.bike ? 5.6 : 4.7,
      i = cmode === 2 ? baseDist * 1.38 : cmode === 1 ? baseDist * 0.8 : baseDist;
    this.ch ??= this.h;
    let a = Math.atan2(Math.sin(this.h - this.ch), Math.cos(this.h - this.ch));
    this.ch += a * Math.min(1, e * 6.2);
    let f = Math.sin(this.ch), p = Math.cos(this.ch), c = 1;
    for (let E = 1; E <= 6; E++) {
      let T = (E / 6) * i;
      if (r2(s.x - f * T, s.z - p * T) === 0) {
        c = Math.max(0.34, (T - 0.9) / i);
        break;
      }
    }
    this.ck = this.ck === void 0 ? c : this.ck + (c - this.ck) * Math.min(1, e * (c < this.ck ? 14 : 3));
    let l = i * this.ck + Math.max(0, this.v - 9) * 0.06,
      hBase = cmode === 2 ? 3.2 : cmode === 1 ? 1.55 : 2.12,
      h = hBase + (1 - this.ck) * 0.7 + (this.bike ? 0.15 : 0),
      u = s.x - f * l,
      d = s.z - p * l,
      x = s.y * (this.fly ? 0.72 : 0.5) + h,
      g = t ? Math.max(0, (this.cd - 0.8) / 2.8) : 0,
      m = g * g * (3 - 2 * g);
    if (m > 0) {
      u += (f * 11 + p * 7) * m;
      d += (p * 11 - f * 7) * m;
      x += 3.2 * m;
    }
    this.shake = Math.max(0, this.shake - e * 2.2);
    let _ = this.shake * 0.16;
    f1.position.set(u + (Math.random() - 0.5) * _, x + (Math.random() - 0.5) * _, d + (Math.random() - 0.5) * _);
    let y = (cmode === 2 ? 4.4 : 3.2) * (1 - m);
    f1.lookAt(s.x + f * y, s.y * 0.5 + 1.42 + m * 0.4, s.z + p * y);
    f1.rotateZ(this.turn * Math.min(1, this.v / 10) * -0.022);
    let v = (cmode === 2 ? 64 : cmode === 1 ? 62 : 58) + Math.max(0, this.v - 5) * 1.35 + (innerHeight > innerWidth ? 12 : 0);
    this.fov = this.fov ? this.fov + ((this.bt > 0 ? v + 5 : v) - this.fov) * Math.min(1, e * 4) : v;
    Math.abs(f1.fov - this.fov) > 0.02 && ((f1.fov = this.fov), f1.updateProjectionMatrix());
    C2.blur.value += ((this.bt > 0 ? 0.075 : this.bo ? 0.05 : Math.max(0, this.v - 9) * 0.004) - C2.blur.value) * Math.min(1, e * 5);
    C2.focus.value.set(0.5, 0.5);
    c9(s.x, s.z, f, p);
    Ga.me.value.set(s.x, 0, s.z);
  }
  hudUp(e) {
    this.hk = (this.hk || 0) + e;
    this.uS.textContent = Math.round(Math.abs(this.v) * 3.6);
    this.uB.style.transform = `scaleX(${this.st / 100})`;
    this.uSt.classList.toggle("low", !!this.lock);

    // Live Combo Bar
    if (this.uCombo) {
      const show = this.combo >= 2 && this.comboTimer > 0;
      this.uCombo.classList.toggle("on", show);
      if (show) {
        this.uCombo.firstChild.textContent = this.combo + "x";
        this.uCombo.querySelector("i").style.transform = `scaleX(${Math.max(0, this.comboTimer / 4.5)})`;
      }
    }

    if (this.hk < 0.09) return;
    this.hk = 0;
    this.uT.textContent = Ke(this.o.practice ? this.t : this.tm);
    this.uK.classList.toggle("hot", !this.o.practice && this.tm < 60);
    this.uD.textContent = Math.round(this.rem) + "m";
    if (this.L.race) {
      this.uR.firstChild.textContent = this.rank;
      let g = [...this.rv.map(m => [m.n, m.s - this.P.s[this.near], m.c]), ["나", 0, "#ffc93c"]].sort((m, _) => _[1] - m[1]);
      this.uL.innerHTML = g
        .map(m => `<div class="${m[0] === "나" ? "me" : ""}"><u style="background:${m[2]}"></u>${m[0]}<s>${m[0] === "나" ? "" : (m[1] > 0 ? "+" : "−") + Math.abs(Math.round(m[1])) + "m"}</s></div>`)
        .join("");
    }
    if (this.ld && this.okvEl && this.okbEl) {
      this.okvEl.textContent = Math.round(this.ok) + "%";
      this.okbEl.style.transform = `scaleX(${this.ok / 100})`;
    }
    if (this.uWarm && this.warm) {
      const mood = warmthMood(this.warm.temp, this.warmCfg);
      this.uWarm.className = "warm on " + mood.kind;
      this.uWarm.querySelector(".wtop em").textContent = mood.label;
      this.uWarm.querySelector(".wtop strong i").textContent = Math.round(this.warm.temp);
      const span = this.warmCfg.startTemp - this.warmCfg.minTemp || 1;
      const pct = Math.max(0, Math.min(1, (this.warm.temp - this.warmCfg.minTemp) / span));
      this.uWarm.querySelector(".wbar i").style.transform = `scaleX(${pct})`;
    }
    let t = this.P, s = this.near, i = e3(t, t.s[s] + 2), r = Math.atan2(i[2], i[3]), o = 0, a = 0;
    for (let g = 6; g < 75; g += 3) {
      let m = e3(t, t.s[s] + g), _ = Math.atan2(m[2], m[3]), y = Math.atan2(Math.sin(_ - r), Math.cos(_ - r));
      if (Math.abs(y) > 0.5) {
        let v = e3(t, t.s[s] + g + 9), E = Math.atan2(v[2], v[3]);
        a = Math.atan2(Math.sin(E - r), Math.cos(E - r));
        o = g;
        break;
      }
    }
    let f = Math.atan2(Math.sin(r - this.h), Math.cos(r - this.h)), p, c;
    if (Math.abs(f) > 1.9) { p = "뒤로 돌아가세요"; c = 180; }
    else if (this.rem < 40) { p = this.L.near; c = -f * 57; }
    else if (o) { p = `${o}m 앞 ${a > 0 ? "왼쪽" : "오른쪽"}`; c = -a * 57; }
    else { p = "직진"; c = -f * 57; }
    this.uN.lastChild.textContent = p;
    this.uN.firstChild.style.transform = `rotate(${c.toFixed(0)}deg)`;
    this.rk = (this.rk || 0) + 1;
    if (this.rk % 5 === 1) {
      let g = this.leg === 3 && this.p.x > 180 ? { n: "DCC 앞 광장", e: "DCC Plaza" } : ua(this.p.x, this.p.z);
      this.uRd.firstChild.textContent = g ? g.n : this.L.at0[0];
      this.uRd.lastChild.textContent = g ? g.e : this.L.at0[1];
    }
    let l = this.uM, h = 416, u = 1.55, d = f0.b;
    l.setTransform(1, 0, 0, 1, 0, 0);
    l.fillStyle = "#e4dfd3";
    l.fillRect(0, 0, h, h);
    l.translate(h / 2, h * 0.64);
    l.scale(u, u);
    l.rotate(this.ch - Math.PI);
    l.translate(-this.p.x, -this.p.z);
    l.drawImage(Oa, d[0], d[1], d[2] - d[0], d[3] - d[1]);
    l.lineJoin = l.lineCap = "round";
    l.strokeStyle = "#1a6ce8";
    l.lineWidth = 5.5;
    l.beginPath();
    for (let g = s; g < t.p.length; g += 3) l[g === s ? "moveTo" : "lineTo"](...t.p[g]);
    l.stroke();
    for (let g of this.dev.pads) {
      l.fillStyle = g.t === "b" ? "#ff8a1e" : "#16b48a";
      l.beginPath();
      l.arc(g.x, g.z, 3.4, 0, 7);
      l.fill();
    }
    l.fillStyle = "#1ea35a";
    for (let g of this.dev.sta) l.fillRect(g.x - 4, g.z - 4, 8, 8);
    if (this.tr) {
      l.fillStyle = "#3aa0ff";
      for (let g of this.tr.m) { l.beginPath(); l.arc(g.x, g.z, 2.8, 0, 7); l.fill(); }
    }
    for (let g of this.rv) { l.fillStyle = g.c; l.beginPath(); l.arc(g.x, g.z, 4, 0, 7); l.fill(); }
    let x = t.p.at(-1);
    l.fillStyle = "#c8352c";
    l.beginPath();
    l.arc(x[0], x[1], 7, 0, 7);
    l.fill();
    l.lineWidth = 2.4;
    l.strokeStyle = "#fff";
    l.stroke();
    l.setTransform(1, 0, 0, 1, h / 2, h * 0.64);
    l.rotate(this.ch - this.h);
    l.fillStyle = "#e8372c";
    l.strokeStyle = "#fff";
    l.lineWidth = 5;
    l.beginPath();
    l.moveTo(0, -21);
    l.lineTo(14, 16);
    l.lineTo(0, 8);
    l.lineTo(-14, 16);
    l.closePath();
    l.stroke();
    l.fill();

    if (this.t > 11 && this.tip) {
      this.tip.remove();
      this.tip = null;
      F1(this.ld ? `금빛 <b>안내선</b>을 따라가면 ${activeRegion.stamina ?? "체력"}이 빨리 찹니다` : "쿠폰을 연속으로 먹으면 <b>콤보 보너스</b>가 쌓입니다", "", 3200);
    }
  }
  dispose() {
    for (let e in s5) s5[e].visible = !1;
    he.visible = !1;
    this.gulls = [];
    hideGullVisuals();
    Ia();
    za();
    ce && (ce.begin(), ce.end());
    e5.begin(); e5.end();
    Je.delete("KeyX");
    C2.blur.value = 0;
    d4();
    Qn(0, 0, 0);
  }
};

/* ---------------- Indoor Scene, Bakery Interior & Tycoon ---------------- */
var T9 = class extends M3 {
  constructor() {
    super();
    let e = new $2();
    e.deleteAttribute("uv");
    let t = new N3({ side: l2 }), s = new N3(), i = new Z5(16777215, 900, 28, 2);
    i.position.set(0.418, 16.199, 0.3);
    this.add(i);
    let r = new O0(e, t);
    r.position.set(-0.757, 13.219, 0.717);
    r.scale.set(31.713, 28.305, 28.591);
    this.add(r);
    let o = new E2(e, s, 6), a = new M2();
    a.position.set(-10.906, 2.009, 1.846); a.rotation.set(0, -0.195, 0); a.scale.set(2.328, 7.905, 4.651); a.updateMatrix(); o.setMatrixAt(0, a.matrix);
    a.position.set(-5.607, -0.754, -0.758); a.rotation.set(0, 0.994, 0); a.scale.set(1.97, 1.534, 3.955); a.updateMatrix(); o.setMatrixAt(1, a.matrix);
    a.position.set(6.167, 0.857, 7.803); a.rotation.set(0, 0.561, 0); a.scale.set(3.927, 6.285, 3.687); a.updateMatrix(); o.setMatrixAt(2, a.matrix);
    a.position.set(-2.017, 0.018, 6.124); a.rotation.set(0, 0.333, 0); a.scale.set(2.002, 4.566, 2.064); a.updateMatrix(); o.setMatrixAt(3, a.matrix);
    a.position.set(2.291, -0.756, -2.621); a.rotation.set(0, -0.286, 0); a.scale.set(1.546, 1.552, 1.496); a.updateMatrix(); o.setMatrixAt(4, a.matrix);
    a.position.set(-2.193, -0.369, -5.547); a.rotation.set(0, 0.516, 0); a.scale.set(3.875, 3.487, 2.986); a.updateMatrix(); o.setMatrixAt(5, a.matrix);
    this.add(o);
    let f = new O0(e, r5(50)); f.position.set(-16.116, 14.37, 8.208); f.scale.set(0.1, 2.428, 2.739); this.add(f);
    let p = new O0(e, r5(50)); p.position.set(-16.109, 18.021, -8.207); p.scale.set(0.1, 2.425, 2.751); this.add(p);
    let c = new O0(e, r5(17)); c.position.set(14.904, 12.198, -1.832); c.scale.set(0.15, 4.265, 6.331); this.add(c);
    let l = new O0(e, r5(43)); l.position.set(-0.462, 8.89, 14.52); l.scale.set(4.38, 5.441, 0.088); this.add(l);
    let h = new O0(e, r5(20)); h.position.set(3.235, 11.486, -12.541); h.scale.set(2.5, 2, 0.1); this.add(h);
    let u = new O0(e, r5(100)); u.position.set(0, 20, 0); u.scale.set(1, 0.1, 1); this.add(u);
  }
  dispose() {
    let e = new Set();
    this.traverse(t => { t.isMesh && (e.add(t.geometry), e.add(t.material)); });
    for (let t of e) t.dispose();
  }
};
function r5(n) { return new $5({ color: 0, emissive: 16777215, emissiveIntensity: n }); }

var g2 = new M3();
g2.background = new U0("#2a1a10");
g2.fog = new F5("#2a1a10", 30, 62);
var x4 = new De("#ffe6bd", 3.3);
x4.position.set(-9, 17, 8);
x4.castShadow = !0;
Object.assign(x4.shadow.camera, { left: -19, right: 19, top: 17, bottom: -17, near: 1, far: 48 });
x4.shadow.mapSize.setScalar(U1.tier >= 2 ? 3072 : 1536);
x4.shadow.normalBias = 0.035;
x4.shadow.bias = -5e-4;
x4.shadow.radius = 4;
g2.add(x4, x4.target, new Pe("#ffeed6", "#7a5636", 1.05));

var zm = { ex: 1.16, bloom: 0.24, sat: 1.12, tint: [1.02, 1, 0.965], lift: [0.012, 0.006, 0.004] },
  E1 = null;

function productGeometry(key) {
  const { model, c: color } = S1[key];
  if (!model) return re(key);
  const shape = new A0().set(color, { r: 0.62 });
  switch (model) {
    case "citrus":
    case "hallabong":
      shape.ball(0, 0.042, 0, 0.052, 0.043, 0.052, 14);
      if (model === "hallabong") shape.ball(0, 0.079, 0, 0.024, 0.022, 0.023, 10);
      shape.set("#38844e", { r: 0.76 }).ball(0.015, model === "hallabong" ? 0.1 : 0.081, 0, 0.027, 0.005, 0.011, 9);
      break;
    case "riceCake":
      shape.ball(0, 0.035, 0, 0.052, 0.037, 0.048, 14);
      shape.set("#56303b", { r: 0.9 });
      for (let index = 0; index < 10; index++) {
        const angle = index * Math.PI * 0.2;
        shape.ball(Math.cos(angle) * 0.036, 0.048, Math.sin(angle) * 0.033, 0.01, 0.008, 0.009, 7);
      }
      break;
    case "flowerCake":
      shape.cyl(0, 0.026, 0, 0.039, 0.045, 0.04, 10);
      for (let index = 0; index < 5; index++) {
        const angle = index * Math.PI * 0.4;
        shape.ball(Math.cos(angle) * 0.028, 0.024, Math.sin(angle) * 0.028, 0.024, 0.019, 0.024, 9);
      }
      shape.set("#f6d58c").ball(0, 0.046, 0, 0.013, 0.005, 0.013, 8);
      break;
    case "parcel":
      shape.rbox(0, 0.045, 0, 0.16, 0.087, 0.125, 0.009)
        .set("#fff0cb").box(0, 0.09, 0, 0.029, 0.006, 0.127).box(0, 0.09, 0, 0.161, 0.006, 0.027);
      break;
    case "mochi":
      shape.set("#faf0df").ball(0, 0.034, 0, 0.058, 0.036, 0.052, 14)
        .set("#ed9241").ball(0, 0.066, 0, 0.022, 0.008, 0.022, 10);
      break;
    case "premiumCitrus":
      shape.ball(0, 0.046, 0, 0.054, 0.046, 0.054, 14).ball(0, 0.084, 0, 0.02, 0.016, 0.02, 10);
      shape.set("#38844e", { r: 0.76 }).ball(0.022, 0.089, 0, 0.028, 0.005, 0.012, 9);
      shape.set("#ffe08a", { r: 0.5 }).ball(0, 0.103, 0, 0.009, 0.006, 0.009, 8);
      break;
    case "croquette":
      shape.ball(0, 0.04, 0, 0.058, 0.036, 0.042, 14);
      shape.set("#6b3f1e", { r: 0.9 });
      for (let index = 0; index < 6; index++) {
        const angle = index * Math.PI / 3;
        shape.ball(Math.cos(angle) * 0.038, 0.058 + (index % 2) * 0.004, Math.sin(angle) * 0.024, 0.011, 0.007, 0.011, 7);
      }
      shape.set("#e8b25a", { r: 0.8 }).ball(-0.018, 0.07, 0.006, 0.016, 0.01, 0.012, 8);
      break;
    case "dolhareubang":
      shape.rbox(0, 0.024, 0, 0.062, 0.048, 0.04, 0.008).ball(0, 0.068, 0, 0.033, 0.031, 0.03, 12);
      shape.set("#3a2418", { r: 0.5 }).rbox(0, 0.1, 0, 0.072, 0.016, 0.058, 0.006);
      shape.set("#e8c9a0", { r: 0.6 }).ball(-0.012, 0.072, 0.027, 0.0055, 0.0055, 0.0055, 6).ball(0.012, 0.072, 0.027, 0.0055, 0.0055, 0.0055, 6);
      shape.set("#8a5a3a", { r: 0.7 }).rbox(0, 0.052, 0.026, 0.022, 0.008, 0.006, 0.002);
      break;
    case "tangerineDdeok":
      shape.ball(0, 0.034, 0, 0.052, 0.035, 0.05, 14);
      shape.set("#f79a34", { r: 0.62 }).ball(0, 0.066, 0, 0.028, 0.016, 0.028, 12);
      shape.set("#fde8c8", { r: 0.7 }).ball(0.016, 0.08, 0.012, 0.012, 0.006, 0.01, 8);
      shape.set("#3d8a4e", { r: 0.75 }).ball(-0.016, 0.086, 0, 0.015, 0.004, 0.008, 8);
      break;
    case "heartSand":
      shape.cyl(-0.021, 0.026, 0.004, 0.027, 0.027, 0.03, 14).cyl(0.021, 0.026, 0.004, 0.027, 0.027, 0.03, 14)
        .rbox(0, 0.026, -0.02, 0.052, 0.03, 0.052, 0.006, Math.PI / 4);
      shape.set("#fff4dc", { r: 0.7 }).cyl(-0.021, 0.045, 0.004, 0.025, 0.025, 0.008, 14).cyl(0.021, 0.045, 0.004, 0.025, 0.025, 0.008, 14)
        .rbox(0, 0.045, -0.02, 0.048, 0.008, 0.048, 0.006, Math.PI / 4);
      shape.set(color, { r: 0.62 }).cyl(-0.021, 0.058, 0.004, 0.027, 0.027, 0.02, 14).cyl(0.021, 0.058, 0.004, 0.027, 0.027, 0.02, 14)
        .rbox(0, 0.058, -0.02, 0.052, 0.02, 0.052, 0.006, Math.PI / 4);
      break;
    case "peanutCookie":
      shape.cyl(0, 0.022, 0, 0.054, 0.056, 0.034, 16);
      shape.set("#f1d28a", { r: 0.7 });
      for (let index = 0; index < 5; index++) {
        const angle = index * Math.PI * 0.4;
        shape.ball(Math.cos(angle) * 0.028, 0.042, Math.sin(angle) * 0.028, 0.01, 0.008, 0.014, 8);
      }
      shape.ball(0, 0.042, 0, 0.01, 0.008, 0.014, 8);
      break;
    case "carrotCake":
      shape.rbox(0, 0.032, 0, 0.115, 0.05, 0.075, 0.012);
      shape.set("#fff6e8", { r: 0.6 }).rbox(0, 0.068, 0, 0.12, 0.024, 0.08, 0.012);
      shape.set("#f2a03a", { r: 0.6 }).ball(0.032, 0.083, 0.012, 0.014, 0.008, 0.008, 8);
      shape.set("#4c9a58", { r: 0.7 }).ball(0.046, 0.085, 0.012, 0.007, 0.005, 0.005, 6);
      break;
    case "eomukCroquette":
      shape.ball(0, 0.04, 0, 0.06, 0.038, 0.044, 14);
      shape.set("#8d4e22", { r: 0.9 });
      for (let index = 0; index < 6; index++) {
        const angle = index * Math.PI / 3;
        shape.ball(Math.cos(angle) * 0.038, 0.064 + (index % 2) * 0.004, Math.sin(angle) * 0.026, 0.012, 0.007, 0.01, 7);
      }
      shape.set("#fff0d4", { r: 0.7 }).rbox(0.006, 0.073, 0.004, 0.055, 0.008, 0.016, 0.004, 0.5);
      shape.set("#3f8b5a", { r: 0.75 }).ball(-0.035, 0.077, 0.006, 0.009, 0.005, 0.006, 6);
      break;
    case "eomukSet":
      shape.rbox(0, 0.03, 0, 0.17, 0.06, 0.115, 0.012);
      shape.set("#1b6fa8", { r: 0.55 }).rbox(0, 0.062, 0, 0.175, 0.016, 0.12, 0.005);
      shape.set("#f6e6c8", { r: 0.75 });
      for (let index = 0; index < 5; index++) {
        const x = -0.064 + index * 0.032;
        shape.ball(x, 0.081, -0.02 + (index % 2) * 0.04, 0.023, 0.018, 0.025, 9);
        shape.set(["#e3a14a", "#f5deb0", "#b96a2f"][index % 3], { r: 0.78 }).ball(x, 0.1, -0.02 + (index % 2) * 0.04, 0.018, 0.012, 0.02, 8).set("#f6e6c8", { r: 0.75 });
      }
      break;
    case "gukbapKit":
      shape.cyl(0, 0.032, 0, 0.06, 0.055, 0.065, 16);
      shape.set("#d8d2c6", { r: 0.55 }).cyl(0, 0.068, 0, 0.063, 0.057, 0.018, 16);
      shape.set("#b94b37", { r: 0.55 }).cyl(0, 0.08, 0, 0.045, 0.045, 0.01, 16);
      shape.set("#7d2d22", { r: 0.8 }).ball(0.022, 0.086, 0.012, 0.012, 0.006, 0.012, 7).ball(-0.02, 0.086, -0.01, 0.01, 0.005, 0.01, 7);
      shape.set("#6c9c58", { r: 0.72 }).rbox(-0.022, 0.092, 0.022, 0.04, 0.006, 0.009, 0.002, 0.4);
      break;
    case "milmyeon":
      shape.cyl(0, 0.03, 0, 0.062, 0.06, 0.05, 16);
      shape.set("#e6eef1", { r: 0.35 }).cyl(0, 0.062, 0, 0.057, 0.057, 0.012, 16);
      shape.set("#f0cf78", { r: 0.65 });
      for (let index = 0; index < 4; index++) shape.rbox(-0.025 + index * 0.016, 0.076, (index % 2) * 0.02 - 0.01, 0.012, 0.008, 0.072, 0.003, 0.3);
      shape.set("#e46b43", { r: 0.65 }).ball(0.02, 0.083, -0.025, 0.013, 0.007, 0.012, 7);
      shape.set("#5a9d61", { r: 0.72 }).rbox(-0.024, 0.086, 0.024, 0.035, 0.006, 0.009, 0.002, -0.4);
      break;
    case "yubu":
      shape.rbox(0, 0.036, 0, 0.073, 0.07, 0.062, 0.014);
      shape.set("#e1b263", { r: 0.78 }).rbox(0, 0.067, 0, 0.062, 0.02, 0.052, 0.01);
      shape.set("#6f9a58", { r: 0.74 }).rbox(0, 0.083, 0, 0.045, 0.012, 0.018, 0.005, 0.25);
      shape.set("#2c1c12", { r: 0.8 }).ball(0.02, 0.083, 0.008, 0.007, 0.004, 0.007, 6);
      break;
    case "seedHotteok":
      shape.ball(0, 0.028, 0, 0.062, 0.03, 0.056, 16);
      shape.set("#8a5426", { r: 0.8 });
      for (let index = 0; index < 7; index++) {
        const angle = index * Math.PI * 0.28;
        shape.rbox(Math.cos(angle) * 0.033, 0.056, Math.sin(angle) * 0.03, 0.016, 0.006, 0.008, 0.002, angle);
      }
      shape.set("#f3d48b", { r: 0.75 }).ball(0, 0.06, 0, 0.012, 0.005, 0.012, 7);
      shape.set("#5b3319", { r: 0.65 }).cyl(0.018, 0.058, 0.018, 0.012, 0.008, 0.006, 10);
      break;
    case "bungeoppang":
      shape.ball(0, 0.028, 0.012, 0.065, 0.027, 0.037, 14);
      shape.rbox(-0.06, 0.03, 0.012, 0.042, 0.02, 0.045, 0.008, 0.75);
      shape.ball(0.031, 0.035, 0.032, 0.018, 0.014, 0.018, 10);
      shape.set("#3b2715", { r: 0.4 }).ball(0.048, 0.042, 0.03, 0.006, 0.006, 0.006, 6);
      shape.set("#f4dfb5", { r: 0.6 }).rbox(-0.012, 0.048, 0.018, 0.022, 0.006, 0.03, 0.005, 0.5);
      break;
    case "eomukBar":
      shape.set("#c69b62", { r: 0.75 }).bar([-0.075, 0.035, 0], [0.085, 0.048, 0], 0.006, 7);
      shape.set("#f0c67d", { r: 0.65 });
      for (let index = 0; index < 4; index++) {
        shape.rbox(-0.052 + index * 0.034, 0.048 + index * 0.003, 0, 0.026, 0.045, 0.042, 0.008, index % 2 ? 0.25 : -0.2);
      }
      shape.set("#c06a2e", { r: 0.7 }).rbox(0.05, 0.064, 0.015, 0.03, 0.02, 0.035, 0.006, 0.4);
      break;
    case "busanSand":
      shape.rbox(0, 0.03, 0, 0.14, 0.045, 0.085, 0.014);
      shape.set("#fff4d8", { r: 0.66 }).rbox(0, 0.057, 0, 0.146, 0.022, 0.09, 0.012);
      shape.set("#1f77c9", { r: 0.65 }).rbox(0, 0.03, 0, 0.05, 0.049, 0.089, 0.012);
      shape.set("#ffd36a", { r: 0.62 }).ball(0.05, 0.07, 0.012, 0.012, 0.006, 0.012, 7);
      break;
    case "busanGiftBox":
      shape.rbox(0, 0.048, 0, 0.15, 0.094, 0.12, 0.014);
      shape.set("#f6f1e3", { r: 0.6 }).box(0, 0.096, 0, 0.028, 0.006, 0.123).box(0, 0.096, 0, 0.153, 0.006, 0.026);
      shape.set("#f5c75a", { r: 0.55 }).ball(-0.025, 0.109, 0, 0.028, 0.016, 0.018, 9).ball(0.025, 0.109, 0, 0.028, 0.016, 0.018, 9);
      shape.set("#1a5f98", { r: 0.7 }).ball(0, 0.108, 0, 0.01, 0.012, 0.012, 7);
      break;
    case "gamjaBbang":
      shape.ball(0, 0.045, 0, 0.068, 0.045, 0.052, 14);
      shape.set("#9a6a2c", { r: 0.86 });
      for (let index = 0; index < 5; index++) shape.ball(-0.04 + index * 0.02, 0.086 - (index % 2) * 0.006, (index % 3 - 1) * 0.018, 0.008, 0.005, 0.008, 6);
      shape.set("#f7e3ae", { r: 0.7 }).rbox(0, 0.088, 0, 0.05, 0.006, 0.014, 0.004, 0.5).rbox(0, 0.088, 0, 0.05, 0.006, 0.014, 0.004, -0.5);
      shape.set("#e8b64c", { r: 0.7 }).ball(0.03, 0.058, 0.03, 0.02, 0.012, 0.016, 8);
      break;
    case "riceBread":
      shape.rbox(0, 0.036, 0, 0.155, 0.066, 0.105, 0.03);
      shape.set("#fffaf0", { r: 0.76 }).rbox(0, 0.074, 0, 0.14, 0.03, 0.09, 0.02);
      shape.set("#4b9fd2", { r: 0.6 }).rbox(0, 0.092, 0.01, 0.1, 0.008, 0.026, 0.004, 0.3);
      shape.set("#2f7fb8", { r: 0.6 }).ball(0.04, 0.096, -0.022, 0.014, 0.006, 0.012, 7);
      break;
    case "dakgalbiKit":
      shape.rbox(0, 0.036, 0, 0.19, 0.07, 0.14, 0.03);
      shape.set("#eef5f8", { r: 0.15, e: 0.12 }).rbox(0, 0.078, 0, 0.175, 0.026, 0.125, 0.015);
      shape.set("#c94a2e", { r: 0.6 }).rbox(-0.015, 0.094, -0.01, 0.11, 0.016, 0.075, 0.01);
      shape.set("#e2693a", { r: 0.65 }).ball(-0.045, 0.104, 0.008, 0.024, 0.012, 0.022, 8).ball(-0.005, 0.104, -0.02, 0.022, 0.012, 0.02, 8);
      shape.set("#5aa04a", { r: 0.7 }).rbox(0.03, 0.107, 0.02, 0.03, 0.008, 0.01, 0.003, 0.4);
      shape.set("#fff8ea", { r: 0.7 }).rbox(0.06, 0.096, 0.02, 0.05, 0.014, 0.05, 0.006);
      break;
    case "makguksuKit":
      shape.cyl(0, 0.032, 0, 0.074, 0.068, 0.056, 16);
      shape.set("#d9c28a", { r: 0.65 }).cyl(0, 0.07, 0, 0.07, 0.07, 0.016, 16);
      shape.set("#8c6d3f", { r: 0.7 });
      for (let index = 0; index < 5; index++) shape.rbox(-0.032 + index * 0.016, 0.082, (index % 2 ? 0.014 : -0.012), 0.012, 0.008, 0.075, 0.003, 0.25);
      shape.set("#c94a2e", { r: 0.6 }).rbox(0.036, 0.092, -0.03, 0.04, 0.014, 0.03, 0.006, 0.4);
      shape.set("#5a9d61", { r: 0.72 }).ball(-0.04, 0.088, 0.03, 0.014, 0.006, 0.012, 7);
      break;
    case "dakgalbiRiceball":
      shape.set("#fbf6e8", { r: 0.7 }).cyl(0, 0.045, 0, 0.062, 0.055, 0.07, 3, Math.PI / 6);
      shape.set("#1f2a22", { r: 0.8 }).rbox(0, 0.035, 0.04, 0.055, 0.06, 0.02, 0.008);
      shape.set("#c94a2e", { r: 0.62 }).ball(0, 0.088, 0, 0.034, 0.014, 0.03, 9);
      shape.set("#f0a23c", { r: 0.65 }).ball(0.018, 0.098, 0.01, 0.014, 0.008, 0.014, 7);
      shape.set("#5a9d61", { r: 0.72 }).rbox(-0.016, 0.1, -0.01, 0.02, 0.006, 0.008, 0.002, 0.3);
      break;
    case "jatGift":
      shape.rbox(0, 0.05, 0, 0.17, 0.1, 0.13, 0.016);
      shape.set("#2f6b4a", { r: 0.62 }).box(0, 0.102, 0, 0.03, 0.008, 0.133).box(0, 0.102, 0, 0.173, 0.008, 0.03);
      shape.set("#f4e6c0", { r: 0.7 }).rbox(0.04, 0.052, 0.066, 0.07, 0.045, 0.01, 0.004);
      shape.set("#d9a24c", { r: 0.7 }).ball(-0.03, 0.116, 0, 0.026, 0.016, 0.018, 9).ball(0.03, 0.116, 0, 0.026, 0.016, 0.018, 9);
      shape.set("#7a5a2c", { r: 0.75 }).ball(0, 0.132, 0, 0.028, 0.03, 0.028, 9);
      shape.set("#3f8a5a", { r: 0.7 }).ball(0, 0.16, 0, 0.014, 0.012, 0.014, 7);
      break;
    case "jatGangjeong":
      shape.rbox(0, 0.036, 0, 0.12, 0.06, 0.095, 0.016);
      shape.set("#e8c176", { r: 0.7 });
      for (let index = 0; index < 6; index++) shape.ball(-0.04 + (index % 3) * 0.04, 0.068, index < 3 ? -0.02 : 0.022, 0.014, 0.01, 0.014, 6);
      shape.set("#f7e7bd", { r: 0.72 });
      for (let index = 0; index < 4; index++) shape.rbox(-0.03 + index * 0.022, 0.07, (index % 2 ? 0.008 : -0.006), 0.016, 0.01, 0.016, 0.004, 0.5);
      shape.set("#c9964f", { r: 0.75 }).ball(0.03, 0.074, 0.022, 0.014, 0.009, 0.014, 7);
      break;
    case "friedMandoo":
      shape.ball(0, 0.045, 0, 0.066, 0.046, 0.055, 14);
      shape.ball(0, 0.082, -0.02, 0.05, 0.03, 0.04, 12);
      shape.set("#b97a2e", { r: 0.82 });
      for (let index = 0; index < 5; index++) shape.ball(-0.032 + index * 0.016, 0.1 - Math.abs(index - 2) * 0.004, -0.03, 0.009, 0.008, 0.009, 6);
      shape.set("#e8b860", { r: 0.7 }).ball(0.03, 0.07, 0.03, 0.018, 0.012, 0.016, 8);
      shape.set("#f7dd9a", { r: 0.72 }).rbox(-0.02, 0.05, 0.04, 0.03, 0.008, 0.02, 0.004, 0.3);
      break;
  }
  return shape.build();
}

function z4() {
  if (E1) return E1;
  g2.environment = xn.fromScene(new T9(), 0.04).texture;
  g2.environmentIntensity = 0.42;
  E1 = { b: {}, crowd: new oe(70, g2) };
  for (let i of l4) E1.b[i] = new R1(productGeometry(i), i === "soboro" || i === "chive" ? 260 : 170, g2);
  E1.tray = new R1(new A0().set("#8a5a30", { r: 0.6 }).rbox(0, 0, 0, 0.62, 0.035, 0.46, 0.015).set("#a8713e", { r: 0.6 }).box(0, 0.03, 0.22, 0.62, 0.04, 0.025).box(0, 0.03, -0.22, 0.62, 0.04, 0.025).box(0.3, 0.03, 0, 0.025, 0.04, 0.44).box(-0.3, 0.03, 0, 0.025, 0.04, 0.44).build(), 30, g2);
  E1.cash = new R1(new A0().set("#6fae5c", { r: 0.7 }).rbox(0, 0.02, 0, 0.3, 0.04, 0.15, 0.008).set("#f2efe0", { r: 0.7 }).box(0, 0.042, 0, 0.06, 0.004, 0.152).build(), 400, g2);
  E1.coin = new R1(new A0().set("#ffc93c", { r: 0.3, me: 0.7 }).cyl(0, 0, 0, 0.09, 0.09, 0.03, 14).build(), 80, g2);
  let n = new A0().set("#fff", { r: 0.6, e: 0.75, pt: 1 }), e = 0.035;
  n.box(0, 0, 0.5 - e / 2, 1, 0.012, e).box(0, 0, -0.5 + e / 2, 1, 0.012, e).box(0.5 - e / 2, 0, 0, e, 0.012, 1).box(-0.5 + e / 2, 0, 0, e, 0.012, 1);
  E1.pad = new R1(n.build(), 40, g2, { cast: !1 });
  let t = N1({ transparent: !0, opacity: 0.42, depthWrite: !1, defines: { STANDARD: "", IPAINT: "" } }, { key: "fill", vd: "attribute vec3 iCol;varying vec3 vC;", v: "vC=iCol;", fd: "varying vec3 vC;", color: "diffuseColor.rgb=vC;", emis: "totalEmissiveRadiance+=vC*.45;" }),
    s = new a3(1, 1).rotateX(-Math.PI / 2);
  E1.fill = new R1(s, 40, g2, { cast: !1, mat: t });
  s.setAttribute("iCol", new o3(new Float32Array(120).fill(1), 3));
  E1.fill.c = s.attributes.iCol;
  E1.puff = new R1(new A0().set("#fff8ec", { r: 1, e: 0.35 }).ball(0, 0, 0, 0.12, 0.12, 0.12, 8).build(), 90, g2, { cast: !1 });
  return E1;
}

var Z3 = () => [...Object.values(E1.b), E1.crowd, E1.tray, E1.cash, E1.coin, E1.pad, E1.fill, E1.puff], li;
function km() {
  if (li) return li;
  I1(61);
  let [n, e] = w2(1024, 1024);
  for (let t = 0; t < 8; t++) {
    let s = -x0(0, 400);
    for (; s < 1024; ) {
      let i = x0(300, 520), r = x0(0.95, 1.05);
      e.fillStyle = `rgb(${190 * r},${140 * r},${92 * r})`;
      e.fillRect(s, t * 128, i, 128);
      e.globalAlpha = 0.13;
      for (let o = 0; o < 26; o++) {
        e.strokeStyle = M1(["#5a3216", "#e8b684"]);
        e.lineWidth = x0(0.6, 2.4);
        let a = t * 128 + $0() * 128;
        e.beginPath();
        e.moveTo(s, a);
        e.bezierCurveTo(s + i * 0.3, a + x0(-7, 7), s + i * 0.6, a + x0(-7, 7), s + i, a);
        e.stroke();
      }
      e.globalAlpha = 1;
      e.fillStyle = "rgba(50,26,10,.6)";
      e.fillRect(s, t * 128, 2.5, 128);
      s += i;
    }
    e.fillStyle = "rgba(50,26,10,.6)";
    e.fillRect(0, t * 128, 1024, 2.5);
  }
  return (li = O3(n));
}

var o5 = class {
    constructor(e, t, s = {}) {
      z4();
      this.w = e;
      this.d = t;
      this.ob = [];
      this.g = new b2();
      g2.add(this.g);
      this.cs = 0.5;
      this.o = s;
      let i = new O0(new a3(e, t).rotateX(-Math.PI / 2), N1({ map: km(), roughness: 0.42 }, { key: "floor" })),
        r = i.geometry.attributes.uv;
      for (let h = 0; h < 4; h++) r.setXY(h, (r.getX(h) * e) / 3.6, (r.getY(h) * t) / 3.6);
      i.receiveShadow = !0;
      this.g.add(i);
      let o = (this.G = new A0()), a = s.h || 3.2, f = s.wall || "#f1e4c9", p = e / 2, c = t / 2;
      o.set("#54381f", { r: 0.9 }).box(0, -0.16, 0, e + 0.7, 0.3, t + 0.7);
      let l = (h, u, d, x) => {
        o.at(y1(h, 0, u, x));
        o.set(f, { r: 0.9 }).box(0, a / 2, -0.12, d, a, 0.24);
        o.set("#7d4f2a", { r: 0.6 }).box(0, 0.55, 0.02, d, 1.1, 0.06);
        for (let g = 0; g < d / 1.1; g++) o.set("#8f5d34", { r: 0.55 }).rbox(-d / 2 + 0.55 + g * 1.1, 0.56, 0.06, 0.9, 0.8, 0.03, 0.01);
        o.set("#5e3a1d", { r: 0.5 }).box(0, 1.13, 0.05, d, 0.08, 0.13).box(0, a, -0.1, d + 0.1, 0.12, 0.36).box(0, 0.07, 0.07, d, 0.14, 0.05);
        o.at(null);
      };
      l(0, -c, e, 0);
      l(-p, 0, t, Math.PI / 2);
      l(p, 0, t, -Math.PI / 2);
    }
    sign(e, t, s, i, r, o, a = 0, f = 0) {
      let p = new O0(new a3(t, s), N1({ map: e, roughness: 0.6, transparent: !!f }, { key: "isign", emis: "totalEmissiveRadiance+=diffuseColor.rgb*.28;" }));
      p.position.set(i, r, o);
      p.rotation.y = a;
      p.receiveShadow = !0;
      this.g.add(p);
      return p;
    }
    block(e, t, s, i) {
      let r = { x0: e - s / 2, x1: e + s / 2, z0: t - i / 2, z1: t + i / 2 };
      this.ob.push(r);
      this.grid = null;
      return r;
    }
    unblock(e) {
      this.ob = this.ob.filter(t => t !== e);
      this.grid = null;
    }
    done() {
      this.sm = this.G.mesh(q1);
      this.g.add(this.sm);
      return this;
    }
    dispose() {
      g2.remove(this.g);
      this.g.traverse(e => { e.geometry && e.geometry.dispose(); });
      for (let e of Z3()) { e.begin(); e.end(); }
    }
    mk() {
      let e = this.cs, t = (this.nx = Math.ceil(this.w / e)), s = (this.nz = Math.ceil(this.d / e)),
        i = (this.grid = new Uint8Array(t * s)), r = 0.3;
      for (let o = 0; o < s; o++)
        for (let a = 0; a < t; a++) {
          let f = -this.w / 2 + (a + 0.5) * e, p = -this.d / 2 + (o + 0.5) * e;
          (a < 1 || o < 1 || a > t - 2) && (i[o * t + a] = 1);
          for (let c of this.ob) f > c.x0 - r && f < c.x1 + r && p > c.z0 - r && p < c.z1 + r && (i[o * t + a] = 1);
        }
    }
    path(e, t, s, i) {
      this.grid || this.mk();
      let r = this.cs, o = this.nx, a = this.nz, f = this.grid,
        p = (A, I) => [Math.max(0, Math.min(o - 1, Math.floor((A + this.w / 2) / r))), Math.max(0, Math.min(a - 1, Math.floor((I + this.d / 2) / r)))],
        c = A => {
          if (!f[A[1] * o + A[0]]) return A;
          for (let I = 1; I < 6; I++)
            for (let b = -I; b <= I; b++)
              for (let M = -I; M <= I; M++) {
                let R = A[0] + M, U = A[1] + b;
                if (R >= 0 && U >= 0 && R < o && U < a && !f[U * o + R]) return [R, U];
              }
          return A;
        },
        l = c(p(e, t)), h = c(p(s, i)), u = l[1] * o + l[0], d = h[1] * o + h[0];
      if (u === d) return [[s, i]];
      let x = new Float32Array(o * a).fill(1e9), g = new Int32Array(o * a).fill(-1), m = [u], _ = new Float32Array(o * a);
      x[u] = 0;
      let y = A => Math.hypot((A % o) - h[0], Math.floor(A / o) - h[1]);
      for (; m.length; ) {
        let A = 0;
        for (let R = 1; R < m.length; R++) _[m[R]] < _[m[A]] && (A = R);
        let I = m[A];
        if (((m[A] = m[m.length - 1]), m.pop(), I === d)) break;
        let b = I % o, M = (I / o) | 0;
        for (let R = -1; R < 2; R++)
          for (let U = -1; U < 2; U++) {
            if (!U && !R) continue;
            let F = b + U, V = M + R;
            if (F < 0 || V < 0 || F >= o || V >= a) continue;
            let W = V * o + F;
            if (f[W] || (U && R && (f[M * o + F] || f[V * o + b]))) continue;
            let G = x[I] + (U && R ? 1.414 : 1);
            G < x[W] - 1e-4 && ((x[W] = G), (g[W] = I), (_[W] = G + y(W)), m.includes(W) || m.push(W));
          }
      }
      if (g[d] < 0) return [[s, i]];
      let v = [], E = d;
      for (; E !== u && E >= 0; ) {
        v.push([-this.w / 2 + ((E % o) + 0.5) * r, -this.d / 2 + (Math.floor(E / o) + 0.5) * r]);
        E = g[E];
      }
      v.reverse();
      let T = [];
      for (let A = 0; A < v.length; A++) {
        let I = v[A - 1], b = v[A], M = v[A + 1];
        (I && M && Math.abs((b[0] - I[0]) * (M[1] - b[1]) - (b[1] - I[1]) * (M[0] - b[0])) < 1e-6) || T.push(b);
      }
      T.push([s, i]);
      return T;
    }
    clip(e, t) {
      let s = this.w / 2 - t - 0.1, i = this.d / 2 - t;
      e.x = Math.max(-s, Math.min(s, e.x));
      e.z = Math.max(-i, Math.min(i, e.z));
      for (let r of this.ob) {
        let o = Math.max(r.x0, Math.min(r.x1, e.x)), a = Math.max(r.z0, Math.min(r.z1, e.z)),
          f = e.x - o, p = e.z - a, c = Math.hypot(f, p);
        if (c < 1e-6) {
          let l = [e.x - r.x0, r.x1 - e.x, e.z - r.z0, r.z1 - e.z], h = l.indexOf(Math.min(...l));
          h === 0 ? (e.x = r.x0 - t) : h === 1 ? (e.x = r.x1 + t) : h === 2 ? (e.z = r.z0 - t) : (e.z = r.z1 + t);
        } else if (c < t) {
          e.x = o + (f / c) * t;
          e.z = a + (p / c) * t;
        }
      }
    }
  },
  Om = 2.25,
  k4 = n => (n === "siru" || n === "gift" ? 1.75 : n === "roll" ? 1.8 : Om),
  E9 = n => S1[n].h * k4(n);

function A9(n, e, t, s, i = 2.5, r = 1.3) {
  if (s === "siru" || s === "roll") {
    n.set("#f4f1ea", { r: 0.35, me: 0.1 }).rbox(e, 0.4, t, i, 0.8, r, 0.05);
    n.set("#c9a45a", { r: 0.3, me: 0.8 }).box(e, 0.06, t + r / 2 + 0.005, i - 0.1, 0.06, 0.01).box(e, 0.74, t + r / 2 + 0.005, i - 0.1, 0.04, 0.01);
    n.set("#dfeaf0", { r: 0.08, me: 0.3 }).rbox(e, 0.84, t, i - 0.06, 0.05, r - 0.06, 0.02);
    n.set("#c9a45a", { r: 0.3, me: 0.8 });
    for (let a of [-1, 1]) for (let f of [-1, 1]) n.box(e + a * (i / 2 - 0.05), 1.12, t + f * (r / 2 - 0.05), 0.03, 0.6, 0.03);
    n.box(e, 1.43, t + r / 2 - 0.05, i - 0.08, 0.03, 0.03).box(e, 1.43, t - r / 2 + 0.05, i - 0.08, 0.03, 0.03).box(e - i / 2 + 0.05, 1.43, t, 0.03, 0.03, r - 0.1).box(e + i / 2 - 0.05, 1.43, t, 0.03, 0.03, r - 0.1);
    n.set("#fff1cc", { e: 1, r: 0.5 }).box(e, 1.4, t - r / 2 + 0.09, i - 0.2, 0.02, 0.03);
  } else {
    n.set("#8a5a32", { r: 0.65 }).rbox(e, 0.78, t, i, 0.1, r, 0.03);
    n.set("#6d4423", { r: 0.7 });
    for (let a of [-1, 1]) for (let f of [-1, 1]) n.rbox(e + a * (i / 2 - 0.12), 0.38, t + f * (r / 2 - 0.12), 0.12, 0.76, 0.12, 0.02);
    n.set("#a8713e", { r: 0.7 }).rbox(e, 0.28, t, i - 0.2, 0.06, r - 0.2, 0.02);
    I1(Math.round(e * 31 + t * 17) + 500);
    n.set("#c99a5e", { r: 0.9 });
    for (let a of [-0.7, 0, 0.7]) n.rbox(e + a, 0.46, t, 0.58, 0.3, 0.8, 0.05);
    n.set("#d9b27a", { r: 0.9 }).box(e, 0.855, t, i - 0.16, 0.05, r - 0.16);
    n.set("#b98a50", { r: 0.8 }).box(e, 0.89, t + r / 2 - 0.08, i - 0.12, 0.1, 0.04).box(e, 0.89, t - r / 2 + 0.08, i - 0.12, 0.1, 0.04).box(e + i / 2 - 0.08, 0.89, t, 0.04, 0.1, r - 0.14).box(e - i / 2 + 0.08, 0.89, t, 0.04, 0.1, r - 0.14);
  }
  n.set("#6d4423", { r: 0.6 }).cyl(e + i / 2 - 0.22, 1.2, t - r / 2 + 0.1, 0.018, 0.018, 0.75, 6);
  n.set("#fff6e2", { r: 0.8 }).rbox(e + i / 2 - 0.22, 1.62, t - r / 2 + 0.1, 0.4, 0.28, 0.03, 0.01);
}

var l5 = (n, e, t, s) => {
    let i = s === "siru",
      r = i || s === "gift" ? 4 : 5,
      o = i || s === "baguette" || s === "roll" || s === "yaki" || s === "olive" || s === "gift" || s === "lake" ? 2 : 3,
      a = r * o, f = Math.floor(t / a), p = t % a, c = i ? 0.54 : 0.44, l = i ? 0.56 : o === 2 ? 0.52 : 0.36;
    return [n + ((p % r) - (r - 1) / 2) * c + (f % 2 ? 0.08 : 0), 0.885 + f * E9(s) * 0.86, e + (Math.floor(p / r) - (o - 1) / 2) * l, f];
  },
  J3 = { soboro: 24, chive: 24, echo: 18, baguette: 16, roll: 12, siru: 8, yaki: 20, olive: 20, matcha: 24, melon: 24, gift: 16, noodle: 24, honam: 24, cherry: 24, lake: 20 };

const stockLimit = key => J3[key] ?? 24;

function j3(n, e, t, s = 1) {
  n.set("#d8c9ae", { r: 0.8 }).cyl(e, 0.3 * s, t, 0.2 * s, 0.28 * s, 0.6 * s, 14);
  I1(Math.round(e * 13 + t * 7) + 99);
  for (let i = 0; i < 16; i++) {
    let r = i * 2.4, o = x0(0.12, 0.42) * s;
    n.set(M1(["#3f7d3a", "#569a48", "#2f6a35"]), { r: 0.8 }).ball(e + Math.cos(r) * o, (0.8 + $0() * 0.7) * s, t + Math.sin(r) * o, 0.16 * s, 0.22 * s, 0.16 * s, 6);
  }
}

function Ha(n, e, t, s) {
  n.set("#3a2a1c", { r: 0.5 }).cyl(e, t + 0.8, s, 0.012, 0.012, 1.4, 5);
  n.set("#b0352a", { r: 0.4, me: 0.2 }).cyl(e, t + 0.1, s, 0.3, 0.09, 0.22, 18, 0, 0, !0);
  n.set("#ffe3a6", { e: 1, r: 0.4 }).ball(e, t + 0.02, s, 0.1, 0.1, 0.1, 10);
}

function C9(n, e, t, s = 0, i = 2.2) {
  n.at(y1(e, 0, t, s));
  n.set("#7d4f2a", { r: 0.6 }).rbox(0, 0.48, 0, i, 0.96, 0.75, 0.04);
  n.set("#f2ead9", { r: 0.3 }).rbox(0, 0.99, 0, i + 0.1, 0.06, 0.85, 0.02);
  for (let r = 0; r < 4; r++) n.set("#94613a", { r: 0.6 }).rbox(-i / 2 + i / 8 + (r * i) / 4, 0.5, 0.385, i / 4 - 0.08, 0.74, 0.03, 0.01);
  n.set("#25282c", { r: 0.4 }).rbox(0.45, 1.22, -0.05, 0.5, 0.34, 0.04, 0.02).cyl(0.45, 1.05, -0.05, 0.03, 0.05, 0.1, 8).rbox(0.45, 1.03, 0.22, 0.34, 0.03, 0.2, 0.01);
  n.set("#8fd0ff", { e: 0.7, r: 0.3 }).box(0.45, 1.22, -0.026, 0.44, 0.28, 0.005);
  n.set("#f4ead2", { r: 0.9 }).rbox(-0.6, 1.17, 0, 0.22, 0.3, 0.14, 0.01);
  n.at(null);
}

function Bm(n = 4) {
  let e = new A0(), t = 1.45, s = 20,
    i = (o, a, f, p, c = 5) =>
      Array.from({ length: s }, (l, h) => {
        let u = (h / s) * 6.2832 + 0.157, d = Math.cos(u), x = Math.sin(u);
        return [Math.sign(d) * Math.abs(d) ** (2 / c) * a, f + (p - f) * (Math.sign(x) * Math.abs(x) ** (2 / c) * 0.5 + 0.5), o];
      }),
    r = 17;
  for (let o = 0; o < n; o++) {
    let a = -o * (r + 0.5),
      f = (p, c) => {
        let l = Math.sin(((c + 0.5) / s) * 6.2832 + 0.157);
        e.set(l < -0.72 ? "#5a6570" : l < -0.2 ? "#1d4f9c" : "#f4f6f8", { r: 0.3, me: 0.2 });
      };
    o === 0
      ? e.loft([i(a - r / 2, t, 0.3, 3.7), i(a + 2, t, 0.3, 3.7), i(a + 5, t * 0.97, 0.3, 3.45), i(a + 7.4, t * 0.84, 0.32, 2.7, 4), i(a + 8.8, t * 0.6, 0.4, 1.85, 3.2), i(a + 9.5, t * 0.3, 0.55, 1.3, 2.6)], f)
      : e.loft([i(a - r / 2, t, 0.3, 3.7), i(a + r / 2, t, 0.3, 3.7)], f);
    e.set("#10161d", { r: 0.1, me: 0.5 });
    for (let p of [-1, 1]) {
      for (let c = 0; c < 8; c++) e.box(p * (t - 0.015), 2.35, a - 7.2 + c * 1.62, 0.06, 0.72, 1.25);
      e.set("#c8352c", { r: 0.4 }).box(p * (t + 0.002), 1.5, a - (o ? 0 : 2.6), 0.03, 0.09, o ? r : r - 6);
      e.set("#10161d", { r: 0.1, me: 0.5 });
    }
    o === 0 && (e.rbox(0, 2.75, a + 6.1, 1.9, 0.75, 1.9, 0.3), e.set("#fff6da", { e: 1, r: 0.2 }).ball(0.55, 1.15, a + 8.75, 0.13, 0.1, 0.1, 8).ball(-0.55, 1.15, a + 8.75, 0.13, 0.1, 0.1, 8));
  }
  return e.build();
}

function R9(n) {
  let e = n.G, t = -n.d / 2;
  e.set("#a9a69f", { r: 0.9 }).box(0, -0.12, t - 1.4, 70, 0.24, 2.2);
  e.set("#e8c22e", { r: 0.8 }).box(0, 0.012, t - 2.1, 70, 0.02, 0.28);
  e.set("#54524e", { r: 1 }).box(0, -0.7, t - 6.5, 70, 0.2, 8.4);
  e.set("#8c8f92", { r: 0.35, me: 0.8 });
  for (let i of [-4.2, -5.8]) e.box(0, -0.52, t + i, 70, 0.14, 0.09);
  e.set("#6d6a64", { r: 1 });
  for (let i = 0; i < 60; i++) e.box(-34 + i * 1.16, -0.6, t - 5, 0.3, 0.08, 2.6);
  e.set("#a9a69f", { r: 0.9 }).box(0, -0.12, t - 9.8, 70, 0.24, 4.4);
  e.set("#e2e6e9", { r: 0.5, me: 0.3 });
  for (let i = -3; i <= 3; i++) e.cyl(i * 8, 1.4, t - 9.6, 0.14, 0.14, 3, 10);
  let s = new O0(Bm(), k3);
  s.castShadow = !0;
  s.position.set(-90, -0.45, t - 5);
  s.rotation.y = Math.PI / 2;
  n.g.add(s);
  n.train = s;
  n.tr = { s: 0, on: 0 };
}

function I9(n, e) {
  let t = n.tr;
  if (!t || !t.on) return;
  t.s += e;
  let s = t.s, i = o => 1 - (1 - o) ** 3, r;
  if (s < 4) r = -80 + 106 * i(s / 4);
  else if (s < t.hold + 4) r = 26;
  else {
    let o = (s - t.hold - 4) / 5;
    r = 26 + 95 * o * o;
    o > 1 && ((t.on = 0), (r = -90));
  }
  n.train.position.x = r;
}

var P9 = (n, e = 8) => { n.tr.on = 1; n.tr.s = 0; n.tr.hold = e; },
  ue = class {
    constructor(e, t, s, i, r = 2.2) {
      this.r = e; this.x = t; this.z = s; this.L = i; this.v = r * x0(0.9, 1.12);
      this.p = null; this.ry = Math.PI; this.ph = Math.random() * 6; this.m = 0; this.c = []; this.t = 0;
    }
    go(e, t) {
      this.p = this.r.path(this.x, this.z, e, t);
      this.i = 0; this.gx = e; this.gz = t;
      return this;
    }
    face(e, t) { this.fx = e; this.fz = t; }
    step(e, t = 1) {
      let s = 0;
      if (this.p) {
        let i = this.p[this.i], r = i[0] - this.x, o = i[1] - this.z, a = Math.hypot(r, o), f = this.v * t * e;
        if (a <= f + 0.04) {
          this.x = i[0]; this.z = i[1];
          ++this.i >= this.p.length && (this.p = null);
          s = 1;
        } else {
          this.x += (r / a) * f;
          this.z += (o / a) * f;
          let p = Math.atan2(r, o);
          this.ry += Math.atan2(Math.sin(p - this.ry), Math.cos(p - this.ry)) * Math.min(1, e * 11);
          s = 1;
        }
      } else if (this.fx !== void 0) {
        let i = Math.atan2(this.fx - this.x, this.fz - this.z);
        this.ry += Math.atan2(Math.sin(i - this.ry), Math.cos(i - this.ry)) * Math.min(1, e * 8);
      }
      this.m += (s - this.m) * Math.min(1, e * 9);
      this.ph += this.v * t * e * 2.7 * s;
      return !this.p;
    }
    draw(e = 0, t = 0, s = {}) {
      E1.crowd.put(this.x, 0, this.z, this.ry, this.L, { ph: this.ph, am: this.m * Math.min(1.1, 0.34 * this.v), ca: e, fl: t, ...s });
    }
  };

function c5(n, e, t, s, i = 0, r = 0, o = 1.02, a = !0) {
  let f = Math.sin(t), p = Math.cos(t), c = n + f * 0.5, l = e + p * 0.5;
  a && E1.tray.put(c, o, l, t, 1, 0, Math.sin(r * 9) * i * 0.16);
  let h = o + 0.03, u = 0;
  for (let d = 0; d < s.length; d++) {
    let x = s[d], g = x === "siru" || x === "roll" || x === "baguette" || x === "gift", m = d % 4, _ = Math.floor(d / 4);
    m === 0 && d && ((h += u * 0.82), (u = 0));
    u = Math.max(u, E9(x));
    let y = ((m % 2) - 0.5) * 0.3, v = (Math.floor(m / 2) - 0.5) * 0.24, E = Math.sin(r * 8 + _ * 0.5) * i * 0.085 * (_ + 1), T = y + E;
    E1.b[x].put(c + p * T + f * v, h, l - f * T + p * v, t + d, k4(x) * (g ? 0.72 : 0.88));
  }
  return h + u;
}

var a5 = class {
    constructor() { this.l = []; }
    add(e, t, s, i = 0.28, r, o = 0) { this.l.push({ k: e, a: t, b: s, d: i, t: -o, cb: r }); }
    tick(e) {
      this.l = this.l.filter(t => {
        if (((t.t += e), t.t < 0)) return !0;
        let s = Math.min(1, t.t / t.d), i = typeof t.b == "function" ? t.b() : t.b,
          r = t.a[0] + (i[0] - t.a[0]) * s, o = t.a[1] + (i[1] - t.a[1]) * s + Math.sin(s * Math.PI) * 0.8, a = t.a[2] + (i[2] - t.a[2]) * s;
        t.k === "coin" ? E1.coin.put(r, o, a, s * 9, 1.2, 1.2) : t.k === "cash" ? E1.cash.put(r, o, a, s * 5, 1) : E1.b[t.k].put(r, o, a, s * 4, k4(t.k) * 0.85);
        return s >= 1 ? (t.cb && t.cb(), !1) : !0;
      });
    }
  },
  f5 = class {
    constructor() { this.l = []; }
    add(e, t, s, i = 8, r = 1) {
      for (let o = 0; o < i; o++) this.l.push({ x: e, y: t, z: s, vx: x0(-1, 1) * r, vy: x0(0.4, 1.6) * r, vz: x0(-1, 1) * r, t: 0, d: x0(0.5, 0.9) });
    }
    tick(e) {
      this.l = this.l.filter(t => {
        t.t += e;
        let s = t.t / t.d;
        if (s > 1) return !1;
        t.x += t.vx * e; t.y += t.vy * e; t.z += t.vz * e;
        E1.puff.put(t.x, t.y, t.z, 0, (1 - s) * 1.3);
        return !0;
      });
    }
  },
  K3 = (n, e, t, s, i, r = 0, o = 0.012) => {
    E1.pad.put(n, o, e, 0, [t, 1, s], 0, 0, i);
    r > 0 && E1.fill.put(n, o + 0.006, e + s / 2 - (s * r) / 2, 0, [t - 0.08, 1, s * r - 0.02], 0, 0, i);
  },
  p5 = class {
    constructor(e, t) {
      this.x = e; this.z = t; this.vx = this.vz = 0; this.ry = 0; this.ph = 0;
      this.c = []; this.wob = 0; this.am = 0; this.sp = 4.5; this.run = 6.4; this.cx = e; this.cz = t;
    }
    move(e, t, s) {
      let i = s ? 0 : n1.x, r = s ? 0 : n1.y;
      this.ai && !s && ([i, r] = this.ai);
      let o = Math.hypot(i, r);
      o > 1 && ((i /= o), (r /= o));
      let a = n1.boost ? this.run : this.sp, f = i * a, p = -r * a,
        c = Math.min(1, e * 11), l = (f - this.vx) * c, h = (p - this.vz) * c;
      this.vx += l;
      this.vz += h;
      // Frame-rate independent acceleration rate (normalized to 60Hz equivalent)
      this.acc = e > 0.001 ? Math.hypot(l, h) / (e * 60) : 0;
      this.x += this.vx * e;
      this.z += this.vz * e;
      t.clip(this, 0.33);
      let u = Math.hypot(this.vx, this.vz);
      if (u > 0.4) {
        let x = Math.atan2(this.vx, this.vz);
        this.ry += Math.atan2(Math.sin(x - this.ry), Math.cos(x - this.ry)) * Math.min(1, e * 13);
      }
      this.ph += u * e * 2.1;
      this.am = Math.min(1.3, u * 0.2);
      let d = Math.floor(this.ph / Math.PI);
      d !== this.pb && u > 1 && ((this.pb = d), N0("step"));
      this.s = u;
    }
    draw(e, t, s = H3, i) {
      let r = this.c.length;
      E1.crowd.put(this.x, 0, this.z, this.ry, s, { ph: this.ph, am: this.am, ca: t || r ? 1 : 0, le: this.am * 0.06 });
      (t || r) && c5(this.x, this.z, this.ry, this.c, this.wob, e, i, t !== 2 || r > 0);
    }
    cam(e, t, s = {}) {
      let i = innerHeight > innerWidth, r = (s.d || 1) * (i ? 1.32 : 1),
        o = Math.max(0, t.w / 2 - (i ? 4 : 8.5)), a = Math.max(0, t.d / 2 - 4.2),
        f = Math.max(-o, Math.min(o, this.x)), p = Math.max(-a, Math.min(a, this.z)) + (s.oz || 0),
        c = s.snap ? 1 : Math.min(1, e * 5);
      this.cx += (f - this.cx) * c;
      this.cz += (p - this.cz) * c;
      f1.position.set(this.cx, 11.2 * r, this.cz + 9.8 * r);
      f1.lookAt(this.cx, 0.6, this.cz - 0.5);
      f1.fov !== 38 && ((f1.fov = 38), f1.updateProjectionMatrix());
      x4.target.position.set(0, 0, 0);
    }
  },
  D9 = () => { J0.uNight.value = 0; J0.uWet.value = 0; qn(zm); C2.blur.value = 0; };

/* ---------------- Checkout Register Queue Helpers ---------------- */
// Shoppers join a register queue (st === "q") as soon as they leave the shelves, then walk to the counter.
// Only a shopper who finished that walk (!entry.p) is actually waiting or being served at the counter.
function customerAtCounter(entry) {
  return !!entry && !entry.me && entry.st === "q" && !entry.p;
}
function registerReady(entry) {
  return !!entry && (!!entry.me || customerAtCounter(entry));
}
function registerWaiting(q) {
  let n = 0;
  for (let entry of q) if (customerAtCounter(entry)) n++;
  return n;
}
function registerAhead(q) {
  let me = q.findIndex(entry => entry.me);
  if (me < 0) return registerWaiting(q);
  let n = 0;
  for (let i = 0; i < me; i++) if (customerAtCounter(q[i])) n++;
  return n;
}
function registerNext(q) {
  let me = q.findIndex(entry => entry.me);
  for (let i = 0; i < q.length && (me < 0 || i <= me); i++) if (registerReady(q[i])) return q[i];
  return null;
}
// One step of a register queue: the player joins/leaves, the current customer (or player) is served,
// and the number of customers actually at the counter ahead of the player is returned.
function registerStep(reg, dt, join, items, onPaid, onCustomerDone) {
  let me = reg.q.findIndex(entry => entry.me);
  if (join && me < 0) reg.q.push({ me: 1 });
  if (!join && me >= 0) {
    let entry = reg.q[me];
    reg.q.splice(me, 1);
    if (reg.cur === entry) (reg.cur = null), (reg.t = 0);
  }
  if (reg.cur && reg.q.indexOf(reg.cur) < 0) reg.cur = null;
  if (!reg.cur) reg.cur = registerNext(reg.q);
  let head = reg.cur, progress = 0;
  if (head && registerReady(head)) {
    reg.t += dt;
    let duration = head.me ? 0.7 + items * 0.07 : 1.5;
    progress = head.me ? Math.min(1, reg.t / duration) : 0;
    if (reg.t >= duration) {
      reg.t = 0;
      reg.cur = null;
      let index = reg.q.indexOf(head);
      index >= 0 && reg.q.splice(index, 1);
      head.me ? onPaid() : onCustomerDone(head);
    }
  }
  return { ahead: registerAhead(reg.q), progress: join ? progress : 0 };
}
/* ---------------- Bakery Interior Shopping Mode (U9) ---------------- */
var ci = S0("#ffc93c"), L9 = S0("#6fd08a"), Vm = S0("#6db4ff"),
  Gm = L4("#fbf7ee", "#2f3338", "#1d1712", "#a8261e", _1.chef, 1, 0.2),
  U9 = class {
    constructor(e) {
      this.o = e;
      this.br = e.br;
      this.B = h3[e.br];
      this.hq = !this.B.interior.station;
      this.ks = Object.keys(e.list).filter(t => Un(e.br, t));
      this.tm = e.time;
      this.list = e.list;
      this.got = { ...e.got };
      this.P = z4();
      this.fly = new a5();
      this.pf = new f5();
      this.t = 0;
      this.done = 0;
      this.fall = [];
      this.build();
      this.wait = e.wait || 0;
      this.ui();
      F4("shop");
      d4("in");
      D9();
      for (let t = 0; t < this.B.interior.crowd; t++) {
        let s = this.spawn(e.travelers?.[t]), i = M1(this.tb);
        s.x = i.x + x0(-1, 1);
        s.z = i.z + 1.15 + x0(0, 0.3);
        s.p = null;
        s.tb = i;
        s.st = "pick";
        s.t = x0(0.4, 3.5);
        s.face(i.x, i.z);
      }
      this.me.cam(0, this.r, { snap: 1, d: this.hq ? 1 : 0.86 });
    }
    build() {
      const { width: i, depth, wide: s, wall, accent, sign, subtitle, signSize, space, extraPlants } = this.B.interior;
      const t = this.hq;
      const r = (this.r = new o5(i, depth, { h: t ? 3.4 : 2.1, wall })),
        o = r.G;
      this.tb = [];
      let a = (x, g, m, _, y = 2.5) => { A9(o, x, g, m, y); r.block(x, g, y, 1.3); this.tb.push({ x, z: g, k: m, n: _, w: y, cap: _, hold: 0 }); },
        f = Math.min(6, this.o.rank ? (this.o.rank - 1) * 1.2 : 0) | 0,
        p = s ? -7.6 : -6.4,
        c = this.B.st,
        l = c.length / 2;
      if (t) {
        c.forEach(([x, g], m) => a(p + (m % l) * 3.9, m < l ? -2.5 : 1.9, x, Math.max(2, g - (x === "siru" || x === "roll" ? (f > 3 ? 1 : 0) : f * 2))));
        this.rg = [[-4.4], [-1.1], [2.2]].slice(s ? 0 : 1).map(([x], g) => ({ x: i / 2 - 1.8, z: x, q: [], t: 0, i: g }));
        this.door = [-i / 2 + 2.7, r.d / 2 - 0.3];
      } else {
        c.forEach(([g, m], _) => a(-5.2 + (_ % l) * 3.6, _ < l ? -1.7 : 2.1, g, m, 2.3));
        this.rg = [{ x: 6.4, z: -2.4, q: [], t: 0, i: 0 }];
        this.door = [-6.4, 5.5];
        this.gate = { x: 6.3, z: 3.2 };
        R9(r);
        P9(r, 9999);
        let x = this.gate;
        o.set("#dfe5ea", { r: 0.3, me: 0.4 });
        for (let g of [-1, 0, 1]) {
          o.rbox(x.x + g * 0.95, 0.5, x.z - 1.2, 0.28, 1, 1.1, 0.1);
          o.set("#1f66c4", { e: 0.8, r: 0.3 }).box(x.x + g * 0.95, 1.01, x.z - 1.2, 0.16, 0.02, 0.5);
          o.set("#dfe5ea", { r: 0.3, me: 0.4 });
        }
        o.set("#154a94", { r: 0.5 }).rbox(x.x, 2.35, x.z - 1.3, 3.2, 0.6, 0.14, 0.04);
        o.set("#8a9298", { r: 0.4, me: 0.5 }).cyl(x.x - 1.5, 1.2, x.z - 1.3, 0.05, 0.05, 2.4, 8).cyl(x.x + 1.5, 1.2, x.z - 1.3, 0.05, 0.05, 2.4, 8);
        r.sign(p1("KTX 타는 곳", { w: 1024, h: 180, size: 120, bg: "#154a94" }), 3, 0.5, x.x, 2.35, x.z - 1.22);
        r.block(x.x, x.z - 1.2, 3.1, 1);
      }
      for (let x of this.rg) { C9(o, x.x + 0.1, x.z, -Math.PI / 2, 2.1); r.block(x.x + 0.1, x.z, 0.9, 2.2); }
      let h = -r.d / 2, u = r.w / 2;
      I1(7);
      if (t) {
        for (let m of s ? [-9, -5.6, 5.2, 8.6] : [-7.8, 7.8]) {
          o.set("#6d4423", { r: 0.6 }).box(m, 1.55, h + 0.28, 2.7, 0.07, 0.5).box(m, 2.25, h + 0.28, 2.7, 0.07, 0.5);
          for (let _ = 0; _ < 14; _++)
            for (let y of [1.6, 2.3]) o.set(M1(["#c07a2c", "#d9a24e", "#b5671f", "#e6b968"]), { r: 0.6 }).ball(m - 1.2 + _ * 0.185, y + 0.07, h + 0.3 + x0(-0.08, 0.08), 0.1, 0.075, 0.11, 7);
        }
        o.set("#2a1810", { r: 0.5 }).rbox(0, 2.4, h + 0.1, 6.2, 1.35, 0.12, 0.05);
        o.set("#c9a45a", { r: 0.3, me: 0.8 }).rbox(0, 2.4, h + 0.07, 6.4, 1.55, 0.1, 0.05);
        r.sign(
          p1(sign ?? this.B.n, {
            w: 1400, h: 300, size: signSize ?? 150, fg: "#fff0cf", space: space ?? 10, y: 125,
            sub: subtitle,
            ss: 46, sy: 252, sfg: "#e8c06a"
          }),
          5.9, 1.26, 0, 2.4, h + 0.17, 0, 1
        );
        for (let m = 0; m < (s ? 6 : 5); m++) Ha(o, (s ? -9 : -7.2) + m * 3.6, 3, h + 1.5);
        for (let m of [-1, 1])
          for (let _ = 0; _ < 3; _++) {
            let y = -4.2 + _ * 4.2;
            o.set("#5e3a1d", { r: 0.5 }).box(m * (u - 0.02), 2.2, y, 0.1, 1.7, 2.3);
            o.set("#fff3d0", { e: 0.85, r: 0.3 }).box(m * (u - 0.05), 2.2, y, 0.08, 1.5, 2.1);
            o.set("#5e3a1d", { r: 0.5 }).box(m * (u - 0.09), 2.2, y, 0.06, 1.5, 0.06).box(m * (u - 0.09), 2.2, y, 0.06, 0.06, 2.1);
          }
        j3(o, -u + 0.8, h + 0.9, 1.1);
        j3(o, u - 0.9, -h - 1.3, 1.1);
        j3(o, -u + 0.8, -h - 3.1);
        const x = accent, g = -h - 1.1;
        o.set(x, { r: 0.95 }).box(this.door[0], 0.012, g, 2.6, 0.02, 1.9);
        o.set("#e8c06a", { r: 0.9 }).box(this.door[0], 0.016, g, 2.3, 0.02, 1.6).set(x, { r: 0.95 }).box(this.door[0], 0.02, g, 2.2, 0.02, 1.5);
        if (extraPlants) for (let [m, _] of [[u - 0.9, h + 0.9], [-u + 0.8, 0]]) j3(o, m, _, 1.3);
      } else {
        r.sign(p1(this.B.n, { w: 1600, h: 220, size: 150, fg: "#fff0cf", bg: "#2a1810" }), 6, 0.82, -2, 1.55, h + 0.06);
        j3(o, -7.7, -4.9);
        j3(o, 7.6, 5);
        o.set("#2a5f9e", { r: 0.9 }).box(this.door[0], 0.012, 4.9, 2.4, 0.02, 1.4);
      }
      for (let x of this.tb) {
        let g = this.B.only.includes(x.k);
        r.sign(p1(S1[x.k].n, { w: 512, h: 150, size: S1[x.k].n.length > 6 ? 70 : 88, bg: g ? "#a8261e" : "#fff6e2", fg: g ? "#fff3d6" : "#4a2412" }), 1.35, 0.4, x.x, 0.56, x.z + 0.675);
      }
      r.done();
      this.me = new p5(this.door[0], this.door[1] - 0.9);
      this.me.ry = Math.PI;
      this.me.k = 1 - p0.up.tray * 0.2;
      this.npc = [];
      this.id = 0;
      this.fr = 6;
    }
    spawn(traveler) {
      const id = this.id++;
      let e = new ue(this.r, this.door[0] + x0(-0.6, 0.6), this.door[1], traveler ? { ...traveler.look } : $e(700 + id * 3), 2.1);
      e.id = id;
      e.traveler = traveler?.name;
      e.L.fl &= ~_1.pack;
      e.st = "pick";
      e.want = 1 + (Math.random() < 0.5);
      this.npc.push(e);
      this.next(e);
      return e;
    }
    next(e) {
      let t = M1(this.tb.filter(o => o !== e.tb));
      e.tb = t;
      let s = t.z < 0 && Math.random() < 0.5 ? -1 : 1, i = t.x + x0(-1, 1), r = t.z + s * 1.08;
      e.go(i, r);
      e.face(i, t.z);
      e.st = "walk";
      e.t = x0(1, 3);
      e.nb = 1 + Math.floor(Math.random() * 3);
    }
    need(e) {
      return Math.max(0, (this.list[e] || 0) - (this.got[e] || 0) - this.me.c.filter(t => t === e).length);
    }
    ui() {
      T1.innerHTML = "";
      T1.className = "hud shop";
      this.uL = r0("div", "slip", "", T1);
      let e = r0("div", "tr", `<div class="clk"><small>${D0.course.departure} 출발까지</small><b></b></div>`, T1);
      this.uT = e.querySelector("b");
      this.uK = e.firstChild;
      r0("div", "where", `<b>${this.B.n}</b><i>${this.B.area}</i>`, T1);
      let t = r0("div", "wob", '<span>쟁반 균형</span><div class="bar"><i></i></div>', T1);
      this.uW = t.querySelector("i");
      this.uWb = t;
      this.slip();
      const tip = `진열대 옆에 서면 필요한 ${activeRegion.item}${eulReul(activeRegion.item)} 집습니다`;
      this.tip = r0("div", "tip", je ? tip : `${m4("W", "A", "S", "D")} 이동 ${m4("Shift")} 빨리 걷기 · ${tip}`, T1);
      this.tipTid = setTimeout(() => this.tip && this.tip.classList.add("out"), 9e3);
    }
    slip() {
      let e = {};
      this.me.c.forEach(a => (e[a] = (e[a] || 0) + 1));
      let t = 0, s = 0,
        i = l4
          .filter(a => this.ks.includes(a))
          .sort((a, f) => this.B.only.includes(f) - this.B.only.includes(a))
          .map(a => {
            let f = this.list[a], p = Math.min(f, (this.got[a] || 0) + (e[a] || 0));
            t += f;
            s += p;
            return `<li class="${p >= f ? "ok" : ""}"><u style="background:${S1[a].c}"></u>${S1[a].n}${this.B.only.includes(a) ? '<em class="on">한정</em>' : ""}<b>${p}/${f}</b></li>`;
          })
          .join(""),
        r = D0.course.steps.flatMap(step => step.store ? [step.store] : []),
        o = r
          .slice(r.indexOf(this.br) + 1)
          .map(a => {
            let f = h3[a].only.reduce((p, c) => p + Math.max(0, (this.list[c] || 0) - (this.got[c] || 0)), 0);
            return f ? `<span>${h3[a].s} ${f}개</span>` : "";
          })
          .join("");
      const pct = t > 0 ? Math.min(1, s / t) : 1;
      this.uL.innerHTML = `<h3>여기서 살 ${activeRegion.item}<span class="badge-mini">${s}/${t}</span></h3><div class="slip-prog"><i style="transform:scaleX(${pct})"></i></div><ul>${i || `<li>필요한 ${activeRegion.item}이 없습니다</li>`}</ul>${o ? `<div class="oth">다음 지점${o}</div>` : ""}<p>${this.me.c.length ? "쟁반에 " + this.me.c.length + "개 · <em>계산하면 구매 완료</em>" : s >= t ? "이곳의 주문을 다 채웠어요!" : `${activeRegion.item}${eulReul(activeRegion.item)} 골라 주세요`}</p>`;
      this.hv = s;
      this.tot = t;
    }
    ai() {
      let e = this.me,
        t = (i, r) => {
          (!e.ap || e.gx !== i || e.gz !== r || (e.rt = (e.rt || 0) + 1) > 45) && ((e.rt = 0), (e.ap = this.r.path(e.x, e.z, i, r)), (e.gx = i), (e.gz = r), (e.ai_i = 0));
          let o = e.ap[e.ai_i];
          o && Math.hypot(o[0] - e.x, o[1] - e.z) < 0.28 && e.ai_i < e.ap.length - 1 && (o = e.ap[++e.ai_i]);
          let a = o[0] - e.x, f = o[1] - e.z, p = Math.hypot(a, f);
          e.ai = p < 0.12 ? [0, 0] : [(a / p) * Math.min(1, p * 3), (-f / p) * Math.min(1, p * 3)];
        },
        s = this.tb.filter(i => i.n > 0 && this.need(i.k) > 0).sort((i, r) => Math.hypot(i.x - e.x, i.z - e.z) - Math.hypot(r.x - e.x, r.z - e.z))[0];
      if (s) t(s.x + (e.x > s.x ? 0.5 : -0.5), s.z + 1.02);
      else if (e.c.length) {
        let i = this.pqr || this.rg.slice().sort((r, o) => registerWaiting(r.q) - registerWaiting(o.q))[0];
        t(i.x - 2.3, i.z + 1.15);
      } else {
        let i = this.gate || this.ex;
        i ? t(i.x, i.z + (this.gate ? 0.3 : 0)) : (e.ai = [0, 0]);
      }
    }
    update(e, t) {
      this.t += e;
      let s = this.P, i = this.me;
      Z3().forEach(o => o.begin());
      this.done || (this.tm -= e);
      let r = this.wait > 0 || this.done;
      if (this.wait > 0) {
        let o = Math.ceil(this.wait);
        this.wait -= e;
        this.wait <= 0 ? (H2("입장!", "go", 700), N0("bell")) : (Math.ceil(this.wait) !== o || !this.wq) && ((this.wq = 1), H2(`<small>${this.o.rank}등으로 도착 · 줄 서는 중</small>${Math.ceil(this.wait)}`, "n", 700));
      }
      this.auto && !r && this.ai();
      i.move(e, this.r, r);
      i.wob = Math.max(0, i.wob + (i.acc || 0) * 0.03 * Math.min(1, i.c.length / 7) * i.k * (n1.boost ? 1.4 : 0.55) - e * 0.32);
      i.c.length < 3 && (i.wob = Math.min(i.wob, 0.35));
      if (i.wob > 1 && i.c.length) {
        let o = i.c.pop();
        i.wob = 0.55;
        N0("fall");
        // Fixed Korean particle (을/를)!
        F1(`${S1[o].n}${eulReul(S1[o].n)} 떨어뜨렸어요. 천천히!`, "bad");
        this.fall.push({ k: o, x: i.x + x0(-0.6, 0.6), z: i.z + x0(-0.6, 0.6), y: 1, v: 1, t: 0 });
        this.slip();
      }
      i.gt = (i.gt || 0) - e;
      for (let o of this.tb) {
        o.pop = Math.max(0, (o.pop || 0) - e * 3);
        let a = Math.min(o.n, stockLimit(o.k));
        for (let d = 0; d < a; d++) {
          let [x, g, m] = l5(o.x, o.z, d, o.k);
          s.b[o.k].put(x, g + (o.pop ? Math.sin(o.pop * 3.14) * 0.12 : 0), m, o.k === "baguette" ? 0.12 : d * 1.7 * (o.k === "siru" || o.k === "roll" ? 0 : 1), k4(o.k) * 0.92);
        }
        let f = Math.max(0, Math.abs(i.x - o.x) - o.w / 2), p = Math.max(0, Math.abs(i.z - o.z) - 0.65), c = Math.hypot(f, p), l = this.need(o.k), h = c < 0.85 && !r;
        l > 0 && K3(o.x, o.z + 1.12, o.w, 0.7, h ? L9 : ci, 0);
        if (h && l > 0 && o.n > 0 && i.gt <= 0) {
          i.gt = 0.27;
          o.n--;
          let d = l5(o.x, o.z, o.n, o.k);
          i.c.push(o.k);
          N0("grab");
          this.fly.add(o.k, [d[0], d[1], d[2]], () => [i.x + Math.sin(i.ry) * 0.5, 1.15, i.z + Math.cos(i.ry) * 0.5], 0.22);
          this.slip();
          l === 1 && (F1(`${S1[o.k].n} 완료`, "good", 900), N0("coin"));
        }
        let u = Math.hypot(i.x - o.x, i.z - o.z) < 7;
        (l > 0 || (u && c < 1)) &&
          G1.put("t" + o.x + o.z, `${this.B.only.includes(o.k) ? `<em>${this.B.s} 한정</em>` : ""}<b>${S1[o.k].n}</b>${o.n ? `<i>${o.n}개</i>` : '<i class="no">품절</i>'}${l ? `<u>${l} 더</u>` : ""}`, o.x, 1.9, o.z, "tb" + (l > 0 ? " nd" : ""));
      }
      this.fr -= e;
      if (this.fr < 0) {
        this.fr = this.hq ? x0(4.5, 8) : 12;
        let o = this.tb.filter(a => a.n < a.cap * 0.55).sort((a, f) => a.n / a.cap - f.n / f.cap)[0];
        if (o) {
          o.n = this.hq ? o.cap : Math.min(o.cap, o.n + 4);
          o.pop = 1;
          N0("bell");
          this.pf.add(o.x, 1.3, o.z, 14);
          F1(`재입고 · <b>${S1[o.k].n}</b>`, "hot");
        }
      }
      this.sp = (this.sp || 2) - e;
      if (this.sp < 0) {
        this.sp = this.hq ? x0(1.2, 2.6) : x0(3, 6);
        if (this.npc.length < this.B.interior.crowdLimit) this.spawn();
      }
      this.npc = this.npc.filter(o => {
        let a = o.step(e);
        if (o.st === "walk" && a) o.st = "pick";
        else if (o.st === "pick") {
          if (((o.t -= e), o.t < 0)) {
            o.t = x0(0.5, 1.1);
            let h = this.list[o.tb.k] && o.tb.n <= (o.tb.k === "siru" ? 1 : 0);
            if (activeRegion.racers && this.need(o.tb.k) > 0) {
              const available = this.tb.reduce((stock, table) => stock + (table.k === o.tb.k ? table.n : 0), 0);
              h ||= available <= this.need(o.tb.k);
            }
            if (o.tb.n > 0 && o.nb > 0 && !h) { o.tb.n--; o.nb--; o.c.push(o.tb.k); }
            else if (--o.want > 0) this.next(o);
            else if (o.c.length) {
              let u = this.rg.slice().sort((d, x) => d.q.length - x.q.length)[0];
              u.q.push(o); o.rg = u; o.st = "q"; o.qi = -1;
            } else { o.st = "out"; o.go(...this.door); }
          }
        } else if (o.st === "q") {
          let h = o.rg.q.indexOf(o);
          h !== o.qi && ((o.qi = h), o.go(o.rg.x - 0.95 - Math.min(h, 3) * 0.82, o.rg.z + (h > 3 ? -0.75 * (h - 3) : 0)), o.face(o.rg.x, o.rg.z));
        } else if (o.st === "out" && a) return !1;
        let f = o.x - i.x, p = o.z - i.z, c = Math.hypot(f, p);
        if (c < 0.62 && c > 0.001) {
          let h = (0.62 - c) / c;
          i.x -= f * h * 0.7; i.z -= p * h * 0.7;
          i.s > 3.4 && !(o.bp > 0) && ((o.bp = 1), (i.wob += 0.16 * i.k * Math.min(1, i.c.length / 4)), N0("bump"));
        }
        o.bp = (o.bp || 0) - e;
        let l = o.c.length && o.st !== "out";
        if (o.traveler && o.st !== "out" && Math.hypot(f, p) < 7) {
          G1.put("traveler" + o.id, `<b>${o.traveler}</b>`, o.x, 2.1, o.z, "tb");
        }
        o.draw(l ? 1 : 0, o.st === "out" && o.c.length ? _1.bag : 0);
        l && c5(o.x, o.z, o.ry, o.c.slice(0, 6), 0, 0);
        return !0;
      });
      for (let o = 0; o < this.npc.length; o++)
        for (let a = o + 1; a < this.npc.length; a++) {
          let f = this.npc[o], p = this.npc[a], c = f.x - p.x, l = f.z - p.z, h = Math.hypot(c, l);
          if (h < 0.5 && h > 0.001) {
            let u = ((0.5 - h) / h) * 0.12;
            f.x += c * u; f.z += l * u; p.x -= c * u; p.z -= l * u;
          }
        }
      this.pqr = null;
      for (let o of this.rg) {
        s.crowd.put(o.x + 1.05, 0, o.z, -Math.PI / 2, Gm, { ph: t * 3, am: 0, ca: 0.75 });
        let a = o.x - 2.3, f = o.z + 1.15, p = Math.abs(i.x - a) < 0.85 && Math.abs(i.z - f) < 0.55 && i.c.length && !r;
        p && (this.pqr = o);
        let st = registerStep(o, e, p, i.c.length, () => this.paid(), l => {
          l.st = "out";
          l.go(...this.door);
          Math.hypot(o.x - i.x, o.z - i.z) < 7 && N0("coin");
        });
        if (i.c.length) {
          K3(a, f, 1.7, 1.1, p ? L9 : Vm, p ? Math.max(0.04, st.progress) : 0);
          G1.put("r" + o.i, p ? (st.ahead ? `<b>앞에 ${st.ahead}명</b>` : "<b>계산 중</b>") : `<b>계산</b><i>앞에 ${st.ahead}명</i>`, a, 0.9, f, "tb rg");
        }
      }
      if (this.hq && !this.ex && !this.done && this.t > 18) this.ex = { x: this.door[0], z: this.door[1] - 1.2 };
      if (this.ex) {
        let o = this.ex, a = Math.hypot(i.x - o.x, i.z - o.z) < 1.2 && !r;
        this.gf = a ? (this.gf || 0) + e : 0;
        K3(o.x, o.z, 2.6, 1.5, a ? L9 : ci, Math.min(1, this.gf / 0.7));
        G1.put("ex", `<b>나가기</b><i>${this.o.exitLabel ?? "다음 지점으로"}</i>`, o.x, 1.2, o.z, "tb nd");
        this.gf > 0.7 && this.out();
      }
      if (this.gate) {
        I9(this.r, e);
        let o = this.gate, a = Math.abs(i.x - o.x) < 1.5 && Math.abs(i.z - o.z) < 0.85 && !r;
        this.gf = a ? (this.gf || 0) + e : 0;
        K3(o.x, o.z, 3, 1.7, a ? L9 : ci, Math.min(1, this.gf / 1.1));
        G1.put("gate", `<b>기차 타기</b><i>${i.c.length ? "계산 안 한 빵은 못 가져가요" : "여기 서면 끝"}</i>`, o.x, 1.4, o.z, "tb nd");
        this.gf > 1.1 && this.leave();
      }
      this.fall = this.fall.filter(o => {
        o.t += e; o.v -= 9 * e; o.y = Math.max(0, o.y + o.v * e);
        o.y === 0 && (o.v *= -0.3);
        s.b[o.k].put(o.x, o.y, o.z, o.t * 3, k4(o.k) * 0.85 * Math.min(1, (3 - o.t) * 2));
        return o.t < 3;
      });
      i.draw(t, 1);
      this.fly.tick(e);
      this.pf.tick(e);
      Z3().forEach(o => o.end());
      i.cam(e, this.r, { d: this.hq ? 1 : 0.86 });
      this.uT.textContent = Ke(this.tm);
      this.uK.classList.toggle("hot", this.tm < 60);
      this.uW.style.transform = `scaleX(${Math.min(1, i.wob)})`;
      this.uWb.classList.toggle("hot", i.wob > 0.6);
      this.uWb.style.opacity = i.c.length ? 1 : 0;
      if (this.done) {
        this.done += e;
        this.done > 1.5 && !this.sent && ((this.sent = 1), this.o.end({ got: this.got, time: this.tm }));
      } else if (this.tm <= 0 && !this.sent) {
        this.sent = 1;
        this.o.fail(`${D0.course.departure}${D0.course.departure === "여객선" ? "이" : "가"} 떠났습니다`);
      }
    }
    paid() {
      let e = this.me;
      e.c.forEach(s => {
        this.got[s] = (this.got[s] || 0) + 1;
        recordBreadBought(s, 1);
      });
      e.c = [];
      e.wob = 0;
      N0("cash");
      this.slip();
      let t = this.tot - this.hv;
      if (this.hq) {
        if (t) {
          F1(`계산했어요. ${t}개 더 사거나 문으로 나가세요`, "good", 2600);
          this.ex = { x: this.door[0], z: this.door[1] - 1.2 };
        } else {
          this.out();
        }
      } else {
        F1(t ? `계산했어요. 아직 ${t}개 남음` : "목록을 다 채웠어요!", "good");
      }
    }
    out() {
      if (this.done) return;
      let e = this.tot - this.hv;
      this.done = 0.001;
      this.me.c = [];
      H2(e ? `${this.o.exitLabel ? this.o.exitLabel + "!" : "다음 지점으로!"}<small>${e}개를 못 샀습니다</small>` : `${this.B.s} 완료!`, "go", 1500);
      N0("unlock");
    }
    leave() {
      if (this.done) return;
      this.done = 0.001;
      this.me.c = [];
      H2("탑승!", "go", 1300);
      N0("chime");
    }
    dispose() {
      clearTimeout(this.tipTid);
      this.r.dispose();
      d4();
    }
  };

/* ---------------- Tycoon Station Models ---------------- */
// Tycoon production items name their station kind as the third entry of
// region.tycoon.production[key] = [machineX, shelfX, kind]. Daejeon's bakery items
// leave it empty and keep the bakery oven; "cold" keeps the refrigerated showcase.
// The kind chooses the voxel machine and the station label used in hints and upgrades.
const STATION_KINDS = {
  oven:         { label: "오븐" },
  cold:         { label: "냉장 진열대" },
  fryer:        { label: "튀김기", steam: { y: 1.5, x: 0.55, z: 0.28, rate: 0.5, spread: 0.3 } },
  pot:          { label: "어묵솥", steam: { y: 1.7, x: 0.6, z: 0.24, rate: 0.45, spread: 0.34 } },
  steamer:      { label: "찜기", steam: { y: 1.95, x: 0.28, z: 0.2, rate: 0.4, spread: 0.3 } },
  griddle:      { label: "철판", steam: { y: 1.26, x: 0.62, z: 0.3, rate: 0.85, spread: 0.34 } },
  grill:        { label: "붕어빵 틀", steam: { y: 1.5, x: 0.5, z: 0.3, rate: 0.7, spread: 0.32 } },
  packTable:    { label: "포장대" },
  citrusSorter: { label: "선별대" }
};

function stationKind(spec, key) {
  const entry = spec.production[key];
  const kind = entry && entry[2];
  return STATION_KINDS[kind] ? kind : "oven";
}

function stationKinds(spec) {
  const kinds = [];
  for (const key of Object.keys(spec.production)) {
    const kind = stationKind(spec, key);
    if (!kinds.includes(kind)) kinds.push(kind);
  }
  return kinds;
}

function stationLabels(spec) {
  return stationKinds(spec).map(kind => STATION_KINDS[kind].label);
}

function fillStationTokens(text, spec) {
  return text && text.includes("{station}") ? text.replace(/\{station\}/g, stationLabels(spec).join("·")) : text;
}

// 튀김기: 스테인리스 기름솥, 철망 바구니와 손잡이, 노르스름한 기름 방울
function drawStationFryer(f, r, z, i) {
  f.set("#8b969d", { r: 0.4, me: 0.5 }).box(r, 0.07, z, 2.06, 0.14, 1.26);
  f.set("#c7d0d6", { r: 0.3, me: 0.62 }).rbox(r, 0.56, z, 2.1, 0.98, 1.3, 0.06);
  f.set("#edf2f4", { r: 0.25, me: 0.55 }).rbox(r, 1.04, z, 2.14, 0.08, 1.34, 0.035);
  // 앞면 온도 조절판과 표시등
  f.set("#2f383e", { r: 0.5, me: 0.3 }).rbox(r, 0.7, z + 0.655, 1.24, 0.32, 0.04, 0.02);
  f.set("#ff7b2a", { r: 0.4, e: 0.9 }).box(r - 0.42, 0.7, z + 0.68, 0.16, 0.08, 0.02);
  f.set("#ffc94a", { r: 0.4, e: 0.9 }).box(r - 0.2, 0.7, z + 0.68, 0.16, 0.08, 0.02);
  f.set("#d7dee2", { r: 0.3, me: 0.55 }).ball(r + 0.14, 0.7, z + 0.675, 0.06, 0.06, 0.04, 9).ball(r + 0.36, 0.7, z + 0.675, 0.06, 0.06, 0.04, 9);
  f.set("#ff7b2a", { r: 0.4, e: 0.9 }).ball(r + 0.58, 0.7, z + 0.675, 0.035, 0.035, 0.03, 7);
  // 기름솥: 스테인리스 테두리, 어두운 솥 안, 황금빛 기름
  f.set("#7f8a91", { r: 0.35, me: 0.6 }).rbox(r - 0.26, 1.13, z, 1.58, 0.12, 1.12, 0.03);
  f.set("#34404a", { r: 0.4, me: 0.4 }).rbox(r - 0.26, 1.2, z, 1.4, 0.03, 0.94, 0.015);
  f.set("#dfa02e", { r: 0.28, e: 0.5 }).rbox(r - 0.26, 1.22, z, 1.3, 0.02, 0.84, 0.01);
  f.set("#b7c1c7", { r: 0.32, me: 0.55 });
  for (const side of [-1, 1]) {
    f.box(r - 0.26, 1.225, z + side * 0.535, 1.58, 0.05, 0.05);
    f.box(r - 0.26 + side * 0.765, 1.225, z, 0.05, 0.05, 1.02);
  }
  f.set("#ffe18a", { r: 0.25, e: 0.95 });
  for (const [bx, bz, bs] of [[-0.92, -0.2, 0.05], [-0.74, 0.16, 0.04], [-0.56, -0.08, 0.055], [-0.36, -0.28, 0.04], [-0.18, 0.24, 0.045], [0.06, 0.02, 0.05], [-0.66, 0.3, 0.035], [-0.3, 0.08, 0.035]]) {
    f.ball(r + bx, 1.25, z + bz, bs, bs * 0.6, bs, 7);
  }
  // 철망 튀김 바구니 (기름에 잠긴 채)
  const bx = r - 0.26, bz = z, by = 1.18;
  f.set("#b9aa72", { r: 0.45, me: 0.45 });
  f.rbox(bx, by, bz, 0.66, 0.05, 0.62, 0.02);
  for (const side of [-1, 1]) {
    f.rbox(bx + side * 0.31, by + 0.15, bz, 0.04, 0.28, 0.62, 0.015);
    f.rbox(bx, by + 0.15, bz + side * 0.29, 0.62, 0.28, 0.04, 0.015);
  }
  for (const g of [-0.18, -0.06, 0.06, 0.18]) {
    f.box(bx + g, by + 0.035, bz, 0.018, 0.03, 0.6).box(bx, by + 0.035, bz + g, 0.62, 0.03, 0.018);
  }
  f.set(i.c, { r: 0.62, e: 0.14 });
  for (const [ox, oz] of [[-0.19, -0.14], [0.06, -0.15], [-0.06, 0.13], [0.19, 0.12]]) f.ball(bx + ox, by + 0.2, bz + oz, 0.1, 0.085, 0.095, 9);
  // 바구니 손잡이
  f.set("#6d7a82", { r: 0.4, me: 0.55 }).bar([bx + 0.31, by + 0.27, bz - 0.12], [bx + 0.66, by + 0.8, bz - 0.16], 0.026, 6);
  f.set("#22282c", { r: 0.7 }).bar([bx + 0.62, by + 0.76, bz - 0.155], [bx + 0.74, by + 0.92, bz - 0.17], 0.045, 8);
  // 튀김기름 병
  f.set("#e8b52e", { r: 0.35, e: 0.15 }).cyl(r + 0.72, 1.27, z - 0.38, 0.075, 0.09, 0.38, 10);
  f.set("#c0392b", { r: 0.6 }).cyl(r + 0.72, 1.5, z - 0.38, 0.045, 0.035, 0.1, 8);
}

// 어묵솥: 부산 어묵 노점의 사각 육수솥, 꼬치어묵과 국자, 종이컵
function drawStationPot(f, r, z, i, spec) {
  f.set("#7c6a58", { r: 0.7 }).box(r, 0.07, z, 2.04, 0.14, 1.24);
  f.set("#b98453", { r: 0.72 }).rbox(r, 0.56, z, 2.06, 0.94, 1.26, 0.05);
  for (let p = 0; p < 5; p++) f.set(["#a8743f", "#c08d59", "#9f6d3d"][p % 3], { r: 0.8 }).box(r - 0.78 + p * 0.39, 0.54, z + 0.638, 0.34, 0.8, 0.02);
  f.set("#fdf3dd", { r: 0.8 }).rbox(r, 0.76, z + 0.65, 0.72, 0.34, 0.04, 0.02);
  f.set(spec.accent, { r: 0.6 }).box(r, 0.91, z + 0.675, 0.72, 0.07, 0.02);
  f.set("#d3dadd", { r: 0.3, me: 0.55 }).rbox(r, 1.03, z, 2.14, 0.1, 1.34, 0.04);
  // 사각 어묵솥: 스테인리스 테두리, 어두운 솥 안, 진한 육수
  f.set("#9aa5ac", { r: 0.32, me: 0.62 }).rbox(r, 1.14, z, 1.88, 0.16, 1.1, 0.04);
  f.set("#4e3a26", { r: 0.5 }).rbox(r, 1.18, z, 1.72, 0.11, 0.94, 0.03);
  f.set("#e2a53a", { r: 0.25, e: 0.45 }).rbox(r, 1.2, z, 1.58, 0.11, 0.8, 0.03);
  f.set("#c3ccd2", { r: 0.3, me: 0.6 });
  for (const side of [-1, 1]) {
    f.box(r, 1.235, z + side * 0.525, 1.88, 0.05, 0.05);
    f.box(r + side * 0.915, 1.235, z, 0.05, 0.05, 1.0);
  }
  // 육수 위 파와 고명
  f.set("#5aa04a", { r: 0.7 });
  for (const [gx, gz] of [[-0.6, -0.2], [-0.1, 0.22], [0.42, -0.14], [0.62, 0.18], [-0.36, 0.1], [0.14, -0.22]]) f.box(r + gx, 1.262, z + gz, 0.08, 0.02, 0.05);
  // 꼬치어묵: 나무 꼬치에 접은 어묵을 꿰어 육수에 세워 둔다
  const skewers = [[-0.64, -0.2, -0.06], [-0.32, -0.17, 0.05], [0.02, -0.22, -0.04], [0.36, -0.18, 0.06], [0.66, -0.2, -0.03], [-0.48, 0.13, 0.04], [-0.12, 0.15, -0.05], [0.24, 0.13, 0.04]];
  for (const [sx, sz, tilt] of skewers) {
    const x = r + sx, zz = z + sz;
    f.set("#e8cf9a", { r: 0.75 }).bar([x, 1.24, zz], [x + tilt, 2.04, zz], 0.016, 5);
    f.set("#e9bf72", { r: 0.62, e: 0.06 }).rbox(x + tilt * 0.55, 1.74, zz, 0.28, 0.3, 0.06, 0.03);
    f.set("#d9a85c", { r: 0.7 }).box(x + tilt * 0.55, 1.86, zz + 0.032, 0.2, 0.05, 0.014);
  }
  // 국자와 종이컵
  f.set("#aeb8bf", { r: 0.3, me: 0.75 }).ball(r - 0.8, 1.31, z + 0.44, 0.09, 0.055, 0.09, 9);
  f.set("#8a959c", { r: 0.3, me: 0.7 }).bar([r - 0.8, 1.33, z + 0.44], [r - 0.62, 1.96, z + 0.3], 0.018, 6);
  f.set("#fff1dc", { r: 0.8 }).cyl(r + 0.7, 1.33, z + 0.44, 0.085, 0.065, 0.3, 10);
  f.set(i.c, { r: 0.6 }).cyl(r + 0.7, 1.37, z + 0.44, 0.088, 0.086, 0.05, 10);
}

// 찜기: 떡 시루 세 층과 뚜껑, 스테인리스 가열 솥
function drawStationSteamer(f, r, z, i) {
  f.set("#8a959c", { r: 0.4, me: 0.5 }).cyl(r, 0.08, z, 0.94, 0.94, 0.16, 22);
  f.set("#c3ccd2", { r: 0.3, me: 0.6 }).cyl(r, 0.58, z, 0.86, 0.82, 0.84, 22);
  f.set("#7f8a91", { r: 0.35, me: 0.55 }).cyl(r, 0.56, z, 0.875, 0.875, 0.07, 22);
  // 앞쪽 불 조절판
  f.set("#2f383e", { r: 0.5, me: 0.3 }).rbox(r, 0.5, z + 0.8, 0.74, 0.26, 0.08, 0.03);
  f.set("#ff8a2a", { r: 0.4, e: 0.9 }).box(r - 0.16, 0.5, z + 0.845, 0.12, 0.06, 0.02);
  f.set("#ffc94a", { r: 0.4, e: 0.9 }).box(r + 0.04, 0.5, z + 0.845, 0.12, 0.06, 0.02);
  f.set("#d7dee2", { r: 0.3, me: 0.55 }).ball(r + 0.26, 0.5, z + 0.845, 0.05, 0.05, 0.035, 8);
  // 대나무 시루 세 층
  const tiers = [1.13, 1.39, 1.65];
  for (const y of tiers) {
    f.set("#d7ad68", { r: 0.74 }).cyl(r, y, z, 0.84, 0.84, 0.24, 22);
    f.set("#9c7436", { r: 0.72 }).cyl(r, y - 0.1, z, 0.865, 0.865, 0.045, 22);
    f.set("#b88a45", { r: 0.72 }).cyl(r, y + 0.1, z, 0.865, 0.865, 0.045, 22);
    f.set("#b68a48", { r: 0.8 });
    for (let k = 0; k < 8; k++) {
      const a = -1.15 + k * (2.3 / 7);
      f.box(r + Math.sin(a) * 0.842, y, z + Math.cos(a) * 0.842, 0.09, 0.18, 0.03);
    }
  }
  // 가운데 시루에 두른 품목 색 띠
  f.set(i.c, { r: 0.62 }).cyl(r, 1.39, z, 0.85, 0.85, 0.055, 22);
  // 시루 뚜껑과 손잡이
  f.set("#c79a55", { r: 0.72 }).cyl(r, 1.8, z, 0.88, 0.88, 0.07, 22);
  f.set("#8a5a2c", { r: 0.7 }).cyl(r, 1.9, z, 0.09, 0.07, 0.14, 10).ball(r, 1.98, z, 0.06, 0.04, 0.06, 8);
}

// 철판: 무쇠 호떡판, 노릇한 호떡과 누르개, 기름병
function drawStationGriddle(f, r, z, i) {
  f.set("#5a4636", { r: 0.7 }).box(r, 0.07, z, 2.04, 0.14, 1.24);
  f.set("#8a5a34", { r: 0.72 }).rbox(r, 0.54, z, 2.06, 0.92, 1.26, 0.05);
  f.set("#c99a5e", { r: 0.8 }).box(r, 0.54, z + 0.638, 1.9, 0.74, 0.02);
  for (let p = 0; p < 4; p++) f.set("#b4854c", { r: 0.8 }).box(r - 0.72 + p * 0.48, 0.54, z + 0.65, 0.04, 0.74, 0.02);
  f.set("#d3dadd", { r: 0.3, me: 0.55 }).rbox(r, 1.01, z, 2.14, 0.08, 1.34, 0.04);
  // 무쇠 철판과 달궈진 기름기
  f.set("#2b2f33", { r: 0.5, me: 0.35 }).rbox(r, 1.08, z, 1.96, 0.1, 1.16, 0.04);
  f.set("#383d43", { r: 0.45, me: 0.4 }).rbox(r, 1.134, z, 1.84, 0.02, 1.04, 0.015);
  f.set("#ffb53c", { r: 0.35, e: 0.45 }).rbox(r - 0.38, 1.15, z - 0.04, 1.04, 0.014, 0.7, 0.012);
  // 노릇하게 익은 씨앗호떡 6개
  const hott = [[-0.74, -0.24], [-0.38, -0.22], [-0.02, -0.26], [-0.72, 0.16], [-0.36, 0.18], [0, 0.14]];
  for (const [hx, hz] of hott) {
    f.set("#d08a35", { r: 0.55, e: 0.2 }).cyl(r + hx, 1.175, z + hz, 0.15, 0.16, 0.06, 14);
    f.set("#7a4a1f", { r: 0.7 }).box(r + hx, 1.21, z + hz, 0.2, 0.014, 0.03).box(r + hx, 1.21, z + hz, 0.03, 0.014, 0.2);
    f.set("#f4e3b2", { r: 0.6 });
    for (let sd = 0; sd < 4; sd++) f.ball(r + hx + (sd % 2 ? 0.04 : -0.04), 1.216, z + hz + (sd < 2 ? -0.035 : 0.035), 0.017, 0.012, 0.017, 6);
  }
  // 누르개
  f.set("#5e3a1d", { r: 0.7 }).cyl(r + 0.46, 1.22, z - 0.14, 0.19, 0.19, 0.05, 16);
  f.set("#8a5a32", { r: 0.6 }).cyl(r + 0.46, 1.42, z - 0.14, 0.03, 0.03, 0.36, 6);
  f.set("#5e3a1d", { r: 0.65 }).rbox(r + 0.46, 1.62, z - 0.14, 0.3, 0.07, 0.08, 0.03);
  // 기름병과 뒤집개
  f.set("#e8b52e", { r: 0.35, e: 0.15 }).cyl(r + 0.8, 1.34, z - 0.42, 0.075, 0.09, 0.4, 10);
  f.set("#c0392b", { r: 0.6 }).cyl(r + 0.8, 1.6, z - 0.42, 0.045, 0.035, 0.12, 8);
  f.set("#b9c2c8", { r: 0.3, me: 0.7 }).box(r + 0.52, 1.16, z + 0.36, 0.22, 0.02, 0.16);
  f.set("#5e3a1d", { r: 0.7 }).bar([r + 0.62, 1.17, z + 0.36], [r + 0.9, 1.3, z + 0.34], 0.026, 6);
}

// 붕어빵 틀: 숯불 화구, 활짝 연 무쇠 틀과 노릇한 붕어빵
function drawStationGrill(f, r, z, i) {
  f.set("#3f342a", { r: 0.75 }).box(r, 0.07, z, 2.04, 0.14, 1.24);
  f.set("#5b4a3a", { r: 0.72 }).rbox(r, 0.56, z, 2.06, 0.96, 1.28, 0.05);
  // 숯불 화구
  f.set("#26201a", { r: 0.7 }).rbox(r, 0.58, z + 0.645, 1.36, 0.44, 0.03, 0.02);
  f.set("#ff7a22", { r: 0.45, e: 0.95 }).rbox(r, 0.56, z + 0.665, 1.06, 0.2, 0.03, 0.02);
  f.set("#ffc24a", { r: 0.45, e: 0.95 });
  for (const gx of [-0.36, -0.12, 0.12, 0.36]) f.ball(r + gx, 0.56, z + 0.685, 0.06, 0.08, 0.02, 7);
  f.set("#3a2c20", { r: 0.8 });
  for (const [cx, cz] of [[-0.42, 0.6], [-0.1, 0.62], [0.26, 0.6], [0.5, 0.62]]) f.box(r + cx, 0.5, z + cz, 0.12, 0.1, 0.03);
  f.set("#b9c2c8", { r: 0.35, me: 0.55 }).rbox(r, 1.07, z, 2.14, 0.08, 1.36, 0.04);
  f.set("#2f3339", { r: 0.45, me: 0.5 }).rbox(r, 1.16, z + 0.12, 1.92, 0.1, 1.02, 0.04);
  // 아래 틀의 붕어빵 6마리
  const fish = [[-0.56, -0.02], [-0.14, -0.02], [0.28, -0.02], [-0.56, 0.28], [-0.14, 0.28], [0.28, 0.28]];
  for (const [fx, fz] of fish) {
    f.set("#d99a3e", { r: 0.5, e: 0.22 });
    f.ball(r + fx, 1.235, z + fz, 0.15, 0.045, 0.08, 10);
    f.box(r + fx + 0.15, 1.235, z + fz, 0.1, 0.045, 0.1);
    f.set("#b8732a", { r: 0.6 }).box(r + fx - 0.09, 1.268, z + fz, 0.02, 0.012, 0.045);
  }
  // 위 틀 뚜껑: 뒤쪽 경첩을 축으로 열어 둔다
  f.at(y1(r, 1.21, z - 0.56, 0, 1, -0.9, 0));
  f.set("#34383f", { r: 0.45, me: 0.55 }).rbox(0, 0.055, 0.5, 1.94, 0.11, 1.02, 0.04);
  f.set("#1c1f23", { r: 0.45, me: 0.5 });
  for (const [fx, fz] of fish) {
    f.ball(fx, -0.01, 0.5 + fz, 0.15, 0.03, 0.08, 9).box(fx + 0.15, -0.01, 0.5 + fz, 0.1, 0.03, 0.1);
  }
  f.set("#8a5a32", { r: 0.7 }).box(0, 0.1, 1.0, 0.46, 0.07, 0.1);
  f.at(null);
  f.set("#8a959c", { r: 0.35, me: 0.7 });
  f.bar([r - 0.64, 1.21, z - 0.56], [r - 0.3, 1.21, z - 0.56], 0.045, 5).bar([r + 0.3, 1.21, z - 0.56], [r + 0.64, 1.21, z - 0.56], 0.045, 5);
  f.set("#8a5a32", { r: 0.7 });
  for (const side of [-1, 1]) f.bar([r + side * 0.96, 1.15, z + 0.12], [r + side * 1.08, 1.15, z + 0.12], 0.035, 6);
}

// 포장대: 깨끗한 스테인리스 작업대 — 밀봉한 밀키트 트레이, 택배 상자, 테이프
function drawStationPackTable(f, r, z, i, spec) {
  f.set("#9aa5ac", { r: 0.35, me: 0.55 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) f.box(r + sx * 0.94, 0.42, z + sz * 0.52, 0.09, 0.84, 0.09);
  f.set("#dfe5e8", { r: 0.4, me: 0.3 }).rbox(r, 0.28, z, 1.84, 0.05, 1.04, 0.02);
  f.set("#f1f4f5", { r: 0.32, me: 0.25 }).rbox(r, 0.9, z, 2.1, 0.1, 1.3, 0.04);
  f.set(spec.accent, { r: 0.6 }).box(r, 0.86, z + 0.65, 1.98, 0.06, 0.02);
  const gift = i.model === "parcel" || i.model === "busanGiftBox" || i.model === "jatGift";
  if (gift) {
    // 선물 포장: 포장지를 두른 상자와 리본, 남는 포장지 롤
    const gifts = [[-0.62, -0.12, 0.54, 0.34, 0.46], [-0.05, -0.16, 0.46, 0.28, 0.4], [0.46, -0.1, 0.4, 0.24, 0.36]];
    for (const [gx, gz, gw, gh, gd] of gifts) {
      const y = 0.95 + gh / 2;
      f.set("#fbf3e0", { r: 0.75 }).rbox(r + gx, y, z + gz, gw, gh, gd, 0.025);
      f.set(i.c, { r: 0.55 });
      f.box(r + gx, y + gh / 2 + 0.01, z + gz, 0.07, 0.02, gd + 0.02).box(r + gx, y + gh / 2 + 0.01, z + gz, gw + 0.02, 0.02, 0.07);
      f.box(r + gx, y, z + gz + gd / 2 + 0.012, 0.07, gh, 0.02).box(r + gx + gw / 2 + 0.012, y, z + gz, 0.02, gh, 0.07);
      f.set(i.c, { r: 0.5 }).ball(r + gx - 0.06, y + gh / 2 + 0.05, z + gz, 0.06, 0.05, 0.04, 8).ball(r + gx + 0.06, y + gh / 2 + 0.05, z + gz, 0.06, 0.05, 0.04, 8);
    }
    f.set("#f4ead2", { r: 0.8 }).bar([r + 0.52, 1.07, z - 0.48], [r + 0.98, 1.07, z - 0.48], 0.08, 10);
    f.set(i.c, { r: 0.6 }).bar([r + 0.52, 1.07, z - 0.48], [r + 0.6, 1.07, z - 0.48], 0.085, 10);
  } else {
    // 밀봉한 밀키트 트레이 두 줄
    const trays = [[-0.66, -0.14, 2], [-0.12, -0.18, 1], [0.3, 0.3, 1]];
    for (const [tx, tz, count] of trays) {
      for (let l = 0; l < count; l++) {
        const y = 0.99 + l * 0.115;
        f.set("#2f3438", { r: 0.5 }).rbox(r + tx, y, z + tz, 0.5, 0.07, 0.4, 0.03);
        f.set("#eef5f8", { r: 0.15, e: 0.12 }).rbox(r + tx, y + 0.05, z + tz, 0.46, 0.04, 0.36, 0.02);
        f.set(i.c, { r: 0.6 }).rbox(r + tx - 0.05, y + 0.075, z + tz + 0.02, 0.25, 0.014, 0.17, 0.008);
        f.set("#fff8ea", { r: 0.7 }).box(r + tx + 0.14, y + 0.077, z + tz - 0.07, 0.1, 0.014, 0.05);
      }
    }
    // 택배 상자와 테이프
    f.set("#c99a5e", { r: 0.82 }).rbox(r + 0.62, 1.15, z - 0.34, 0.46, 0.4, 0.44, 0.03);
    f.set("#e0b67c", { r: 0.8 }).box(r + 0.62, 1.36, z - 0.34, 0.46, 0.025, 0.44);
    f.set(i.c, { r: 0.6 }).box(r + 0.62, 1.2, z - 0.115, 0.16, 0.1, 0.02);
    f.set("#e9cf7a", { r: 0.55 }).cyl(r + 0.78, 1.03, z + 0.36, 0.13, 0.13, 0.09, 16);
    f.set("#8a6a2c", { r: 0.7 }).cyl(r + 0.78, 1.03, z + 0.36, 0.055, 0.055, 0.1, 12);
    f.set("#9aa5ac", { r: 0.35, me: 0.55 }).box(r + 0.78, 0.97, z + 0.36, 0.32, 0.04, 0.06);
  }
}

// 선별대: 감귤 선별 경사판, 나무 상자와 수확 바구니
function drawStationCitrusSorter(f, r, z, i) {
  f.set("#8a5a32", { r: 0.75 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) f.box(r + sx * 0.94, 0.34, z + sz * 0.5, 0.1, 0.68, 0.1);
  f.set("#c99a5e", { r: 0.78 }).rbox(r, 0.72, z, 2.1, 0.09, 1.24, 0.03);
  f.set("#a8743f", { r: 0.8 }).box(r, 0.34, z + 0.52, 1.9, 0.06, 0.06);
  // 굴러 내려오는 선별 경사판
  f.at(y1(r, 0.9, z - 0.34, 0, 1, 0.3, 0));
  f.set("#b4854c", { r: 0.8 }).rbox(0, 0, 0, 1.46, 0.045, 0.62, 0.02);
  f.set("#8a5a32", { r: 0.8 });
  for (const side of [-1, 1]) f.box(side * 0.72, 0.05, 0, 0.05, 0.1, 0.62);
  f.box(0, 0.05, -0.3, 1.46, 0.1, 0.05).box(0, 0.03, 0.3, 1.46, 0.07, 0.04);
  const fruit = i.model === "hallabong" ? 0.092 : 0.078;
  for (const [row, zz] of [[5, -0.2], [5, 0], [4, 0.18]]) {
    for (let k = 0; k < row; k++) {
      const fx = (k - (row - 1) / 2) * 0.27 + (row === 4 ? 0.13 : 0);
      f.set(i.c, { r: 0.6, e: 0.06 }).ball(fx, 0.1, zz, fruit, fruit * 0.9, fruit, 10);
      if (i.model === "hallabong") f.set("#f2b066", { r: 0.6 }).ball(fx, 0.1 + fruit * 0.86, zz, 0.045, 0.04, 0.045, 8);
      if ((k + row) % 2 === 0) f.set("#38844e", { r: 0.76 }).ball(fx + 0.02, 0.1 + fruit * 0.7, zz, 0.035, 0.008, 0.016, 7);
    }
  }
  f.at(null);
  // 왼쪽 나무 상자에 담은 감귤
  const cx = r - 0.66, cz = z + 0.3;
  f.set("#b4854c", { r: 0.82 }).box(cx, 0.79, cz, 0.58, 0.04, 0.44);
  f.set("#c9965a", { r: 0.82 });
  for (const yy of [0.855, 0.95]) {
    for (const sz of [-1, 1]) f.box(cx, yy, cz + sz * 0.21, 0.58, 0.06, 0.03);
    for (const sx of [-1, 1]) f.box(cx + sx * 0.275, yy, cz, 0.03, 0.06, 0.44);
  }
  f.set(i.c, { r: 0.6, e: 0.06 });
  for (let k = 0; k < 8; k++) {
    const fx = cx + (k % 4 - 1.5) * 0.135, fz = cz + (k < 4 ? -0.1 : 0.1);
    f.ball(fx, 0.94, fz, 0.08, 0.075, 0.08, 9);
  }
  for (let k = 0; k < 3; k++) f.ball(cx + (k - 1) * 0.14, 1.01, cz, 0.08, 0.07, 0.08, 9);
  // 오른쪽 대나무 바구니
  const bx = r + 0.62, bz = z + 0.32;
  f.set("#b98a50", { r: 0.85 }).cyl(bx, 0.9, bz, 0.27, 0.21, 0.28, 16);
  f.set("#8a5a32", { r: 0.8 }).cyl(bx, 1.02, bz, 0.285, 0.285, 0.05, 16).cyl(bx, 0.82, bz, 0.24, 0.24, 0.04, 16);
  f.set(i.c, { r: 0.6, e: 0.06 });
  for (const [ox, oz] of [[-0.12, -0.08], [0.12, -0.08], [-0.12, 0.09], [0.12, 0.09], [0, 0]]) f.ball(bx + ox, 1.08, bz + oz, 0.08, 0.07, 0.08, 9);
  f.ball(bx, 1.14, bz, 0.08, 0.07, 0.08, 9);
}

const STATION_DRAWERS = {
  fryer: drawStationFryer,
  pot: drawStationPot,
  steamer: drawStationSteamer,
  griddle: drawStationGriddle,
  grill: drawStationGrill,
  packTable: drawStationPackTable,
  citrusSorter: drawStationCitrusSorter
};
/* ---------------- Tycoon Station Models: end ---------------- */

/* ---------------- Store Management Mode (F9) ---------------- */
var Wa = S0("#ffc93c"), N9 = S0("#6fd08a"), Hm = S0("#6db4ff"), Xa = S0("#fff2d8"),
  t3 = -6.7, h5 = -1,
  F9 = class {
    constructor(spec) {
      this.spec = spec;
      this.upgrades = [
        ["cap", `들 수 있는 ${activeRegion.item}`, "한 번에 {v}개", 9e3, level => 6 + level * 2],
        ["spd", "발걸음", "속도 {v}%", 12e3, level => 100 + level * 7],
        ["oven", fillStationTokens(spec.supplyUpgrade[0], spec), fillStationTokens(spec.supplyUpgrade[1], spec), 2e4, level => 100 + level * 18],
        ["crew", "직원 교육", "직원 속도 {v}%", 26e3, level => 100 + level * 12],
        ["price", `${activeRegion.item} 가격 올리기`, "한 개 값 {v}%", 3e4, level => 100 + level * 12]
      ];
      let t = (this.s = p0.ty ||= { un: [spec.firstProduct], lv: {}, tot: 0, st: {}, day: 0 });
      this.P = z4();
      this.fly = new a5();
      this.pf = new f5();
      this.t = 0;
      this.npc = [];
      this.crew = [];
      this.id = 0;
      this.sp = 1;
      this.wave = 0;
      this.wt = this.s.un.length > 1 ? 20 : 48;
      this.pp = {};
      this.sale = [];
      this.build();
      this.ui();
      F4("shop");
      d4("in");
      D9();
      this.me.cam(0, this.r, { snap: 1 });
      if (t.at) {
        let s = Math.min(14400, (Date.now() - t.at) / 1e3),
          i = this.crew.length ? this.rate() * 0.12 : 0,
          r = Math.round((s * i) / 100) * 100;
        if (s > 120 && r > 1e3) {
          p0.won += r;
          this.s.tot += r;
          this.goal();
          setTimeout(() => F1(`비운 동안 직원들이 <b>${K1(r)}</b> 벌었어요`, "hot", 3600), 700);
        }
      }
      if (this.s.un.length - 1 >= 3) unlockAch("tycoon3");
    }
    has(e) { return this.s.un.includes(e); }
    lv(e) { return this.s.lv[e] || 0; }
    up(e) { return this.upgrades.find(t => t[0] === e)[4](this.lv(e)); }
    rate() {
      return ((Object.keys(this.spec.production).filter(e => this.has(e)).reduce((e, t) => e + S1[t].p / S1[t].bake, 0) * this.up("oven")) / 100) * (this.up("price") / 100) * 0.55;
    }
    build() {
      let e = (this.r = new o5(24, 16, { h: 2.1, wall: this.spec.wall })), t = e.G;
      if (this.spec.transport === "여객선") jejuShopPier(e);
      else R9(e);
      I1(12);
      e.sign(p1(this.has("gold") ? this.spec.finalName : this.spec.storeName, { w: 1600, h: 220, size: 140, fg: "#fff0cf", bg: this.has("gold") ? "#8a6a1e" : this.spec.accent }), 5.4, 0.74, -4.6, 1.6, -7.93);
      t.set(this.spec.accent, { r: 0.95 }).box(2.9, 0.012, 7, 2.8, 0.02, 1.5);
      j3(t, -11.4, 7.2);
      j3(t, 11.3, 7.2);
      j3(t, 5, 7.3, 0.9);
      t.set("#c9b08a", { r: 0.8 }).box(-8, 0.008, 5.6, 7, 0.01, 1.3);
      for (let s = 0; s < 5; s++) t.set("#6d4423", { r: 0.6 }).rbox(9.2 + (s % 2) * 1.6 - 0.8, 0.45, 3.4 + Math.floor(s / 2) * 1.5, 0.5, 0.08, 0.5, 0.04).cyl(9.2 + (s % 2) * 1.6 - 0.8, 0.22, 3.4 + Math.floor(s / 2) * 1.5, 0.04, 0.04, 0.44, 6);
      t.set("#efe6d4", { r: 0.5 }).cyl(9.2, 0.74, 4.1, 0.55, 0.55, 0.05, 22).set("#5e3a1d").cyl(9.2, 0.37, 4.1, 0.05, 0.05, 0.72, 8);
      e.block(9.2, 4.6, 2.4, 3.4);
      e.done();
      this.dyn = [];
      this.ov = {};
      this.ds = {};
      this.rg = [];
      this.me = new p5(-6, 1.4);
      this.reg(-8, 4.4, 0);
      this.has("wing") || this.fence();
      for (let s of this.s.un) this.make(s, !0);
      this.refresh();
    }
    piece(e) { let t = new A0(); e(t); let s = t.mesh(q1); this.r.g.add(s); return s; }
    fence() {
      this.fm = this.piece(e => {
        for (let t = 0; t < 8; t++) {
          let s = -7 + t * 2;
          e.set("#d9b27a", { r: 0.9 }).box(4.6, 1, s, 0.1, 2, 1.94);
          e.set("#b98a50", { r: 0.9 }).box(4.53, 1, s, 0.06, 0.12, 1.94).box(4.53, 0.3, s, 0.06, 0.12, 1.94).box(4.53, 1.7, s, 0.06, 0.12, 1.94);
          for (let i = 0; i < 4; i++) e.set(i % 2 ? "#1c1c1c" : "#f0b81e", { r: 0.7 }).box(4.52, 1.36, s - 0.72 + i * 0.48, 0.05, 0.2, 0.48);
        }
      });
      this.fb = this.r.block(4.6, 0, 0.3, 16);
    }
    reg(e, t, s) {
      this.piece(r => { C9(r, e, t, 0, 2.3); });
      this.r.block(e, t, 2.4, 0.85);
      this.rg[s] = { x: e, z: t, q: [], t: 0, cash: this.s.st["c" + s] || 0, i: s, cx: e - 1.95, cz: t, crew: null };
      ((s === 0 && this.has("cash1")) || s === 1) && this.clerk(this.rg[s]);
    }
    clerk(e) {
      e.crew = new ue(this.r, e.x, e.z - 0.95, L4("#fbf7ee", "#7a2018", ["#1d1712", "#3a2416"][e.i], "#a8261e", _1.chef | _1.long, 0.97, 0.4 + e.i * 0.3));
      e.crew.ry = 0;
    }
    make(e, t) {
      let s = this.r, i = S1[e];
      const station = this.spec.production[e];
      if (station) {
        const [r, a, type] = station;
        const kind = STATION_DRAWERS[type] ? type : type === "cold" ? "cold" : "oven";
        this.piece(f => {
          if (STATION_DRAWERS[kind]) {
            STATION_DRAWERS[kind](f, r, t3 - 0.35, i, this.spec);
          } else if (kind === "cold") {
            f.set("#eef1f2", { r: 0.25, me: 0.5 }).rbox(r, 0.85, t3 - 0.35, 2.3, 1.7, 1.4, 0.06);
            f.set("#bfe4f5", { r: 0.1, e: 0.5 }).rbox(r, 1.12, t3 + 0.36, 1.9, 0.8, 0.05, 0.02);
            f.set("#c9a45a", { r: 0.3, me: 0.8 }).rbox(r + 0.98, 0.9, t3 + 0.39, 0.05, 0.8, 0.06, 0.02);
          } else {
            f.set("#6e3b28", { r: 0.85 }).rbox(r, 0.85, t3 - 0.35, 2.3, 1.7, 1.5, 0.08);
            for (let p = 0; p < 5; p++) for (let c = 0; c < 6; c++) f.set(["#9a5138", "#a85d42", "#8c4932"][(p * 3 + c) % 3], { r: 0.9 }).rbox(r - 0.95 + c * 0.38, 0.2 + p * 0.32, t3 + 0.41, 0.35, 0.29, 0.06, 0.02);
            f.set("#2a1a12", { r: 0.8 }).rbox(r, 0.92, t3 + 0.42, 1.35, 0.72, 0.12, 0.1);
            f.set("#ff8a2a", { r: 0.6, e: 1 }).rbox(r, 0.84, t3 + 0.47, 1.12, 0.42, 0.06, 0.08);
            f.set("#c9a45a", { r: 0.3, me: 0.8 }).rbox(r, 1.38, t3 + 0.46, 1.5, 0.08, 0.1, 0.02);
            f.set("#5e3a2a", { r: 0.85 }).cyl(r + 0.6, 2.1, t3 - 0.5, 0.26, 0.2, 1, 12);
          }
          f.set("#8a5a32", { r: 0.6 }).rbox(r, 0.84, t3 + 1.12, 2, 0.08, 0.82, 0.03);
          for (let p of [-0.88, 0.88]) f.set("#6d4423").box(r + p, 0.4, t3 + 1.12, 0.08, 0.8, 0.7);
        });
        s.block(r, t3 + 0.2, 2.4, 2.7);
        this.ov[e] = { k: e, x: r, z: t3 + 1.12, n: this.s.st["o" + e] || 0, t: 0, st: 0 };
        this.piece(f => A9(f, a, h5, e, 2.3));
        s.block(a, h5, 2.3, 1.3);
        s.sign(p1(i.n, { w: 512, h: 150, size: 88, bg: "#fff6e2", fg: "#4a2412" }), 1.35, 0.4, a, 0.56, h5 + 0.675);
        this.ds[e] = { k: e, x: a, z: h5, n: this.s.st["d" + e] || 0, w: 2.3, wq: [] };
        t || (this.pf.add(a, 1, h5, 24, 1.6), this.pf.add(r, 1, t3 + 1, 24, 1.6));
      }
      e === "cash1" && this.rg[0] && !this.rg[0].crew && this.clerk(this.rg[0]);
      e === "reg2" && this.reg(-0.6, 4.4, 1);
      if (e.startsWith("run")) {
        let r = +e[3], o = new ue(s, this.spec.facilities.find(a => a[0] === e)[3], -3.6, L4(["#f2b8a0", "#a8d0c0", "#b8b0e0"][r - 1], "#3a3f48", "#2a1a12", "#fbf7ee", _1.chef, 1, r * 0.27), 2.7);
        o.st = "idle";
        this.crew.push(o);
      }
      if (e === "wing" && this.fm) {
        this.r.g.remove(this.fm);
        this.r.unblock(this.fb);
        this.fm = null;
        for (let r = -7; r < 8; r += 2) this.pf.add(4.6, 1, r, 7, 1.7);
      }
      if (e === "gold") {
        this.piece(r => { r.set("#e8c06a", { r: 0.25, me: 0.85 }).cyl(2.9, 0.3, 3.4, 0.9, 0.7, 0.6, 24); });
        this.gold = 1;
        this.r.block(2.9, 3.4, 1.7, 1.7);
        this.r.sign(p1(this.spec.finalName, { w: 1600, h: 220, size: 140, fg: "#fff6d8", bg: "#8a6a1e" }), 5.4, 0.74, -4.6, 1.6, -7.9);
      }
    }
    refresh() {
      this.pads = this.spec.facilities
        .filter(e => !this.has(e[0]))
        .slice(0, 2)
        .map(e => {
          const station = this.spec.production[e[0]];
          return { id: e[0], n: e[1], c: e[2], x: station ? station[1] : e[3], z: station ? h5 : e[4], paid: this.pp[e[0]] || this.s.st["p" + e[0]] || 0 };
        })
        .filter(e => !(this.spec.wingRequired.includes(e.id) && !this.has("wing")));
      this.goal();
    }
    goal() {
      if (!this.uG) return;
      const ranks = this.spec.ranks;
      let e = this.pads[0], t = ranks.filter(i => this.s.tot >= i[0]).at(-1), s = ranks[ranks.indexOf(t) + 1];
      const perMin = Math.round((this.rate() * 60) / 100) * 100;
      this.uG.innerHTML = `<h4>${t[1]}<small>분당 ~${K1(perMin)}</small></h4><div class="bar"><i style="transform:scaleX(${s ? Math.min(1, (this.s.tot - t[0]) / (s[0] - t[0])) : 1})"></i></div><p>${s ? "누적 매출 " + K1(this.s.tot) + " / " + K1(s[0]) : "누적 매출 " + K1(this.s.tot)}</p>${e ? `<div class="nx"><em>다음</em>${e.n}<b>${K1(e.c - e.paid)}</b></div>` : '<div class="nx"><em>완성</em>모든 시설을 열었습니다</div>'}`;
      this.rk !== void 0 && this.rk !== t[1] && (H2(`<small>${this.spec.kind} 등급 상승</small>${t[1]}`, "go", 2200), N0("win"));
      this.rk = t[1];
    }
    ui() {
      T1.innerHTML = "";
      T1.className = "hud ty";
      this.uG = r0("div", "goalbox", "", T1);
      let e = r0("div", "tr", '<div class="purse"><small>지갑</small><b></b></div>', T1);
      this.uM = e.querySelector("b");
      this.uP = e.firstChild;
      this.uTr = r0("div", "ktxb", `<b>${this.spec.transport}</b><span></span><div class="bar"><i></i></div>`, e);
      this.uB = d1("upb", "업그레이드" + (je ? "" : " <kbd>U</kbd>"), T1, () => this.panel());
      Je.set("KeyU", () => { if (!d5 && modalStack.length === 0) this.panel(); });
      this.goal();
      this.lastM = -1;
      !this.s.tut && !this.has("cash1") && (this.tut = 0);
      this.tip = r0("div", "tip", "", T1);
      this.hint();
    }
    hint() {
      let e = [fillStationTokens(this.spec.supplyHint, this.spec), `같은 이름의 <b>진열대</b> 옆에 서면 ${activeRegion.item}을 올립니다`, "손님이 줄을 서면 <b>계산대 뒤</b>에 서세요", "계산대 왼쪽 <b>돈 더미</b>를 가져가세요", "노란 칸 위에 서서 <b>계산 직원</b>을 뽑으세요"];
      if (this.tut === void 0 || this.tut >= e.length) {
        this.tip.style.display = "none";
        if (this.tut !== void 0) { this.s.tut = 1; this.tut = void 0; }
        return;
      }
      this.tip.innerHTML = `<em>${this.tut + 1}/5</em> ${e[this.tut]}`;
    }
    tu(e) {
      if (this.tut === e) { this.tut++; this.hint(); N0("coin"); }
    }
    syncPanel() {
      if (!this.pn) return;
      this.pn.querySelectorAll(".row").forEach((row, idx) => {
        const [s, , , o] = this.upgrades[idx];
        const f = this.lv(s), p = Math.round((o * 1.75 ** f) / 1e3) * 1e3, c = f >= 8;
        const btn = row.querySelector("button.buy");
        if (btn) btn.classList.toggle("no", c || p0.won < p);
      });
    }
    panel() {
      if (this.pn) {
        this.pn.remove();
        this.pn = null;
        return;
      }
      let e = (this.pn = r0("div", "panel", "", T1));
      let hd = r0("div", "panel-hd", `<h2>${this.spec.kind} 업그레이드</h2>`, e);
      d1("panel-x", "×", hd, () => this.panel()).setAttribute("aria-label", "닫기");
      let t = () => {
        e.querySelectorAll(".row").forEach(s => s.remove());
        for (let [s, i, r, o, a] of this.upgrades) {
          let f = this.lv(s), p = Math.round((o * 1.75 ** f) / 1e3) * 1e3, c = f >= 8,
            l = r0("div", "row", `<div><b>${i}</b><span>${r.replace("{v}", a(f))}${c ? "" : " → " + a(f + 1) + (s === "cap" ? "개" : "%")}</span><s>${"<i></i>".repeat(f)}${"<u></u>".repeat(8 - f)}</s></div>`, e);
          d1("buy" + (c || p0.won < p ? " no" : ""), c ? "최고" : K1(p), l, () => {
            if (!c) {
              if (p0.won < p) { F1("돈이 모자라요", "bad", 900); return; }
              p0.won -= p;
              this.s.lv[s] = f + 1;
              N0("unlock");
              m2();
              this.goal();
              t();
            }
          });
        }
      };
      t();
    }
    spawn() {
      let e = Object.values(this.ds);
      if (!e.length || this.npc.length >= (this.wave > 0 ? 8 + e.length * 4 : 4 + e.length * 3)) return;
      let t = new ue(this.r, 2.9 + x0(-0.8, 0.8), 7.7, $e(3e3 + this.id++ * 7), 2.4);
      t.L.fl &= ~_1.bag;
      let s = e.slice().sort(() => Math.random() - 0.5).slice(0, e.length > 1 && Math.random() < 0.4 ? 2 : 1);
      t.w = s.map(i => ({ k: i.k, n: i.k === "siru" ? 1 : i.k === "roll" ? 1 + (Math.random() < 0.3) : 1 + Math.floor(Math.random() * 3) }));
      this.npc.push(t);
      this.toD(t);
    }
    toD(e) {
      let t = e.w.find(r => r.n > 0);
      if (!t) {
        let r = this.rg.filter(Boolean).slice().sort((o, a) => o.q.length - a.q.length)[0];
        e.rg = r; r.q.push(e); e.qi = -1; e.st = "q";
        return;
      }
      let s = this.ds[t.k];
      e.d = s; e.w1 = t; e.st = "w"; e.t = 0; e.pt = 0;
      let i = this.npc.filter(r => r !== e && r.d === s && r.st === "w").length;
      e.go(s.x + [0, -0.7, 0.7, -0.35, 0.35, -1, 1][i % 7], s.z + 1.1 + Math.floor(i / 7) * 0.6);
      e.face(s.x, s.z);
    }
    ai() {
      let e = this.me,
        t = (a, f) => {
          (!e.ap || e.gx !== a || e.gz !== f || (e.rt = (e.rt || 0) + 1) > 40) && ((e.rt = 0), (e.ap = this.r.path(e.x, e.z, a, f)), (e.gx = a), (e.gz = f), (e.ai_i = 0));
          let p = e.ap[e.ai_i];
          Math.hypot(p[0] - e.x, p[1] - e.z) < 0.3 && e.ai_i < e.ap.length - 1 && (p = e.ap[++e.ai_i]);
          let c = p[0] - e.x, l = p[1] - e.z, h = Math.hypot(c, l);
          e.ai = h < 0.12 ? [0, 0] : [(c / h) * Math.min(1, h * 3), (-l / h) * Math.min(1, h * 3)];
        },
        s = this.pads.find(a => p0.won >= a.c - a.paid),
        i = this.rg.find(a => a && a.cash > 0),
        r = this.rg.find(a => a && !a.crew && customerAtCounter(a.q[0]));
      if (s) return t(s.x, s.z);
      if (i && (i.cash > 3e3 || !r)) return t(i.cx, i.cz - 0.7);
      if (r && !e.c.length) return t(r.x, r.z - 0.95);
      if (e.c.length) { let a = this.ds[e.c[0]]; if (a.n < stockLimit(a.k) - 2) return t(a.x, a.z - 1); }
      let o = Object.values(this.ds).filter(a => this.ov[a.k].n > 0).sort((a, f) => a.n / stockLimit(a.k) - f.n / stockLimit(f.k))[0];
      if (o && e.c.length < this.up("cap")) return t(this.ov[o.k].x, this.ov[o.k].z + 0.95);
      if (r) return t(r.x, r.z - 0.95);
      e.ai = [0, 0];
    }
    update(e, t) {
      this.t += e;
      let s = this.P, i = this.me;
      Z3().forEach(a => a.begin());
      i.sp = (4.6 * this.up("spd")) / 100;
      i.run = i.sp * 1.28;
      this.auto && this.ai();
      i.move(e, this.r, !1);
      let r = this.up("cap");
      I9(this.r, e);
      this.wt -= e;
      if (this.wt < 0) {
        this.wt = 52;
        this.wave = 13;
        P9(this.r, 9);
        N0("chime");
        F1(`<b>${this.spec.transport} 도착!</b> 손님이 몰려옵니다`, "hot", 2400);
      }
      this.wave -= e;
      this.sp -= e;
      if (this.sp < 0) {
        let a = Object.keys(this.ds).length;
        this.spawn();
        this.sp = (this.wave > 0 ? 0.55 : 2.7 / (1 + a * 0.34)) * x0(0.7, 1.3);
      }

      // Bug fix: decrement pickup cooldown ONCE per frame (not once per oven!)
      i.gt = (i.gt || 0) - e;
      i.dt = (i.dt || 0) - e;

      for (let a of Object.values(this.ov)) {
        if (a.n < 14) {
          a.t += (e * this.up("oven")) / 100;
          if (a.t > S1[a.k].bake) {
            a.t = 0; a.n++; a.pop = 1;
            Math.hypot(a.x - i.x, a.z - i.z) < 6 && N0("puff");
            this.pf.add(a.x + x0(-0.4, 0.4), 1.1, a.z, 2, 0.4);
          }
        }
        a.pop = Math.max(0, (a.pop || 0) - e * 4);
        // Warm steam or sizzle drifting up from cooking stations
        const steam = STATION_KINDS[stationKind(this.spec, a.k)].steam;
        if (steam) {
          a.st += e;
          if (a.st >= steam.rate) {
            a.st = 0;
            this.pf.add(a.x + x0(-steam.x, steam.x), steam.y, a.z - 1.47 + steam.z, 1, steam.spread);
          }
        }
        for (let c = 0; c < a.n; c++) {
          let l = a.k === "siru" ? 3 : 4, h = a.k === "siru" || a.k === "baguette" || a.k === "roll", u = h ? 1 : 2, d = Math.floor(c / (l * u)), x = c % (l * u);
          s.b[a.k].put(a.x + ((x % l) - (l - 1) / 2) * (h ? 0.5 : 0.42), 0.885 + d * E9(a.k) * 0.84 + (c === a.n - 1 ? a.pop * 0.3 : 0), a.z + (u > 1 ? Math.floor(x / l) - 0.5 : 0) * 0.36, h ? 0 : c, k4(a.k) * (h ? 0.8 : 0.9));
        }
        let p = Math.abs(i.x - a.x) < 1.25 && i.z - a.z < 1.25 && i.z > a.z;
        K3(a.x, a.z + 0.82, 1.9, 0.6, p ? N9 : Xa);
        if (p && a.n > 0 && i.c.length < r && i.gt <= 0) {
          i.gt = 0.085;
          a.n--;
          i.c.push(a.k);
          N0("grab");
          this.fly.add(a.k, [a.x, 1.2, a.z], () => [i.x + Math.sin(i.ry) * 0.5, 1.3, i.z + Math.cos(i.ry) * 0.5], 0.18);
          this.tu(0);
        }
        p && i.c.length >= r && G1.put("full", "<b>가득 찼어요</b>", i.x, 2.5, i.z, "tb");
      }

      for (let a of Object.values(this.ds)) {
        let f = stockLimit(a.k);
        for (let u = 0; u < a.n; u++) {
          let [d, x, g] = l5(a.x, a.z, u, a.k);
          s.b[a.k].put(d, x, g, a.k === "baguette" ? 0.12 : a.k === "siru" || a.k === "roll" ? 0 : u * 1.7, k4(a.k) * 0.92);
        }
        let p = Math.max(0, Math.abs(i.x - a.x) - a.w / 2), c = Math.max(0, Math.abs(i.z - a.z) - 0.65), l = Math.hypot(p, c) < 0.8, h = i.c.includes(a.k);
        h && K3(a.x, a.z, a.w + 0.9, 2.2, l ? N9 : Wa);
        if (l && h && a.n < f && i.dt <= 0) {
          i.dt = 0.075;
          let u = i.c.lastIndexOf(a.k);
          i.c.splice(u, 1);
          let d = l5(a.x, a.z, a.n, a.k);
          a.n++;
          N0("drop");
          this.fly.add(a.k, [i.x, 1.3, i.z], [d[0], d[1], d[2]], 0.16);
          this.tu(1);
        }
        G1.put("d" + a.k, `<b>${S1[a.k].n}</b><i class="${a.n ? "" : "no"}">${a.n}/${f}</i>`, a.x, 1.75, a.z, "tb" + (a.n ? "" : " nd"));
      }

      for (let a of this.crew) {
        let f = a.step(e, this.up("crew") / 100);
        a.t -= e;
        if (a.st === "idle") {
          let p = Object.values(this.ds).filter(c => this.ov[c.k].n > 1 && c.n < stockLimit(c.k) - 3 && !this.crew.some(l => l !== a && l.k === c.k && l.st !== "idle")).sort((c, l) => c.n / stockLimit(c.k) - l.n / stockLimit(l.k))[0];
          if (p && a.t < 0) { a.k = p.k; let c = this.ov[p.k]; a.go(c.x + x0(-0.6, 0.6), c.z + 1); a.face(c.x, c.z); a.st = "o"; }
        } else if (a.st === "o" && f) {
          if (a.t < 0) {
            a.t = 0.13;
            let p = this.ov[a.k];
            if (p.n > 0 && a.c.length < 6 + this.lv("crew")) { p.n--; a.c.push(a.k); }
            else if (a.c.length) { let c = this.ds[a.k]; a.go(c.x + x0(-0.7, 0.7), c.z - 1.05); a.face(c.x, c.z); a.st = "d"; }
            else a.st = "idle";
          }
        } else if (a.st === "d" && f && a.t < 0) {
          a.t = 0.12;
          let p = this.ds[a.k];
          a.c.length && p.n < stockLimit(p.k) ? (a.c.pop(), p.n++) : a.c.length || ((a.st = "idle"), (a.t = 0.2));
        }
        a.draw(a.c.length ? 1 : 0);
        a.c.length && c5(a.x, a.z, a.ry, a.c, 0, 0);
      }

      this.npc = this.npc.filter(a => {
        let f = a.step(e);
        if (a.st === "w" && f) {
          a.pt += e;
          a.t -= e;
          if (a.t < 0) {
            a.t = 0.3;
            if (a.d.n > 0) {
              a.d.n--; a.w1.n--; a.c.push(a.d.k); a.pt = 0;
              this.fly.add(a.d.k, [a.d.x, 1.1, a.d.z], [a.x, 1.2, a.z], 0.2);
              a.w1.n <= 0 && this.toD(a);
            }
          }
          a.pt > 26 && (a.c.length ? (a.w.forEach(u => (u.n = 0)), this.toD(a)) : ((a.st = "out"), (a.sad = 1), a.go(2.9, 7.8)));
          a.pt > 2 && G1.put("w" + (a.tid ||= ++this.id), `<u style="background:${S1[a.d.k].c}"></u>${a.w1.n}`, a.x, 2.05, a.z, "want" + (a.pt > 16 ? " mad" : ""));
        } else if (a.st === "q") {
          let u = a.rg.q.indexOf(a);
          u !== a.qi && ((a.qi = u), a.go(a.rg.x + Math.min(u, 6) * 0.8, a.rg.z + 1.05 + (u > 6 ? 0.7 : 0)), a.face(a.rg.x, a.rg.z));
        } else if (a.st === "out" && f) return !1;
        let p = a.x - i.x, c = a.z - i.z, l = Math.hypot(p, c);
        if (l < 0.5 && l > 0.001) { let u = (0.5 - l) / l; a.x += p * u * 0.5; a.z += c * u * 0.5; }
        let h = a.c.length && a.st !== "out";
        a.draw(h ? 1 : 0, a.st === "out" && a.c.length ? _1.bag : 0, a.sad ? { le: 0.2 } : {});
        h && c5(a.x, a.z, a.ry, a.c.slice(0, 6), 0, 0);
        return !0;
      });

      for (let a of this.rg) {
        if (!a) continue;
        a.crew && (a.crew.step(e), a.crew.draw(0.8));
        let f = Math.abs(i.x - a.x) < 1.1 && i.z < a.z - 0.3 && i.z > a.z - 1.75;
        if (!a.crew) {
          K3(a.x, a.z - 0.98, 2, 0.9, f ? N9 : Hm);
          customerAtCounter(a.q[0]) && G1.put("rg" + a.i, f ? "<b>계산 중</b>" : "<b>계산대 비었음</b>", a.x, 1.5, a.z - 0.6, "tb nd");
        }
        let p = a.q[0];
        if (p && customerAtCounter(p) && p.qi === 0 && (f || a.crew)) {
          a.t += e * (a.crew ? this.up("crew") / 100 : 1.3);
          if (a.t > 0.95) {
            a.t = 0;
            a.q.shift();
            let l = Math.round(((p.c.reduce((h, u) => h + S1[u].p, 0) * this.up("price")) / 100) / 100) * 100;
            a.cash += l;
            this.s.tot += l;
            N0("cash");
            for (let h = 0; h < 3; h++) this.fly.add("cash", [p.x, 1.3, p.z], [a.cx, 0.3, a.cz], 0.3, null, h * 0.06);
            p.st = "out";
            p.go(2.9, 7.8);
            this.goal();
            this.tu(2);
            m2();
          }
        }
        let c = Math.min(60, Math.ceil(a.cash / Math.max(1700, this.rate() * 0.7)));
        for (let l = 0; l < c; l++) s.cash.put(a.cx + ((l % 2) - 0.5) * 0.34, Math.floor(l / 6) * 0.045, a.cz + ((Math.floor(l / 2) % 3) - 1) * 0.18, 0, 1);
        K3(a.cx, a.cz, 1, 1, a.cash ? N9 : Xa);
        a.cash && G1.put("c" + a.i, `<b>${K1(a.cash)}</b>`, a.cx, 0.9 + c * 0.008, a.cz, "tb cash");
        if (a.cash && Math.hypot(i.x - a.cx, i.z - a.cz) < 1.35) {
          let l = a.cash;
          a.cash = 0;
          p0.won += l;
          for (let h = 0; h < Math.min(14, 3 + c); h++) this.fly.add("cash", [a.cx, 0.3, a.cz], () => [i.x, 1.2, i.z], 0.26, h ? null : () => N0("coin"), h * 0.025);
          this.tu(3);
          m2();
        }
      }

      for (let a of this.pads) {
        let f = S1[a.id] ? 2.3 : 1.7, p = 1.5;
        if (Math.abs(i.x - a.x) < f / 2 + 0.15 && Math.abs(i.z - a.z) < p / 2 + 0.15 && i.s < 1.2 && p0.won > 0 && a.paid < a.c) {
          let l = Math.min(p0.won, a.c - a.paid, Math.max(200, Math.ceil((a.c * e) / 0.9)));
          p0.won -= l;
          a.paid += l;
          this.pp[a.id] = a.paid;
          this.s.st["p" + a.id] = a.paid;
          if ((a.k = (a.k || 0) + e) > 0.06) {
            a.k = 0;
            this.fly.add("coin", [i.x, 1.1, i.z], [a.x, 0, a.z], 0.25);
            N0("coin");
          }
        }
        K3(a.x, a.z, f, p, Wa, Math.min(1, a.paid / a.c));
        G1.put("p" + a.id, `<b>${a.n}</b><i>${K1(a.c - a.paid)}</i>`, a.x, 0.7, a.z, "tb buy");
        if (a.paid >= a.c) {
          this.s.un.push(a.id);
          N0("unlock");
          this.make(a.id);
          this.pf.add(a.x, 0.6, a.z, 26, 1.8);
          H2(`<small>새로 열림</small>${a.n}`, "go", 1300);
          a.id === "cash1" && this.tu(4);
          if (this.s.un.length - 1 >= 3) unlockAch("tycoon3");
          this.refresh();
          m2();
          if (S1[a.id]) {
            i.z += 1.5;
            this.r.clip(i, 0.33); // Bug fix: prevent clipping into nearby display!
          }
          a.id === "gold" && setTimeout(() => { N0("win"); H2(`<small>모든 시설 완성</small>${this.spec.finalName}`, "go", 3600); }, 1500);
          break;
        }
      }

      this.gold && s.b[this.spec.firstProduct].put(2.9, 0.95 + Math.sin(t * 2) * 0.06, 3.4, t * 0.8, 13);
      i.draw(t, 2);
      i.wob = Math.min(0.5, i.s * 0.06);
      this.fly.tick(e);
      this.pf.tick(e);
      Z3().forEach(a => a.end());
      i.cam(e, this.r, { d: 1.02 });
      this.uk = (this.uk || 0) + e;
      let o = Math.floor(p0.won);
      if (o !== this.lastM) {
        this.uM.textContent = K1(o);
        if (o > this.lastM && this.lastM >= 0) {
          this.uP.classList.remove("hit");
          this.uP.offsetWidth;
          this.uP.classList.add("hit");
        }
        this.lastM = o;
        this.syncPanel(); // Live-sync upgrade panel affordability!
      }
      if (this.uk > 0.25) {
        this.uk = 0;
        this.uTr.children[1].textContent = this.wave > 0 ? "손님 몰림!" : `${this.spec.nextArrival} ${Math.ceil(this.wt)}초`;
        this.uTr.classList.toggle("hot", this.wave > 0);
        this.uTr.querySelector("i").style.transform = `scaleX(${this.wave > 0 ? this.wave / 13 : 1 - this.wt / 52})`;
        let canCnt = this.upgrades.filter(([f, , , p]) => this.lv(f) < 8 && p0.won >= Math.round((p * 1.75 ** this.lv(f)) / 1e3) * 1e3).length;
        this.uB.classList.toggle("can", canCnt > 0);
        this.uB.innerHTML = `업그레이드${canCnt ? ` (${canCnt})` : ""}${je ? "" : " <kbd>U</kbd>"}`;
      }
      this.sv = (this.sv || 0) + e;
      this.sv > 4 && ((this.sv = 0), this.store());
    }
    store() {
      let e = this.s.st;
      for (let t of Object.values(this.ov)) e["o" + t.k] = t.n;
      for (let t of Object.values(this.ds)) e["d" + t.k] = t.n;
      for (let t of this.rg) t && (e["c" + t.i] = t.cash);
      this.s.at = Date.now();
      m2();
    }
    dispose() {
      this.store();
      this.pn && (this.pn.remove(), (this.pn = null));
      Je.delete("KeyU");
      this.r.dispose();
      d4();
    }
  };

/* ---------------- Stages, Menu, Modals & Upgraded Features ---------------- */
var O2 = null, a2 = null, H1 = 0, d5 = !1, et = 0, Xm = 0, tt = null, D0 = null, m5 = 0, k9 = !0, qm = 0,
  $m = [
    ["shoes", "운동화", "달리기가 빨라집니다", 25e3, 4],
    ["bag", "보온 가방", "부딪혔을 때 상품을 보호합니다", 18e3, 4],
    ["tray", "넓은 쟁반", "쟁반이 덜 흔들립니다", 18e3, 4],
    ["boost", "부스터 통", "부스터를 하나 더 들고 출발하고 더 오래 갑니다", 22e3, 4],
    ["spring", "점프 신발", "점프 부스터가 더 높이 뜹니다", 16e3, 3]
  ],
  B4 = n => { tt || ((Xm = 1), (tt = n)); },
  nt = () => {
    a2 && (a2.dispose(), (a2 = null));
    wa();
    ga();
    d5 = !1;
  },
  A6 = (n = 0) => { l9(n); x6(p0.tod); k9 = !0; };

var DOCK_ICONS = {
  rank: '<svg viewBox="0 0 24 24"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
  dex: '<svg viewBox="0 0 24 24"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
  ach: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
  shop: '<svg viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
  set: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>'
};

var refreshMenuRight = null;

function st() {
  nt();
  O2 = "menu";
  F4("menu");
  m5 = 0;
  ii(null);
  $3.className = "scr station";
  $3.scrollTop = 0;

  const region = activeRegion;
  $3.dataset.region = region.id;
  const frame = r0("main", "station-frame", "", $3);
  const header = r0("header", "station-header", "", frame);
  r0("div", "station-brand", `<img src="./assets/jangteo-icon.png" width="38" height="38" alt=""><span>${GAME_TITLE}</span>`, header);
  const nav = r0("nav", "station-nav", "", header);
  nav.setAttribute("aria-label", "게임 메뉴");
  let shopButton;
  for (const [icon, label, action] of [
    ["rank", "순위표", () => Qa(region.stops[H1]?.course ?? "main")],
    ["dex", region.shopMenu, openBreadDex],
    ["ach", "스탬프", openStampBook],
    ["shop", "장비", Ym],
    ["set", "설정", openSettings]
  ]) {
    const button = d1("station-tool", `${DOCK_ICONS[icon]}<span>${label}</span>`, nav, action);
    if (icon === "shop") shopButton = button;
  }
  const wallet = r0("div", "station-wallet", "<span>내 지갑</span><b></b>", header);

  const picker = r0("div", "region-picker", "<span>지역 선택</span>", frame);
  const regionButtons = r0("div", "region-buttons", "", picker);
  regionButtons.setAttribute("role", "group");
  regionButtons.setAttribute("aria-label", "지역 선택");
  for (const destination of REGIONS) {
    const option = d1("region-option", destination.name, regionButtons, () => selectRegion(destination));
    option.dataset.region = destination.id;
    option.setAttribute("aria-pressed", destination === region);
  }

  const hero = r0("section", "station-hero", "", frame);
  const welcome = r0("div", "station-welcome", `<p class="station-kicker">${region.kicker}</p><h1><span class="station-title-main">${GAME_TITLE}</span> <span class="station-title-region">${region.name}</span></h1><p class="station-intro">${region.intro}</p>`, hero);
  const actions = r0("div", "station-actions", "", welcome);
  const start = d1("station-start", '<span></span><span aria-hidden="true">→</span>', actions, () => E6(H1));
  d1("station-practice", "조작 연습", actions, openPractice);
  const cover = r0("img", "station-cover", void 0, hero);
  Object.assign(cover, {
    src: region.cover,
    alt: region.coverAlt,
    width: 1200,
    height: 800
  });

  const grid = r0("div", "station-grid", "", frame);
  const route = r0("section", "station-card station-route", `<h2>${region.routeTitle}</h2>`, grid);
  const track = r0("ol", "station-track", "", route);
  const mainStopCount = region.stops.filter(stop => !stop.mode && !stop.secondary).length;
  track.style.setProperty("--station-stops", mainStopCount);
  const sideTrips = region.stops.some(stop => stop.mode || stop.secondary) ? r0("div", "station-side-trips", "", route) : null;
  const info = r0("p", "station-route-info", "", route);
  info.setAttribute("aria-live", "polite");
  const stops = region.stops.map((stage, index) => {
    const main = !stage.mode && !stage.secondary;
    const grade = p0.grades[index];
    const icon = main ? index + 1 : stage.mode === "tycoon" ? DOCK_ICONS.shop : DOCK_ICONS.rank;
    return d1(main ? "station-stop" : "station-side-trip",
      `<span class="station-marker" aria-hidden="true">${icon}</span><span class="station-stop-text"><b>${stage.n}</b><small>${stage.k}</small></span>${"SABC".split("").includes(grade) ? `<span class="station-grade" aria-label="최고 ${grade} 등급">${grade}</span>` : ""}`,
      main ? r0("li", "", "", track) : sideTrips,
      () => { H1 = index; syncSelection(); }
    );
  });

  const ticket = r0("section", "station-card station-ticket", '<div class="station-ticket-head"><h2>출발 준비</h2><span></span></div>', grid);
  const ticketContent = r0("div", "", "", ticket);
  const choices = r0("div", "station-options", "", ticket);
  const optionGroup = (label, options, getValue, setValue) => {
    const group = r0("div", "station-option", `<span>${label}</span>`, choices);
    const buttons = r0("div", "station-segment", "", group);
    buttons.setAttribute("role", "group");
    buttons.setAttribute("aria-label", label);
    const controls = options.map(([value, name]) => d1("", name, buttons, () => {
      setValue(value);
      m2();
      syncSelection();
    }));
    return () => controls.forEach((button, index) => button.setAttribute("aria-pressed", getValue() === options[index][0]));
  };
  const syncDifficulty = optionGroup("난이도", region.courses.main.settings.map((config, index) => [index, config.n]), () => p0.diff, value => { p0.diff = value; });
  const syncTime = optionGroup("시간대", Object.entries(f9).map(([key, config]) => [key, config.n]), () => p0.tod, value => { p0.tod = value; });
  const list = r0("details", "station-checklist", `<summary>${region.item} 심부름 목록</summary>`, ticket);
  const breads = r0("div", "", "", list);
  const ticketStart = d1("station-ticket-start", "", ticket, () => E6(H1));

  function syncSelection() {
    const stage = region.stops[H1];
    const isTycoon = stage.mode === "tycoon";
    stops.forEach((button, index) => button.setAttribute("aria-pressed", index === H1));
    info.textContent = stage.s;
    start.firstElementChild.textContent = stage.label ?? `${stage.n}부터 시작`;
    ticketStart.textContent = isTycoon ? "가게 운영 시작" : "이 여정 시작";
    ticket.querySelector(".station-ticket-head span").textContent = stage.n;
    choices.hidden = list.hidden = isTycoon;

    if (isTycoon) {
      const shop = p0.ty;
      const kind = region.tycoon.kind;
      ticketContent.innerHTML = `<div class="station-ticket-stat"><span>누적 매출</span><b>${K1(shop?.tot || 0)}</b></div><p>${shop ? `하던 ${kind}에서 이어서 영업하세요.` : `${kind}에서 상품을 준비해 손님에게 판매해 보세요.`}</p>`;
      return;
    }
    const course = region.courses[stage.course];
    const trip = course.settings[p0.diff];
    const count = Object.values(trip.l).reduce((sum, value) => sum + value, 0);
    const best = stage.course === "extra" ? p0.bestx : p0.best;
    ticketContent.innerHTML = `<div class="station-ticket-stat"><span>${course.departure} 출발까지</span><b>${Ke(trip.t * stage.time)}</b></div><p>전체 주문 ${count}개 · ${course.storeDescription}${best ? ` · 최고 보상 ${K1(best)}` : ""}</p>`;
    breads.innerHTML = Object.entries(trip.l).map(([key, amount]) => `<div><span>${S1[key].n}</span><b>${amount}개</b></div>`).join("");
    syncDifficulty();
    syncTime();
  }

  refreshMenuRight = () => {
    wallet.querySelector("b").textContent = K1(p0.won);
    const canBuyGear = $m.some(([key, , , price, max]) => {
      const level = p0.up[key] || 0;
      return level < max && p0.won >= price * (level + 1);
    });
    shopButton.dataset.affordable = canBuyGear;
    shopButton.title = canBuyGear ? "구매 가능한 장비가 있어요" : "장비 상점";
    syncSelection();
  };
  refreshMenuRight();
  r0("footer", "station-footer", region.footer, frame);
}

function selectRegion(region) {
  if (activeRegion === region || tt || a2 || !$3.classList.contains("station")) return;
  flushSave();
  activeRegion = region;
  p0 = loadSave(region);
  D0 = null;
  H1 = 0;
  try { localStorage.setItem(REGION_KEY, region.id); } catch {}
  applyGraphicsQuality(p0.qual);
  _9(Boolean(p0.mute));
  fpsEl.style.display = p0.showFps ? "block" : "none";
  Q2.marks();
  st();
  $3.querySelector(`.region-option[data-region="${region.id}"]`)?.focus({ preventScroll: true });
}

function openPractice() {
  const [panel, close] = openModal("조작 연습", { cls: "sm" });
  const course = activeRegion.courses.main;
  const goal = x3[course.steps[0].leg].goal;
  r0("p", "lead", `${course.start}에서 ${goal}까지 시간 제한 없이 달려 보세요. 연습 플레이는 지갑, 순위, 스탬프에 반영되지 않습니다.`, panel);
  r0("div", "set-sec practice-keys", je
    ? "왼쪽 조이스틱으로 이동하고, 오른쪽 버튼으로 달리거나 점프하세요."
    : `${m4("W", "A", "S", "D")} 이동 · ${m4("Shift")} 질주<br>${m4("Space")} 점프 · ${m4("E")} 부스터`, panel);
  d1("start", "연습 시작", panel, () => {
    close();
    E6(0, true);
  });
}

/* ---------------- Equipment Shop Modal (No Menu Rebuild Bug!) ---------------- */
function Ym() {
  const [e] = openModal("장비 상점", {
    onClose: () => { if (O2 === "menu" && refreshMenuRight) refreshMenuRight(); }
  });
  let render = () => {
    e.querySelectorAll(".row,.wl").forEach(s => s.remove());
    r0("div", "wl", `<span>보유 지갑</span><b>${K1(p0.won)}</b>`, e);
    for (let [s, i, r, o, a] of $m) {
      let f = p0.up[s] || 0, p = o * (f + 1),
        c = r0("div", "row", `<div><b>${i}</b><span>${r}</span><s>${"<i></i>".repeat(f)}${"<u></u>".repeat(a - f)}</s></div>`, e);
      d1("buy" + (f >= a || p0.won < p ? " no" : ""), f >= a ? "최고" : K1(p), c, () => {
        if (f >= a || p0.won < p) return;
        p0.won -= p;
        p0.up[s] = f + 1;
        N0("unlock");
        m2();
        render();
      });
    }
  };
  render();
}

/* ---------------- NEW: Bread Encyclopedia Modal (빵 도감) ---------------- */
function openBreadDex() {
  const { products, lore: loreByProduct, item, dexTitle } = activeRegion;
  const keys = Object.keys(products);
  const [panel] = openModal(dexTitle, { cls: "wide" });
  const collected = keys.filter(k => (p0.dex[k] || 0) > 0).length;
  r0("div", "dex-meta", `<span>수집한 ${item}</span><b>${collected} / ${keys.length}</b>`, panel);
  const filters = r0("div", "dex-filters", "", panel);
  const search = r0("input", "dex-search", void 0, filters);
  search.type = "search";
  search.placeholder = `${item} 이름 또는 지점 검색`;
  search.setAttribute("aria-label", search.placeholder);
  const tabs = r0("div", "tabs dex-tabs", "", filters);
  let active = "all";
  const controls = [["all", "전체"], ["owned", "수집"], ["missing", "미수집"]].map(([key, label]) =>
    d1("", label, tabs, () => { active = key; render(); })
  );
  const results = r0("p", "dex-results", "", panel);
  results.setAttribute("role", "status");
  const grid = r0("div", "dex-grid", "", panel);
  const normalize = text => text.normalize("NFC").toLowerCase().replace(/\s+/g, "");
  function render() {
    controls.forEach((button, index) => {
      const selected = ["all", "owned", "missing"][index] === active;
      button.classList.toggle("on", selected);
      button.setAttribute("aria-pressed", selected);
    });
    grid.replaceChildren();
    const query = normalize(search.value);
    for (const key of keys) {
      const bread = products[key], lore = loreByProduct[key];
      const count = Number(p0.dex[key]) || 0;
      if ((active === "owned" && !count) || (active === "missing" && count)) continue;
      if (query && ![bread.n, lore.branch].some(value => normalize(value).includes(query))) continue;
      r0(
        "div",
        "dex-card" + (count ? "" : " locked"),
        `<div class="dex-orb" style="background:${bread.c}">${count ? "✓" : "?"}</div><div class="dex-body"><div class="dex-top"><b>${bread.n}</b><span class="dex-tag${lore.branch.includes("한정") ? " only" : ""}">${lore.branch}</span></div><p class="dex-desc">${lore.desc}</p><div class="dex-foot"><span>${K1(bread.p)}</span>${count ? `<em>누적 ${count}개 구매</em>` : "<span>미수집</span>"}</div></div>`,
        grid
      );
    }
    results.textContent = grid.childElementCount ? `${item} ${grid.childElementCount}종` : `조건에 맞는 ${item}이 없어요.`;
  }
  search.addEventListener("input", render);
  render();
}

/* ---------------- NEW: Stamp Book / Achievements Modal (스탬프 투어) ---------------- */
function openStampBook() {
  const [panel] = openModal(`${activeRegion.name} 스탬프 투어`, {
    cls: "wide",
    onClose: () => { if (O2 === "menu" && refreshMenuRight) refreshMenuRight(); }
  });
  const achievements = activeRegion.achievements;
  const doneCnt = achievements.filter(item => p0.ach.includes(item.id)).length;
  r0("div", "dex-meta", `<span>미션 달성 보상</span><b>${doneCnt} / ${achievements.length}</b>`, panel);
  const list = r0("div", "ach-list", "", panel);
  for (let a of achievements) {
    const done = p0.ach.includes(a.id);
    r0(
      "div",
      "ach-card" + (done ? " done" : ""),
      `<div class="ach-stamp">${a.icon}</div><div class="ach-info"><b>${a.title}</b><span>${a.desc}</span></div><div class="ach-rew">${done ? "달성 ✓" : "+" + K1(a.reward)}</div>`,
      list
    );
  }
}

/* ---------------- NEW: Settings & Controls Modal (설정 · 조작법) ---------------- */
function openSettings() {
  const [panel] = openModal("설정 · 조작법");

  // 1. Audio section
  const sAudio = r0("div", "set-sec", "", panel);
  const rMute = r0("div", "set-row", "<div><b>전체 소리</b><small>배경음악과 효과음 음소거</small></div>", sAudio);
  const bMute = d1("tgl" + (!p0.mute ? " on" : ""), p0.mute ? "꺼짐" : "켜짐", rMute, () => {
    p0.mute = p0.mute ? 0 : 1;
    _9(p0.mute);
    m2();
    bMute.className = "tgl" + (!p0.mute ? " on" : "");
    bMute.textContent = p0.mute ? "꺼짐" : "켜짐";
  });

  const rBgm = r0("div", "set-row", `<div><b>배경음악 볼륨</b><small id="bgmPct">${Math.round((p0.bgmVol ?? 0.7) * 100)}%</small></div>`, sAudio);
  const bgmIn = document.createElement("input");
  Object.assign(bgmIn, { type: "range", min: 0, max: 100, value: Math.round((p0.bgmVol ?? 0.7) * 100) });
  bgmIn.setAttribute("aria-label", "배경음악 볼륨");
  bgmIn.addEventListener("input", () => {
    p0.bgmVol = bgmIn.value / 100;
    rBgm.querySelector("#bgmPct").textContent = bgmIn.value + "%";
    syncAudioGains();
    m2();
  });
  rBgm.append(bgmIn);

  const rSfx = r0("div", "set-row", `<div><b>효과음 볼륨</b><small id="sfxPct">${Math.round((p0.sfxVol ?? 0.85) * 100)}%</small></div>`, sAudio);
  const sfxIn = document.createElement("input");
  Object.assign(sfxIn, { type: "range", min: 0, max: 100, value: Math.round((p0.sfxVol ?? 0.85) * 100) });
  sfxIn.setAttribute("aria-label", "효과음 볼륨");
  sfxIn.addEventListener("input", () => {
    p0.sfxVol = sfxIn.value / 100;
    rSfx.querySelector("#sfxPct").textContent = sfxIn.value + "%";
    syncAudioGains();
    m2();
  });
  rSfx.append(sfxIn);

  // 2. Graphics & Assist section
  const sGfx = r0("div", "set-sec", "", panel);
  r0("div", "set-row", "<div><b>그래픽 품질</b><small>기기가 느리면 보통 또는 가벼움을 선택하세요</small></div>", sGfx);
  const qTabs = r0("div", "tabs", "", sGfx);
  const drawQual = () => {
    qTabs.innerHTML = "";
    [["auto", "자동"], ["high", "높음"], ["mid", "보통"], ["low", "가벼움"]].forEach(([val, lbl]) => {
      d1(p0.qual === val ? "on" : "", lbl, qTabs, () => {
        applyGraphicsQuality(val);
        drawQual();
      });
    });
  };
  drawQual();

  const rAuto = r0("div", "set-row", "<div><b>자동 전진 보조</b><small>달리기 구간에서 W를 누르지 않아도 앞으로 달립니다</small></div>", sGfx);
  const bAuto = d1("tgl" + (p0.autoRun ? " on" : ""), p0.autoRun ? "켜짐" : "꺼짐", rAuto, () => {
    p0.autoRun = p0.autoRun ? 0 : 1;
    m2();
    bAuto.className = "tgl" + (p0.autoRun ? " on" : "");
    bAuto.textContent = p0.autoRun ? "켜짐" : "꺼짐";
  });

  const rFps = r0("div", "set-row", "<div><b>FPS 성능 표시</b><small>화면 왼쪽 아래에 실시간 프레임 표시</small></div>", sGfx);
  const bFps = d1("tgl" + (p0.showFps ? " on" : ""), p0.showFps ? "켜짐" : "꺼짐", rFps, () => {
    p0.showFps = p0.showFps ? 0 : 1;
    fpsEl.style.display = p0.showFps ? "block" : "none";
    m2();
    bFps.className = "tgl" + (p0.showFps ? " on" : "");
    bFps.textContent = p0.showFps ? "켜짐" : "꺼짐";
  });

  // 3. Controls Cheat Sheet
  const sKeys = r0("div", "set-sec", '<b>키보드 조작법</b><div class="keys-grid"><div><span>이동</span><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span></div><div><span>전력 질주</span><span><kbd>Shift</kbd></span></div><div><span>점프 / 2단</span><span><kbd>Space</kbd></span></div><div><span>부스터 사용</span><span><kbd>E</kbd></span></div><div><span>카메라 시점</span><span><kbd>V</kbd></span></div><div><span>길로 복귀</span><span><kbd>R</kbd></span></div><div><span>타이쿤 업글</span><span><kbd>U</kbd></span></div><div><span>일시정지</span><span><kbd>Esc</kbd></span></div></div>', panel);

  // 4. Save Data Management
  const sData = r0("div", "set-sec", `<p class="lead">${activeRegion.name} 지역의 저장 데이터</p>`, panel);
  const dataFx = r0("div", "duo", "", sData);
  d1("btn-sec", "저장 백업 (JSON)", dataFx, () => {
    flushSave();
    const blob = new Blob([JSON.stringify(p0, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    const url = URL.createObjectURL(blob);
    a.href = url;
    a.download = `bbang-rush-${activeRegion.id}-save-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    F1("저장 파일을 내려받았어요", "good", 1800);
  });
  let resetConfirm = 0;
  const resetBtn = d1("btn-sec btn-danger", "저장 초기화", dataFx, () => {
    if (!resetConfirm) {
      resetConfirm = 1;
      resetBtn.textContent = "정말 초기화할까요?";
      return;
    }
    // Dispose the active shop before replacing state, since dispose saves its stock.
    nt();
    Object.assign(p0, structuredClone(ri));
    try { if (activeRegion.legacySaveKey) localStorage.removeItem(activeRegion.legacySaveKey); } catch {}
    applyGraphicsQuality(p0.qual);
    _9(p0.mute);
    fpsEl.style.display = "none";
    flushSave();
    Q2.marks();
    H1 = 0;
    st();
    F1("저장 데이터를 초기화했습니다", "hot", 2200);
  });
}

/* ---------------- Leaderboard & Ghost Trace Modals ---------------- */
var Za = n => String(n).replace(/[&<>"']/g, e => `&#${e.charCodeAt(0)};`);

function Ka(n) {
  let e = r0("label", "nick", "<span>별명</span>", n), t = r0("input", "", void 0, e);
  Object.assign(t, { maxLength: 8, value: p0.nick, placeholder: "8자까지", autocomplete: "off", spellcheck: !1, enterKeyHint: "done" });
  for (let s of ["keydown", "keyup"])
    t.addEventListener(s, i => {
      s === "keydown" && i.key === "Enter" && !i.isComposing && t.blur();
    });
  r0("small", "", "별명과 기록은 이 브라우저에 안전하게 저장됩니다.", n);
  return () => {
    let s = [...t.value.normalize("NFC").trim()].slice(0, 8).join("");
    return s ? ((p0.nick = s), m2(), !0) : (t.focus(), t.classList.add("no"), !1);
  };
}

var di = (n, e) => {
  let t = n.querySelector(".msg");
  t || (t = r0("p", "msg", "", n));
  t.textContent = e;
};

function Zm(n, e, t, s, courseKey) {
  n.querySelectorAll(".tbx").forEach(f => f.remove());
  let i = r0("div", "tbx", "", n), r = r0("div", "tabs", "", i);
  [["today", "오늘"], ["all", "전체"], ["hist", "내 최근 기록"]].forEach(([f, p]) => d1(f === t ? "on" : "", p, r, () => s(f)));
  if (t === "hist") {
    let a = r0("ol", "rkl", "", i);
    const hist = p0.history || [];
    if (!hist.length) {
      r0("p", "emp", "아직 완주 기록이 없습니다. 첫 여정을 시작해 보세요!", i);
      return;
    }
    hist.slice(0, 10).forEach((h, idx) => {
      r0("li", idx === 0 ? "me" : "", `<b>${h.grade}</b><span>${activeRegion.courses[h.course]?.name ?? ""} · ${activeRegion.courses[h.course]?.settings[h.diff]?.n ?? ""}</span><i>${h.got}/${h.tot}개 · ${h.date}</i><em>${K1(h.score)}</em>`, a);
    });
    return;
  }
  let o = e[t], a = r0("ol", "rkl", "", i);
  o.top.length || r0("p", "emp", "아직 기록이 없습니다. 첫 기록을 남겨 보세요.", i);
  o.top.forEach((f, p) => r0("li", f.me ? "me" : "", `<b>${p + 1}</b><span>${Za(f.n)}</span><i>${activeRegion.courses[courseKey]?.settings[f.d]?.n ?? ""} · ${f.h}/${f.t}개</i><em>${K1(f.s)}</em>`, a));
  o.me && o.me.rank > 10 && r0("li", "me out", `<b>${o.me.rank > 999 ? "999+" : o.me.rank}</b><span>${Za(p0.nick)}</span><i></i><em>${K1(o.me.score)}</em>`, a);
}

function Qa(n = "main", e = null, t = "today") {
  let [s, i] = openModal("순위표", { cls: "onl" });
  r0("p", "lead", `이 브라우저에 저장된 ${activeRegion.name} 지역의 기록입니다.${Object.keys(activeRegion.rivals).length ? " 게임의 라이벌 기록도 함께 표시합니다." : ""}`, s);
  let r = n, o = t, a = r0("div", "tabs big", "", s), f = r0("div", "", "", s),
    p = h => Zm(f, h, o, u => { o = u; p(h); }, r),
    c = async h => {
      a.innerHTML = "";
      for (const [key, course] of Object.entries(activeRegion.courses)) {
        d1(key === r ? "on" : "", course.name, a, () => { r = key; c(); });
      }
      f.innerHTML = "";
      if (h) return p(h);
      let u = r0("p", "emp", "불러오는 중", f), d = r;
      try {
        h = await Q2.top(r);
        if (d !== r || !s.isConnected) return;
        u.remove();
        p(h);
      } catch (x) {
        u.textContent = x.say || "순위표를 불러올 수 없습니다";
      }
    };
  c(e);
  let l = r0("div", "fx", "", s);
  d1("x", "닫기", l, i);
  if ((p0.localScores.main.length || p0.localScores.extra.length || p0.localMarks.length)) {
    let h = 0;
    d1("x sub", "내 기록 지우기", l, async u => {
      let d = u.currentTarget;
      if (!h) { h = 1; d.textContent = "한 번 더 누르면 내 순위와 흔적이 지워집니다"; return; }
      await Q2.forget();
      d.remove();
      c();
    });
  }
}

function Jm(n) {
  let [e, t] = openModal("순위에 올리기", { cls: "onl" }), s = Ka(e),
    i = d1("start", "올리기", e, async () => {
      if (!s() || i.disabled) return;
      i.disabled = !0;
      i.textContent = "올리는 중";
      try {
        let r = D0, o = await Q2.post({ score: { course: r.x ? "extra" : "main", diff: r.di, got: r.got, ok: r.ok, time: r.time, coins: r.coins, rk: r.rk } });
        p0.nick = o.nick;
        m2();
        t();
        n();
        N0("win");
        let a = o.today.me?.rank;
        H2(a <= 10 ? `오늘 ${a}등!` : "순위에 올렸어요", "go", 1300);
        Qa(r.courseKey, o);
      } catch (r) {
        i.disabled = !1;
        i.textContent = "올리기";
        di(e, r.say || "다시 해 주세요");
      }
    });
}

function jm(n) {
  let e = D0.sp,
    [t, s] = openModal("흔적 남기기", { cls: "onl" });
  r0("p", "lead", "다음 달리기 때 이 자리를 지나면 푸른 모습과 한마디가 나타납니다. 지나가면 부스터 보너스를 받습니다.", t);
  let i = 0, r = -1,
    a = r0("div", "spots", "", t),
    f = r0("div", "says", "", t),
    p = () => {
      a.innerHTML = f.innerHTML = "";
      e.forEach((h, u) => d1(u === i ? "on" : "", `<b>${h.kind ? "가장 빨랐던 곳" : h.last ? "기차를 놓친 곳" : "부딪힌 곳"}</b><i>${x3[h.leg].markName} ${Math.round(h.s)}m</i>`, a, () => { i = u; r = -1; p(); }));
      Ua[e[i].kind].forEach(h => d1(h === r ? "on" : "", w6[h], f, () => { r = h; p(); }));
    };
  p();
  let c = Ka(t),
    l = d1("start", "이 자리에 남기기", t, async () => {
      if (r < 0) return di(t, "한마디를 골라 주세요");
      if (!c() || l.disabled) return;
      l.disabled = !0;
      let h = e[i];
      try {
        await Q2.post({ mark: { leg: h.leg, s: Math.max(0, h.s), o: h.o, kind: h.kind, msg: r } });
        s();
        n();
        N0("unlock");
        F1("흔적을 남겼어요! 다음 달리기에서 만날 수 있습니다", "good", 3000);
      } catch (u) {
        l.disabled = !1;
        di(t, u.say || "다시 해 주세요");
      }
    });
}

var ef = (n, e) => {
    if (!Qt) return;
    const races = D0.course.steps.filter(step => x3[step.leg]?.race).length;
    let t = e && D0.startStep === 0 && D0.rk.length === races, s = r0("div", "duo", "", n);
    if (t) { let i = d1("", "순위에 올리기", s, () => Jm(() => i.remove())); }
    if (D0.sp.length) { let i = d1("", "흔적 남기기", s, () => jm(() => i.remove())); }
    e && !t && r0("small", "", "1장부터 달리면 순위에 올릴 수 있어요.", n);
  },
  tf = n => {
    if (O2 !== "run" || !a2) return;
    let e = D0.sp,
      t = (s, i) => {
        if (!s) return;
        let r = e.findIndex(o => !!o.last == !!s.last && o.kind === s.kind);
        r < 0 ? e.push(s) : i && (e[r] = s);
      };
    n && e.unshift({ ...a2.mark(0), last: 1 });
    t(a2.fallen, 1);
    (!e.top || a2.topv > e.top) && ((e.top = a2.topv), t(a2.fast, 1));
  };

/* ---------------- Game Flow & Stage Transitions ---------------- */
function E6(index, practice = false, startStep = null) {
  if (tt || O2 === "wait") return;
  const stop = activeRegion.stops[practice ? 0 : index];
  if (!stop) return;
  if (stop.mode === "tycoon") {
    B4(of);
    return;
  }

  const course = activeRegion.courses[stop.course];
  const difficulty = course.settings[p0.diff];
  const firstStep = startStep ?? stop.step;
  const skippedStores = new Set(course.steps.slice(0, firstStep).flatMap(step => step.store ? [step.store] : []));
  const got = {};
  for (const store of skippedStores) {
    for (const key of h3[store].only) {
      if (difficulty.l[key]) got[key] = difficulty.l[key];
    }
  }
  if (skippedStores.size) {
    for (const key of course.sharedProducts ?? []) {
      if (difficulty.l[key]) got[key] = difficulty.l[key] - 1;
    }
  }

  Q2.marks();
  D0 = {
    course, courseKey: stop.course, d: difficulty, di: p0.diff, practice, sp: [],
    from: index, startStep: firstStep, step: firstStep, list: difficulty.l, got,
    time: difficulty.t * stop.time, rank: 3, rk: [], coins: 0,
    comboBonus: 0, maxCombo: 0, ok: 100, hits: 0,
    gullDodged: 0, warm: null, warmResult: null
  };
  const wc = warmthConfig(activeRegion);
  if (wc && Object.keys(got).some(key => wc.warmProducts.includes(key) && got[key] > 0)) D0.warm = warmthInit(wc);
  const itxCfg = itxTrainConfig(activeRegion);
  D0.itx = itxCfg ? itxTrainInit(itxCfg) : null;
  B4(playCurrentStep);
}

function gi(chapter, title) {
  const banner = r0("div", "chap", `<i>${chapter > 0 ? chapter + "장" : "번외"}</i><b>${title}</b>`, G2);
  setTimeout(() => banner.classList.add("out"), 1500);
  setTimeout(() => banner.remove(), 2100);
}

function advanceCourse() {
  D0.step++;
  B4(playCurrentStep);
}

async function playCurrentStep() {
  const step = D0.course.steps[D0.step];
  if (!step) {
    tg();
    return;
  }
  const leg = x3[step.leg];
  const zone = leg?.z ?? activeRegion.resultZone;
  const transition = leg?.transition;
  if (transition || !p9(zone)) {
    nt();
    O2 = "wait";
    const overlay = transition ? showRouteTransition(leg) : r0("div", "zl", "지도를 펴는 중...", G2);
    const shownAt = performance.now();
    try {
      if (!p9(zone)) {
        await new Promise(resolve => setTimeout(resolve, 60));
        await y6(zone);
      }
      if (transition) {
        const remaining = (window.__sub > 1 ? 100 : 2100) - (performance.now() - shownAt);
        if (remaining > 0) await new Promise(resolve => setTimeout(resolve, remaining));
      }
    } catch (error) {
      overlay.remove();
      console.error(error);
      st();
      F1("지도를 불러오지 못했습니다. 다시 출발해 주세요.", "bad", 2400);
      return;
    }
    overlay.classList.add("out");
    setTimeout(() => overlay.remove(), 420);
  }

  if (leg) {
    D0.re = 0;
    nf(step.leg);
  } else {
    rf(step);
  }
}

function nf(id) {
  nt();
  O2 = "run";
  const leg = x3[id];
  A6(leg.z);
  a2 = new w9({
    leg: id,
    time: D0.time,
    ok: D0.ok,
    practice: D0.practice,
    end: result => {
      if (D0.practice) {
        B4(() => showPracticeResult(result, leg.goal));
        return;
      }
      tf();
      D0.time = result.time;
      D0.ok = result.ok;
      if (leg.race) {
        D0.rank = result.rank;
        D0.rk.push(result.rank);
      }
      D0.coins += result.coins;
      D0.travelers = result.travelers;
      D0.hits += result.hits;
      D0.comboBonus += result.comboBonus;
      D0.maxCombo = Math.max(D0.maxCombo, result.maxCombo);
      if (D0.coins >= 30) unlockAch("coupon30");
      advanceCourse();
    },
    fail: af
  });
  gi(...leg.intro);
  xi(true);
}

function showPracticeResult({ coins, hits }, goal) {
  nt();
  O2 = "menu";
  H1 = 0;
  A6(activeRegion.resultZone);
  F4("menu");
  $3.className = "scr res";
  const card = r0("div", "rc", `<h2>연습 완주!</h2><p>${goal}에 도착했어요.<br>쿠폰 ${coins}장 · 충돌 ${hits}번</p>`, $3);
  d1("start", "본편 출발하기", card, () => E6(0));
  const actions = r0("div", "fx", "", card);
  d1("lnk", "연습 다시 하기", actions, () => E6(0, true));
  d1("lnk", "처음 화면으로", actions, () => B4(st));
}

function rf(step) {
  nt();
  O2 = "in";
  const store = h3[step.store];
  const queued = !store.interior.station && step.rankQueue !== false;
  const beforeGot = { ...D0.got };
  a2 = new U9({
    br: step.store,
    list: D0.list,
    got: D0.got,
    time: D0.time,
    rank: queued ? D0.rank : 0,
    wait: queued ? (D0.rank - 1) * (step.queueSeconds ?? 0.9) + 0.4 : 0,
    travelers: D0.travelers,
    exitLabel: step.exitLabel,
    end: result => {
      D0.got = result.got;
      D0.time = result.time;
      const wc = warmthConfig(activeRegion);
      if (wc && step.store) {
        const warmBought = Object.keys(D0.got).some(key => wc.warmProducts.includes(key) && (D0.got[key] || 0) > (beforeGot[key] || 0));
        if (warmBought) D0.warm = warmthInit(wc);
      }
      if (step.repack && D0.ok < 100) {
        D0.re = Math.min(20, Math.round(100 - D0.ok));
        D0.ok += D0.re;
      }
      advanceCourse();
    },
    fail: af
  });
  if (step.intro) gi(...step.intro);
  xi();
}

function showRouteTransition(leg) {
  const course = D0.course;
  const transition = leg.transition;
  const nodes = course.map;
  const destination = transition.to;
  const path = `M${(nodes[transition.from] || [214, 150]).slice(0, 2)} Q${transition.via} ${nodes[destination].slice(0, 2)}`;
  const map = Object.entries(nodes).map(([key, [x, y, labelOffset]]) =>
    `<g class="${key === destination ? "to" : ""}"><circle cx="${x}" cy="${y}" r="${key === destination ? 9 : 6}"/><text x="${x}" y="${y + labelOffset}">${h3[key]?.s ?? course.start}</text></g>`
  ).join("");
  const items = (h3[destination]?.only ?? []).filter(key => D0.list[key]).map(key =>
    `<q><u style="background:${S1[key].c}"></u>${S1[key].n}</q>`
  ).join("");
  const scenery = (course.mapPaths ?? []).map(line => `<path class="rv" d="${line}"/>`).join("");
  return r0("div", "trans",
    `<div class="tm"><svg viewBox="0 0 360 206">${scenery}<path class="dn" d="${path}"/><path class="go" pathLength="1" d="${path}"/>${map}<g class="bk"><circle r="8"/><animateMotion dur="1.9s" fill="freeze" path="${path}" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".4 0 .3 1"/></g></svg></div><div class="tx"><small>${transition.detail}</small><h2>${leg.goal}</h2>${items ? `<p>${course.fictional ? "가상 지점의" : "여기서 살"} ${activeRegion.item}</p><div>${items}</div>` : ""}${D0.re ? `<em>상자를 새로 포장했습니다. ${activeRegion.item} 상태 +${D0.re}%</em>` : ""}</div>`,
    G2
  );
}

function of() {
  nt();
  O2 = "in";
  a2 = new F9(activeRegion.tycoon);
  gi(6, activeRegion.tycoon.name);
  xi(!1);
}

function xi(withCam = !1) {
  const wrap = r0("div", "hud-btns", "", T1);
  if (withCam) {
    const camBtn = d1("camb", '<svg viewBox="0 0 24 24"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>', wrap, cycleCamMode);
    camBtn.setAttribute("aria-label", "카메라 시점 전환");
    camBtn.title = "카메라 시점 전환 (V)";
  }
  const pzBtn = d1("pz", '<svg viewBox="0 0 24 24"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/></svg>', wrap, O9);
  pzBtn.setAttribute("aria-label", "일시정지");
  pzBtn.title = "일시정지 (Esc)";
  ii(O9);
}

/* ---------------- Pause Modal (With Quick Restart, Snapshot, Settings) ---------------- */
function O9() {
  if (!a2) return;
  if (d5) {
    closeTopModal();
    return;
  }
  d5 = !0;
  const [e, close] = openModal("잠깐 멈춤", {
    cls: "sm",
    onClose: () => { d5 = !1; }
  });
  d1("start", "계속하기", e, close);
  if (D0 && O2 !== "menu" && !(a2 instanceof F9)) {
    d1("btn-sec", "처음 구간 다시 시작", e, () => {
      close();
      E6(D0.from, D0.practice);
    });
  }
  d1("btn-sec", "📸 3D 화면 스냅샷 저장", e, () => takeSnapshot());
  d1("btn-sec", "설정 · 조작법", e, () => openSettings());
  d1("btn-sec", "처음 화면으로", e, () => {
    close();
    B4(st);
  });
}

function af(n) {
  N0("lose");
  tf(1);
  B4(() => {
    let e = O2 === "run" ? a2.L.goal : null, t = e ? null : a2.B;
    nt();
    O2 = "menu";
    A6(activeRegion.resultZone);
    $3.className = "scr res";
    let s = r0("div", "rc", `<h2>${n}</h2><p>${e ? `${e}에 닿기 전에 시간이 다 됐습니다.` : `${t.n}에서 ${activeRegion.item}${eulReul(activeRegion.item)} 고르다 시간이 다 됐습니다.`}<br>다음 출발에 다시 도전할까요?</p>`, $3);
    ef(s, 0);
    d1("start", "다시 하기", s, () => E6(D0.from));
    let fx = r0("div", "fx", "", s);
    d1("lnk", "처음 화면으로", fx, () => { H1 = 0; B4(st); });
  });
}

function tg() {
  nt();
  O2 = "menu";
  A6(activeRegion.resultZone);
  F4("menu");
  const wc = warmthConfig(activeRegion);
  if (wc && D0.warm?.active) {
    D0.warmResult = warmthOutcome(D0.warm, wc, D0.ok);
    D0.ok = D0.warmResult.ok;
  } else {
    D0.warmResult = null;
  }
  const sc = computeRunScore(D0);
  const { i, r, o, a, comboBonus, total: f, gotCount: s, totalCount: t } = sc;
  let p = s >= t,
    c = p && D0.ok >= 82 && D0.time >= 30 ? "S" : p && D0.ok >= 55 ? "A" : s / t >= 0.6 ? "B" : "C";

  p0.won += f;
  D0.courseKey === "extra" ? (p0.bestx = Math.max(p0.bestx, f)) : (p0.best = Math.max(p0.best, f));
  p0.runs++;

  // Record best grade for stage stamp
  const gradeOrder = { S: 4, A: 3, B: 2, C: 1 };
  const stageIdx = D0.from;
  if (!p0.grades[stageIdx] || gradeOrder[c] > gradeOrder[p0.grades[stageIdx]]) {
    p0.grades[stageIdx] = c;
  }

  // Record history
  p0.history.unshift({
    course: D0.courseKey,
    diff: D0.di,
    got: s,
    tot: t,
    grade: c,
    score: f,
    date: new Date().toLocaleDateString("ko-KR", { month: "numeric", day: "numeric" })
  });
  p0.history = p0.history.slice(0, 20);

  // Check achievements
  if (p) {
    unlockAch("first_clear");
    if (D0.ok >= 95) unlockAch("perfect_box");
    if (D0.time >= 120) unlockAch("early_bird");
    if (D0.courseKey === "extra") unlockAch("extra_clear");
    if (c === "S") unlockAch("rank_s");
    if (D0.warmResult?.kind === "warm") unlockAch("warm_eomuk");
    if (D0.itx?.boarded) unlockAch("itx_boarder");
    if (D0.itx?.tight) unlockAch("itx_tight");
  }
  if (D0.coins >= 30) unlockAch("coupon30");

  m2();
  N0("win");
  $3.className = "scr res";
  const wr = D0.warmResult;
  const warmLine = wr && wr.kind !== "none"
    ? `<div class="warmout ${wr.kind}">${wr.kind === "warm" ? `♨ 어묵 보온 성공! ${Math.round(wr.temp)}°C · 상태 +${wr.bonus}%` : wr.kind === "lukewarm" ? `❄ 어묵이 미지근해졌어요 (${Math.round(wr.temp)}°C) · 상태 -${wr.penalty}%` : `♨ 어묵이 식는 중 (${Math.round(wr.temp)}°C) · 보온 보너스 없음`}</div>`
    : "";
  const itxLine = D0.itx?.boarded
    ? `<div class="warmout itxout">🚆 2층 ITX 청춘 열차에 탑승했습니다${D0.itx.tight ? " · 문 닫히기 직전 탑승!" : ""}</div>`
    : "";
  let l = r0(
    "div",
    "rc",
    `<div class="gr g${c}">${c}</div><h2>${p ? (D0.course.fictional ? "번외편 완수!" : "심부름 완수!") : `${activeRegion.item} ${t - s}개를 못 샀어요`}</h2>${warmLine}${itxLine}<ul class="rcl"><li>심부름값 <i>${s}/${t}개 · ${activeRegion.item} 상태 ${Math.round(D0.ok)}%</i><b>${K1(i)}</b></li><li>남은 시간 <i>${Ke(D0.time)}</i><b>${K1(r)}</b></li><li>쿠폰 <i>${D0.coins}장${D0.maxCombo >= 5 ? ` · 최대 ${D0.maxCombo}콤보` : ""}</i><b>${K1(o + comboBonus)}</b></li>${D0.rk.length ? `<li>도착 순위 <i>${D0.rk.map(u => u + "등").join(" · ")}</i><b>${K1(a)}</b></li>` : ""}</ul><div class="sum"><span>받은 돈</span><b>${K1(f)}</b></div>`,
    $3
  );
  ef(l, 1);
  const tycoon = activeRegion.stops.findIndex(stop => stop.mode === "tycoon");
  if (tycoon >= 0) d1("start", `이 돈으로 ${activeRegion.tycoon.kind} 열기`, l, () => E6(tycoon));
  let h = r0("div", "fx", "", l);
  d1("lnk", "한 번 더 달리기", h, () => E6(activeRegion.stops.findIndex(stop => stop.course === D0.courseKey)));
  d1("lnk", "처음 화면으로", h, () => { H1 = 0; B4(st); });
}

function sg(n, e) {
  m5 += n;
  if (activeRegion.id === "chuncheon" && D0?.itx) {
    const itxCfg = itxTrainConfig(activeRegion);
    if (itxCfg) {
      const itxPhase = D0.itx.phase;
      if (itxPhase === "boarded" || itxPhase === "departing") {
        const events = itxTrainStep(D0.itx, { tm: Infinity, onReturn: false, finished: false, expired: false }, n, itxCfg);
        for (const ev of events) if (ev === "gone") N0("whoosh");
      }
      renderItxTrain(D0.itx, itxCfg);
    }
  }
  let [t, s, i, r] = activeRegion.resultView(mapAnchors), o = Math.sin(m5 * 0.11) * 2.2, a = s[0] - t[0], f = s[1] - t[1], p = Math.hypot(a, f),
    c = t[0] - (f / p) * o, l = t[1] + (a / p) * o;
  f1.position.set(c, i + Math.sin(m5 * 0.16) * 0.15, l);
  f1.lookAt(s[0], r, s[1]);
  let h = innerHeight > innerWidth ? 74 : 56;
  f1.fov !== h && ((f1.fov = h), f1.updateProjectionMatrix());
  C2.blur.value = 0;
  c9(c, l, a / p, f / p);
  let u = { x: c, z: l };
  X3.update(n, e, [], f1.position);
  j2.begin();
  N4.update(n, u, j2, k9);
  let d = Math.min(6.2, p * 0.32), x = Math.atan2(a, f), g = innerHeight > innerWidth ? 0 : 0.5,
    m = t[0] + (a / p) * d - (f / p) * g * -1, _ = t[1] + (f / p) * d + (a / p) * g * -1;
  j2.put(m, m3(m, _), _, x + 0.35, H3, { am: 0, ph: 0, ca: H1 === 1 ? 0.5 : 0, fl: H1 > 1 && H1 < 5 ? _1.bag : 0 });
  kn(R2, e);
  j2.end();
  k9 = !1;
  for (let y of qe.l) y.rotation.y = e * 0.5;
}

/* ---------------- Bootstrap & Main Loop ---------------- */
(async () => {
  let n = r0("div", "load", `<div class="load-badge">${activeRegion.kicker}</div><h1>${GAME_TITLE}</h1><div class="bar"><i></i></div><p>출발 준비 중</p>`, G2);
  b9.prepend(j1.domElement);
  applyGraphicsQuality(p0.qual || "auto");
  fpsEl.style.display = p0.showFps ? "block" : "none";
  addEventListener("resize", gn);

  await Promise.all([
    document.fonts.load("40px BHS", "성심당 제주 항구 부산 춘천 특산물 가게"),
    document.fonts.load("700 20px PT", "성심당 제주 항구 부산 춘천 특산물 가게"),
    document.fonts.load("400 20px PT", "성심당 제주 항구 부산 춘천 특산물 가게"),
    document.fonts.load("40px BEB", "0123456789")
  ]);
  await document.fonts.ready;

  let e = async (r, o) => {
    n.querySelector("p").textContent = r;
    n.querySelector(".bar i").style.transform = `scaleX(${o})`;
    await new Promise(a => setTimeout(a, 0));
  };

  await e("대전 도로를 까는 중", 0.08);
  await da(e);
  await e("성심당 오븐을 데우는 중", 0.9);
  pi();
  z4();
  x6(p0.tod);
  _9(!!p0.mute);
  Q2.marks();

  f1.position.set(-262, 3, 190);
  f1.lookAt(-282, 4, 204);
  Z3().forEach(r => r.begin());
  for (let r of l4) z4().b[r].put(0, 0, 0);
  z4().crowd.put(0, 0, 0, 0, H3);
  Z3().forEach(r => r.end());
  z8(g2, !1);
  Z3().forEach(r => { r.begin(); r.end(); });
  await e("문 여는 중", 1);
  p0.seen || ((p0.seen = 1), m2());
  st();
  n.classList.add("out");
  setTimeout(() => n.remove(), 600);

  let t = performance.now(), fpsFrames = 0, fpsLast = t,
    s = r => {
      requestAnimationFrame(s);
      let o = (r - t) / 1e3;
      t = r;
      if (p0.showFps) {
        fpsFrames++;
        if (r - fpsLast >= 500) {
          const fps = Math.round((fpsFrames * 1000) / (r - fpsLast));
          fpsEl.textContent = `${fps} FPS · DPR ${k2.scale.toFixed(2)} · DC ${k2.draws}`;
          fpsFrames = 0;
          fpsLast = r;
        }
      }
      let a = Math.min(0.045, Math.max(0.001, o)) * (window.__spd || 1);
      qm = r / 1e3;
      J0.uTime.value += a;
      Mo(o);
      Wt();
      i(a);
    },
    i = r => {
      let o = J0.uTime.value;
      if (tt) {
        et = Math.min(1, et + r * 4.5);
        if (et >= 1) { let a = tt; tt = null; a(); }
      } else {
        et = Math.max(0, et - r * 2.6);
      }
      C2.fade.value = et;
      G1.begin();
      if (O2 === "menu") {
        if (!$3.classList.contains("station")) {
          sg(r, o);
          z8(l1, J0.uWet.value > 0);
        }
      } else if (a2) {
        if (!d5) {
          let a = window.__sub || 1;
          for (; a-- > 0 && a2; ) {
            a2.update(r, J0.uTime.value);
            O2 === "run" && kn(R2, J0.uTime.value);
            a > 0 && (J0.uTime.value += r);
          }
        }
        z8(O2 === "run" ? l1 : g2, O2 === "run" && J0.uWet.value > 0);
      }
      G1.end();
      Jn();
      window.__ready = 1;
    };

  requestAnimationFrame(s);
  addEventListener("pointerdown", y9, { once: !0 });
  addEventListener("keydown", y9, { once: !0 });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && a2 && (O2 === "run" || O2 === "in") && !d5 && !window.__spd && modalStack.length === 0) {
      O9();
    }
  });

  window.__col = Z8;
  window.__surf = r2;
  window.__g = {
    leg: id => {
      const key = Object.keys(activeRegion.courses).find(course => activeRegion.courses[course].steps.some(step => step.leg === id));
      const index = activeRegion.stops.findIndex(stop => stop.course === key);
      const step = activeRegion.courses[key]?.steps.findIndex(step => step.leg === id);
      if (index >= 0 && step >= 0) E6(index, false, step);
    },
    get G() { return a2; },
    get mode() { return O2; },
    get run() { return D0; },
    get save() { return p0; },
    get region() { return activeRegion.id; },
    start: E6,
    menu: () => B4(st),
    perf: k2,
    setTOD: x6,
    sel: r => { H1 = r; st(); },
    camera: f1,
    scene: l1,
    isc: g2,
    walkers: N4,
    traffic: X3,
    U: J0,
    inp: n1,
    PATHS: n5,
    LEG: x3,
    openZone: y6,
    useZone: l9,
    get zone() { return R2; },
    gulls: () => a2?.gulls || [],
    warm: () => a2?.warm || D0?.warm || null,
    itx: () => a2?.itx || D0?.itx || null,
    gimmickHelpers: { seagullConfig, seagullBegin, seagullStep, seagullWingFrame, warmthConfig, warmthInit, warmthStep, warmthMood, warmthOutcome, itxTrainConfig, itxTrainInit, itxTrainStep, itxTrainHudState },
    modals: () => modalStack.length,
    eulReul
  };
})();
})();
