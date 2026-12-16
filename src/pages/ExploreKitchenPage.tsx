import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CompanyLogo } from '../components/CompanyLogo';
import {
  KITCHEN_TIMELINE_FRAMES,
  KITCHEN_WALL_STOPS,
  type KitchenTimelineFrame,
  type WallStopId,
} from '../data/kitchenExperienceData';
import type { Product } from '../types/catalog';

gsap.registerPlugin(ScrollTrigger);

interface ExploreKitchenPageProps {
  onNavigate: (path: string) => void;
}

const UNIQUE_SCENE_IMAGES = Array.from(
  new Set(KITCHEN_TIMELINE_FRAMES.map((frame) => frame.sceneImage))
);

export function ExploreKitchenPage({ onNavigate }: ExploreKitchenPageProps) {
  const { products, resolveMediaSrc } = useStore();
  const trackRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const productMap = useMemo(() => {
    const map = new Map<string, Product>();
    for (const p of products) {
      map.set(p.id, p);
    }
    return map;
  }, [products]);

  // Responsive mobile-first & reduced-motion listeners
  useEffect(() => {
    const mobileMq = window.matchMedia('(max-width: 767px)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsMobile(mobileMq.matches);
    setPrefersReducedMotion(motionMq.matches);

    const onMobileChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);

    mobileMq.addEventListener('change', onMobileChange);
    motionMq.addEventListener('change', onMotionChange);
    return () => {
      mobileMq.removeEventListener('change', onMobileChange);
      motionMq.removeEventListener('change', onMotionChange);
    };
  }, []);

  // Single continuous GSAP ScrollTrigger driving the entire kitchen walkthrough in both directions
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: prefersReducedMotion ? false : 0.35,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });
    }, trackRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Active keyframe & normalized local progress within that keyframe (0..1)
  const { activeFrame, frameIndex, localProgress } = useMemo(() => {
    const clamped = Math.min(1, Math.max(0, progress));
    let idx = KITCHEN_TIMELINE_FRAMES.findIndex(
      (f) => clamped >= f.start && clamped < f.end
    );
    if (idx === -1) idx = KITCHEN_TIMELINE_FRAMES.length - 1;
    const frame = KITCHEN_TIMELINE_FRAMES[idx];
    const span = Math.max(0.001, frame.end - frame.start);
    const local = Math.min(1, Math.max(0, (clamped - frame.start) / span));
    return { activeFrame: frame, frameIndex: idx, localProgress: local };
  }, [progress]);

  const activeWall = useMemo(
    () =>
      KITCHEN_WALL_STOPS.find((w) => w.id === activeFrame.wallId) || KITCHEN_WALL_STOPS[0],
    [activeFrame.wallId]
  );

  // Smooth jump to any kitchen wall along the continuous timeline
  const jumpToWall = (wallId: WallStopId) => {
    const el = trackRef.current;
    const stop = KITCHEN_WALL_STOPS.find((w) => w.id === wallId);
    if (!el || !stop) return;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetScroll = el.offsetTop + scrollable * stop.jumpProgress;
    window.scrollTo({
      top: Math.max(0, targetScroll),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  // Compute smooth camera scale & directional drift inside the current frame
  const cameraTransform = useMemo(() => {
    if (prefersReducedMotion) {
      return {
        scale: 1,
        originX: isMobile ? activeFrame.mobilePosX : activeFrame.desktopOriginX,
        originY: isMobile ? activeFrame.mobilePosY : activeFrame.desktopOriginY,
      };
    }

    // Gentle push-in as visitor scrubs through the station moment (reverses cleanly when scrolling up)
    const driftWave = Math.sin(localProgress * Math.PI);
    const baseScale = isMobile ? activeFrame.mobileScale : activeFrame.desktopScale;
    const dynamicScale = activeFrame.isIntro
      ? 1 + localProgress * 0.14
      : activeFrame.isFinale
      ? Math.max(1, 1.12 - localProgress * 0.12)
      : 1 + (baseScale - 1) * (0.55 + driftWave * 0.45);

    const originX = isMobile ? activeFrame.mobilePosX : activeFrame.desktopOriginX;
    const originY = isMobile ? activeFrame.mobilePosY : activeFrame.desktopOriginY;

    return { scale: dynamicScale, originX, originY };
  }, [activeFrame, isMobile, localProgress, prefersReducedMotion]);

  // Smoothly resolve active genuine uploaded product photo
  const activeProduct: Product | undefined = activeFrame.productId
    ? productMap.get(activeFrame.productId)
    : undefined;
  const activeProductImgSrc = activeProduct?.mainImage
    ? resolveMediaSrc(activeProduct.mainImage)
    : undefined;

  // Fade-in/fade-out envelope for the subtle product identification highlight (0 at start/end edges, 1 in middle)
  const labelVisibilityOpacity = useMemo(() => {
    if (!activeFrame.productLabel) return 0;
    if (prefersReducedMotion) return 1;
    if (localProgress < 0.08) return localProgress / 0.08;
    if (localProgress > 0.9) return (1 - localProgress) / 0.1;
    return 1;
  }, [activeFrame.productLabel, localProgress, prefersReducedMotion]);

  // Exact physical object-cover projection for 16:9 kitchen images on any portrait viewport
  const { mobileHotspotScreenX, mobileHotspotScreenY } = useMemo(() => {
    if (typeof window === 'undefined') {
      return { mobileHotspotScreenX: 50, mobileHotspotScreenY: activeFrame.hotspotY };
    }
    const vw = window.innerWidth;
    const vh = Math.max(1, window.innerHeight - 64);
    const imgAspect = 16 / 9;
    const viewAspect = vw / vh;

    if (viewAspect < imgAspect) {
      // Cropped horizontally under object-cover
      const renderedW = vh * imgAspect;
      const offsetLeft = (renderedW - vw) * (activeFrame.mobilePosX / 100);
      const rawX = ((renderedW * (activeFrame.hotspotX / 100) - offsetLeft) / vw) * 100;
      const rawY = activeFrame.hotspotY;
      return {
        mobileHotspotScreenX: Math.min(86, Math.max(14, rawX)),
        mobileHotspotScreenY: Math.min(72, Math.max(24, rawY)),
      };
    }

    return {
      mobileHotspotScreenX: activeFrame.hotspotX,
      mobileHotspotScreenY: activeFrame.hotspotY,
    };
  }, [activeFrame.hotspotX, activeFrame.hotspotY, activeFrame.mobilePosX, isMobile]);

  return (
    <div
      ref={trackRef}
      className="relative w-full h-[980vh] bg-[#121110] text-white select-none overflow-x-clip"
      aria-label="Shree Durga Steels and Silver Lining — Continuous Commercial Kitchen Journey"
    >
      {/* ========================================================================= */}
      {/* SINGLE PINNED FULL-VIEWPORT CINEMATIC KITCHEN STAGE (Mobile & Desktop)     */}
      {/* ========================================================================= */}
      <div className="sticky top-16 md:top-20 h-[calc(100dvh-4rem)] md:h-[calc(100dvh-5rem)] w-full overflow-hidden bg-[#121110]">
        {/* CONTINUOUS KITCHEN LAYER STACK (Smooth cross-dissolve + scroll-driven camera) */}
        <div
          className="absolute inset-0 w-full h-full transition-transform duration-300 ease-out will-change-transform"
          style={{
            transform: `scale(${cameraTransform.scale.toFixed(3)})`,
            transformOrigin: `${cameraTransform.originX}% ${cameraTransform.originY}%`,
          }}
        >
          {UNIQUE_SCENE_IMAGES.map((imgSrc) => {
            const isActiveScene = activeFrame.sceneImage === imgSrc;
            return (
              <img
                key={imgSrc}
                src={imgSrc}
                alt={isActiveScene ? activeFrame.sceneAlt : 'The Grand Kitchen workstation'}
                loading="eager"
                style={{
                  objectPosition: isMobile
                    ? `${activeFrame.mobilePosX}% ${activeFrame.mobilePosY}%`
                    : '50% 50%',
                }}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out ${
                  isActiveScene ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              />
            );
          })}
        </div>

        {/* SUBTLE FOCUSED LIGHTING VIGNETTE (dims surroundings slightly when highlighting a product) */}
        <div
          className="absolute inset-0 z-20 pointer-events-none transition-all duration-500"
          style={{
            background: activeFrame.productLabel
              ? isMobile
                ? `radial-gradient(circle at ${mobileHotspotScreenX}% ${mobileHotspotScreenY}%, rgba(0,0,0,0) 14%, rgba(12,11,10,0.48) 68%)`
                : `radial-gradient(circle at ${activeFrame.hotspotX}% ${activeFrame.hotspotY}%, rgba(0,0,0,0) 12%, rgba(12,11,10,0.48) 64%)`
              : 'linear-gradient(180deg, rgba(14,13,12,0.42) 0%, rgba(14,13,12,0.12) 45%, rgba(14,13,12,0.52) 100%)',
          }}
        />

        {/* TOP-LEFT MINIMAL WALL INDICATOR & PROGRESS LINE */}
        <div className="absolute top-3.5 left-4 right-4 md:top-5 md:left-8 md:right-8 z-30 flex items-center justify-between pointer-events-none">
          <div className="inline-flex items-center gap-2 bg-black/55 backdrop-blur-md border border-[#D8BFA8]/35 px-3 py-1.5">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#D8BFA8]"
              aria-hidden="true"
            />
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-[#F3E7DA]">
              {activeWall.zoneBadge}
            </span>
          </div>

          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-white/75 bg-black/45 backdrop-blur-sm px-2.5 py-1 border border-white/15">
            {String(frameIndex + 1).padStart(2, '0')} / {KITCHEN_TIMELINE_FRAMES.length}
          </span>
        </div>

        {/* ===================================================================== */}
        {/* SCENE 1 OPENING IDENTITY (Minimal Dual Brand & Scroll Prompt)         */}
        {/* ===================================================================== */}
        {activeFrame.isIntro && (
          <div
            className="absolute inset-x-4 bottom-20 md:bottom-24 z-30 flex flex-col items-center text-center pointer-events-none transition-opacity duration-500"
            style={{ opacity: Math.max(0, 1 - localProgress * 1.45) }}
          >
            <div className="inline-flex items-center gap-3 bg-black/65 backdrop-blur-md border border-[#D8BFA8]/45 px-4 py-2 mb-3">
              <CompanyLogo variant="dark" className="w-6 h-6 shrink-0" />
              <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-white">
                Shree Durga Steels
              </span>
              <span className="text-[#D8BFA8]" aria-hidden="true">
                ×
              </span>
              <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#D8BFA8]">
                Silver Lining
              </span>
            </div>

            <div className="inline-flex flex-col items-center gap-1.5 text-white/90">
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase">
                Scroll to Walk Through The Kitchen
              </span>
              <ChevronDown className="w-4 h-4 text-[#D8BFA8] animate-bounce" />
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* SUBTLE PRODUCT IDENTIFICATION: GLOWING OUTLINE + THIN POINTER + LABEL */}
        {/* ===================================================================== */}
        {activeFrame.productLabel && (
          <div
            key={activeFrame.id}
            className="absolute inset-0 z-30 pointer-events-none transition-opacity duration-300"
            style={{ opacity: labelVisibilityOpacity }}
          >
            {/* DESKTOP POINTER CHOREOGRAPHY */}
            <div className="hidden md:block absolute inset-0">
              {/* Thin SVG architectural pointer line */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full"
              >
                <line
                  x1={activeFrame.hotspotX}
                  y1={activeFrame.hotspotY}
                  x2={activeFrame.labelX}
                  y2={activeFrame.labelY}
                  stroke="#D8BFA8"
                  strokeWidth="0.18"
                  strokeDasharray="0.6 0.45"
                  opacity="0.92"
                />
              </svg>

              {/* Glowing outline halo on actual kitchen equipment */}
              <div
                style={{
                  left: `${activeFrame.hotspotX}%`,
                  top: `${activeFrame.hotspotY}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <span className="relative flex items-center justify-center w-12 h-12 rounded-full border border-[#D8BFA8]/75 shadow-[0_0_24px_rgba(216,191,168,0.6)]">
                  <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-[#D8BFA8]/35" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white border border-[#5B1018] shadow-sm" />
                </span>
              </div>

              {/* Minimal Small Product Label Pill + Genuine Product Cutout */}
              <button
                type="button"
                onClick={() => activeFrame.productId && onNavigate(`/product/${activeFrame.productId}`)}
                style={{
                  left: `${activeFrame.labelX}%`,
                  top: `${activeFrame.labelY}%`,
                }}
                className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 bg-[#141312]/90 hover:bg-black backdrop-blur-md border border-[#D8BFA8]/65 shadow-2xl px-3 py-2 flex items-center gap-3 cursor-pointer transition-transform duration-200 hover:scale-105"
              >
                {activeProductImgSrc && (
                  <span className="w-11 h-11 bg-white rounded-xs p-0.5 flex items-center justify-center shrink-0">
                    <img
                      src={activeProductImgSrc}
                      alt={activeFrame.productLabel}
                      className="max-w-full max-h-full object-contain"
                    />
                  </span>
                )}
                <span className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[#F3E7DA] whitespace-nowrap">
                  {activeFrame.productLabel}
                </span>
              </button>
            </div>

            {/* MOBILE-FIRST PORTRAIT POINTER CHOREOGRAPHY */}
            <div className="md:hidden absolute inset-0">
              {/* Thin vertical SVG pointer connecting hotspot to portrait label */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full"
              >
                <line
                  x1={mobileHotspotScreenX}
                  y1={mobileHotspotScreenY}
                  x2={50}
                  y2={activeFrame.mobileLabelPosition === 'top' ? 22 : 76}
                  stroke="#D8BFA8"
                  strokeWidth="0.35"
                  strokeDasharray="1.1 0.8"
                  opacity="0.95"
                />
              </svg>

              {/* Glowing target ring */}
              <div
                style={{
                  left: `${mobileHotspotScreenX}%`,
                  top: `${mobileHotspotScreenY}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <span className="relative flex items-center justify-center w-11 h-11 rounded-full border border-[#D8BFA8]/85 shadow-[0_0_20px_rgba(216,191,168,0.65)]">
                  <span className="animate-ping absolute inline-flex h-7 w-7 rounded-full bg-[#D8BFA8]/40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white border border-[#5B1018]" />
                </span>
              </div>

              {/* Clean Mobile Label + Genuine Product Thumbnail (Zero horizontal clipping) */}
              <div
                className={`absolute inset-x-4 flex justify-center ${
                  activeFrame.mobileLabelPosition === 'top' ? 'top-14' : 'bottom-20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => activeFrame.productId && onNavigate(`/product/${activeFrame.productId}`)}
                  className="pointer-events-auto bg-[#141312]/92 backdrop-blur-md border border-[#D8BFA8]/70 shadow-2xl px-3.5 py-2 flex items-center gap-3 max-w-full cursor-pointer active:scale-95 transition-transform"
                >
                  {activeProductImgSrc && (
                    <span className="w-11 h-11 bg-white rounded-xs p-0.5 flex items-center justify-center shrink-0">
                      <img
                        src={activeProductImgSrc}
                        alt={activeFrame.productLabel}
                        className="max-w-full max-h-full object-contain"
                      />
                    </span>
                  )}
                  <span className="font-mono text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#F3E7DA] truncate">
                    {activeFrame.productLabel}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* CLOSING COMPLETED KITCHEN BRAND SIGNATURE (Minimal Ending)            */}
        {/* ===================================================================== */}
        {activeFrame.isFinale && (
          <div className="absolute inset-x-4 bottom-20 md:bottom-24 z-30 flex flex-col items-center text-center pointer-events-none">
            <div className="pointer-events-auto inline-flex flex-wrap items-center justify-center gap-3 bg-black/75 backdrop-blur-md border border-[#D8BFA8]/55 px-5 py-3 shadow-2xl">
              <CompanyLogo variant="dark" className="w-7 h-7 shrink-0" />
              <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-white">
                Shree Durga Steels
              </span>
              <span className="text-[#D8BFA8]" aria-hidden="true">
                ×
              </span>
              <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#D8BFA8]">
                The Silver Lining
              </span>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* BOTTOM FLOATING ROUTE NAVIGATOR PILL (ddc-holi style, Touch-Friendly) */}
        {/* ===================================================================== */}
        <nav
          aria-label="Kitchen Tour Wall Progress"
          className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-40 bg-black/80 backdrop-blur-md border border-[#D8BFA8]/45 rounded-full px-2.5 py-1.5 flex items-center gap-1 sm:gap-1.5 max-w-[calc(100vw-1.5rem)] overflow-x-auto shadow-xl"
        >
          {KITCHEN_WALL_STOPS.map((stop) => {
            const isActive = activeFrame.wallId === stop.id;
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => jumpToWall(stop.id)}
                aria-current={isActive ? 'step' : undefined}
                title={stop.shortLabel}
                className={`rounded-full transition-all duration-200 flex items-center justify-center shrink-0 cursor-pointer ${
                  isActive
                    ? 'px-3 py-1 bg-[#D8BFA8] text-black text-[11px] font-semibold tracking-[0.06em] uppercase'
                    : 'w-7 h-7 sm:w-6 sm:h-6 group'
                }`}
              >
                {isActive ? (
                  <span className="whitespace-nowrap">{stop.shortLabel}</span>
                ) : (
                  <>
                    <span className="w-2 h-2 rounded-full bg-white/40 group-hover:bg-[#D8BFA8] transition-colors" />
                    <span className="sr-only">{stop.shortLabel}</span>
                  </>
                )}
              </button>
            );
          })}
        </nav>

        {/* Minimal Horizontal Scroll Progress Hairline */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10 z-40 pointer-events-none"
          aria-hidden="true"
        >
          <div
            className="h-full bg-[#D8BFA8] transition-[width] duration-75"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
