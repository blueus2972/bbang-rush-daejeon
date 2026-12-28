/* Shared engine-free helpers for the regional streetscape props (Jeju, Busan, Chuncheon).
   Everything here is plain JS so the district planners can run in Node verification too. */
const STREET = (() => {
  // sRGB hex -> linear [r, g, b] matching what THREE.Color("#rrggbb") stores for the facade tint attribute.
  const lin = hex => {
    const v = parseInt(hex.slice(1), 16);
    return [(v >> 16) & 255, (v >> 8) & 255, v & 255].map(c => {
      const s = c / 255;
      return Math.round((s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)) * 1000) / 1000;
    });
  };
  const linList = list => list.map(lin);

  // Deterministic 0..1 hash so every client builds the exact same props.
  const rnd = (x, z, seed = 0) => {
    const v = Math.sin(x * 127.1 + z * 311.7 + seed * 74.7) * 43758.5453;
    return v - Math.floor(v);
  };

  const distSeg = (px, pz, ax, az, bx, bz) => {
    const dx = bx - ax, dz = bz - az;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz || 1)));
    return Math.hypot(px - ax - dx * t, pz - az - dz * t);
  };

  // Point-in-polygon for digitized map polygons (coordinates stored x10).
  const inPoly = (px, pz, flat) => {
    let inside = false;
    const n = flat.length / 2;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const xi = flat[i * 2] / 10, zi = flat[i * 2 + 1] / 10;
      const xj = flat[j * 2] / 10, zj = flat[j * 2 + 1] / 10;
      if ((zi > pz) !== (zj > pz) && px < ((xj - xi) * (pz - zi)) / (zj - zi) + xi) inside = !inside;
    }
    return inside;
  };

  const bboxOf = flat => {
    let minX = Infinity, minZ = Infinity, maxX = -Infinity, maxZ = -Infinity;
    for (let i = 0; i < flat.length; i += 2) {
      const x = flat[i] / 10, z = flat[i + 1] / 10;
      minX = Math.min(minX, x); maxX = Math.max(maxX, x);
      minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z);
    }
    return [minX, minZ, maxX, maxZ];
  };

  const polylineLen = pts => {
    let len = 0;
    for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    return len;
  };

  const pointAt = (pts, s) => {
    let acc = 0;
    for (let i = 1; i < pts.length; i++) {
      const ax = pts[i - 1][0], az = pts[i - 1][1], bx = pts[i][0], bz = pts[i][1];
      const L = Math.hypot(bx - ax, bz - az) || 0.0001;
      if (s <= acc + L || i === pts.length - 1) {
        const t = Math.max(0, Math.min(1, (s - acc) / L));
        const tx = (bx - ax) / L, tz = (bz - az) / L;
        return { x: ax + (bx - ax) * t, z: az + (bz - az) * t, tx, tz, nx: -tz, nz: tx };
      }
      acc += L;
    }
    return null;
  };

  // Placement planner: guards every prop against the walking corridors, roads, crosswalks,
  // store sites, buildings, plazas and street furniture so nothing can block a route.
  const planner = ({ legs, roadCenters = [], blds = [], sites = {}, junc = [], waterline = null, bounds, plaza = [], grass = [], lamps = [], trees = [] }) => {
    const routes = Object.values(legs).map(leg => leg.p);
    const segments = [];
    for (const p of routes) for (let i = 1; i < p.length; i++) segments.push([p[i - 1][0], p[i - 1][1], p[i][0], p[i][1]]);
    const distToPath = (x, z) => {
      let best = Infinity;
      for (const s of segments) {
        const d = distSeg(x, z, s[0], s[1], s[2], s[3]);
        if (d < best) best = d;
      }
      return best;
    };
    const rectOf = shape => shape.map(ring => bboxOf(ring));       // [[ring]] -> [bbox]
    // Store sites are stored as raw (undigitized) rect corners: [x1,z1,x2,z2,x3,z3,x4,z4]
    const siteRects = Object.values(sites).map(s => [
      Math.min(s[0], s[2], s[4], s[6]), Math.min(s[1], s[3], s[5], s[7]),
      Math.max(s[0], s[2], s[4], s[6]), Math.max(s[1], s[3], s[5], s[7])
    ]);
    const plazaRects = plaza.flatMap(rectOf);
    const grassRects = grass.flatMap(rectOf);
    const inRects = (rects, x, z, pad) => rects.some(r => x > r[0] - pad && x < r[2] + pad && z > r[1] - pad && z < r[3] + pad);
    const nearBuilding = (x, z, pad) => blds.some(b => {
      const p = b.p;
      if (inPoly(x, z, p)) return true;
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        if (distSeg(x, z, p[i * 2] / 10, p[i * 2 + 1] / 10, p[j * 2] / 10, p[j * 2 + 1] / 10) < pad) return true;
      }
      return false;
    });
    const inZebra = (x, z, pad) => junc.some(([jx, jz]) => Math.abs(x - jx) < 4.5 + pad && Math.abs(z - jz) < 7.5 + pad);

    const free = (x, z, o = {}) => {
      const limitZ = waterline != null ? Math.min(bounds[3], waterline - (o.waterPad ?? 2.5)) : bounds[3] - 5;
      if (x < bounds[0] + (o.edgePad ?? 5) || x > bounds[2] - (o.edgePad ?? 5)) return false;
      if (z < bounds[1] + (o.edgePad ?? 5) || z > limitZ) return false;
      if (distToPath(x, z) < (o.minPath ?? 6.8)) return false;
      if (o.roadPad !== false && roadCenters.some(c => Math.abs(z - c) < (o.roadPad ?? 7.2))) return false;
      if (inRects(siteRects, x, z, o.sitePad ?? 1.5)) return false;
      if (o.plaza !== false && inRects(plazaRects, x, z, o.plazaPad ?? 0.8)) return false;
      if (!o.allowGrass && inRects(grassRects, x, z, 0.4)) return false;
      if (nearBuilding(x, z, o.bldPad ?? 1.1)) return false;
      if (o.zebra !== false && inZebra(x, z, o.zebraPad ?? 1.5)) return false;
      if (o.solid !== false) {
        for (const l of lamps) if (Math.hypot(l[0] - x, l[1] - z) < (o.lampPad ?? 1.3)) return false;
        for (const t of trees) if (Math.hypot(t[0] - x, t[1] - z) < (o.treePad ?? 1.3)) return false;
      }
      if (o.avoid) for (const a of o.avoid) if (Math.hypot(a[0] - x, a[1] - z) < (a[2] ?? 1.5)) return false;
      return true;
    };
    return { routes, segments, distToPath, free, pointAt, polylineLen, plazaRects, grassRects };
  };

  return { lin, linList, rnd, distSeg, inPoly, bboxOf, polylineLen, pointAt, planner };
})();
