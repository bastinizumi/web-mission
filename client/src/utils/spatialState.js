/**
 * Mutable spatial animation bridge read directly inside Three.js useFrame at 60-120fps.
 * Avoids React re-render overhead during smooth Lenis + GSAP ScrollTrigger pinning.
 */
export const spatialState = {
  /** 0.0 inside Hero -> 1.0 once Hero scrolls into Services */
  heroToServicesProgress: 0,
  /** 0.0 (UI/UX Cube) -> 5.0 (Cloud Globe) across the 6 service cards */
  activeServiceContinuous: 0,
  /** Target discrete service index clicked or pinned */
  targetServiceIndex: 0,
  /** 0.0 while in Hero/Services -> 1.0 as Case Studies enters view (fades 3D stage gracefully) */
  postServicesFade: 0,
  /** Live viewport scroll progress 0 -> 1 */
  pageScrollProgress: 0,
  /** Callback registered by ServicesSection to jump smoothly to a service index */
  onJumpToService: null,
};
