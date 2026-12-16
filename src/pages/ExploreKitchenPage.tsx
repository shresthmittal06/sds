import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Check,
  ChevronDown,
  FileText,
  Layers,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
  Utensils,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CompanyLogo } from '../components/CompanyLogo';
import {
  KITCHEN_EXPERIENCE_STATIONS,
  type KitchenStation,
  type ProductSpotlightItem,
} from '../data/kitchenExperienceData';
import type { Product } from '../types/catalog';

gsap.registerPlugin(ScrollTrigger);

interface ExploreKitchenPageProps {
  onNavigate: (path: string) => void;
}

type JourneyStopId =
  | 'intro'
  | 'prep'
  | 'storage'
  | 'cooking'
  | 'grilling'
  | 'baking'
  | 'display'
  | 'ice-cream'
  | 'finale';

interface RouteStop {
  id: JourneyStopId;
  label: string;
}

const ROUTE_STOPS: RouteStop[] = [
  { id: 'intro', label: 'Start' },
  ...KITCHEN_EXPERIENCE_STATIONS.map((s) => ({
    id: s.id as JourneyStopId,
    label: s.shortLabel,
  })),
  { id: 'finale', label: 'Solutions' },
];

export function ExploreKitchenPage({ onNavigate }: ExploreKitchenPageProps) {
  const { products, resolveMediaSrc, getWhatsAppUrl, settings } = useStore();

  const containerRef = useRef<HTMLDivElement>(null);
  const heroBgRef = useRef<HTMLImageElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const sceneImgRefs = useRef<Record<string, HTMLImageElement | null>>({});

  const [activeStop, setActiveStop] = useState<JourneyStopId>('intro');
  const [globalProgress, setGlobalProgress] = useState(0);
  const [activeSpotlights, setActiveSpotlights] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    for (const s of KITCHEN_EXPERIENCE_STATIONS) {
      initial[s.id] = 0;
    }
    return initial;
  });
  const [cameraProgressByStation, setCameraProgressByStation] = useState<Record<string, number>>(
    {}
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Enquiry Dialog State
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryName, setEnquiryName] = useState('');
  const [enquiryBusiness, setEnquiryBusiness] = useState('');
  const [enquiryItem, setEnquiryItem] = useState(
    'Complete Commercial Kitchen Package (Shree Durga Steels × Silver Lining)'
  );
  const [enquiryNotes, setEnquiryNotes] = useState('');

  // Quick product lookup map from live store
  const productMap = useMemo(() => {
    const map = new Map<string, Product>();
    for (const p of products) {
      map.set(p.id, p);
    }
    return map;
  }, [products]);

  // Pre-fill active item whenever opening the enquiry modal
  const openEnquiryWithContext = (preselectedLabel?: string) => {
    if (preselectedLabel) {
      setEnquiryItem(preselectedLabel);
    } else {
      const currentStation = KITCHEN_EXPERIENCE_STATIONS.find((s) => s.id === activeStop);
      if (currentStation) {
        const idx = activeSpotlights[currentStation.id] ?? 0;
        const spot = currentStation.spotlights[idx];
        if (spot) {
          setEnquiryItem(`${spot.title} (${currentStation.sectionTitle})`);
        }
      }
    }
    setEnquiryOpen(true);
  };

  // Smooth scroll to any station section
  const scrollToStop = (stopId: JourneyStopId) => {
    const el = document.getElementById(`kitchen-stop-${stopId}`);
    if (el) {
      const headerHeight = window.innerWidth >= 768 ? 82 : 66;
      const top = el.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  // Scroll to a specific spotlight inside a tall scroll station so scroll position stays synced
  const scrollToSpotlight = (station: KitchenStation, spotlightIndex: number) => {
    const el = document.getElementById(`kitchen-stop-${station.id}`);
    setActiveSpotlights((prev) => ({ ...prev, [station.id]: spotlightIndex }));
    if (!el) return;
    if (window.innerWidth < 1024) return; // Mobile cards are directly visible in flow

    const rect = el.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY - 80;
    const scrollableDistance = Math.max(1, el.offsetHeight - window.innerHeight + 80);
    const ratio = (spotlightIndex + 0.35) / Math.max(1, station.spotlights.length);
    window.scrollTo({
      top: Math.max(0, sectionTop + scrollableDistance * ratio),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  // Setup GSAP ScrollTrigger Choreography
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onMqChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onMqChange);

    const ctx = gsap.context(() => {
      // Overall page progress
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          setGlobalProgress(Math.round(self.progress * 100));
        },
      });

      // Opening hero parallax + exit drift (unless reduced motion)
      const heroEl = document.getElementById('kitchen-stop-intro');
      if (heroEl) {
        ScrollTrigger.create({
          trigger: heroEl,
          start: 'top top+=120',
          end: 'bottom center',
          onEnter: () => setActiveStop('intro'),
          onEnterBack: () => setActiveStop('intro'),
        });

        if (!mq.matches && heroBgRef.current && heroCopyRef.current) {
          gsap.to(heroBgRef.current, {
            scale: 1.1,
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: heroEl,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
          gsap.to(heroCopyRef.current, {
            y: -40,
            opacity: 0.25,
            ease: 'none',
            scrollTrigger: {
              trigger: heroEl,
              start: 'center top+=120',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      }

      // Per-station continuous scrub triggers
      KITCHEN_EXPERIENCE_STATIONS.forEach((station) => {
        const sectionEl = document.getElementById(`kitchen-stop-${station.id}`);
        if (!sectionEl) return;

        ScrollTrigger.create({
          trigger: sectionEl,
          start: 'top top+=100',
          end: 'bottom bottom',
          scrub: 0.5,
          onEnter: () => setActiveStop(station.id as JourneyStopId),
          onEnterBack: () => setActiveStop(station.id as JourneyStopId),
          onUpdate: (self) => {
            const p = self.progress;
            setCameraProgressByStation((prev) => ({
              ...prev,
              [station.id]: p,
            }));
            const count = station.spotlights.length;
            const nextIdx = Math.min(count - 1, Math.max(0, Math.floor(p * count * 0.999)));
            setActiveSpotlights((prev) => {
              if (prev[station.id] === nextIdx) return prev;
              return { ...prev, [station.id]: nextIdx };
            });
          },
        });
      });

      // Closing finale trigger
      const finaleEl = document.getElementById('kitchen-stop-finale');
      if (finaleEl) {
        ScrollTrigger.create({
          trigger: finaleEl,
          start: 'top center',
          end: 'bottom bottom',
          onEnter: () => setActiveStop('finale'),
          onEnterBack: () => setActiveStop('finale'),
        });
      }
    }, containerRef);

    return () => {
      mq.removeEventListener('change', onMqChange);
      ctx.revert();
    };
  }, []);

  const currentBgAtmosphere = useMemo(() => {
    if (activeStop === 'intro') return '#141312';
    if (activeStop === 'finale') return '#141312';
    const match = KITCHEN_EXPERIENCE_STATIONS.find((s) => s.id === activeStop);
    return match ? match.atmosphereBg : '#F6F5F2';
  }, [activeStop]);

  const handleSendWhatsAppEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      'Hello SHREE DURGA STEELS × THE SILVER LINING Team,',
      '',
      `Enquiry from Explore Kitchen Tour:`,
      `• Item / Zone of Interest: ${enquiryItem}`,
      enquiryName.trim() ? `• Name: ${enquiryName.trim()}` : null,
      enquiryBusiness.trim() ? `• Kitchen / Business / City: ${enquiryBusiness.trim()}` : null,
      enquiryNotes.trim() ? `• Requirements & Quantity: ${enquiryNotes.trim()}` : null,
      '',
      'Please share specifications, pricing, and bulk availability.',
    ]
      .filter(Boolean)
      .join('\n');

    const url = getWhatsAppUrl(lines);
    window.open(url, '_blank', 'noopener,noreferrer');
    setEnquiryOpen(false);
  };

  const renderSpotlightProductImage = (spot: ProductSpotlightItem) => {
    const liveProduct = productMap.get(spot.productId);
    const resolved = liveProduct?.mainImage ? resolveMediaSrc(liveProduct.mainImage) : undefined;
    return { liveProduct, resolved };
  };

  return (
    <div
      ref={containerRef}
      style={{ backgroundColor: currentBgAtmosphere }}
      className="relative transition-colors duration-700 ease-out text-[#292321]"
    >
      {/* Top Fixed Journey Progress Bar */}
      <div
        className="fixed top-16 md:top-20 left-0 right-0 z-30 h-[3px] bg-[#B8B8B3]/30 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#5B1018] transition-[width] duration-150 ease-out"
          style={{ width: `${globalProgress}%` }}
        />
      </div>

      {/* ========================================================================= */}
      {/* OPENING SCENE — WELCOME TO THE GRAND KITCHEN                              */}
      {/* ========================================================================= */}
      <section
        id="kitchen-stop-intro"
        className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#141312] text-white border-b border-[#D8BFA8]/25"
      >
        {/* Continuous Architectural Kitchen Backdrop */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            ref={heroBgRef}
            src="/images/kitchen-experience/scene-01-prep.jpg"
            alt="The Grand Kitchen — Five-star commercial stainless steel kitchen architecture"
            className="w-full h-full object-cover object-center opacity-55 will-change-transform"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(16,15,14,0.92) 0%, rgba(16,15,14,0.72) 48%, rgba(16,15,14,0.35) 100%)',
            }}
          />
        </div>

        {/* Hero Narrative Layer */}
        <div
          ref={heroCopyRef}
          className="relative z-10 max-w-[1320px] mx-auto w-full px-4 sm:px-6 lg:px-10 py-16 md:py-24"
        >
          <div className="max-w-3xl space-y-7">
            {/* Dual Brand Signature Lockup */}
            <div className="inline-flex flex-wrap items-center gap-4 border border-[#D8BFA8]/35 bg-black/45 backdrop-blur-md px-4 py-2.5">
              <div className="flex items-center gap-2.5">
                <CompanyLogo variant="dark" className="w-7 h-7 shrink-0" />
                <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-white">
                  Shree Durga Steels
                </span>
              </div>
              <span className="text-[#D8BFA8]/70 font-light" aria-hidden="true">
                ×
              </span>
              <div className="flex items-center gap-2">
                <span className="inline-block w-2 h-2 bg-[#D8BFA8] rotate-45" aria-hidden="true" />
                <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#D8BFA8]">
                  The Silver Lining
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#D8BFA8]">
                The Grand Kitchen · Interactive Experience
              </p>
              <p className="text-sm sm:text-base text-white/80 font-medium tracking-wide">
                Professional Kitchenware. Complete Commercial Kitchen Solutions.
              </p>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-semibold tracking-tight leading-[1.06] text-white">
              Every Great Kitchen Begins With The Right Equipment.
            </h1>

            <p className="text-base sm:text-lg text-[#D6D3CD] max-w-2xl leading-relaxed">
              Explore the essential tools that make professional kitchens more organised, efficient
              and productive — step inside <span className="text-white font-medium">The Grand Kitchen</span> and
              follow one continuous culinary workflow from preparation to serving.
            </p>

            {/* Primary Journey Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollToStop('prep')}
                className="px-6 py-3.5 bg-[#5B1018] hover:bg-[#701620] text-white border border-[#D8BFA8]/35 text-xs font-semibold tracking-[0.1em] uppercase inline-flex items-center gap-2.5 transition-all shadow-lg cursor-pointer"
              >
                <span>Begin Kitchen Journey</span>
                <ChevronDown className="w-4 h-4 animate-bounce" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/products')}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/30 text-xs font-semibold tracking-[0.1em] uppercase inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Browse Catalogue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* 7-Station Architectural Preview Strip */}
            <div className="pt-8 border-t border-white/15">
              <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D8BFA8]/80 mb-3">
                7 Connected Stations on This Tour
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                {KITCHEN_EXPERIENCE_STATIONS.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => scrollToStop(st.id as JourneyStopId)}
                    className="text-left p-2.5 bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 hover:border-[#D8BFA8]/60 transition-colors cursor-pointer"
                  >
                    <span className="block font-mono text-[10px] text-[#D8BFA8]">{st.number}</span>
                    <span className="block text-xs font-medium text-white truncate mt-0.5">
                      {st.navTitle}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* STATIONS 01 TO 07 — SCROLL-DRIVEN CONTINUOUS KITCHEN STORYTELLING         */}
      {/* ========================================================================= */}
      <div className="relative">
        {KITCHEN_EXPERIENCE_STATIONS.map((station) => {
          const spotlightIdx = activeSpotlights[station.id] ?? 0;
          const activeSpotlight = station.spotlights[spotlightIdx] || station.spotlights[0];
          const { liveProduct, resolved: productImageSrc } =
            renderSpotlightProductImage(activeSpotlight);
          const camProgress = cameraProgressByStation[station.id] ?? 0;

          // Scroll-scrubbed gentle camera interpolation + spotlight focus zoom
          const effectiveScale = prefersReducedMotion
            ? 1
            : 1 +
              (activeSpotlight.cameraFocus.scale - 1) *
                (0.45 + Math.sin(Math.min(1, camProgress) * Math.PI) * 0.55);

          const tallHeightClass =
            station.spotlights.length >= 3 ? 'lg:min-h-[230vh]' : 'lg:min-h-[165vh]';

          return (
            <section
              key={station.id}
              id={`kitchen-stop-${station.id}`}
              className={`relative border-b border-[#B8B8B3]/50 scroll-mt-20 ${tallHeightClass}`}
              aria-label={`Section ${station.number}: ${station.sectionTitle}`}
            >
              {/* Sticky Pinned Cinematic Viewport on Desktop */}
              <div className="lg:sticky lg:top-20 lg:min-h-[calc(100vh-5rem)] flex flex-col justify-start pt-4 pb-16 lg:pt-2.5 lg:pb-16">
                <div className="max-w-[1360px] mx-auto w-full px-4 sm:px-6 lg:px-10">
                  {/* Minimal Station Breadcrumb Header */}
                  <div className="flex flex-wrap items-end justify-between gap-2.5 mb-2.5">
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-mono text-[10px] font-semibold px-2 py-0.5 bg-black text-white">
                          SECTION {station.number}
                        </span>
                        <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#5B1018] font-semibold">
                          The Grand Kitchen · {station.navTitle}
                        </span>
                      </div>
                      <h2 className="font-display text-xl sm:text-2xl font-semibold text-black tracking-tight">
                        {station.sectionTitle}
                      </h2>
                    </div>

                    {/* Interactive Station Equipment Switcher */}
                    <div
                      className="flex flex-wrap items-center gap-1.5"
                      role="tablist"
                      aria-label={`${station.sectionTitle} featured equipment`}
                    >
                      {station.spotlights.map((sp, idx) => {
                        const isSelected = idx === spotlightIdx;
                        return (
                          <button
                            key={sp.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => scrollToSpotlight(station, idx)}
                            className={`px-3 py-1.5 text-xs font-medium border transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#5B1018] text-white border-[#5B1018] shadow-sm'
                                : 'bg-white/90 text-[#292321] border-[#B8B8B3] hover:border-black'
                            }`}
                          >
                            <span className="font-mono text-[10px] mr-1.5 opacity-75">
                              0{idx + 1}
                            </span>
                            {sp.title.split('(')[0].split('—')[0].trim()}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* MAIN STAGE GRID: Left/Center Architectural Scene (7 cols) + Right Hero Product Card (5 cols) */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                    {/* LEFT / CENTER: Continuous Chef Kitchen Stage + Camera Zoom & Spotlight Vignette */}
                    <div className="lg:col-span-7 flex flex-col gap-3">
                      <div className="relative aspect-[16/9] lg:max-h-[38vh] xl:max-h-[43vh] w-full overflow-hidden border border-[#B8B8B3] bg-[#1D1C1B] shadow-md group">
                        <img
                          ref={(el) => {
                            sceneImgRefs.current[station.id] = el;
                          }}
                          src={station.sceneImage}
                          alt={station.sceneAlt}
                          loading="lazy"
                          style={{
                            transform: `scale(${effectiveScale.toFixed(3)})`,
                            transformOrigin: `${activeSpotlight.cameraFocus.originX}% ${activeSpotlight.cameraFocus.originY}%`,
                          }}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out will-change-transform"
                        />

                        {/* Subtle Dimming Spotlight Mask Focusing Viewer Eye on Active Station */}
                        <div
                          className="absolute inset-0 pointer-events-none transition-all duration-700"
                          style={{
                            background: `radial-gradient(circle at ${activeSpotlight.hotspot.xPct}% ${activeSpotlight.hotspot.yPct}%, rgba(0,0,0,0) 14%, rgba(16,15,14,0.44) 68%)`,
                          }}
                        />

                        {/* Interactive Station Hotspot Pins */}
                        {station.spotlights.map((sp, idx) => {
                          const isCurrent = idx === spotlightIdx;
                          return (
                            <button
                              key={sp.id}
                              type="button"
                              onClick={() => scrollToSpotlight(station, idx)}
                              aria-label={`Focus on ${sp.title}`}
                              style={{
                                left: `${sp.hotspot.xPct}%`,
                                top: `${sp.hotspot.yPct}%`,
                              }}
                              className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-2 transition-all duration-300 cursor-pointer ${
                                isCurrent ? 'scale-110' : 'scale-90 opacity-75 hover:opacity-100'
                              }`}
                            >
                              <span className="relative flex h-6 w-6 items-center justify-center">
                                {isCurrent && (
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D8BFA8] opacity-75" />
                                )}
                                <span
                                  className={`relative inline-flex rounded-full h-4 w-4 border-2 border-white shadow-md ${
                                    isCurrent ? 'bg-[#5B1018]' : 'bg-[#292321]'
                                  }`}
                                />
                              </span>
                              <span
                                className={`hidden sm:inline-block px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase whitespace-nowrap shadow-sm border ${
                                  isCurrent
                                    ? 'bg-black/90 text-[#D8BFA8] border-[#D8BFA8]/60'
                                    : 'bg-white/90 text-black border-[#B8B8B3]'
                                }`}
                              >
                                {sp.title.split('(')[0].split('—')[0].trim()}
                              </span>
                            </button>
                          );
                        })}

                        {/* Live Chef Action Caption Overlay */}
                        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 py-3.5 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Utensils className="w-4 h-4 text-[#D8BFA8] shrink-0" />
                            <p className="text-xs text-white/95 leading-snug line-clamp-2">
                              {station.chefActionCaption}
                            </p>
                          </div>
                          <span className="hidden sm:inline-block shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-[#D8BFA8] border border-[#D8BFA8]/40 px-2 py-0.5">
                            Live Demo {spotlightIdx + 1}/{station.spotlights.length}
                          </span>
                        </div>
                      </div>

                      {/* Educational Station Panel (Compact & Clean) */}
                      <div className="bg-white/95 backdrop-blur-sm border border-[#B8B8B3]/80 p-3.5 sm:p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <h3 className="font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5B1018]">
                            {station.educationalHeading}
                          </h3>
                          <span className="text-[10px] text-[#292321]/60 font-medium">
                            Scroll down to step through products ↓
                          </span>
                        </div>
                        <p className="text-xs text-[#292321]/85 leading-relaxed mb-2.5">
                          {station.educationalSummary}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                          {station.educationalPoints.map((pt, i) => (
                            <div key={i} className="flex items-start gap-1.5 text-[11px] text-[#292321]/80">
                              <Check className="w-3 h-3 text-[#5B1018] shrink-0 mt-0.5" />
                              <span>{pt}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* RIGHT COLUMN: HERO PRODUCT FOCUS CARD (Genuine Unaltered Product Photo + 3-Part Educational Breakdown) */}
                    <div className="lg:col-span-5 flex flex-col">
                      <div className="bg-white border border-black/80 shadow-lg flex-1 flex flex-col justify-between overflow-hidden">
                        {/* Card Top Meta */}
                        <div>
                          <div className="px-4 py-2 bg-[#1C1B1A] text-white flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2 min-w-0">
                              <Sparkles className="w-3.5 h-3.5 text-[#D8BFA8] shrink-0" />
                              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#D8BFA8] truncate">
                                {activeSpotlight.brand}
                              </span>
                            </div>
                            <span className="text-[10px] font-semibold uppercase tracking-[0.08em] px-2 py-0.5 bg-white/10 text-white border border-white/20 shrink-0">
                              {activeSpotlight.badgeText}
                            </span>
                          </div>

                          {/* ACTUAL UPLOADED PRODUCT PHOTOGRAPH — Preserved Proportions, Crisp Studio Framing */}
                          <div className="relative bg-white border-b border-[#B8B8B3]/50 p-2 sm:p-2.5 flex items-center justify-center h-28 sm:h-32 xl:h-36">
                            {productImageSrc ? (
                              <img
                                key={activeSpotlight.id}
                                src={productImageSrc}
                                alt={liveProduct?.name || activeSpotlight.title}
                                className="max-h-full max-w-full object-contain transition-opacity duration-300"
                              />
                            ) : (
                              <div className="text-xs text-[#292321]/50 font-mono">
                                {liveProduct?.name || activeSpotlight.title}
                              </div>
                            )}
                            {liveProduct?.modelNumber && (
                              <span className="absolute top-2 left-2 font-mono text-[10px] font-semibold px-2 py-0.5 bg-[#F5F5F5] text-[#5B1018] border border-[#B8B8B3]/80">
                                {liveProduct.modelNumber}
                              </span>
                            )}
                          </div>

                          {/* 3-ELEMENT EDUCATIONAL INFORMATION PANEL */}
                          <div className="p-3 sm:p-3.5 space-y-1.5">
                            {/* Element 1: PRODUCT */}
                            <div>
                              <p className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#5B1018]">
                                PRODUCT
                              </p>
                              <h3 className="font-display text-base sm:text-lg font-semibold text-black leading-snug">
                                {liveProduct?.name || activeSpotlight.title}
                              </h3>
                              <p className="text-[11px] font-mono text-[#292321]/70">
                                {activeSpotlight.subtitle}
                              </p>
                            </div>

                            {/* Element 2: HOW IT IS USED */}
                            <div className="pt-1.5 border-t border-[#F0EFEA]">
                              <p className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#5B1018]">
                                HOW IT IS USED
                              </p>
                              <p className="text-xs text-[#292321]/90 leading-snug">
                                {activeSpotlight.howItIsUsed}
                              </p>
                            </div>

                            {/* Element 3: WHERE IT IS USED */}
                            <div className="pt-1.5 border-t border-[#F0EFEA]">
                              <p className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#5B1018]">
                                WHERE IT IS USED
                              </p>
                              <p className="text-xs text-[#292321]/85 leading-snug">
                                {activeSpotlight.whereItIsUsed}
                              </p>
                            </div>

                            {/* Food / Application Chips */}
                            <div className="pt-0.5">
                              <div className="flex flex-wrap gap-1">
                                {activeSpotlight.foodPrepared.slice(0, 4).map((dish) => (
                                  <span
                                    key={dish}
                                    className="px-1.5 py-0.5 bg-[#F5F5F5] border border-[#B8B8B3]/60 text-[10px] font-medium text-[#292321]"
                                  >
                                    {dish}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Card Footer Actions */}
                        <div className="px-3.5 py-2 bg-[#FAF9F7] border-t border-[#B8B8B3]/60 flex flex-wrap items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onNavigate(`/product/${activeSpotlight.productId}`)}
                            className="flex-1 min-w-[130px] py-2 px-3 bg-white hover:bg-[#F5F5F5] border border-black text-black text-[11px] font-semibold tracking-[0.06em] uppercase inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <span>View Full Specs</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              openEnquiryWithContext(
                                `${liveProduct?.name || activeSpotlight.title}${
                                  liveProduct?.modelNumber ? ` (${liveProduct.modelNumber})` : ''
                                }`
                              )
                            }
                            className="flex-1 min-w-[130px] py-2 px-3 bg-[#5B1018] hover:bg-[#430b11] text-white text-[11px] font-semibold tracking-[0.06em] uppercase inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>Enquire Product</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* CLOSING SCREEN — BUILDING BETTER COMMERCIAL KITCHENS.                     */}
      {/* ========================================================================= */}
      <section
        id="kitchen-stop-finale"
        className="relative bg-[#141312] text-white pt-16 pb-28 md:pt-24 md:pb-32 px-4 sm:px-6 lg:px-10 border-t border-[#D8BFA8]/30 scroll-mt-20"
      >
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex flex-wrap items-center gap-3 border border-[#D8BFA8]/35 bg-white/[0.04] px-3.5 py-2">
              <div className="flex items-center gap-2">
                <CompanyLogo variant="dark" className="w-6 h-6 shrink-0" />
                <span className="font-display text-xs font-semibold tracking-[0.12em] uppercase">
                  Shree Durga Steels
                </span>
              </div>
              <span className="text-[#D8BFA8]">×</span>
              <span className="font-display text-xs font-semibold tracking-[0.12em] uppercase text-[#D8BFA8]">
                The Silver Lining
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight leading-[1.08] text-white">
              BUILDING BETTER COMMERCIAL KITCHENS.
            </h2>

            <p className="text-base sm:text-lg text-[#D6D3CD] max-w-2xl leading-relaxed">
              Explore professional kitchenware and equipment solutions with{' '}
              <span className="text-white font-medium">Shree Durga Steels</span> and{' '}
              <span className="text-[#D8BFA8] font-medium">The Silver Lining</span> — from food
              preparation and organised storage to induction cooking, grilling, stone-deck baking,
              display trays, and gelato service.
            </p>

            {/* Primary Finale Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/products')}
                className="px-6 py-3.5 bg-white text-black hover:bg-[#F3E7DA] text-xs font-semibold tracking-[0.08em] uppercase inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Layers className="w-4 h-4" />
                <span>Explore Products</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/quote')}
                className="px-6 py-3.5 bg-[#5B1018] hover:bg-[#701620] text-white border border-[#D8BFA8]/40 text-xs font-semibold tracking-[0.08em] uppercase inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Request a Catalogue</span>
              </button>

              <button
                type="button"
                onClick={() => openEnquiryWithContext('Complete Commercial Kitchen Enquiry')}
                className="px-6 py-3.5 bg-transparent hover:bg-white/10 text-[#D8BFA8] border border-[#D8BFA8]/60 text-xs font-semibold tracking-[0.08em] uppercase inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Contact Our Team</span>
              </button>
            </div>
          </div>

          {/* Official Verified Contact Strip */}
          <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-[#D6D3CD]">
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#D8BFA8] shrink-0 mt-1" />
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#D8BFA8] mb-1">
                  Sales & Enquiries
                </p>
                <p className="text-white font-medium">
                  {settings.footerConfig?.contactItems?.find((c) => c.type === 'phone')?.value ||
                    settings.phonePlaceholder ||
                    '+91 9997890127'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#D8BFA8] shrink-0 mt-1" />
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#D8BFA8] mb-1">
                  Official Email
                </p>
                <p className="text-white font-medium">
                  {settings.footerConfig?.contactItems?.find((c) => c.type === 'email')?.value ||
                    settings.emailPlaceholder ||
                    'infoshridurgasteels@gmail.com'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MessageCircle className="w-4 h-4 text-[#D8BFA8] shrink-0 mt-1" />
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#D8BFA8] mb-1">
                  Direct B2B Support
                </p>
                <button
                  type="button"
                  onClick={() => openEnquiryWithContext('New Kitchen Project Consultation')}
                  className="text-white hover:text-[#D8BFA8] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Open Quick Kitchen Consultation →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* FLOATING BOTTOM ROUTE PILL (ddc-holi inspired dot-to-label navigator)     */}
      {/* ========================================================================= */}
      <nav
        aria-label="Kitchen Tour Route Progress"
        className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-30 bg-white/95 backdrop-blur-md border border-[#B8B8B3] shadow-lg rounded-full px-3 py-1.5 flex items-center gap-1.5 sm:gap-2 max-w-[calc(100vw-8.5rem)] overflow-x-auto transition-opacity duration-300 ${
          globalProgress > 96 ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        {ROUTE_STOPS.map((stop) => {
          const isActive = activeStop === stop.id;
          return (
            <button
              key={stop.id}
              type="button"
              onClick={() => scrollToStop(stop.id)}
              aria-current={isActive ? 'step' : undefined}
              title={stop.label}
              className={`rounded-full transition-all duration-200 flex items-center justify-center shrink-0 cursor-pointer ${
                isActive
                  ? 'px-3 py-1 bg-[#5B1018] text-white text-[11px] font-semibold tracking-wide'
                  : 'w-2.5 h-2.5 bg-[#292321]/30 hover:bg-[#5B1018]/70'
              }`}
            >
              {isActive ? (
                <span className="whitespace-nowrap">{stop.label}</span>
              ) : (
                <span className="sr-only">{stop.label}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* ========================================================================= */}
      {/* PERSISTENT FLOATING "ENQUIRE NOW" BUTTON                                  */}
      {/* ========================================================================= */}
      <button
        type="button"
        onClick={() => openEnquiryWithContext()}
        className={`fixed bottom-4 right-4 sm:right-6 z-30 px-4 py-2.5 rounded-full bg-[#1C1B1A] hover:bg-[#5B1018] text-white border border-[#D8BFA8]/50 shadow-lg text-xs font-semibold tracking-[0.06em] uppercase inline-flex items-center gap-2 transition-all duration-300 cursor-pointer ${
          activeStop === 'finale' || globalProgress > 94
            ? 'opacity-0 pointer-events-none'
            : 'opacity-100'
        }`}
      >
        <MessageCircle className="w-3.5 h-3.5 text-[#D8BFA8]" />
        <span className="hidden sm:inline">Enquire Now</span>
        <span className="sm:hidden">Enquire</span>
      </button>

      {/* ========================================================================= */}
      {/* INTERACTIVE B2B ENQUIRY MODAL                                             */}
      {/* ========================================================================= */}
      {enquiryOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="kitchen-enquiry-title"
        >
          <div className="bg-white border border-black max-w-lg w-full shadow-2xl overflow-hidden">
            <div className="bg-[#1C1B1A] text-white px-6 py-4 flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D8BFA8]">
                  Shree Durga Steels × The Silver Lining
                </p>
                <h3 id="kitchen-enquiry-title" className="font-display text-lg font-semibold">
                  Commercial Kitchen Enquiry
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEnquiryOpen(false)}
                aria-label="Close enquiry modal"
                className="w-8 h-8 flex items-center justify-center text-white/75 hover:text-white border border-white/20 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSendWhatsAppEnquiry} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#292321]/75 mb-1.5">
                  Kitchen Station / Product of Interest
                </label>
                <select
                  value={enquiryItem}
                  onChange={(e) => setEnquiryItem(e.target.value)}
                  className="w-full px-3 py-2.5 border border-[#B8B8B3] text-sm bg-white focus:border-black focus:outline-none"
                >
                  <option value="Complete Commercial Kitchen Package (Shree Durga Steels × Silver Lining)">
                    Complete Commercial Kitchen Package
                  </option>
                  <option value="Request Full Digital Product Catalogue">
                    Request Full Digital Product Catalogue
                  </option>
                  {KITCHEN_EXPERIENCE_STATIONS.flatMap((st) =>
                    st.spotlights.map((sp) => {
                      const val = `${sp.title} (${st.sectionTitle})`;
                      return (
                        <option key={sp.id} value={val}>
                          {st.number}. {sp.title}
                        </option>
                      );
                    })
                  )}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#292321]/75 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={enquiryName}
                    onChange={(e) => setEnquiryName(e.target.value)}
                    placeholder="e.g. Chef / Buyer Name"
                    className="w-full px-3 py-2 border border-[#B8B8B3] text-sm focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#292321]/75 mb-1.5">
                    Business / City
                  </label>
                  <input
                    type="text"
                    value={enquiryBusiness}
                    onChange={(e) => setEnquiryBusiness(e.target.value)}
                    placeholder="Hotel / Restaurant / Dealer"
                    className="w-full px-3 py-2 border border-[#B8B8B3] text-sm focus:border-black focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#292321]/75 mb-1.5">
                  Quantities / Specific Requirements
                </label>
                <textarea
                  rows={3}
                  value={enquiryNotes}
                  onChange={(e) => setEnquiryNotes(e.target.value)}
                  placeholder="Share preferred GN pan sizes, tray dimensions, or kitchen equipment quantities..."
                  className="w-full px-3 py-2 border border-[#B8B8B3] text-sm focus:border-black focus:outline-none"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 bg-[#5B1018] hover:bg-[#430b11] text-white text-xs font-semibold tracking-[0.08em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send on WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEnquiryOpen(false);
                    onNavigate('/quote');
                  }}
                  className="py-3 px-4 border border-black text-black hover:bg-[#F5F5F5] text-xs font-semibold tracking-[0.08em] uppercase cursor-pointer"
                >
                  Quote Builder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
