// Web Mission — High-Visibility 3D WebGL 24K Gold Sparkle Engine (with Scroll Shape Morphing)
(function () {
  const container = document.getElementById('wm-3d-backdrop');
  if (!container || typeof THREE === 'undefined') return;

  const initialShape = document.body.dataset.shape || 'sphere';
  const isMobile = window.innerWidth < 768;
  const SHAPE_COUNT = isMobile ? 950 : 1750;
  const DUST_COUNT = isMobile ? 220 : 420;
  const TOTAL_COUNT = SHAPE_COUNT + DUST_COUNT;

  function createSparkleTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    const center = 64;

    const grad = ctx.createRadialGradient(center, center, 0, center, center, 60);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.14, 'rgba(255, 248, 210, 0.98)');
    grad.addColorStop(0.32, 'rgba(242, 207, 120, 0.85)');
    grad.addColorStop(0.62, 'rgba(212, 175, 55, 0.28)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);

    ctx.save();
    ctx.translate(center, center);
    for (let r = 0; r < 2; r++) {
      ctx.rotate(Math.PI / 2);
      const rayGrad = ctx.createLinearGradient(-56, 0, 56, 0);
      rayGrad.addColorStop(0, 'rgba(252, 232, 159, 0)');
      rayGrad.addColorStop(0.45, 'rgba(255, 248, 220, 0.85)');
      rayGrad.addColorStop(0.5, 'rgba(255, 255, 255, 1)');
      rayGrad.addColorStop(0.55, 'rgba(255, 248, 220, 0.85)');
      rayGrad.addColorStop(1, 'rgba(252, 232, 159, 0)');
      ctx.fillStyle = rayGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, 56, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  // Shared ambient dust coordinates so dust stays calm during shape morphing
  const dustOffsets = new Float32Array(DUST_COUNT * 3);
  for (let i = 0; i < DUST_COUNT; i++) {
    const idx = i * 3;
    dustOffsets[idx] = (Math.random() - 0.5) * 10.5;
    dustOffsets[idx + 1] = (Math.random() - 0.5) * 6.5;
    dustOffsets[idx + 2] = (Math.random() - 0.5) * 3.8;
  }

  function generateShapePositions(type) {
    const pos = new Float32Array(TOTAL_COUNT * 3);
    for (let i = 0; i < SHAPE_COUNT; i++) {
      const idx = i * 3;
      const t = i / SHAPE_COUNT;
      let x = 0, y = 0, z = 0;

      if (type === 'cube') {
        const side = i % 6;
        const u = (((i * 37) % 100) / 100 - 0.5) * 2.55;
        const v = (((i * 73) % 100) / 100 - 0.5) * 2.55;
        const d = 1.28;
        if (side === 0) { x = d; y = u; z = v; }
        else if (side === 1) { x = -d; y = u; z = v; }
        else if (side === 2) { x = u; y = d; z = v; }
        else if (side === 3) { x = u; y = -d; z = v; }
        else if (side === 4) { x = u; y = v; z = d; }
        else { x = u; y = v; z = -d; }
      } else if (type === 'code') {
        const part = i % 3;
        const s = (((i * 43) % 100) / 100 - 0.5) * 1.55;
        const depth = (((i * 19) % 100) / 100 - 0.5) * 0.4;
        if (part === 0) {
          x = -1.55 + Math.abs(s) * 0.78;
          y = s;
          z = depth;
        } else if (part === 1) {
          x = s * 0.45;
          y = s * 1.28;
          z = depth;
        } else {
          x = 1.55 - Math.abs(s) * 0.78;
          y = s;
          z = depth;
        }
      } else if (type === 'chart') {
        const bar = i % 5;
        const bx = (bar - 2) * 0.68 + (((i * 29) % 100) / 100 - 0.5) * 0.28;
        const maxH = 0.65 + bar * 0.45;
        const by = (((i * 53) % 100) / 100) * maxH - 1.15;
        const bz = (((i * 61) % 100) / 100 - 0.5) * 0.42;
        x = bx; y = by; z = bz;
      } else if (type === 'helix') {
        const strand = i % 2 === 0 ? 1 : -1;
        const angle = t * Math.PI * 6 + (strand === -1 ? Math.PI : 0);
        const radius = 1.02;
        x = Math.cos(angle) * radius + (((i * 17) % 100) / 100 - 0.5) * 0.14;
        y = (t - 0.5) * 3.25;
        z = Math.sin(angle) * radius + (((i * 23) % 100) / 100 - 0.5) * 0.14;
      } else {
        const phi = Math.acos(1 - 2 * ((i + 0.5) / SHAPE_COUNT));
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const r = 1.65;
        x = r * Math.sin(phi) * Math.cos(theta);
        y = r * Math.sin(phi) * Math.sin(theta);
        z = r * Math.cos(phi);
      }

      pos[idx] = x;
      pos[idx + 1] = y;
      pos[idx + 2] = z;
    }

    for (let i = 0; i < DUST_COUNT; i++) {
      const src = i * 3;
      const dst = (SHAPE_COUNT + i) * 3;
      pos[dst] = dustOffsets[src];
      pos[dst + 1] = dustOffsets[src + 1];
      pos[dst + 2] = dustOffsets[src + 2];
    }
    return pos;
  }

  const shapeCache = {
    sphere: generateShapePositions('sphere'),
    code: generateShapePositions('code'),
    chart: generateShapePositions('chart'),
    helix: generateShapePositions('helix'),
    cube: generateShapePositions('cube'),
  };

  let targetPositions = shapeCache[initialShape] || shapeCache.sphere;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, isMobile ? 6.2 : 5.1);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
  renderer.setSize(window.innerWidth, window.innerHeight);
  container.appendChild(renderer.domElement);

  const currentPositions = new Float32Array(TOTAL_COUNT * 3);
  const colors = new Float32Array(TOTAL_COUNT * 3);
  const baseColors = new Float32Array(TOTAL_COUNT * 3);

  const cWhiteGold = new THREE.Color('#fff9dc');
  const cGoldLight = new THREE.Color('#fce89f');
  const cGoldMid = new THREE.Color('#d4af37');

  for (let i = 0; i < TOTAL_COUNT; i++) {
    const idx = i * 3;
    currentPositions[idx] = (Math.random() - 0.5) * 8;
    currentPositions[idx + 1] = (Math.random() - 0.5) * 8;
    currentPositions[idx + 2] = (Math.random() - 0.5) * 5;

    const mix = Math.random();
    const col = mix > 0.72 ? cWhiteGold : mix > 0.3 ? cGoldLight : cGoldMid;
    baseColors[idx] = colors[idx] = col.r;
    baseColors[idx + 1] = colors[idx + 1] = col.g;
    baseColors[idx + 2] = colors[idx + 2] = col.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(currentPositions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: isMobile ? 0.145 : 0.16,
    map: createSparkleTexture(),
    vertexColors: true,
    transparent: true,
    opacity: 1.0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geometry, material);
  points.position.x = isMobile ? 0 : 1.15;
  points.position.y = isMobile ? 0.45 : 0;
  scene.add(points);

  // Scroll-driven shape morphing when cards with data-service-shape exist (services.html)
  const scrollCards = Array.from(document.querySelectorAll('[data-service-shape]'));
  if (scrollCards.length > 0) {
    const updateActiveScrollShape = () => {
      if (window.scrollY < 160) {
        targetPositions = shapeCache[initialShape] || shapeCache.sphere;
        return;
      }
      const vh = window.innerHeight * 0.48;
      let bestCard = null;
      let bestDist = Infinity;
      scrollCards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const center = rect.top + rect.height * 0.5;
        const dist = Math.abs(center - vh);
        if (dist < bestDist) {
          bestDist = dist;
          bestCard = card;
        }
      });
      if (bestCard) {
        const nextShape = bestCard.getAttribute('data-service-shape');
        if (shapeCache[nextShape]) targetPositions = shapeCache[nextShape];
      }
    };
    window.addEventListener('scroll', updateActiveScrollShape, { passive: true });
    updateActiveScrollShape();
  }

  let mouseX = 0, mouseY = 0;
  window.addEventListener(
    'pointermove',
    (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.55;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.45;
    },
    { passive: true }
  );

  window.addEventListener(
    'resize',
    () => {
      const mobileNow = window.innerWidth < 768;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.position.z = mobileNow ? 6.2 : 5.1;
      camera.updateProjectionMatrix();
      points.position.x = mobileNow ? 0 : 1.15;
      points.position.y = mobileNow ? 0.45 : 0;
      material.size = mobileNow ? 0.145 : 0.16;
      renderer.setSize(window.innerWidth, window.innerHeight);
    },
    { passive: true }
  );

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    const posAttr = geometry.attributes.position;
    const colAttr = geometry.attributes.color;
    const arr = posAttr.array;
    const colArr = colAttr.array;

    for (let i = 0; i < TOTAL_COUNT; i++) {
      const idx = i * 3;
      const isDust = i >= SHAPE_COUNT;
      const wave = Math.sin(t * (isDust ? 0.9 : 1.5) + i * 0.13);
      const tx = targetPositions[idx] + (isDust ? Math.cos(t * 0.4 + i) * 0.18 : 0);
      const ty = targetPositions[idx + 1] + wave * (isDust ? 0.15 : 0.035);
      const tz = targetPositions[idx + 2];

      arr[idx] += (tx - arr[idx]) * 0.065;
      arr[idx + 1] += (ty - arr[idx + 1]) * 0.065;
      arr[idx + 2] += (tz - arr[idx + 2]) * 0.065;

      const twinkle = 0.72 + 0.42 * Math.sin(t * 3.4 + i * 0.77);
      colArr[idx] = Math.min(1, baseColors[idx] * twinkle);
      colArr[idx + 1] = Math.min(1, baseColors[idx + 1] * twinkle);
      colArr[idx + 2] = Math.min(1, baseColors[idx + 2] * twinkle);
    }
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;

    const scrollFactor = window.scrollY * 0.0009;
    points.rotation.y = t * 0.24 + mouseX * 0.65 + scrollFactor;
    points.rotation.x = Math.sin(t * 0.2) * 0.14 - mouseY * 0.5;

    renderer.render(scene, camera);
  }
  animate();
})();
