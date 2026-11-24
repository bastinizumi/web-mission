import React, { useMemo, useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Sparkles, Activity, Layers, Disc, Radio } from 'lucide-react';
import GoldIconPod from '../common/GoldIconPod';

const NUM_PARTICLES = 6000;

export const SHAPES_DATA = [
  {
    id: 0,
    name: 'Spatial Digital Core',
    target: '#home',
    section: 'HERO',
    icon: Disc,
    desc: 'Central tech sphere with triple gyroscopic rings',
  },
  {
    id: 1,
    name: 'Sacred Infinity Torus',
    target: '#about',
    section: 'ABOUT',
    icon: Activity,
    desc: 'Continuous 3D golden infinity knot of architectural precision',
  },
  {
    id: 2,
    name: 'Faceted Diamond Prism',
    target: '#services',
    section: 'SERVICES',
    icon: Layers,
    desc: 'Crisp 3D faceted cut diamond gem echoing the Web Mission emblem',
  },
  {
    id: 3,
    name: 'Expansive Celestial Galaxy',
    target: '#projects',
    section: 'PROJECTS',
    icon: Sparkles,
    desc: 'Sweeping dual-arm golden spiral nebula and ambient starfield',
  },
  {
    id: 4,
    name: 'Frequency Signal Beacon',
    target: '#contact',
    section: 'CONTACT',
    icon: Radio,
    desc: 'Pulsing concentric wave ripple emitter for communications',
  },
];

/**
 * Generate a luminous glowing circular sparkle texture dynamically
 */
function createSparkleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');      // Diamond white core
  gradient.addColorStop(0.2, 'rgba(252, 232, 159, 0.95)'); // Champagne Gold (#fce89f - Logo highlight)
  gradient.addColorStop(0.5, 'rgba(212, 175, 55, 0.65)');  // 24K Bullion Gold (#d4af37 - Logo core)
  gradient.addColorStop(0.75, 'rgba(147, 106, 50, 0.3)');  // Antique Royal Bronze (#936a32 - Logo shade)
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');            // Transparent falloff

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Procedural 3D Shape Target Generator with vibrant 24K gold palette
 */
function generateShapes() {
  const shape0 = new Float32Array(NUM_PARTICLES * 3); // Core & Rings
  const shape1 = new Float32Array(NUM_PARTICLES * 3); // Neural Lattice
  const shape2 = new Float32Array(NUM_PARTICLES * 3); // App Viewports
  const shape3 = new Float32Array(NUM_PARTICLES * 3); // Diamond Star
  const shape4 = new Float32Array(NUM_PARTICLES * 3); // Signal Beacon

  const colors = new Float32Array(NUM_PARTICLES * 3);

  // Palette: Web Mission Logo 24K Gold (#d4af37), Royal Gold (#e2b755), Champagne Gold (#fce89f), Antique Bronze (#936a32)
  const colBrightGold = new THREE.Color('#d4af37');
  const colImperialGold = new THREE.Color('#e2b755');
  const colDiamondWhite = new THREE.Color('#fce89f');
  const colWarmBronze = new THREE.Color('#936a32');

  for (let i = 0; i < NUM_PARTICLES; i++) {
    const i3 = i * 3;

    // Palette distribution: 50% 24K Gold, 25% Imperial Gold, 15% Diamond White, 10% Warm Bronze
    const rand = Math.random();
    let col = colBrightGold;
    if (rand > 0.85) col = colDiamondWhite;
    else if (rand > 0.6) col = colImperialGold;
    else if (rand > 0.5) col = colWarmBronze;

    colors[i3] = col.r;
    colors[i3 + 1] = col.g;
    colors[i3 + 2] = col.b;

    // ================= SHAPE 0: SPATIAL DIGITAL CORE & GYROSCOPIC RINGS (HERO) =================
    if (i < NUM_PARTICLES * 0.45) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = 2 * Math.PI * Math.random();
      const radius = 1.15 + (Math.random() - 0.5) * 0.14;
      shape0[i3] = radius * Math.sin(phi) * Math.cos(theta);
      shape0[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      shape0[i3 + 2] = radius * Math.cos(phi);
    } else {
      const ringIdx = i % 3;
      const ringRadius = 1.65 + ringIdx * 0.28;
      const angle = (i / (NUM_PARTICLES * 0.55)) * Math.PI * 2;
      const tilt = ringIdx === 0 ? 0.38 : ringIdx === 1 ? -0.52 : 0.88;

      const x = ringRadius * Math.cos(angle);
      const y = ringRadius * Math.sin(angle);
      shape0[i3] = x;
      shape0[i3 + 1] = y * Math.cos(tilt);
      shape0[i3 + 2] = y * Math.sin(tilt);
    }

    // ================= SHAPE 1: SACRED 3D INFINITY TORUS KNOT (ABOUT) =================
    // Continuous 3D Trefoil Knot (p=2, q=3) with physical tubular volume - Zero random noise!
    if (i < NUM_PARTICLES * 0.15) {
      // Concentric central inner stabilizing core ring
      const coreAngle = (i / (NUM_PARTICLES * 0.15)) * Math.PI * 2;
      const coreR = 0.75 + (i % 3) * 0.12;
      shape1[i3] = coreR * Math.cos(coreAngle);
      shape1[i3 + 1] = coreR * Math.sin(coreAngle);
      shape1[i3 + 2] = (i % 2 === 0 ? 0.12 : -0.12);
    } else {
      // Main 3D Trefoil Knot tubular ribbon
      const t = ((i - NUM_PARTICLES * 0.15) / (NUM_PARTICLES * 0.85)) * Math.PI * 4;
      const p = 2;
      const q = 3;
      const rCurve = 1.45 + 0.55 * Math.cos(q * t);
      const cx = rCurve * Math.cos(p * t);
      const cy = rCurve * Math.sin(p * t);
      const cz = -0.75 * Math.sin(q * t);

      // Tube cross section
      const tubeAngle = (i * 19.3) % (Math.PI * 2);
      const tubeR = 0.16 + 0.06 * Math.sin(i * 0.08);
      shape1[i3] = cx + tubeR * Math.cos(tubeAngle) * Math.cos(p * t);
      shape1[i3 + 1] = cy + tubeR * Math.cos(tubeAngle) * Math.sin(p * t);
      shape1[i3 + 2] = cz + tubeR * Math.sin(tubeAngle);
    }

    // ================= SHAPE 2: FACETED ROYAL DIAMOND PRISM (SERVICES) =================
    // Crisp 3D Cut Octahedral Diamond Gem matching Web Mission's Crest - Razor-sharp geometric edges!
    if (i < NUM_PARTICLES * 0.10) {
      // 1. Concentrated luminous core brilliance at center
      const coreAngle = Math.random() * Math.PI * 2;
      const coreR = Math.random() * 0.45;
      shape2[i3] = coreR * Math.cos(coreAngle);
      shape2[i3 + 1] = (Math.random() - 0.5) * 0.6;
      shape2[i3 + 2] = coreR * Math.sin(coreAngle);
    } else if (i < NUM_PARTICLES * 0.35) {
      // 2. Wide equatorial kinetic orbit halo ring
      const haloAngle = ((i - NUM_PARTICLES * 0.10) / (NUM_PARTICLES * 0.25)) * Math.PI * 2;
      const haloR = 2.25 + (i % 2) * 0.08;
      const tilt = 0.32;
      shape2[i3] = haloR * Math.cos(haloAngle);
      shape2[i3 + 1] = haloR * Math.sin(haloAngle) * Math.cos(tilt);
      shape2[i3 + 2] = haloR * Math.sin(haloAngle) * Math.sin(tilt);
    } else {
      // 3. Faceted Diamond Crown & Pavilion (8-sided bipyramid)
      const numFacets = 8;
      const facetIdx = i % numFacets;
      const angle1 = (facetIdx / numFacets) * Math.PI * 2;
      const angle2 = ((facetIdx + 1) / numFacets) * Math.PI * 2;
      const isUpper = (i % 2 === 0);

      const u = Math.random();
      const v = Math.random();

      const apexY = isUpper ? 1.85 : -1.85;
      const girdleR = 1.65;
      const girdleY = 0;

      // Vertices of this facet
      const p1x = girdleR * Math.cos(angle1);
      const p1y = girdleY;
      const p1z = girdleR * Math.sin(angle1);

      const p2x = girdleR * Math.cos(angle2);
      const p2y = girdleY;
      const p2z = girdleR * Math.sin(angle2);

      // Interpolate on triangular facet (Apex -> P1 -> P2)
      const sqrtU = Math.sqrt(u);
      const w0 = 1 - sqrtU;
      const w1 = sqrtU * (1 - v);
      const w2 = sqrtU * v;

      shape2[i3] = w0 * 0 + w1 * p1x + w2 * p2x;
      shape2[i3 + 1] = w0 * apexY + w1 * p1y + w2 * p2y;
      shape2[i3 + 2] = w0 * 0 + w1 * p1z + w2 * p2z;
    }

    // ================= SHAPE 3: EXPANSIVE CELESTIAL GALAXY & STARFIELD (PROJECTS) =================
    // Golden logarithmic galactic spiral arms spreading across the screen (as specifically requested)
    if (i < NUM_PARTICLES * 0.50) {
      // Dual-arm logarithmic galaxy spiral
      const arm = i % 2;
      const t = (i / (NUM_PARTICLES * 0.50)) * Math.PI * 3.2;
      const r = 0.35 + 1.25 * Math.pow(t, 0.75); // Expands from 0.35 to ~3.8
      const armOffset = arm * Math.PI;
      const angle = t + armOffset;
      const tilt = 0.45;

      const scatter = (Math.random() - 0.5) * 0.28;
      shape3[i3] = (r + scatter) * Math.cos(angle);
      shape3[i3 + 1] = (r + scatter) * Math.sin(angle) * Math.cos(tilt);
      shape3[i3 + 2] = (r + scatter) * Math.sin(angle) * Math.sin(tilt) + (Math.random() - 0.5) * 0.35;
    } else {
      // Expansive ambient cosmic starfield (spreads across the whole screen)
      const spreadX = (Math.random() - 0.5) * 11.0;
      const spreadY = (Math.random() - 0.5) * 7.5;
      const spreadZ = (Math.random() - 0.5) * 4.0 - 0.6;
      shape3[i3] = spreadX;
      shape3[i3 + 1] = spreadY;
      shape3[i3 + 2] = spreadZ;
    }

    // ================= SHAPE 4: FREQUENCY SIGNAL BEACON & RIPPLES (CONTACT) =================
    const ringNumber = (i % 8) + 1;
    const ringR = ringNumber * 0.34 + (Math.random() - 0.5) * 0.08;
    const ringAngle = Math.random() * Math.PI * 2;
    const waveZ = Math.sin(ringR * 2.8) * 0.42;

    shape4[i3] = ringR * Math.cos(ringAngle);
    shape4[i3 + 1] = ringR * Math.sin(ringAngle);
    shape4[i3 + 2] = waveZ;
  }

  return { shape0, shape1, shape2, shape3, shape4, colors };
}

/**
 * 3D Particles Mesh with Additive Blending Glow
 */
function ParticlesMesh({ scrollProgress, mousePosRef }) {
  const pointsRef = useRef();
  const groupRef = useRef();
  const { size: canvasSize } = useThree();

  const sparkleTexture = useMemo(() => createSparkleTexture(), []);
  const { shape0, shape1, shape2, shape3, shape4, colors } = useMemo(generateShapes, []);

  const currentPositions = useMemo(() => new Float32Array(shape0), [shape0]);

  useFrame((state) => {
    if (!pointsRef.current || !groupRef.current) return;

    const time = state.clock.getElapsedTime();

    const mx = mousePosRef.current.x;
    const my = mousePosRef.current.y;

    const p = Math.max(0, Math.min(1, scrollProgress));

    // Dynamic responsive device width detection
    const width = canvasSize.width || window.innerWidth;
    const isSmallMobile = width < 480;
    const isMobile = width < 768;
    const isTablet = width >= 768 && width < 1024;

    // Mobile-first proportional scale:
    // Small mobile (<480px): 0.35 (compact, elegant jewel fits comfortably in dedicated stage window)
    // Phablets / large phones (480-768px): 0.45
    // Tablets (768-1024px): 0.70
    // Desktop (1024px+): 1.0
    const targetScale = isSmallMobile
      ? 0.35
      : isMobile
        ? 0.45
        : isTablet
          ? 0.70
          : 1.0;

    // Mobile-optimized particle size: delicate stardust on mobile so typography remains 100% crisp & readable
    const targetParticleSize = isSmallMobile
      ? 0.030
      : isMobile
        ? 0.038
        : isTablet
          ? 0.068
          : 0.086;

    if (pointsRef.current.material) {
      if (pointsRef.current.material.size !== targetParticleSize) {
        pointsRef.current.material.size = targetParticleSize;
      }
      const targetOpacity = (isMobile || isSmallMobile) ? 0.75 : 0.95;
      if (pointsRef.current.material.opacity !== targetOpacity) {
        pointsRef.current.material.opacity = targetOpacity;
      }
    }

    let fromShape = shape0;
    let toShape = shape1;
    let localT = 0;

    if (p < 0.25) {
      fromShape = shape0;
      toShape = shape1;
      localT = p / 0.25;
    } else if (p < 0.5) {
      fromShape = shape1;
      toShape = shape2;
      localT = (p - 0.25) / 0.25;
    } else if (p < 0.75) {
      fromShape = shape2;
      toShape = shape3;
      localT = (p - 0.5) / 0.25;
    } else {
      fromShape = shape3;
      toShape = shape4;
      localT = (p - 0.75) / 0.25;
    }

    const easeT = localT * localT * (3 - 2 * localT);
    const positions = pointsRef.current.geometry.attributes.position.array;

    const worldMouseX = mx * 3.8;
    const worldMouseY = my * 2.8;

    // Scale repulsion zone to targetScale so touching mobile screen produces a gentle localized ripple
    const repulsionMaxDistSq = 2.2 * (targetScale * targetScale);
    const repulsionForceFactor = 0.24 * targetScale;

    for (let i = 0; i < NUM_PARTICLES; i++) {
      const i3 = i * 3;

      const targetX = fromShape[i3] + (toShape[i3] - fromShape[i3]) * easeT;
      const targetY = fromShape[i3 + 1] + (toShape[i3 + 1] - fromShape[i3 + 1]) * easeT;
      const targetZ = fromShape[i3 + 2] + (toShape[i3 + 2] - fromShape[i3 + 2]) * easeT;

      const breathe = Math.sin(time * 1.5 + i * 0.04) * (0.035 * targetScale);

      const dx = (positions[i3] + groupRef.current.position.x) - worldMouseX;
      const dy = (positions[i3 + 1] + groupRef.current.position.y) - worldMouseY;
      const distSq = dx * dx + dy * dy;

      let pushX = 0;
      let pushY = 0;

      if (distSq < repulsionMaxDistSq) {
        const force = (repulsionMaxDistSq - distSq) * repulsionForceFactor;
        pushX = dx * force;
        pushY = dy * force;
      }

      positions[i3] += (targetX + pushX - positions[i3]) * 0.085;
      positions[i3 + 1] += (targetY + pushY + breathe - positions[i3 + 1]) * 0.085;
      positions[i3 + 2] += (targetZ - positions[i3 + 2]) * 0.085;
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;

    // Smoothly apply scale
    groupRef.current.scale.set(targetScale, targetScale, targetScale);

    // Desktop shifts to the right column in hero; mobile is centered
    const heroShiftX = (!isMobile && !isTablet) ? 1.95 * Math.max(0, 1 - p * 4.5) : 0;
    const targetX = heroShiftX + (p > 0.25 ? Math.sin(p * Math.PI * 2) * (0.25 * targetScale) : 0);

    // Smooth transition from lowered Hero position to subsequent sections
    const heroToAboutProgress = Math.min(1, Math.max(0, p / 0.22));
    const easeHero = heroToAboutProgress * heroToAboutProgress * (3 - 2 * heroToAboutProgress);

    // Mobile Y placement: Perfectly centers the 3D sparkle core within the mobile stage window,
    // comfortably below the headline, buttons, and metrics (300+ / <0.8s / 4.9★),
    // and directly above the Touch to Interact hint with balanced breathing room!
    const targetY = isSmallMobile
      ? (p < 0.22 ? -1.04 + (-0.52 - (-1.04)) * easeHero : -0.52 - (p - 0.22) * 0.18)
      : isMobile
        ? (p < 0.22 ? -0.94 + (-0.46 - (-0.94)) * easeHero : -0.46 - (p - 0.22) * 0.16)
        : isTablet
          ? (p < 0.22 ? -0.65 + (-0.45 - (-0.65)) * easeHero : -0.45 - (p - 0.22) * 0.15)
          : -p * 0.3;

    groupRef.current.position.x += (targetX - groupRef.current.position.x) * 0.07;
    groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.07;
    // On mobile, push the 3D particles deeper into the background z-plane so text remains completely clear
    const targetZ = (isMobile || isSmallMobile) ? -1.4 : 0;
    groupRef.current.position.z += (targetZ - groupRef.current.position.z) * 0.07;

    pointsRef.current.rotation.y = time * 0.15 + mx * 0.22;
    pointsRef.current.rotation.x = Math.sin(time * 0.09) * 0.1 - my * 0.14;
    // Harmonious 3D subtle tilt synced with card spatial rotation
    groupRef.current.rotation.z += (mx * 0.08 - groupRef.current.rotation.z) * 0.06;
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={NUM_PARTICLES}
            array={currentPositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={NUM_PARTICLES}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          map={sparkleTexture}
          size={0.088}
          vertexColors
          transparent
          opacity={0.98}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

/**
 * Fixed Fullscreen 3D Morphing Sparkle Background Engine (Obsidian Black & 24K Gold)
 */
export default function MorphingParticleEngine() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeShapeIdx, setActiveShapeIdx] = useState(0);
  const mousePosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        const p = Math.max(0, Math.min(1, window.scrollY / scrollHeight));
        setScrollProgress(p);

        if (p < 0.2) setActiveShapeIdx(0);
        else if (p < 0.42) setActiveShapeIdx(1);
        else if (p < 0.65) setActiveShapeIdx(2);
        else if (p < 0.88) setActiveShapeIdx(3);
        else setActiveShapeIdx(4);
      }
    };

    const handleMouseMove = (e) => {
      mousePosRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mousePosRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleTouch = (e) => {
      if (e.touches && e.touches[0]) {
        mousePosRef.current.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
        mousePosRef.current.y = -(e.touches[0].clientY / window.innerHeight) * 2 + 1;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointermove', handleMouseMove, { passive: true });
    window.addEventListener('touchstart', handleTouch, { passive: true });
    window.addEventListener('touchmove', handleTouch, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouch);
      window.removeEventListener('touchmove', handleTouch);
    };
  }, []);

  const activeShape = SHAPES_DATA[activeShapeIdx];

  const jumpToShape = (target) => {
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* 3D WebGL Background Canvas in Deep Obsidian Jet Black */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#060709]"
      >
        {/* Luxury Gold Micro-Grid */}
        <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#f59e0b_1px,transparent_1px),linear-gradient(to_bottom,#f59e0b_1px,transparent_1px)] bg-[size:3.5rem_3.5rem]" />

        {/* Ambient Radiant 24K Gold Nebulae Top-Right */}
        <div className="absolute -top-28 right-0 sm:right-1/4 h-[550px] w-[550px] rounded-full bg-amber-500/14 blur-[160px]" />

        {/* Ambient Warm Golden Bronze Glow Bottom-Left */}
        <div className="absolute -bottom-28 left-0 sm:left-10 h-[500px] w-[500px] rounded-full bg-[#936a32]/15 blur-[170px]" />

        <Canvas
          camera={{ position: [0, 0, 5.8], fov: 46 }}
          dpr={[1, 2]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <ambientLight intensity={1.5} />
          <ParticlesMesh
            scrollProgress={scrollProgress}
            mousePosRef={mousePosRef}
          />
        </Canvas>
      </div>

      {/* Sleek Minimal Floating Telemetry Capsule (Obsidian Dark Glass with Dual-Tone Gold HUD Icon) */}
      <aside
        aria-label="3D Spatial Engine Telemetry"
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 flex items-center gap-2.5 sm:gap-3 rounded-2xl border border-amber-500/30 bg-[#090b10]/90 px-3 py-1.5 sm:px-3.5 sm:py-2 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.85)] select-none pointer-events-auto"
      >
        <GoldIconPod
          icon={activeShape.icon}
          size="xs"
          active={true}
          interactive={false}
          className="!h-7 !w-7 !rounded-lg"
          iconClassName="animate-spin [animation-duration:14s]"
        />

        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[8px] sm:text-[9px] font-black uppercase tracking-wider text-amber-400">
              3D SHAPE 0{activeShape.id + 1}
            </span>
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
          </div>
          <span className="font-serif text-[10px] sm:text-[11px] font-bold text-slate-100 leading-tight">
            {activeShape.name}
          </span>
        </div>

        <div className="hidden sm:flex ml-1 pl-2.5 border-l border-slate-800 items-center gap-1">
          {SHAPES_DATA.map((s) => (
            <button
              key={s.id}
              onClick={() => jumpToShape(s.target)}
              title={`${s.section}: ${s.name}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${s.id === activeShapeIdx
                ? 'bg-amber-400 w-4 shadow-[0_0_8px_#fbbf24]'
                : 'bg-slate-700 w-2 hover:bg-amber-400'
                }`}
            />
          ))}
        </div>
      </aside>
    </>
  );
}
