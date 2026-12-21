import { useMemo, useState } from 'react';
import { ArrowRight, ChefHat, Compass, Flame, Sparkles, Utensils } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  groupProductsByKitchenStation,
  KITCHEN_BEATS,
  type KitchenStationId,
} from '../lib/kitchenClassifier';

interface VirtualKitchenBannerProps {
  onNavigate: (path: string) => void;
  compact?: boolean;
}

const STATION_ORDER: KitchenStationId[] = ['prep', 'cooking', 'frying', 'serving'];

function ZoneGlyph({ id, className }: { id: KitchenStationId; className?: string }) {
  if (id === 'prep') return <Utensils className={className} />;
  if (id === 'cooking') return <ChefHat className={className} />;
  if (id === 'frying') return <Flame className={className} />;
  return <Sparkles className={className} />;
}

export function VirtualKitchenBanner({
  onNavigate,
  compact = false,
}: VirtualKitchenBannerProps) {
  const { products } = useStore();
  const [hoveredZone, setHoveredZone] = useState<KitchenStationId | null>(null);

  const grouped = useMemo(
    () => groupProductsByKitchenStation(products),
    [products]
  );

  const activeBeat = useMemo(() => {
    const targetId = hoveredZone || 'overview';
    return KITCHEN_BEATS.find((b) => b.id === targetId) || KITCHEN_BEATS[0];
  }, [hoveredZone]);

  if (compact) {
    return (
      <section className="bg-[#111113] text-white border-b border-[#B8B8B3]/40">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-16 h-11 overflow-hidden border border-white/25 shrink-0 hidden sm:block">
              <img
                src="/images/kitchen-experience/scene-00-overview.jpg"
                alt="SHREE DURGA STEELS Virtual Commercial Kitchen"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[#D8BFA8]">
                Interactive 3D Scroll Showroom
              </p>
              <p className="text-sm font-medium text-white">
                Experience our Prep, Cooking, Frying &amp; Buffet equipment inside a real operating hotel kitchen.
              </p>
            </div>
          </div>

          <a
            href="/virtual-kitchen"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/virtual-kitchen');
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#5B1018] hover:bg-[#751621] border border-[#D8BFA8]/50 text-white text-xs font-semibold tracking-[0.08em] uppercase transition-colors whitespace-nowrap shrink-0"
          >
            <Compass className="w-4 h-4 text-[#D8BFA8]" />
            <span>Open Virtual Kitchen</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#0F1012] text-white border-b border-[#B8B8B3]/40 py-16 md:py-24">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Interactive Panoramic Kitchen Viewport */}
          <div className="lg:col-span-7">
            <a
              href={hoveredZone ? `/virtual-kitchen?zone=${hoveredZone}` : '/virtual-kitchen'}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(
                  hoveredZone ? `/virtual-kitchen?zone=${hoveredZone}` : '/virtual-kitchen'
                );
              }}
              className="group relative block aspect-[16/10] bg-black border border-white/20 overflow-hidden"
            >
              <img
                src={activeBeat.primaryImage}
                alt={activeBeat.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35"
              />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-black/75 backdrop-blur-md border border-white/20 text-[10px] font-semibold tracking-[0.12em] uppercase text-[#D8BFA8]">
                  <Compass className="w-3.5 h-3.5" />
                  <span>{activeBeat.eyebrow}</span>
                </span>
                <span className="hidden sm:inline-flex px-2.5 py-1 bg-black/75 border border-white/20 font-mono text-[10px] text-white/80">
                  SCROLL-DRIVEN 3D TOUR
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="font-display text-lg sm:text-xl font-semibold text-white">
                    {activeBeat.title}
                  </p>
                  <p className="text-xs text-white/80 mt-0.5 line-clamp-2 max-w-md">
                    {activeBeat.subtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#5B1018] border border-[#D8BFA8]/60 text-[11px] font-semibold tracking-[0.08em] uppercase text-white shrink-0 self-start sm:self-end">
                  <span>Inspect Zone</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </a>
          </div>

          {/* Right: Editorial Copy + 4 Auto-Categorized Functional Stations */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D8BFA8] mb-2">
                Virtual Commercial Kitchen Showroom
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-semibold text-white tracking-tight">
                Walk Through an Operating Hotel Kitchen
              </h2>
              <p className="mt-3 text-sm text-white/75 leading-relaxed">
                See our stainless steel kitchenware, Gastronorm pans, commercial
                induction &amp; deep fryers, and buffet trays arranged in their
                real operational workstations—from Food Preparation to Holding
                &amp; Serving.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {STATION_ORDER.map((stationId, i) => {
                const beat = KITCHEN_BEATS.find((b) => b.id === stationId)!;
                const count = grouped[stationId].length;
                const isActive = hoveredZone === stationId;
                return (
                  <a
                    key={stationId}
                    href={`/virtual-kitchen?zone=${stationId}`}
                    onMouseEnter={() => setHoveredZone(stationId)}
                    onMouseLeave={() => setHoveredZone(null)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/virtual-kitchen?zone=${stationId}`);
                    }}
                    className={`p-3.5 border transition-colors ${
                      isActive
                        ? 'bg-[#5B1018]/40 border-[#D8BFA8]'
                        : 'bg-white/[0.03] border-white/15 hover:border-white/50'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#D8BFA8] mb-1">
                      <span className="inline-flex items-center gap-1.5">
                        <ZoneGlyph id={stationId} className="w-3.5 h-3.5" />
                        <span>0{i + 1}</span>
                      </span>
                      <span>{count} ITEMS</span>
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-white">
                      {beat.shortLabel}
                    </p>
                  </a>
                );
              })}
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href="/virtual-kitchen"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/virtual-kitchen');
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#5B1018] hover:bg-[#751621] border border-[#D8BFA8]/60 text-white text-xs font-semibold tracking-[0.08em] uppercase transition-colors"
              >
                <Compass className="w-4 h-4 text-[#D8BFA8]" />
                <span>Enter Scroll-Driven Kitchen Tour</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
