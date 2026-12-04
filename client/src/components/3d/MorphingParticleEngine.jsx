import React, { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { spatialState } from '../../utils/spatialState';
import {
  NUM_PARTICLES,
  createCrispSparkleTexture,
  createStarburstFlareTexture,
  generateAllShapes,
} from '../../utils/particleShapes';

const STARDUST_COUNT = 520;

/**
 * Ambient 3D twinkling diamond starfield surrounding the morphing gold sculptures
 * so luminous sparkles remain vividly visible across viewport regions.
 */
function AmbientStarlightDust({ mousePosRef }) {
  const starPointsRef = useRef();
  const flareTexture = useMemo(() => createStarburstFlareTexture(), []);

  const { positions, baseColors, colors, phases, speeds } = useMemo(() => {
    const pos = new Float32Array(STARDUST_COUNT * 3);
    const base = new Float32Array(STARDUST_COUNT * 3);
    const col = new Float32Array(STARDUST_COUNT * 3);
    const ph = new Float32Array(STARDUST_COUNT);
    const sp = new Float32Array(STARDUST_COUNT);
    const palette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#fff4c4'),
      new THREE.Color('#fce89f'),
      new THREE.Color('#e2b755'),
    ];
    for (let i = 0; i < STARDUST_COUNT; i++) {
      const i3 = i * 3;
      const spreadX = (Math.random() - 0.5) * 9.5;
      const spreadY = (Math.random() - 0.5) * 6.0;
      const spreadZ = (Math.random() - 0.5) * 4.5 - 0.6;
      pos[i3] = spreadX;
      pos[i3 + 1] = spreadY;
      pos[i3 + 2] = spreadZ;
      const c = palette[Math.floor(Math.random() * palette.length)];
      base[i3] = c.r;
      base[i3 + 1] = c.g;
      base[i3 + 2] = c.b;
      col[i3] = c.r;
      col[i3 + 1] = c.g;
      col[i3 + 2] = c.b;
      ph[i] = Math.random() * Math.PI * 2;
      sp[i] = 1.4 + Math.random() * 2.6;
    }
    return { positions: pos, baseColors: base, colors: col, phases: ph, speeds: sp };
  }, []);

  useFrame((state) => {
    if (!starPointsRef.current) return;
    const t = state.clock.getElapsedTime();
    const colArr = starPointsRef.current.geometry.attributes.color.array;
    const postFade = Math.max(0, Math.min(1, spatialState.postServicesFade));

    for (let i = 0; i < STARDUST_COUNT; i++) {
      const i3 = i * 3;
      const pulse = 0.42 + 0.58 * Math.pow(0.5 + 0.5 * Math.sin(t * speeds[i] + phases[i]), 2);
      colArr[i3] = baseColors[i3] * pulse;
      colArr[i3 + 1] = baseColors[i3 + 1] * pulse;
      colArr[i3 + 2] = baseColors[i3 + 2] * pulse;
    }
    starPointsRef.current.geometry.attributes.color.needsUpdate = true;
    starPointsRef.current.material.opacity = Math.max(0.35, 0.96 * (1 - postFade * 0.65));

    starPointsRef.current.rotation.y = t * 0.04 + mousePosRef.current.x * 0.08;
    starPointsRef.current.rotation.x = Math.sin(t * 0.12) * 0.04 - mousePosRef.current.y * 0.05;
  });

  return (
    <points ref={starPointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={STARDUST_COUNT} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={STARDUST_COUNT} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        map={flareTexture}
        size={0.30}
        vertexColors
        transparent
        opacity={0.96}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function ParticlesMesh({ mousePosRef }) {
  const pointsRef = useRef();
  const groupRef = useRef();
  const { size: canvasSize, viewport } = useThree();

  const sparkleTexture = useMemo(() => createCrispSparkleTexture(), []);
  const { shapes, colors, phases } = useMemo(generateAllShapes, []);
  const currentPositions = useMemo(() => new Float32Array(shapes[0]), [shapes]);

  const smoothServiceRef = useRef(0);
  const smoothHeroExitRef = useRef(0);
  const smoothFadeOutRef = useRef(0);

  useFrame((state, delta) => {
    if (!pointsRef.current || !groupRef.current) return;

    const time = state.clock.getElapsedTime();
    const dt = Math.min(0.05, delta);
    const mx = mousePosRef.current.x;
    const my = mousePosRef.current.y;

    const lerpRate = 1 - Math.exp(-9.5 * dt);
    smoothHeroExitRef.current += (spatialState.heroToServicesProgress - smoothHeroExitRef.current) * lerpRate;
    smoothServiceRef.current += (spatialState.activeServiceContinuous - smoothServiceRef.current) * lerpRate;
    smoothFadeOutRef.current += (spatialState.postServicesFade - smoothFadeOutRef.current) * lerpRate;

    const heroExit = Math.max(0, Math.min(1, smoothHeroExitRef.current));
    const svcCont = Math.max(0, Math.min(5, smoothServiceRef.current));
    const postFade = Math.max(0, Math.min(1, smoothFadeOutRef.current));

    const width = canvasSize.width || window.innerWidth;
    const isSmallMobile = width < 480;
    const isMobile = width < 768;
    const isTablet = width >= 768 && width < 1024;
    const isSmallDesktop = width >= 1024 && width < 1340;

    const heroBaseScale = isSmallMobile ? 0.56 : isMobile ? 0.60 : isTablet ? 0.80 : isSmallDesktop ? 0.94 : 1.04;
    const servicesBaseScale = isSmallMobile ? 0.46 : isMobile ? 0.50 : isTablet ? 0.66 : isSmallDesktop ? 0.72 : 0.80;
    const targetScale = heroBaseScale + (servicesBaseScale - heroBaseScale) * heroExit;

    const targetPointSize = isSmallMobile ? 0.060 : isMobile ? 0.062 : isTablet ? 0.064 : isSmallDesktop ? 0.066 : 0.070;

    if (pointsRef.current.material) {
      pointsRef.current.material.size = targetPointSize;
      const baseOpacity = isMobile ? 0.97 : 0.98;
      pointsRef.current.material.opacity = Math.max(0, baseOpacity * (1 - postFade));
    }

    let shapeA, shapeB, blendT;
    if (heroExit < 0.92) {
      const targetSvcIdx = Math.min(5, Math.max(0, Math.round(svcCont)));
      shapeA = shapes[0];
      shapeB = shapes[1 + targetSvcIdx];
      blendT = heroExit / 0.92;
      blendT = blendT * blendT * (3 - 2 * blendT);
    } else {
      const lowerSvc = Math.min(5, Math.floor(svcCont));
      const upperSvc = Math.min(5, lowerSvc + 1);
      const frac = svcCont - lowerSvc;
      shapeA = shapes[1 + lowerSvc];
      shapeB = shapes[1 + upperSvc];
      blendT = frac * frac * (3 - 2 * frac);
    }

    const positions = pointsRef.current.geometry.attributes.position.array;
    const worldMouseX = mx * 3.8;
    const worldMouseY = my * 2.8;
    const repulsionMaxDistSq = 1.65 * (targetScale * targetScale);
    const repulsionForce = 0.22 * targetScale;
    const activeCount = isMobile ? 5000 : NUM_PARTICLES;
    const particleFollow = 1 - Math.exp(-10.5 * dt);

    for (let i = 0; i < activeCount; i++) {
      const i3 = i * 3;
      const phase = phases[i];

      const tx = shapeA[i3] + (shapeB[i3] - shapeA[i3]) * blendT;
      const ty = shapeA[i3 + 1] + (shapeB[i3 + 1] - shapeA[i3 + 1]) * blendT;
      const tz = shapeA[i3 + 2] + (shapeB[i3 + 2] - shapeA[i3 + 2]) * blendT;
      const shimmer = Math.sin(time * 1.6 + phase) * (0.018 * targetScale);

      const dx = (positions[i3] + groupRef.current.position.x) - worldMouseX;
      const dy = (positions[i3 + 1] + groupRef.current.position.y) - worldMouseY;
      const distSq = dx * dx + dy * dy;

      let pushX = 0;
      let pushY = 0;
      if (distSq < repulsionMaxDistSq && distSq > 0.0001) {
        const force = (repulsionMaxDistSq - distSq) * repulsionForce;
        pushX = dx * force;
        pushY = dy * force;
      }

      positions[i3] += (tx + pushX - positions[i3]) * particleFollow;
      positions[i3 + 1] += (ty + pushY + shimmer - positions[i3 + 1]) * particleFollow;
      positions[i3 + 2] += (tz - positions[i3 + 2]) * particleFollow;
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    pointsRef.current.geometry.setDrawRange(0, activeCount);

    const desktopServicesLeftX = -viewport.width * 0.275;
    const desktopHeroX = viewport.width * 0.165;
    const targetX = (!isMobile && !isTablet)
      ? desktopHeroX + (desktopServicesLeftX - desktopHeroX) * heroExit
      : 0;

    const targetY = (!isMobile && !isTablet)
      ? (-0.16 * (1 - heroExit) - 0.14 * heroExit) + postFade * 1.15
      : (isMobile ? (0.58 * (1 - heroExit) + 0.34 * heroExit) + postFade * 0.9 : 0.24 * (1 - heroExit) + 0.25 * heroExit + postFade * 1.0);

    const targetZ = isMobile ? -0.9 : 0;

    groupRef.current.scale.setScalar(targetScale * (1 - postFade * 0.15));
    groupRef.current.position.x += (targetX - groupRef.current.position.x) * 0.08;
    groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.08;
    groupRef.current.position.z += (targetZ - groupRef.current.position.z) * 0.08;

    const isFrontFacingSymbol = heroExit > 0.8 && (Math.round(svcCont) === 1 || Math.round(svcCont) === 2 || Math.round(svcCont) === 4);
    const maxSpinY = isFrontFacingSymbol ? Math.sin(time * 0.45) * 0.34 : time * 0.22;

    pointsRef.current.rotation.y += ((maxSpinY + mx * 0.28) - pointsRef.current.rotation.y) * 0.06;
    pointsRef.current.rotation.x += ((Math.sin(time * 0.35) * 0.08 - my * 0.16) - pointsRef.current.rotation.x) * 0.06;
    groupRef.current.rotation.z += (mx * 0.05 - groupRef.current.rotation.z) * 0.06;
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
          size={0.050}
          vertexColors
          transparent
          opacity={0.94}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

/**
 * Full-Viewport 3D Morphing Sparkle Backdrop Canvas
 */
export default function MorphingParticleEngine() {
  const mousePosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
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

    const handleScroll = () => {
      const heroEl = document.getElementById('home');
      const servicesEl = document.getElementById('services');
      const projectsEl = document.getElementById('projects');

      const vh = window.innerHeight || 1;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      spatialState.pageScrollProgress = Math.max(0, Math.min(1, scrollY / maxScroll));

      if (heroEl && servicesEl) {
        const heroHeight = heroEl.offsetHeight || vh;
        const heroExit = Math.max(0, Math.min(1, (scrollY - heroHeight * 0.08) / (heroHeight * 0.62)));
        spatialState.heroToServicesProgress = heroExit;

        const wmEl = document.getElementById('wm-hero-watermark');
        if (wmEl) {
          const baseOffsetY = window.innerWidth < 640 ? -vh * 0.165 : -24;
          wmEl.style.opacity = String(Math.max(0, 1 - heroExit * 1.4));
          wmEl.style.transform = `translate3d(0, ${baseOffsetY - heroExit * 40}px, 0)`;
        }
      }

      if (projectsEl) {
        const rect = projectsEl.getBoundingClientRect();
        const fade = Math.max(0, Math.min(1, (vh * 0.72 - rect.top) / (vh * 0.45)));
        spatialState.postServicesFade = fade;
      }
    };

    window.addEventListener('pointermove', handleMouseMove, { passive: true });
    window.addEventListener('touchstart', handleTouch, { passive: true });
    window.addEventListener('touchmove', handleTouch, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('pointermove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouch);
      window.removeEventListener('touchmove', handleTouch);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] overflow-hidden bg-transparent"
    >
      {/* Fixed Obsidian Background Layer Behind Everything */}
      <div className="fixed inset-0 -z-20 bg-[#040507]" />

      {/* Colossal Architectural Watermark Behind Sphere — Lifted above mobile headline cleanly so WEB MISSION & sparkles shine unobscured */}
      <div
        id="wm-hero-watermark"
        className="pointer-events-none fixed inset-0 -z-10 flex items-center justify-center px-5 sm:px-8 overflow-hidden select-none transition-opacity duration-300"
      >
        <span
          style={{ WebkitTextStroke: '1px rgba(255, 255, 255, 0.10)' }}
          className="font-display text-[11vw] sm:text-[11.8vw] lg:text-[11.2rem] font-semibold tracking-[0.03em] sm:tracking-[0.07em] bg-gradient-to-b from-white/[0.16] via-slate-200/[0.09] to-slate-400/[0.04] bg-clip-text text-transparent uppercase whitespace-nowrap leading-none text-center"
        >
          WEB MISSION
        </span>
      </div>

      {/* Subtle 24K Gold Ambient Radial Halo behind Center Stage */}
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 h-[540px] w-[540px] -z-10 rounded-full bg-[#d4af37]/[0.08] blur-[150px]" />
      <div className="absolute bottom-[-12%] left-[12%] h-[420px] w-[420px] -z-10 rounded-full bg-[#936a32]/[0.08] blur-[160px]" />

      <Canvas
        camera={{ position: [0, 0, 5.6], fov: 46 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <ambientLight intensity={1.5} />
        <AmbientStarlightDust mousePosRef={mousePosRef} />
        <ParticlesMesh mousePosRef={mousePosRef} />
      </Canvas>
    </div>
  );
}
