import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  Eye,
  Flame,
  Layers,
  MessageCircle,
  Sparkles,
  Utensils,
  ChefHat,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types/catalog';
import {
  buildConciseProductSummary,
  groupProductsByKitchenStation,
  KITCHEN_BEATS,
  type KitchenBeatConfig,
  type KitchenBeatId,
  type KitchenHotspot,
  type KitchenStationId,
} from '../lib/kitchenClassifier';
import { getProductPath } from '../lib/productSeoData';
import { buildBreadcrumbSchema, useSeo } from '../lib/useSeo';
import { buildCanonicalUrl } from '../lib/seoConfig';
import { ProductVisual } from '../components/ProductVisual';

gsap.registerPlugin(ScrollTrigger);

const KitchenWebGLCanvas = lazy(() =>
  import('../components/KitchenWebGLCanvas').then((m) => ({
    default: m.KitchenWebGLCanvas,
  }))
);

interface VirtualKitchenPageProps {
  onNavigate: (path: string) => void;
}

const BEAT_RANGES: Array<{ id: KitchenBeatId; start: number; end: number }> = [
  { id: 'overview', start: 0, end: 0.16 },
  { id: 'prep', start: 0.16, end: 0.38 },
  { id: 'cooking', start: 0.38, end: 0.62 },
  { id: 'frying', start: 0.62, end: 0.82 },
  { id: 'serving', start: 0.82, end: 1.01 },
];

function getBeatIndexForProgress(progress: number): number {
  const clamped = Math.max(0, Math.min(1, progress));
  const idx = BEAT_RANGES.findIndex(
    (r) => clamped >= r.start && clamped < r.end
  );
  return idx === -1 ? KITCHEN_BEATS.length - 1 : idx;
}

function getBeatLocalProgress(progress: number, index: number): number {
  const range = BEAT_RANGES[index];
  if (!range) return 0;
  const span = Math.max(0.01, range.end - range.start);
  return Math.max(0, Math.min(1, (progress - range.start) / span));
}

function StationIcon({ id, className }: { id: KitchenBeatId; className?: string }) {
  if (id === 'prep') return <Utensils className={className} />;
  if (id === 'cooking') return <ChefHat className={className} />;
  if (id === 'frying') return <Flame className={className} />;
  if (id === 'serving') return <Sparkles className={className} />;
  return <Compass className={className} />;
}

function getThumbFallback(product: Product): string {
  if (product.category === 'gn-pans') return '/images/products/gn-pan.jpg';
  if (product.category === 'commercial-kitchen-equipment') {
    return '/images/products/equipment.jpg';
  }
  return '/images/products/kitchenware.jpg';
}

function KitchenProductThumb({ product }: { product: Product }) {
  const { resolveMediaSrc } = useStore();
  const fallback = getThumbFallback(product);
  const resolved = resolveMediaSrc(product.mainImage) || fallback;
  const [src, setSrc] = useState(resolved);

  useEffect(() => {
    setSrc(resolved);
  }, [resolved]);

  return (
    <img
      src={src}
      alt={product.name}
      loading="eager"
      decoding="sync"
      onError={() => {
        if (src !== fallback) setSrc(fallback);
      }}
      className="w-full h-full object-contain p-1 bg-white"
    />
  );
}

export function VirtualKitchenPage({ onNavigate }: VirtualKitchenPageProps) {
  const { products, getWhatsAppUrl } = useStore();

  useSeo({
    title:
      'Virtual Commercial Kitchen Showroom | SHREE DURGA STEELS India',
    description:
      'Take an interactive scroll-driven 3D tour through a real commercial hotel kitchen outfitted with SHREE DURGA STEELS stainless steel prep ware, cooking equipment, deep fryers, GN pans, and buffet trays.',
    path: '/virtual-kitchen',
    image: '/images/kitchen-experience/scene-00-overview-v2.jpg',
    keywords: [
      'virtual commercial kitchen showroom India',
      'hotel kitchen equipment layout stainless steel',
      'commercial kitchen prep cooking frying buffet stations',
      'SHREE DURGA STEELS The Silver Lining showroom',
    ],
    schemas: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Virtual Commercial Kitchen', path: '/virtual-kitchen' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Virtual Commercial Kitchen Showroom — SHREE DURGA STEELS',
        description:
          'Interactive four-zone virtual commercial kitchen experience showcasing Food Preparation, Cooking, Frying, and Food Holding & Serving equipment.',
        url: buildCanonicalUrl('/virtual-kitchen'),
      },
    ],
  });

  // Automatically categorize live catalog products into the 4 functional kitchen sections
  const stationProducts = useMemo(
    () => groupProductsByKitchenStation(products),
    [products]
  );

  const productById = useMemo(() => {
    const map = new Map<string, Product>();
    for (const p of products) {
      map.set(p.id, p);
    }
    return map;
  }, [products]);

  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 767px)').matches
      : false
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(
    () =>
      typeof window !== 'undefined'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mqlMobile = window.matchMedia('(max-width: 767px)');
    const mqlMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMobileChange = (e: MediaQueryListEvent) =>
      setIsMobileViewport(e.matches);
    const onMotionChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);

    setIsMobileViewport(mqlMobile.matches);
    setPrefersReducedMotion(mqlMotion.matches);
    mqlMobile.addEventListener('change', onMobileChange);
    mqlMotion.addEventListener('change', onMotionChange);
    return () => {
      mqlMobile.removeEventListener('change', onMobileChange);
      mqlMotion.removeEventListener('change', onMotionChange);
    };
  }, []);

  const useReducedMotionFallback = prefersReducedMotion;

  const trackRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeBeatIndex, setActiveBeatIndex] = useState<number>(0);
  const [activeSubViews, setActiveSubViews] = useState<Record<string, string>>({});
  const [selectedHotspot, setSelectedHotspot] = useState<KitchenHotspot | null>(
    () => KITCHEN_BEATS[0].hotspots[0] || null
  );
  const [selectedDrawerOpen, setSelectedDrawerOpen] = useState<boolean>(false);
  const [mobileZoneHotspots, setMobileZoneHotspots] = useState<
    Record<string, string>
  >({});

  const activeBeat: KitchenBeatConfig =
    KITCHEN_BEATS[activeBeatIndex] || KITCHEN_BEATS[0];

  // Keep selected hotspot synchronized smoothly when entering a new kitchen zone
  useEffect(() => {
    const subId = activeSubViews[activeBeat.id];
    const matching = activeBeat.hotspots.find((h) =>
      subId ? h.subViewId === subId || !h.subViewId : true
    );
    setSelectedHotspot(matching || activeBeat.hotspots[0] || null);
  }, [activeBeat, activeSubViews]);

  // Keep active station pill centered inside the mobile bottom horizontal rail
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const btn = rail.children[activeBeatIndex] as HTMLElement | undefined;
    if (!btn) return;
    const targetLeft = Math.max(
      0,
      btn.offsetLeft - rail.clientWidth / 2 + btn.clientWidth / 2
    );
    rail.scrollTo({
      left: targetLeft,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [activeBeatIndex, prefersReducedMotion]);

  // Preload the 10 architectural kitchen photos quietly on mount for seamless transitions
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const urls = new Set<string>();
    for (const beat of KITCHEN_BEATS) {
      urls.add(beat.primaryImage);
      beat.subViews?.forEach((sv) => urls.add(sv.image));
    }
    urls.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Wire GSAP ScrollTrigger + passive touch-safe rAF scroll sync across Mobile, Tablet & Desktop
  useEffect(() => {
    if (useReducedMotionFallback || !trackRef.current) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const applyProgress = (p: number) => {
      const clamped = Math.max(0, Math.min(1, p));
      progressRef.current = clamped;
      setScrollProgress(clamped);
      const idx = getBeatIndexForProgress(clamped);
      setActiveBeatIndex((prev) => (prev !== idx ? idx : prev));
    };

    const syncFromTrackRect = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const stickyOffset = window.innerWidth >= 768 ? 80 : 64;
      const scrollable = Math.max(
        1,
        el.offsetHeight - (window.innerHeight - stickyOffset)
      );
      const scrolledIntoTrack = stickyOffset - rect.top;
      applyProgress(scrolledIntoTrack / scrollable);
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: trackRef.current,
        start: 'top top+=80',
        end: 'bottom bottom',
        scrub: 0.5,
        invalidateOnRefresh: true,
        onUpdate: (self) => applyProgress(self.progress),
      });
    }, trackRef);

    let rafId = 0;
    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        syncFromTrackRect();
      });
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('touchmove', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    syncFromTrackRect();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('touchmove', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      ctx.revert();
    };
  }, [useReducedMotionFallback, isMobileViewport]);

  // Handle deep-link query param ?zone=prep|cooking|frying|serving
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const zone = params.get('zone') as KitchenBeatId | null;
    if (!zone) return;

    const timer = window.setTimeout(() => {
      if (useReducedMotionFallback) {
        const el = document.getElementById(`kitchen-mobile-zone-${zone}`);
        if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
      } else {
        jumpToBeat(zone);
      }
    }, 150);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useReducedMotionFallback]);

  const jumpToBeat = (beatId: KitchenBeatId) => {
    const idx = BEAT_RANGES.findIndex((r) => r.id === beatId);
    if (idx === -1) return;

    if (useReducedMotionFallback) {
      const targetEl = document.getElementById(`kitchen-mobile-zone-${beatId}`);
      if (targetEl) {
        targetEl.scrollIntoView({
          behavior: 'auto',
          block: 'start',
        });
      }
      return;
    }

    const trackEl = trackRef.current;
    if (!trackEl) return;

    const range = BEAT_RANGES[idx];
    const targetProgress =
      idx === 0 ? 0.01 : Math.min(0.96, range.start + (range.end - range.start) * 0.42);
    const stickyOffset = window.innerWidth >= 768 ? 80 : 64;
    const trackTop = trackEl.getBoundingClientRect().top + window.scrollY - stickyOffset;
    const scrollable = Math.max(
      1,
      trackEl.offsetHeight - (window.innerHeight - stickyOffset)
    );
    const targetY = Math.max(0, trackTop + targetProgress * scrollable);

    window.scrollTo({
      top: targetY,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const activeSubView = useMemo(() => {
    if (!activeBeat.subViews?.length) return null;
    const chosenId = activeSubViews[activeBeat.id];
    return (
      activeBeat.subViews.find((sv) => sv.id === chosenId) ||
      activeBeat.subViews[0]
    );
  }, [activeBeat, activeSubViews]);

  const visibleHotspots = useMemo(() => {
    if (!activeBeat.subViews?.length || !activeSubView) {
      return activeBeat.hotspots;
    }
    return activeBeat.hotspots.filter(
      (h) => !h.subViewId || h.subViewId === activeSubView.id
    );
  }, [activeBeat, activeSubView]);

  const activeProduct: Product | undefined = selectedHotspot
    ? productById.get(selectedHotspot.productId)
    : undefined;

  const activeStationList: Product[] = useMemo(() => {
    if (activeBeat.id === 'overview') {
      return [
        ...stationProducts.prep.slice(0, 2),
        ...stationProducts.cooking.slice(0, 3),
        ...stationProducts.frying.slice(0, 2),
        ...stationProducts.serving.slice(0, 3),
      ];
    }
    return stationProducts[activeBeat.id as KitchenStationId] || [];
  }, [activeBeat.id, stationProducts]);

  // Compute interpolated camera transform for desktop scrubbed beat
  const localT = getBeatLocalProgress(scrollProgress, activeBeatIndex);
  const currentScale =
    activeBeat.cameraStart.scale +
    (activeBeat.cameraEnd.scale - activeBeat.cameraStart.scale) * localT;
  const currentPanX =
    activeBeat.cameraStart.xPercent +
    (activeBeat.cameraEnd.xPercent - activeBeat.cameraStart.xPercent) * localT;
  const currentPanY =
    activeBeat.cameraStart.yPercent +
    (activeBeat.cameraEnd.yPercent - activeBeat.cameraStart.yPercent) * localT;

  const totalCategorizedCount =
    stationProducts.prep.length +
    stationProducts.cooking.length +
    stationProducts.frying.length +
    stationProducts.serving.length;

  const cycleHotspot = (direction: -1 | 1) => {
    if (visibleHotspots.length === 0) return;
    const currentIdx = selectedHotspot
      ? visibleHotspots.findIndex((h) => h.id === selectedHotspot.id)
      : 0;
    const baseIdx = currentIdx === -1 ? 0 : currentIdx;
    const nextIdx =
      (baseIdx + direction + visibleHotspots.length) % visibleHotspots.length;
    setSelectedHotspot(visibleHotspots[nextIdx]);
  };

  return (
    <div className="bg-[#0B0B0C] text-white min-h-screen">
      {/* =====================================================================
          ALL DEVICES (PHONE, TABLET & DESKTOP): PINNED 5-BEAT SCROLL CAMERA
         ===================================================================== */}
      {!useReducedMotionFallback && (
        <div
          ref={trackRef}
          className="relative w-full"
          style={{ height: isMobileViewport ? '380vh' : '460vh' }}
        >
          <div className="sticky top-16 md:top-20 h-[calc(100dvh-4rem)] md:h-[calc(100dvh-5rem)] w-full overflow-hidden bg-[#0B0B0C] flex flex-col justify-between md:block touch-pan-y">
            <h1 className="sr-only">{activeBeat.title}</h1>

            {/* Mobile Top Scroll Progress Hairline */}
            <div className="md:hidden w-full h-1 bg-white/15 shrink-0">
              <div
                className="h-full bg-[#D8BFA8] transition-[width] duration-75"
                style={{ width: `${Math.round(scrollProgress * 100)}%` }}
              />
            </div>

            {/* TOP OVERLAY ROW: COMPACT STATION BADGE & SUB-VIEWS (+ DESKTOP INSPECTOR) */}
            <div className="relative z-30 px-3 pt-2 pb-1.5 shrink-0 md:p-0 md:absolute md:top-4 md:inset-x-4 lg:top-5 lg:inset-x-8 flex flex-col md:flex-row md:items-start justify-between gap-2 md:gap-3 pointer-events-none">
              <div className="flex flex-wrap items-center justify-between md:justify-start gap-2 pointer-events-auto">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 md:px-3 md:py-1.5 bg-black/80 backdrop-blur-md border border-white/20">
                  <StationIcon
                    id={activeBeat.id}
                    className="w-3.5 h-3.5 text-[#D8BFA8]"
                  />
                  <span className="font-mono text-[10px] text-[#D8BFA8]">
                    {activeBeat.stationNumber} / 04
                  </span>
                  <span className="text-[10px] md:text-[11px] font-semibold tracking-[0.08em] uppercase text-white border-l border-white/20 pl-2">
                    {activeBeat.shortLabel}
                  </span>
                </div>

                {/* Mobile inline scroll % indicator */}
                <span className="md:hidden font-mono text-[10px] px-2 py-1 bg-white/10 border border-white/15 text-[#D8BFA8]">
                  SCROLL {Math.round(scrollProgress * 100)}%
                </span>

                {/* Sub-station camera angle switcher (Prep, Cooking, Serving) */}
                {activeBeat.subViews && activeBeat.subViews.length > 1 && (
                  <div className="inline-flex flex-wrap gap-1 bg-black/80 backdrop-blur-md p-0.5 md:p-1 border border-white/20">
                    {activeBeat.subViews.map((sv) => {
                      const selected = activeSubView?.id === sv.id;
                      return (
                        <button
                          key={sv.id}
                          type="button"
                          onClick={() =>
                            setActiveSubViews((prev) => ({
                              ...prev,
                              [activeBeat.id]: sv.id,
                            }))
                          }
                          className={`px-2 py-1 md:px-2.5 text-[10px] font-semibold tracking-[0.05em] uppercase transition-colors ${
                            selected
                              ? 'bg-[#5B1018] text-white'
                              : 'text-white/75 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          {sv.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* DESKTOP / TABLET FLOATING PRODUCT INSPECTOR CARD */}
              {activeProduct && selectedHotspot && (
                <aside className="hidden md:block w-64 lg:w-[330px] shrink-0 bg-black/85 backdrop-blur-xl border border-white/20 shadow-2xl pointer-events-auto">
                  <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-b border-white/15 bg-white/5">
                    <span className="text-[10px] font-semibold tracking-[0.08em] uppercase text-[#D8BFA8] truncate">
                      {activeProduct.subCategory || activeProduct.category}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-[10px] text-white/60">
                        {activeProduct.modelNumber}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedHotspot(null)}
                        aria-label="Hide product card"
                        className="text-white/60 hover:text-white p-0.5 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="p-3 lg:p-3.5 flex gap-3 items-start">
                    <div className="w-16 h-16 lg:w-20 lg:h-20 shrink-0 bg-white border border-white/20 overflow-hidden">
                      <KitchenProductThumb product={activeProduct} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="font-display text-sm lg:text-base font-semibold text-white leading-snug">
                        {activeProduct.name}
                      </h2>
                      <p className="mt-1 text-[11px] lg:text-xs text-white/80 leading-relaxed line-clamp-3">
                        {buildConciseProductSummary(activeProduct)}
                      </p>
                    </div>
                  </div>

                  <div className="px-3 lg:px-3.5 pb-3 lg:pb-3.5 pt-0.5 flex items-center gap-2">
                    <a
                      href={getProductPath(activeProduct)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(getProductPath(activeProduct));
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#5B1018] hover:bg-[#751621] text-white text-[10px] lg:text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Product Details</span>
                    </a>
                    <a
                      href={getWhatsAppUrl(
                        `Hello SHREE DURGA STEELS, I saw ${activeProduct.name} in the Virtual Commercial Kitchen and would like to request details/quotation.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Enquire on WhatsApp about ${activeProduct.name}`}
                      className="px-2.5 py-2 border border-white/25 hover:border-white text-white hover:bg-white/10 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </aside>
              )}
            </div>

            {/* CINEMA STAGE: 16:10 SCRUBBED FRAME ON MOBILE, FULL-BLEED ON TABLET/DESKTOP */}
            <div className="relative w-full aspect-[16/10] shrink-0 overflow-hidden bg-black border-y border-white/15 md:border-y-0 md:aspect-auto md:absolute md:inset-0">
              {KITCHEN_BEATS.map((beat, idx) => {
                const isActive = idx === activeBeatIndex;
                const svId = activeSubViews[beat.id];
                const resolvedImg =
                  beat.subViews?.find((sv) => sv.id === svId)?.image ||
                  beat.primaryImage;

                return (
                  <div
                    key={beat.id}
                    className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                      isActive ? 'opacity-100 z-[2]' : 'opacity-0 z-[1] pointer-events-none'
                    }`}
                  >
                    <div
                      className="w-full h-full will-change-transform"
                      style={{
                        transform: isActive
                          ? `scale(${currentScale.toFixed(4)}) translate3d(${currentPanX.toFixed(2)}%, ${currentPanY.toFixed(2)}%, 0)`
                          : 'scale(1.04)',
                        transformOrigin: 'center center',
                      }}
                    >
                      <img
                        src={resolvedImg}
                        alt={beat.imageAlt}
                        className="w-full h-full object-cover select-none"
                        draggable={false}
                      />
                    </div>
                  </div>
                );
              })}

              {/* Subtle Bottom & Top Edge Vignette (unobstructed visuals) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 z-[5] pointer-events-none bg-gradient-to-t from-black/50 via-transparent to-black/20"
              />

              {/* Three.js WebGL Atmospheric Depth & Steam Layer on Tablet & Desktop */}
              {!isMobileViewport && (
                <Suspense fallback={null}>
                  <KitchenWebGLCanvas
                    progressRef={progressRef}
                    activeBeatIndex={activeBeatIndex}
                  />
                </Suspense>
              )}

              {/* Interactive Product Hotspots Inside Live Operating Workstation */}
              <div className="absolute inset-0 z-20 pointer-events-none">
                <div className="relative w-full h-full pointer-events-auto touch-pan-y">
                  {visibleHotspots.map((spot) => {
                    const prod = productById.get(spot.productId);
                    if (!prod) return null;
                    const isSelected = selectedHotspot?.id === spot.id;

                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setSelectedHotspot(spot)}
                        onMouseEnter={() => {
                          if (!isMobileViewport) setSelectedHotspot(spot);
                        }}
                        aria-label={`Inspect ${prod.name}`}
                        style={{
                          left: `${spot.xPercent}%`,
                          top: `${spot.yPercent}%`,
                        }}
                        className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none p-2 md:p-0"
                      >
                        {/* Outer Pulse Beacon */}
                        <span
                          className={`relative w-6 h-6 rounded-full border text-[10px] font-mono font-bold transition-all shadow-lg flex items-center justify-center ${
                            isSelected
                              ? 'bg-[#5B1018] border-[#D8BFA8] text-white scale-110 ring-4 ring-[#5B1018]/40'
                              : 'bg-black/80 border-white/80 text-white group-hover:bg-[#5B1018] group-hover:border-white'
                          }`}
                        >
                          +
                        </span>

                        {/* Subtle Workstation Label Pill (Desktop lg+) */}
                        <span
                          className={`hidden lg:inline-flex items-center gap-1.5 absolute left-8 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-black/85 backdrop-blur-md border text-[11px] font-medium tracking-wide whitespace-nowrap transition-all ${
                            isSelected
                              ? 'border-[#D8BFA8] text-white opacity-100 translate-x-0'
                              : 'border-white/20 text-white/85 opacity-80 group-hover:opacity-100 group-hover:border-white/60'
                          }`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#D8BFA8]" />
                          {prod.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* MOBILE TOUCH PRODUCT CARD (CLEANLY DOCKED BELOW VISUAL WITH PREV/NEXT) */}
            {activeProduct && selectedHotspot && (
              <div className="md:hidden mx-3 my-auto bg-white/[0.04] border border-white/20 p-2.5 shrink-0">
                <div className="flex items-start gap-2.5">
                  <div className="w-14 h-14 bg-white border border-white/20 shrink-0 overflow-hidden">
                    <KitchenProductThumb product={activeProduct} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#D8BFA8] truncate">
                        {activeProduct.subCategory || activeProduct.category}
                      </span>
                      {visibleHotspots.length > 1 && (
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => cycleHotspot(-1)}
                            aria-label="Previous product in station"
                            className="p-1 border border-white/20 text-white/80 hover:bg-white/10"
                          >
                            <ChevronLeft className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => cycleHotspot(1)}
                            aria-label="Next product in station"
                            className="p-1 border border-white/20 text-white/80 hover:bg-white/10"
                          >
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>
                    <h2 className="font-display text-sm font-semibold text-white truncate">
                      {activeProduct.name}
                    </h2>
                    <p className="text-[11px] text-white/75 line-clamp-1 mt-0.5">
                      {buildConciseProductSummary(activeProduct)}
                    </p>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <a
                    href={getProductPath(activeProduct)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(getProductPath(activeProduct));
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#5B1018] text-white text-[10px] font-semibold tracking-[0.08em] uppercase"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Product Details</span>
                  </a>
                  <a
                    href={getWhatsAppUrl(
                      `Hello SHREE DURGA STEELS, I saw ${activeProduct.name} in the Virtual Commercial Kitchen and would like to request details/quotation.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire on WhatsApp about ${activeProduct.name}`}
                    className="px-3 py-2 border border-white/25 text-white"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}

            {/* BOTTOM CAMERA TIMELINE & EXPANDABLE STATION EQUIPMENT DOCK */}
            <div className="relative z-30 shrink-0 px-3 pb-2.5 md:p-0 md:absolute md:bottom-4 md:left-4 md:right-4 lg:left-10 lg:right-10 flex flex-col gap-2 pointer-events-auto">
              {/* Expandable Station Equipment Lineup Drawer */}
              {selectedDrawerOpen && (
                <div className="bg-black/95 backdrop-blur-xl border border-white/20 p-3 md:p-4 max-h-48 md:max-h-56 overflow-y-auto">
                  <div className="flex items-center justify-between mb-2.5">
                    <p className="text-[11px] md:text-xs font-semibold tracking-[0.08em] uppercase text-[#D8BFA8]">
                      {activeBeat.id === 'overview'
                        ? `Featured Lineup (${totalCategorizedCount} Categorised Items)`
                        : `${activeBeat.shortLabel} (${activeStationList.length} Matching Products)`}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedDrawerOpen(false)}
                      className="text-[11px] uppercase tracking-wider text-white/70 hover:text-white"
                    >
                      Close
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
                    {activeStationList.map((prod) => (
                      <a
                        key={prod.id}
                        href={getProductPath(prod)}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(getProductPath(prod));
                        }}
                        className="flex items-center gap-2.5 p-2 bg-white/5 hover:bg-[#5B1018]/60 border border-white/15 hover:border-[#D8BFA8] transition-colors group"
                      >
                        <div className="w-10 h-10 bg-white shrink-0 overflow-hidden">
                          <KitchenProductThumb product={prod} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-white truncate">
                            {prod.name}
                          </p>
                          <p className="text-[10px] text-white/60 truncate">
                            {prod.subCategory}
                          </p>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-white/50 group-hover:text-white shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Bottom Navigation Rail */}
              <div className="bg-black/85 backdrop-blur-xl border border-white/20 px-2.5 md:px-4 py-2 flex flex-wrap items-center justify-between gap-2">
                <div
                  ref={railRef}
                  className="flex items-center gap-1 lg:gap-1.5 overflow-x-auto max-w-full pb-0.5 md:pb-0"
                >
                  {KITCHEN_BEATS.map((beat, idx) => {
                    const isActive = idx === activeBeatIndex;
                    return (
                      <button
                        key={beat.id}
                        type="button"
                        onClick={() => jumpToBeat(beat.id)}
                        className={`px-2 md:px-2.5 py-1 md:py-1.5 text-[10px] lg:text-[11px] font-semibold tracking-[0.05em] uppercase whitespace-nowrap transition-all border shrink-0 ${
                          isActive
                            ? 'bg-[#5B1018] border-[#D8BFA8] text-white'
                            : 'bg-transparent border-transparent text-white/65 hover:text-white hover:border-white/25'
                        }`}
                      >
                        <span className="font-mono text-[#D8BFA8] mr-1">
                          {beat.stationNumber}
                        </span>
                        {beat.shortLabel}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-3 ml-auto">
                  {/* Smooth Scroll Progress Indicator */}
                  <div className="hidden xl:flex items-center gap-2 text-[10px] font-mono text-white/70">
                    <span>CAMERA</span>
                    <div className="w-24 h-1 bg-white/20 overflow-hidden">
                      <div
                        className="h-full bg-[#D8BFA8] transition-[width] duration-75"
                        style={{ width: `${Math.round(scrollProgress * 100)}%` }}
                      />
                    </div>
                    <span>{Math.round(scrollProgress * 100)}%</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedDrawerOpen((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-2.5 md:px-3 py-1 md:py-1.5 bg-white/10 hover:bg-white/20 border border-white/25 text-[10px] md:text-[11px] font-semibold tracking-[0.06em] uppercase text-white transition-colors whitespace-nowrap"
                  >
                    <Layers className="w-3.5 h-3.5 text-[#D8BFA8]" />
                    <span>
                      Products ({activeStationList.length})
                    </span>
                    {selectedDrawerOpen ? (
                      <ChevronDown className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronUp className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          REDUCED-MOTION ACCESSIBILITY MODE (RESPECTS prefers-reduced-motion)
         ===================================================================== */}
      {useReducedMotionFallback && (
        <div className="px-4 py-8 space-y-10 max-w-2xl mx-auto">
          <div className="space-y-3 border-b border-white/15 pb-6">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#D8BFA8]">
              Interactive Showroom · {totalCategorizedCount} Equipment Models
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Virtual Commercial Kitchen Tour
            </h1>
            <p className="text-sm text-white/80 leading-relaxed">
              Walk through our stainless steel kitchen floor across Food
              Preparation, Commercial Cooking, Deep Frying, and Food Holding &amp;
              Serving. Tap any beacon to inspect real catalog equipment.
            </p>

            {/* Quick Station Jump Pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {KITCHEN_BEATS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => jumpToBeat(b.id)}
                  className="px-3 py-1.5 text-[11px] font-semibold tracking-[0.06em] uppercase bg-white/10 border border-white/20 text-white hover:bg-[#5B1018]"
                >
                  {b.stationNumber}. {b.shortLabel}
                </button>
              ))}
            </div>
          </div>

          {KITCHEN_BEATS.map((beat) => {
            const subId = activeSubViews[beat.id];
            const activeSv =
              beat.subViews?.find((s) => s.id === subId) || beat.subViews?.[0];
            const imgSrc = activeSv?.image || beat.primaryImage;
            const zoneHotspots = beat.hotspots.filter(
              (h) => !activeSv || !h.subViewId || h.subViewId === activeSv.id
            );
            const activeSpotId =
              mobileZoneHotspots[beat.id] || zoneHotspots[0]?.id;
            const currentSpot =
              zoneHotspots.find((h) => h.id === activeSpotId) ||
              zoneHotspots[0];
            const currentProd = currentSpot
              ? productById.get(currentSpot.productId)
              : undefined;

            return (
              <section
                key={beat.id}
                id={`kitchen-mobile-zone-${beat.id}`}
                className="space-y-4 border border-white/15 bg-white/[0.03] p-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#D8BFA8]">
                    <span>{beat.eyebrow}</span>
                    <span>{beat.stationNumber} / 04</span>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-white">
                    {beat.title}
                  </h2>
                  <p className="text-xs text-white/75 leading-relaxed">
                    {beat.subtitle}
                  </p>
                </div>

                {beat.subViews && beat.subViews.length > 1 && (
                  <div className="flex flex-wrap gap-1.5">
                    {beat.subViews.map((sv) => (
                      <button
                        key={sv.id}
                        type="button"
                        onClick={() =>
                          setActiveSubViews((prev) => ({
                            ...prev,
                            [beat.id]: sv.id,
                          }))
                        }
                        className={`px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider border ${
                          activeSv?.id === sv.id
                            ? 'bg-[#5B1018] border-[#D8BFA8] text-white'
                            : 'border-white/20 text-white/75'
                        }`}
                      >
                        {sv.label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="relative aspect-video overflow-hidden border border-white/20 bg-black">
                  <img
                    src={imgSrc}
                    alt={beat.imageAlt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  {zoneHotspots.map((spot) => {
                    const isSel = currentSpot?.id === spot.id;
                    const p = productById.get(spot.productId);
                    if (!p) return null;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() =>
                          setMobileZoneHotspots((prev) => ({
                            ...prev,
                            [beat.id]: spot.id,
                          }))
                        }
                        style={{
                          left: `${spot.xPercent}%`,
                          top: `${spot.yPercent}%`,
                        }}
                        aria-label={`Select ${p.name}`}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full border text-[11px] font-mono font-bold flex items-center justify-center shadow-lg ${
                          isSel
                            ? 'bg-[#5B1018] border-[#D8BFA8] text-white scale-110'
                            : 'bg-black/80 border-white/80 text-white'
                        }`}
                      >
                        +
                      </button>
                    );
                  })}
                </div>

                {currentProd && currentSpot && (
                  <div className="p-3 bg-black/70 border border-white/15 flex items-start gap-3">
                    <div className="w-16 h-16 bg-white shrink-0 overflow-hidden">
                      <KitchenProductThumb product={currentProd} />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#D8BFA8]">
                        {currentSpot.functionalRole}
                      </p>
                      <h3 className="text-sm font-semibold text-white">
                        {currentProd.name}
                      </h3>
                      <p className="text-xs text-white/75 line-clamp-2">
                        {buildConciseProductSummary(currentProd)}
                      </p>
                      <a
                        href={getProductPath(currentProd)}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(getProductPath(currentProd));
                        }}
                        className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#5B1018] text-white text-[11px] font-semibold uppercase tracking-wider"
                      >
                        <span>View Product Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      {/* =====================================================================
          COMPLETE 4-SECTION CATEGORIZED EQUIPMENT DIRECTORY (ALL VIEWPORTS)
          Automatically mapped from existing products with zero duplicates
         ===================================================================== */}
      <section className="bg-white text-[#292321] border-t border-[#B8B8B3] py-16 md:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#B8B8B3]/60 pb-8">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#5B1018]">
                Functional Kitchen Mapping · {totalCategorizedCount} Verified Items
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-semibold text-black tracking-tight">
                Complete Equipment by Commercial Kitchen Section
              </h2>
              <p className="text-sm text-[#292321]/80 leading-relaxed">
                Every SHREE DURGA STEELS utensil, GN pan, display tray, and
                The Silver Lining machine automatically mapped to its exact
                operational zone—linking directly to its full technical
                specification page.
              </p>
            </div>

            <a
              href="/products"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/products');
              }}
              className="inline-flex items-center gap-2 px-5 py-3 border border-black text-xs font-semibold tracking-[0.08em] uppercase text-black hover:bg-black hover:text-white transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <span>Browse Full Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {(['prep', 'cooking', 'frying', 'serving'] as KitchenStationId[]).map(
            (stationId, index) => {
              const beatMeta = KITCHEN_BEATS.find((b) => b.id === stationId)!;
              const items = stationProducts[stationId];
              return (
                <div key={stationId} className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#F5F5F5] border border-[#B8B8B3]/70 px-5 py-4">
                    <div>
                      <p className="text-[11px] font-mono font-semibold tracking-[0.1em] uppercase text-[#5B1018]">
                        Section 0{index + 1} · {items.length} Products
                      </p>
                      <h3 className="font-display text-xl font-semibold text-black">
                        {beatMeta.shortLabel} — {beatMeta.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => jumpToBeat(stationId)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#5B1018] hover:text-black self-start sm:self-center"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Focus Camera on Zone 0{index + 1}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {items.map((product) => (
                      <article
                        key={product.id}
                        className="border border-[#B8B8B3]/70 bg-white flex flex-col justify-between hover:border-black transition-colors"
                      >
                        <div>
                          <a
                            href={getProductPath(product)}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(getProductPath(product));
                            }}
                            className="block aspect-[4/3] bg-[#F5F5F5] border-b border-[#B8B8B3]/50 overflow-hidden"
                          >
                            <ProductVisual
                              src={product.mainImage}
                              alt={product.name}
                              modelNumber={product.modelNumber}
                              isPlaceholder={product.isPlaceholder}
                              fit={product.mainImageFit || 'contain'}
                              position={product.mainImagePosition}
                              adminProduct={product}
                              className="w-full h-full"
                            />
                          </a>
                          <div className="p-4 space-y-1.5">
                            <p className="text-[10px] font-semibold tracking-[0.08em] uppercase text-[#5B1018]">
                              {product.subCategory || product.category}
                            </p>
                            <h4 className="font-display text-base font-semibold text-black leading-snug">
                              {product.name}
                            </h4>
                            <p className="text-xs text-[#292321]/75 leading-relaxed line-clamp-2">
                              {buildConciseProductSummary(product)}
                            </p>
                          </div>
                        </div>

                        <div className="px-4 pb-4 pt-1">
                          <a
                            href={getProductPath(product)}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(getProductPath(product));
                            }}
                            className="w-full inline-flex items-center justify-between px-3.5 py-2 border border-black text-[11px] font-semibold tracking-[0.08em] uppercase text-black hover:bg-black hover:text-white transition-colors"
                          >
                            <span>View Product Details</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              );
            }
          )}
        </div>
      </section>
    </div>
  );
}
