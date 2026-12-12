// Web Mission — 3D WebGL 24K Gold Sparkle Engine for Multi-Page Services
(function () {
  const container = document.getElementById('wm-3d-backdrop');
  if (!container || typeof THREE === 'undefined') return;

  const shapeType = document.body.dataset.shape || 'sphere';
  const isMobile = window.innerWidth < 768;
  const PARTICLE_COUNT = isMobile ? 750 : 1400;

  // Radial gold star-sparkle texture matching main Web Mission 3D engine
  function createSparkleTexture() {
    const c = document.createElement('canvas');
    c.width = 96;
    c.height = 96;
    const ctx = c.getContext('2d');
    const center = 48;
    const grad = ctx.createRadialGradient(center, center, 0, center, center, 46);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.16, 'rgba(255, 246, 205, 0.95)');
    grad.addColorStop(0.35, 'rgba(242, 207, 120, 0.72)');
    grad.addColorStop(0.62, 'rgba(212, 175, 55, 0.2)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 96, 96);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function generateShapePositions(type, count) {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const t = i / count;
      let x = 0, y = 0, z = 0;

      if (type === 'cube') {
        // 3D Cube wireframe + surface particles (UI/UX Design)
        const side = Math.floor(Math.random() * 6);
        const u = (Math.random() - 0.5) * 2.4;
        const v = (Math.random() - 0.5) * 2.4;
        const d = 1.2;
        if (side === 0) { x = d; y = u; z = v; }
        else if (side === 1) { x = -d; y = u; z = v; }
        else if (side === 2) { x = u; y = d; z = v; }
        else if (side === 3) { x = u; y = -d; z = v; }
        else if (side === 4) { x = u; y = v; z = d; }
        else { x = u; y = v; z = -d; }
      } else if (type === 'code') {
        // 3D Code Brackets </> (Website Development)
        const part = i % 3;
        const s = (Math.random() - 0.5) * 1.4;
        const depth = (Math.random() - 0.5) * 0.35;
        if (part === 0) {
          // '<'
          x = -1.45 + Math.abs(s) * 0.75;
          y = s;
          z = depth;
        } else if (part === 1) {
          // '/'
          x = s * 0.45;
          y = s * 1.2;
          z = depth;
        } else {
          // '>'
          x = 1.45 - Math.abs(s) * 0.75;
          y = s;
          z = depth;
        }
      } else if (type === 'chart') {
        // 3D Rising Growth Bars / Wave (Digital Marketing & SEO)
        const bar = i % 5;
        const bx = (bar - 2) * 0.65 + (Math.random() - 0.5) * 0.28;
        const maxH = 0.6 + bar * 0.42;
        const by = Math.random() * maxH - 1.1;
        const bz = (Math.random() - 0.5) * 0.38;
        x = bx; y = by; z = bz;
      } else if (type === 'helix') {
        // 3D Double DNA Helix (Web & Mobile Apps)
        const strand = i % 2 === 0 ? 1 : -1;
        const angle = t * Math.PI * 6 + (strand === -1 ? Math.PI : 0);
        const radius = 0.95;
        x = Math.cos(angle) * radius + (Math.random() - 0.5) * 0.14;
        y = (t - 0.5) * 3.1;
        z = Math.sin(angle) * radius + (Math.random() - 0.5) * 0.14;
      } else if (type === 'torus') {
        // 3D Torus Knot (3D Visualization)
        const p = 2, q = 3;
        const a = t * Math.PI * 2 * 3;
        const r = 0.95 + 0.35 * Math.cos(q * a);
        x = r * Math.cos(p * a) + (Math.random() - 0.5) * 0.16;
        y = r * Math.sin(p * a) + (Math.random() - 0.5) * 0.16;
        z = 0.48 * Math.sin(q * a) + (Math.random() - 0.5) * 0.16;
      } else if (type === 'globe') {
        // 3D Constellation Ringed Globe (Branding & Cloud)
        if (i < count * 0.72) {
          const phi = Math.acos(1 - 2 * ((i + 0.5) / (count * 0.72)));
          const theta = Math.PI * (1 + Math.sqrt(5)) * i;
          const r = 1.28;
          x = r * Math.sin(phi) * Math.cos(theta);
          y = r * Math.sin(phi) * Math.sin(theta);
          z = r * Math.cos(phi);
        } else {
          const ang = Math.random() * Math.PI * 2;
          const rr = 1.65 + (Math.random() - 0.5) * 0.22;
          x = Math.cos(ang) * rr;
          y = Math.sin(ang) * rr * 0.28;
          z = Math.sin(ang) * rr * 0.7;
        }
      } else {
        // Default: 3D Neural Sphere (Services Hub)
        const phi = Math.acos(1 - 2 * ((i + 0.5) / count));
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const r = 1.55 + (Math.random() - 0.5) * 0.18;
        x = r * Math.sin(phi) * Math.cos(theta);
        y = r * Math.sin(phi) * Math.sin(theta);
        z = r * Math.cos(phi);
      }

      pos[idx] = x;
      pos[idx + 1] = y;
      pos[idx + 2] = z;
    }
    return pos;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, isMobile ? 6.4 : 5.4);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
  renderer.setSize(window.innerWidth, window.innerHeight);
  container.appendChild(renderer.domElement);

  const targetPositions = generateShapePositions(shapeType, PARTICLE_COUNT);
  const currentPositions = new Float32Array(PARTICLE_COUNT * 3);
  const colors = new Float32Array(PARTICLE_COUNT * 3);

  const cGoldLight = new THREE.Color('#fce89f');
  const cGoldMid = new THREE.Color('#d4af37');
  const cGoldDeep = new THREE.Color('#b88a1e');

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const idx = i * 3;
    // Start slightly scattered and smoothly morph into the target 3D shape
    currentPositions[idx] = (Math.random() - 0.5) * 7;
    currentPositions[idx + 1] = (Math.random() - 0.5) * 7;
    currentPositions[idx + 2] = (Math.random() - 0.5) * 5;

    const mix = Math.random();
    const col = mix > 0.65 ? cGoldLight : mix > 0.25 ? cGoldMid : cGoldDeep;
    colors[idx] = col.r;
    colors[idx + 1] = col.g;
    colors[idx + 2] = col.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(currentPositions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: isMobile ? 0.085 : 0.095,
    map: createSparkleTexture(),
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geometry, material);
  // Shift slightly right on desktop so left-aligned hero text stays super legible
  points.position.x = isMobile ? 0 : 1.35;
  scene.add(points);

  let mouseX = 0, mouseY = 0;
  window.addEventListener(
    'pointermove',
    (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.4;
    },
    { passive: true }
  );

  window.addEventListener(
    'resize',
    () => {
      const mobileNow = window.innerWidth < 768;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.position.z = mobileNow ? 6.4 : 5.4;
      camera.updateProjectionMatrix();
      points.position.x = mobileNow ? 0 : 1.35;
      renderer.setSize(window.innerWidth, window.innerHeight);
    },
    { passive: true }
  );

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    const posAttr = geometry.attributes.position;
    const arr = posAttr.array;

    // Smooth morphing + subtle floating sparkle
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const idx = i * 3;
      const tx = targetPositions[idx];
      const ty = targetPositions[idx + 1] + Math.sin(t * 1.4 + i * 0.05) * 0.03;
      const tz = targetPositions[idx + 2];
      arr[idx] += (tx - arr[idx]) * 0.06;
      arr[idx + 1] += (ty - arr[idx + 1]) * 0.06;
      arr[idx + 2] += (tz - arr[idx + 2]) * 0.06;
    }
    posAttr.needsUpdate = true;

    const scrollFactor = window.scrollY * 0.0008;
    points.rotation.y = t * 0.22 + mouseX * 0.6 + scrollFactor;
    points.rotation.x = Math.sin(t * 0.18) * 0.14 - mouseY * 0.5;

    renderer.render(scene, camera);
  }
  animate();
})();
