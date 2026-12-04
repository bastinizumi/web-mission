import * as THREE from 'three';

export const NUM_PARTICLES = 9000;

/**
 * Generates an ultra-crisp, needle-sharp luxury 24K gold pinpoint sparkle texture.
 * Sharp core keeps geometric wireframe shapes razor-clean without muddy blur.
 */
export function createCrispSparkleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 96;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  const c = 48;

  // Radiant gold bloom halo
  const gradient = ctx.createRadialGradient(c, c, 0, c, c, 46);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.14, 'rgba(255, 246, 205, 1)');
  gradient.addColorStop(0.32, 'rgba(242, 207, 120, 0.82)');
  gradient.addColorStop(0.58, 'rgba(212, 175, 55, 0.24)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 96, 96);

  // Sharp 4-point crystalline sparkle flares so every point glints visibly
  ctx.save();
  ctx.translate(c, c);
  const drawRay = (angle, len, thick, alpha) => {
    ctx.save();
    ctx.rotate(angle);
    const rg = ctx.createLinearGradient(-len, 0, len, 0);
    rg.addColorStop(0, 'rgba(255,255,255,0)');
    rg.addColorStop(0.38, `rgba(252,232,159,${alpha * 0.55})`);
    rg.addColorStop(0.5, `rgba(255,255,255,${alpha})`);
    rg.addColorStop(0.62, `rgba(252,232,159,${alpha * 0.55})`);
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.ellipse(0, 0, len, thick, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  drawRay(0, 42, 2.2, 0.92);
  drawRay(Math.PI / 2, 42, 2.2, 0.92);
  drawRay(Math.PI / 4, 24, 1.4, 0.45);
  drawRay(-Math.PI / 4, 24, 1.4, 0.45);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a dedicated high-contrast 4-point diamond star flare texture
 * for visibly twinkling 3D ambient sparkles.
 */
export function createStarburstFlareTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const c = 64;

  const glow = ctx.createRadialGradient(c, c, 0, c, c, 44);
  glow.addColorStop(0, 'rgba(255, 255, 255, 1)');
  glow.addColorStop(0.16, 'rgba(255, 248, 210, 0.98)');
  glow.addColorStop(0.36, 'rgba(242, 207, 120, 0.55)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 128, 128);

  ctx.save();
  ctx.translate(c, c);
  const drawDiamondArm = (rot, len, halfThick, a) => {
    ctx.save();
    ctx.rotate(rot);
    const g = ctx.createLinearGradient(-len, 0, len, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.28, `rgba(252,232,159,${a * 0.72})`);
    g.addColorStop(0.5, `rgba(255,255,255,${a})`);
    g.addColorStop(0.72, `rgba(252,232,159,${a * 0.72})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-len, 0);
    ctx.quadraticCurveTo(0, -halfThick, len, 0);
    ctx.quadraticCurveTo(0, halfThick, -len, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };
  drawDiamondArm(0, 62, 5.8, 1);
  drawDiamondArm(Math.PI / 2, 62, 5.8, 1);
  drawDiamondArm(Math.PI / 4, 34, 3.2, 0.7);
  drawDiamondArm(-Math.PI / 4, 34, 3.2, 0.7);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/** Helper to sample point inside a 3D cylindrical line segment from A to B */
function sampleTubeSegment(ax, ay, az, bx, by, bz, radius, t, theta, rFactor) {
  const lx = ax + (bx - ax) * t;
  const ly = ay + (by - ay) * t;
  const lz = az + (bz - az) * t;

  const dx = bx - ax;
  const dy = by - ay;
  const dz = bz - az;
  const len = Math.hypot(dx, dy, dz) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const uz = dz / len;

  let px = -uy;
  let py = ux;
  let pz = 0;
  if (Math.hypot(px, py, pz) < 0.01) {
    px = 0;
    py = -uz;
    pz = uy;
  }
  const plen = Math.hypot(px, py, pz) || 1;
  px /= plen;
  py /= plen;
  pz /= plen;

  const qx = uy * pz - uz * py;
  const qy = uz * px - ux * pz;
  const qz = ux * py - uy * px;

  const rad = radius * rFactor;
  const c = Math.cos(theta) * rad;
  const s = Math.sin(theta) * rad;

  return [
    lx + px * c + qx * s,
    ly + py * c + qy * s,
    lz + pz * c + qz * s,
  ];
}

/**
 * Generates all 7 sculptural 3D sparkle shapes colored exclusively with Web Mission's 24K Gold palette.
 */
export function generateAllShapes() {
  const shape0 = new Float32Array(NUM_PARTICLES * 3); // 0: Neural Sphere (Hero)
  const shape1 = new Float32Array(NUM_PARTICLES * 3); // 1: Isometric Open Cube
  const shape2 = new Float32Array(NUM_PARTICLES * 3); // 2: Code Brackets </>
  const shape3 = new Float32Array(NUM_PARTICLES * 3); // 3: Growth Chart & Arrow
  const shape4 = new Float32Array(NUM_PARTICLES * 3); // 4: DNA Double Helix
  const shape5 = new Float32Array(NUM_PARTICLES * 3); // 5: Trio of 4-Point Stars
  const shape6 = new Float32Array(NUM_PARTICLES * 3); // 6: Geodesic Constellation Globe

  const colors = new Float32Array(NUM_PARTICLES * 3);
  const phases = new Float32Array(NUM_PARTICLES);

  const colBrightGold = new THREE.Color('#e6c24a');
  const colRoyalGold = new THREE.Color('#f2ce6b');
  const colChampagne = new THREE.Color('#fce89f');
  const colIvoryStar = new THREE.Color('#fffdf0');
  const colBronze = new THREE.Color('#c89844');

  const S = 0.94;
  const rawVerts = [
    [-S, -S, -S], [S, -S, -S], [S, S, -S], [-S, S, -S],
    [-S, -S, S], [S, -S, S], [S, S, S], [-S, S, S],
  ];
  const rotIso = new THREE.Euler(Math.PI * 0.195, Math.PI * 0.25, 0.08, 'YXZ');
  const qIso = new THREE.Quaternion().setFromEuler(rotIso);
  const cubeVerts = rawVerts.map(([x, y, z]) => {
    const v = new THREE.Vector3(x, y, z).applyQuaternion(qIso);
    return [v.x, v.y, v.z];
  });
  const cubeEdges = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
    [0, 6], [1, 7], [2, 4], [3, 5],
  ];

  const numNodes = 44;
  const geoNodes = [];
  const goldenRatio = (1 + Math.sqrt(5)) / 2;
  for (let k = 0; k < numNodes; k++) {
    const theta = (2 * Math.PI * k) / goldenRatio;
    const phi = Math.acos(1 - (2 * (k + 0.5)) / numNodes);
    const R = 1.36;
    geoNodes.push([
      R * Math.sin(phi) * Math.cos(theta),
      R * Math.sin(phi) * Math.sin(theta),
      R * Math.cos(phi),
    ]);
  }
  const geoEdges = [];
  for (let a = 0; a < numNodes; a++) {
    for (let b = a + 1; b < numNodes; b++) {
      const dist = Math.hypot(
        geoNodes[a][0] - geoNodes[b][0],
        geoNodes[a][1] - geoNodes[b][1],
        geoNodes[a][2] - geoNodes[b][2]
      );
      if (dist < 1.05) geoEdges.push([a, b]);
    }
  }

  const codeSegments = [
    { a: [-1.36, 0.0, 0.0], b: [-0.64, 0.78, 0.0], r: 0.135 },
    { a: [-1.36, 0.0, 0.0], b: [-0.64, -0.78, 0.0], r: 0.135 },
    { a: [-0.32, -0.96, 0.05], b: [0.32, 0.96, -0.05], r: 0.13 },
    { a: [1.36, 0.0, 0.0], b: [0.64, 0.78, 0.0], r: 0.135 },
    { a: [1.36, 0.0, 0.0], b: [0.64, -0.78, 0.0], r: 0.135 },
  ];

  const bars = [
    { x: -0.98, w: 0.36, h: 0.58, yBase: -1.12 },
    { x: -0.33, w: 0.36, h: 0.96, yBase: -1.12 },
    { x: 0.32, w: 0.36, h: 1.40, yBase: -1.12 },
    { x: 0.97, w: 0.36, h: 1.88, yBase: -1.12 },
  ];

  const stars = [
    { cx: -0.32, cy: -0.12, cz: 0.08, radius: 1.22, weight: 0.62 },
    { cx: 0.92, cy: 0.76, cz: -0.22, radius: 0.54, weight: 0.22 },
    { cx: 0.88, cy: -0.78, cz: 0.16, radius: 0.45, weight: 0.16 },
  ];

  for (let i = 0; i < NUM_PARTICLES; i++) {
    const i3 = i * 3;
    phases[i] = Math.random() * Math.PI * 2;

    const cr = Math.random();
    let col = colBrightGold;
    if (cr > 0.78) col = colIvoryStar;
    else if (cr > 0.48) col = colChampagne;
    else if (cr > 0.18) col = colRoyalGold;
    else if (cr < 0.08) col = colBronze;

    colors[i3] = col.r;
    colors[i3 + 1] = col.g;
    colors[i3 + 2] = col.b;

    // 0: Hero Neural Sphere
    if (i < NUM_PARTICLES * 0.62) {
      const stream = i % 24;
      const t = (i / (NUM_PARTICLES * 0.62)) * Math.PI * 16 + stream * 0.45;
      const band = (stream / 24 - 0.5) * Math.PI * 0.92;
      const phi = Math.PI * 0.5 + band + 0.18 * Math.sin(t * 2.0 + stream);
      const theta = t + stream * 1.1;
      const r = 1.62 + (Math.random() - 0.5) * 0.16;
      shape0[i3] = r * Math.sin(phi) * Math.cos(theta);
      shape0[i3 + 1] = r * Math.cos(phi);
      shape0[i3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    } else if (i < NUM_PARTICLES * 0.90) {
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.68 + (Math.random() - 0.5) * 0.12;
      shape0[i3] = r * Math.sin(phi) * Math.cos(theta);
      shape0[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      shape0[i3 + 2] = r * Math.cos(phi);
    } else {
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 0.55 + Math.random() * 1.38;
      shape0[i3] = r * Math.sin(phi) * Math.cos(theta);
      shape0[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      shape0[i3 + 2] = r * Math.cos(phi);
    }

    // 1: Isometric Cube
    if (i < NUM_PARTICLES * 0.65) {
      const edgeIdx = i < NUM_PARTICLES * 0.54 ? i % 12 : 12 + (i % 4);
      const [va, vb] = cubeEdges[edgeIdx];
      const [sx, sy, sz] = sampleTubeSegment(
        cubeVerts[va][0], cubeVerts[va][1], cubeVerts[va][2],
        cubeVerts[vb][0], cubeVerts[vb][1], cubeVerts[vb][2],
        edgeIdx < 12 ? 0.075 : 0.04,
        Math.random(),
        Math.random() * Math.PI * 2,
        Math.pow(Math.random(), 0.7)
      );
      shape1[i3] = sx;
      shape1[i3 + 1] = sy;
      shape1[i3 + 2] = sz;
    } else {
      const face = i % 6;
      const u = (Math.random() * 2 - 1) * S * 0.94;
      const w = (Math.random() * 2 - 1) * S * 0.94;
      let fx = 0, fy = 0, fz = 0;
      if (face === 0) { fx = S; fy = u; fz = w; }
      else if (face === 1) { fx = -S; fy = u; fz = w; }
      else if (face === 2) { fx = u; fy = S; fz = w; }
      else if (face === 3) { fx = u; fy = -S; fz = w; }
      else if (face === 4) { fx = u; fy = w; fz = S; }
      else { fx = u; fy = w; fz = -S; }
      const v = new THREE.Vector3(fx, fy, fz).applyQuaternion(qIso);
      shape1[i3] = v.x;
      shape1[i3 + 1] = v.y;
      shape1[i3 + 2] = v.z;
    }

    // 2: Code Brackets </>
    const seg = codeSegments[i % codeSegments.length];
    const radFactor = Math.random() < 0.5 ? 0.85 + Math.random() * 0.15 : Math.sqrt(Math.random()) * 0.85;
    const [cx, cy, cz] = sampleTubeSegment(
      seg.a[0], seg.a[1], seg.a[2],
      seg.b[0], seg.b[1], seg.b[2],
      seg.r,
      Math.random(),
      Math.random() * Math.PI * 2,
      radFactor
    );
    shape2[i3] = cx;
    shape2[i3 + 1] = cy;
    shape2[i3 + 2] = cz * 1.4 + Math.cos(cx * 0.7) * 0.16;

    // 3: Bar Chart + Upward Arrow
    if (i < NUM_PARTICLES * 0.72) {
      const bar = bars[i % 4];
      const u = Math.random() - 0.5;
      const v = Math.random();
      const depth = 0.42;
      let bx, by, bz;
      if (Math.random() < 0.42) {
        const edgeChoice = Math.floor(Math.random() * 8);
        const sx = (edgeChoice & 1) ? 0.5 : -0.5;
        const sz = (edgeChoice & 2) ? 0.5 : -0.5;
        if (edgeChoice < 4) {
          bx = bar.x + sx * bar.w + (Math.random() - 0.5) * 0.03;
          by = bar.yBase + v * bar.h;
          bz = sz * depth + (Math.random() - 0.5) * 0.03;
        } else {
          bx = bar.x + u * bar.w;
          by = bar.yBase + (edgeChoice % 2 === 0 ? bar.h : 0) + (Math.random() - 0.5) * 0.03;
          bz = sz * depth + (Math.random() - 0.5) * 0.03;
        }
      } else {
        bx = bar.x + u * bar.w;
        by = bar.yBase + v * bar.h;
        bz = (Math.random() < 0.5 ? 0.5 : -0.5) * depth + (Math.random() - 0.5) * 0.08;
      }
      shape3[i3] = bx;
      shape3[i3 + 1] = by;
      shape3[i3 + 2] = bz;
    } else {
      const subP = (i - NUM_PARTICLES * 0.72) / (NUM_PARTICLES * 0.28);
      if (subP < 0.75) {
        const t = Math.random();
        const ax = -1.14 + t * 2.15;
        const ay = -0.34 + Math.pow(t, 1.35) * 1.62;
        const th = Math.random() * Math.PI * 2;
        const rr = Math.random() * 0.068;
        shape3[i3] = ax + Math.cos(th) * rr;
        shape3[i3 + 1] = ay + Math.sin(th) * rr;
        shape3[i3 + 2] = 0.24 + Math.sin(th) * rr;
      } else {
        const wing = Math.random() < 0.5;
        const tip = [1.08, 1.36, 0.24];
        const endPt = wing ? [0.62, 1.28, 0.24] : [1.00, 0.88, 0.24];
        const [ax, ay, az] = sampleTubeSegment(
          tip[0], tip[1], tip[2],
          endPt[0], endPt[1], endPt[2],
          0.062,
          Math.random(),
          Math.random() * Math.PI * 2,
          Math.sqrt(Math.random())
        );
        shape3[i3] = ax;
        shape3[i3 + 1] = ay;
        shape3[i3 + 2] = az;
      }
    }

    // 4: DNA Double Helix
    const helixHeight = 2.75;
    const helixRadius = 0.68;
    const turns = 2.15;
    let hx, hy, hz;
    if (i < NUM_PARTICLES * 0.72) {
      const strand = i % 2;
      const sT = Math.random();
      const y = (sT - 0.5) * helixHeight;
      const angle = sT * Math.PI * 2 * turns + strand * Math.PI;
      const tubeAng = Math.random() * Math.PI * 2;
      const tubeRad = 0.04 + Math.random() * 0.09;
      hx = helixRadius * Math.cos(angle) + Math.cos(tubeAng) * tubeRad;
      hy = y + (Math.random() - 0.5) * 0.06;
      hz = helixRadius * Math.sin(angle) + Math.sin(tubeAng) * tubeRad;
    } else {
      const rungCount = 14;
      const sT = ((i % rungCount) + 0.5) / rungCount;
      const y = (sT - 0.5) * helixHeight;
      const angle = sT * Math.PI * 2 * turns;
      const [rx, ry, rz] = sampleTubeSegment(
        helixRadius * Math.cos(angle), y, helixRadius * Math.sin(angle),
        helixRadius * Math.cos(angle + Math.PI), y, helixRadius * Math.sin(angle + Math.PI),
        0.055,
        Math.random(),
        Math.random() * Math.PI * 2,
        Math.sqrt(Math.random())
      );
      hx = rx;
      hy = ry;
      hz = rz;
    }
    const dnaTilt = -0.26;
    shape4[i3] = hx * Math.cos(dnaTilt) - hy * Math.sin(dnaTilt);
    shape4[i3 + 1] = hx * Math.sin(dnaTilt) + hy * Math.cos(dnaTilt);
    shape4[i3 + 2] = hz;

    // 5: Trio of 4-Point Sparkle Stars
    const sr = Math.random();
    let starCfg = stars[0];
    if (sr > stars[0].weight + stars[1].weight) starCfg = stars[2];
    else if (sr > stars[0].weight) starCfg = stars[1];

    const tStar = Math.random() * Math.PI * 2;
    const isOutline = Math.random() < 0.45;
    const radialScale = isOutline ? 0.94 + Math.random() * 0.08 : Math.pow(Math.random(), 0.48) * 0.96;
    const cosT = Math.cos(tStar);
    const sinT = Math.sin(tStar);
    const bevelZ = (1 - radialScale) * (0.28 * starCfg.radius) * (Math.random() < 0.5 ? 1 : -1) + (Math.random() - 0.5) * 0.04;

    shape5[i3] = starCfg.cx + Math.sign(cosT) * Math.pow(Math.abs(cosT), 2.15) * starCfg.radius * radialScale;
    shape5[i3 + 1] = starCfg.cy + Math.sign(sinT) * Math.pow(Math.abs(sinT), 2.15) * starCfg.radius * radialScale;
    shape5[i3 + 2] = starCfg.cz + bevelZ;

    // 6: Geodesic Constellation Globe
    if (i < NUM_PARTICLES * 0.48) {
      const node = geoNodes[i % numNodes];
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = 2 * Math.PI * Math.random();
      const rNode = Math.random() * 0.105;
      shape6[i3] = node[0] + rNode * Math.sin(phi) * Math.cos(theta);
      shape6[i3 + 1] = node[1] + rNode * Math.sin(phi) * Math.sin(theta);
      shape6[i3 + 2] = node[2] + rNode * Math.cos(phi);
    } else if (i < NUM_PARTICLES * 0.88) {
      const edge = geoEdges[i % geoEdges.length];
      const na = geoNodes[edge[0]];
      const nb = geoNodes[edge[1]];
      const [ex, ey, ez] = sampleTubeSegment(
        na[0], na[1], na[2],
        nb[0], nb[1], nb[2],
        0.028,
        Math.random(),
        Math.random() * Math.PI * 2,
        Math.random()
      );
      shape6[i3] = ex;
      shape6[i3 + 1] = ey;
      shape6[i3 + 2] = ez;
    } else {
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.45 + Math.random() * 0.25;
      shape6[i3] = r * Math.sin(phi) * Math.cos(theta);
      shape6[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      shape6[i3 + 2] = r * Math.cos(phi);
    }
  }

  return {
    shapes: [shape0, shape1, shape2, shape3, shape4, shape5, shape6],
    colors,
    phases,
  };
}
