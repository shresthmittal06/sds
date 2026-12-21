import type { Product } from '../types/catalog';

export type KitchenStationId = 'prep' | 'cooking' | 'frying' | 'serving';
export type KitchenBeatId = 'overview' | KitchenStationId;

export interface KitchenHotspot {
  id: string;
  productId: string;
  xPercent: number;
  yPercent: number;
  functionalRole: string;
  subViewId?: string;
}

export interface KitchenSubView {
  id: string;
  label: string;
  image: string;
  caption: string;
}

export interface KitchenBeatConfig {
  id: KitchenBeatId;
  stationNumber: string;
  shortLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  activityHighlights: string[];
  primaryImage: string;
  imageAlt: string;
  subViews?: KitchenSubView[];
  cameraStart: { scale: number; xPercent: number; yPercent: number };
  cameraEnd: { scale: number; xPercent: number; yPercent: number };
  ambientAccent: string;
  hotspots: KitchenHotspot[];
}

const EXCLUDED_NON_COMMERCIAL_IDS = new Set([
  'kw-pooja-peti',
  'kw-chowki-patta',
  'kw-gullak',
  'kw-dust-lifter',
]);

/**
 * Automatically categorizes any real catalog product into one of the four
 * operational commercial kitchen zones using its existing metadata (category,
 * subCategory, gnSize, productType, name, and description).
 * Returns null for household/non-culinary items so no unrelated product is placed.
 */
export function classifyProductToKitchenStation(
  product: Product
): KitchenStationId | null {
  if (!product || product.isAvailable === false) return null;
  if (EXCLUDED_NON_COMMERCIAL_IDS.has(product.id)) return null;

  const id = product.id.toLowerCase();
  const sub = (product.subCategory || '').toLowerCase();
  const name = product.name.toLowerCase();
  const desc = (product.description || '').toLowerCase();
  const gn = (product.gnSize || '').toLowerCase();
  const tags = (product.filterTags || []).map((t) => t.toLowerCase());

  // Household / religious utility exclusions by tag or name
  if (
    tags.includes('pooja') ||
    name.includes('pooja') ||
    name.includes('chowki') ||
    name.includes('gullak') ||
    name.includes('dust lifter')
  ) {
    return null;
  }

  // 1. FRYING SECTION: Electric Fryers + dedicated frying-snack holding tray (Samosa Tray)
  if (
    sub.includes('fryer') ||
    name.includes('fryer') ||
    id === 'kw-samosa-tray' ||
    name.includes('samosa tray')
  ) {
    return 'frying';
  }

  // 2. COOKING SECTION: Induction cookers, griddles, contact grillers, pizza ovens,
  //    salamanders, waffle baker, momo steamer, commercial toasters
  if (
    product.category === 'commercial-kitchen-equipment' ||
    sub.includes('induction') ||
    sub.includes('griller') ||
    sub.includes('pizza') ||
    sub.includes('roasting') ||
    sub.includes('cooking') ||
    sub.includes('baking') ||
    sub.includes('steaming') ||
    sub.includes('toasting')
  ) {
    return 'cooking';
  }

  // 3. FOOD PREPARATION SECTION:
  //    Mise-en-place fractional GN pans & covers (1/3, 1/4, 1/6, 1/9),
  //    ingredient spice boxes (Masal Dani), washing/straining colanders (Jhava),
  //    prep rack / tumbler organizers (Glass Stand), and dough baking moulds (Bread Mould).
  if (
    name.includes('masal dani') ||
    name.includes('jhava') ||
    name.includes('chonga') ||
    name.includes('glass stand') ||
    name.includes('bread mould')
  ) {
    return 'prep';
  }

  if (
    product.category === 'gn-pans' &&
    (gn === '1/3' ||
      gn === '1/4' ||
      gn === '1/6' ||
      gn === '1/9' ||
      id.endsWith('-1-3') ||
      id.endsWith('-1-4') ||
      id.endsWith('-1-6') ||
      id.endsWith('-1-9'))
  ) {
    return 'prep';
  }

  // 4. FOOD HOLDING AND SERVING SECTION:
  //    Large banquet/bain-marie GN Pans & Covers (2/1, 1/1, 1/2), Ice Cream Pans,
  //    and commercial stainless/gold serving & sweet-shop display trays.
  if (
    product.category === 'gn-pans' ||
    sub.includes('gn pan') ||
    sub.includes('ice cream') ||
    name.includes('ice cream pan')
  ) {
    return 'serving';
  }

  if (
    tags.includes('trays') ||
    tags.includes('sweet-shop') ||
    sub.includes('tray') ||
    name.includes('tray') ||
    desc.includes('buffet') ||
    desc.includes('display') ||
    desc.includes('serving')
  ) {
    return 'serving';
  }

  return null;
}

export function groupProductsByKitchenStation(
  products: Product[]
): Record<KitchenStationId, Product[]> {
  const grouped: Record<KitchenStationId, Product[]> = {
    prep: [],
    cooking: [],
    frying: [],
    serving: [],
  };

  const sorted = [...products].sort((a, b) => a.sortOrder - b.sortOrder);
  for (const product of sorted) {
    const station = classifyProductToKitchenStation(product);
    if (station) {
      grouped[station].push(product);
    }
  }

  return grouped;
}

export function buildConciseProductSummary(product: Product): string {
  const raw = (product.description || '').trim();
  if (raw) {
    const firstSentence = raw.split(/(?<=[.!?])\s+/)[0] || raw;
    if (firstSentence.length <= 145) return firstSentence;
    return `${firstSentence.slice(0, 142).trim()}...`;
  }

  const keySpecs = (product.specifications || [])
    .slice(0, 2)
    .map((s) => `${s.label}: ${s.value}`)
    .join(' · ');

  if (keySpecs) return keySpecs;
  if (product.gnSize) {
    return `Standardised Gastronorm ${product.gnSize} stainless steel kitchen vessel.`;
  }
  return `${product.subCategory || 'Commercial stainless steel equipment'} engineered for hotel and restaurant kitchens.`;
}

export const KITCHEN_BEATS: KitchenBeatConfig[] = [
  {
    id: 'overview',
    stationNumber: '00',
    shortLabel: 'Kitchen Floor',
    eyebrow: 'ARCHITECTURAL COMMERCIAL KITCHEN',
    title: 'One Continuous Stainless Steel Culinary Line',
    subtitle:
      'Step inside an operating hotel kitchen outfitted from wall shelf to service pass. Scroll forward to glide from ingredient preparation into live induction cooking, high-output deep frying, and buffet holding.',
    activityHighlights: [
      'Foreground Preparation Island',
      'Central Thermal Cooking & Frying Line',
      'Brass-Trimmed Banquet & Buffet Pass',
    ],
    primaryImage: '/images/kitchen-experience/scene-00-overview.jpg',
    imageAlt:
      'Wide-angle architectural view of SHREE DURGA STEELS virtual commercial kitchen with prep, cooking, frying, and serving zones',
    cameraStart: { scale: 1.0, xPercent: 0, yPercent: 0 },
    cameraEnd: { scale: 1.12, xPercent: -2.5, yPercent: 1.5 },
    ambientAccent: '#D8BFA8',
    hotspots: [
      {
        id: 'ov-prep-masala',
        productId: 'kw-masal-dani-commercial',
        xPercent: 21,
        yPercent: 77,
        functionalRole: 'Prep Island · Spice Organisation',
      },
      {
        id: 'ov-prep-gn',
        productId: 'gn-pan-1-3',
        xPercent: 11,
        yPercent: 72,
        functionalRole: 'Prep Island · Chopped Produce GN Pans',
      },
      {
        id: 'ov-cooking-ind',
        productId: 'tsl-5000a',
        xPercent: 54,
        yPercent: 58,
        functionalRole: 'Hot Line · 5.0 kW Wok Induction Station',
      },
      {
        id: 'ov-frying-dt',
        productId: 'tsl-82',
        xPercent: 66,
        yPercent: 63,
        functionalRole: 'Frying Bay · Double Tank Electric Fryer',
      },
      {
        id: 'ov-serving-gn',
        productId: 'gn-pan-1-1',
        xPercent: 86,
        yPercent: 54,
        functionalRole: 'Service Pass · 1/1 Buffet Holding Pans',
      },
    ],
  },
  {
    id: 'prep',
    stationNumber: '01',
    shortLabel: 'Food Preparation',
    eyebrow: 'STATION 01 · FOOD PREPARATION & MISE-EN-PLACE',
    title: 'Precision Cutting, Spice Sorting & Cold Storage',
    subtitle:
      'Every smooth service begins at the stainless steel prep island—where vegetables are trimmed into fractional GN 1/3–1/9 containers, whole spices stay organised in heavy-gauge Masal Danis, and pantry glassware drains cleanly.',
    activityHighlights: [
      'Fresh vegetable cutting & portion sorting',
      'Fractional 1/3 to 1/9 Gastronorm mise-en-place',
      'Commercial Masal Dani spice boxes & pantry stands',
    ],
    primaryImage: '/images/kitchen-experience/scene-01-prep.jpg',
    imageAlt:
      'Chef preparing fresh vegetables on stainless steel workstation with GN mise-en-place pans',
    subViews: [
      {
        id: 'prep-main',
        label: 'Vegetable Prep Bench',
        image: '/images/kitchen-experience/scene-01-prep.jpg',
        caption: 'Chopping board, bell peppers & colour-sorted GN prep pans',
      },
      {
        id: 'prep-spice',
        label: 'Spice & Ingredient Line',
        image: '/images/kitchen-experience/scene-storage-wall.jpg',
        caption: 'Masal Dani spice workstation alongside covered GN storage pans',
      },
    ],
    cameraStart: { scale: 1.06, xPercent: 1.5, yPercent: 0 },
    cameraEnd: { scale: 1.18, xPercent: -3.5, yPercent: -2.5 },
    ambientAccent: '#E2E8F0',
    hotspots: [
      {
        id: 'prep-gn-1-3',
        productId: 'gn-pan-1-3',
        xPercent: 45,
        yPercent: 73,
        functionalRole: 'Trimmed Greens & Salad Mise-en-Place',
        subViewId: 'prep-main',
      },
      {
        id: 'prep-gn-1-4',
        productId: 'gn-pan-1-4',
        xPercent: 34,
        yPercent: 71,
        functionalRole: 'Diced Peppers & Prep Ingredient Pan',
        subViewId: 'prep-main',
      },
      {
        id: 'prep-gn-1-6',
        productId: 'gn-pan-1-6',
        xPercent: 54,
        yPercent: 64,
        functionalRole: 'Prepped Garnishes & Condiments',
        subViewId: 'prep-main',
      },
      {
        id: 'prep-jhava',
        productId: 'kw-jhava-chonga',
        xPercent: 15,
        yPercent: 35,
        functionalRole: 'Overhead Prep Rack · Washing & Draining',
        subViewId: 'prep-main',
      },
      {
        id: 'prep-masal-dani',
        productId: 'kw-masal-dani-commercial',
        xPercent: 41,
        yPercent: 80,
        functionalRole: 'Multi-Compartment Spice & Tempering Station',
        subViewId: 'prep-spice',
      },
      {
        id: 'prep-lid-1-4',
        productId: 'gn-lid-1-4',
        xPercent: 51,
        yPercent: 85,
        functionalRole: 'Tight-Fit Stainless GN Hygiene Cover',
        subViewId: 'prep-spice',
      },
    ],
  },
  {
    id: 'cooking',
    stationNumber: '02',
    shortLabel: 'Cooking Line',
    eyebrow: 'STATION 02 · COMMERCIAL COOKING & GRILLING',
    title: 'High-Output Induction, Griddles, Ovens & Steam',
    subtitle:
      'Step up to the central thermal line. High-wattage 3.5 kW & 5.0 kW commercial induction cookers power rapid wok tossing under rising steam, flanked by dual-zone griddles, contact grillers, stone pizza ovens, and salamanders.',
    activityHighlights: [
      '3.5 kW & 5.0 kW Wok Induction stir-frying with live steam',
      'Heavy-duty full plain & half-grooved commercial griddles',
      'Stone deck pizza baking, waffle baking & overhead salamander',
    ],
    primaryImage: '/images/kitchen-experience/scene-03-cooking.jpg',
    imageAlt:
      'Chef cooking with commercial induction cooker and stainless cookware under rising steam',
    subViews: [
      {
        id: 'cook-induction',
        label: 'Induction & Wok Line',
        image: '/images/kitchen-experience/scene-03-cooking.jpg',
        caption: 'Live wok cooking on 3.5 kW & 5.0 kW commercial induction units',
      },
      {
        id: 'cook-griddle',
        label: 'Griddle & Grillers',
        image: '/images/kitchen-experience/scene-04-grilling.jpg',
        caption: 'Electric Griddle flat-top & Contact Sandwich Grillers in action',
      },
      {
        id: 'cook-oven',
        label: 'Pizza Oven & Salamander',
        image: '/images/kitchen-experience/scene-05-baking.jpg',
        caption: 'Stone Deck Pizza Oven, Electric Salamander & Waffle Baker',
      },
    ],
    cameraStart: { scale: 1.04, xPercent: -1.5, yPercent: 1 },
    cameraEnd: { scale: 1.18, xPercent: 2.5, yPercent: -2.0 },
    ambientAccent: '#F59E0B',
    hotspots: [
      {
        id: 'cook-ind-wok',
        productId: 'tsl-5000a',
        xPercent: 41,
        yPercent: 74,
        functionalRole: 'High-Power Wok & Sauté Station (5.0 kW)',
        subViewId: 'cook-induction',
      },
      {
        id: 'cook-ind-flat',
        productId: 'tsl-3500',
        xPercent: 54,
        yPercent: 64,
        functionalRole: 'Simmer & Stock Reduction Unit (3.5 kW)',
        subViewId: 'cook-induction',
      },
      {
        id: 'cook-griddle-730',
        productId: 'tsl-820',
        xPercent: 35,
        yPercent: 66,
        functionalRole: 'Full Plain Electric Flat-Top Griddle',
        subViewId: 'cook-griddle',
      },
      {
        id: 'cook-grill-double',
        productId: 'tsl-813-e',
        xPercent: 79,
        yPercent: 69,
        functionalRole: 'Dual-Head Contact Sandwich Griller',
        subViewId: 'cook-griddle',
      },
      {
        id: 'cook-pizza-stone',
        productId: 'tsl-46',
        xPercent: 57,
        yPercent: 62,
        functionalRole: 'Stone Deck Baking Chamber (16×24)',
        subViewId: 'cook-oven',
      },
      {
        id: 'cook-salamander',
        productId: 'tsl-937',
        xPercent: 71,
        yPercent: 29,
        functionalRole: 'Overhead Gratin & Finishing Salamander',
        subViewId: 'cook-oven',
      },
      {
        id: 'cook-waffle',
        productId: 'tsl-wb1',
        xPercent: 82,
        yPercent: 75,
        functionalRole: 'Countertop Commercial Waffle Baker',
        subViewId: 'cook-oven',
      },
    ],
  },
  {
    id: 'frying',
    stationNumber: '03',
    shortLabel: 'Frying Bay',
    eyebrow: 'STATION 03 · DEDICATED COMMERCIAL FRYING STATION',
    title: 'Thermostatic Deep Frying & Crisp Batch Drainage',
    subtitle:
      'Engineered for peak-hour crunch without oil drop-off. Twin-tank 6L+6L and 8L+8L stainless steel electric fryers separate savoury batches cleanly, lifting directly into perforated samosa trays for service transfer.',
    activityHighlights: [
      'Independent thermostat control across single & double tanks',
      'Heavy-gauge wire baskets lifting golden fries & samosas',
      'Perforated stainless draining tray transfer beside fryer bank',
    ],
    primaryImage: '/images/kitchen-experience/scene-frying.jpg',
    imageAlt:
      'Chef operating stainless steel Double Tank and Single Tank electric deep fryers next to perforated samosa tray',
    cameraStart: { scale: 1.03, xPercent: 2, yPercent: 1 },
    cameraEnd: { scale: 1.17, xPercent: -2.5, yPercent: -1.5 },
    ambientAccent: '#FB923C',
    hotspots: [
      {
        id: 'fry-double-hd',
        productId: 'tsl-82a',
        xPercent: 28,
        yPercent: 66,
        functionalRole: 'Heavy Duty Double Tank 6L + 6L Fryer',
      },
      {
        id: 'fry-single-8l',
        productId: 'tsl-88',
        xPercent: 54,
        yPercent: 68,
        functionalRole: 'Dedicated Single Tank 8L Counter Fryer',
      },
      {
        id: 'fry-samosa-tray',
        productId: 'kw-samosa-tray',
        xPercent: 75,
        yPercent: 77,
        functionalRole: 'Oil Draining & Hot Batch Holding Tray',
      },
      {
        id: 'fry-gn-condiment',
        productId: 'gn-pan-1-6',
        xPercent: 91,
        yPercent: 73,
        functionalRole: 'Seasoning & Chaat Garnish Containers',
      },
    ],
  },
  {
    id: 'serving',
    stationNumber: '04',
    shortLabel: 'Holding & Serving',
    eyebrow: 'STATION 04 · FOOD HOLDING, BUFFET & SERVICE PASS',
    title: 'Banquet GN Holding, Mithai Counters & Cold Service',
    subtitle:
      'At the brass-trimmed service pass, heavy-gauge 2/1 and 1/1 Gastronorm pans lock straight into hot holding wells alongside mirror-finished Barfi, Lasagna, and Golden trays—ready for hotel banquets, sweet displays, and gelato counters.',
    activityHighlights: [
      'Standardised 2/1, 1/1 & 1/2 GN pans moving oven-to-buffet',
      'Mirror & satin stainless sweet shop and banquet display trays',
      'Dedicated 150 mm & 200 mm Ice Cream Pans with lids',
    ],
    primaryImage: '/images/kitchen-experience/scene-06-display.jpg',
    imageAlt:
      'Chef positioning stainless steel GN buffet pan alongside mithai and barfi display trays on service counter',
    subViews: [
      {
        id: 'serv-buffet',
        label: 'Banquet & Mithai Pass',
        image: '/images/kitchen-experience/scene-06-display.jpg',
        caption: 'GN 1/1 holding tray flanked by mirror-finish mithai & barfi trays',
      },
      {
        id: 'serv-cold',
        label: 'Gelato & Ice Cream Well',
        image: '/images/kitchen-experience/scene-07-icecream.jpg',
        caption: 'Standardised Stainless Ice Cream Pans with matching lids',
      },
    ],
    cameraStart: { scale: 1.05, xPercent: -1.5, yPercent: 0 },
    cameraEnd: { scale: 1.15, xPercent: 2.0, yPercent: -1.5 },
    ambientAccent: '#D8BFA8',
    hotspots: [
      {
        id: 'serv-gn-1-1',
        productId: 'gn-pan-1-1',
        xPercent: 51,
        yPercent: 78,
        functionalRole: 'Standard Full-Size Banquet Holding Pan (1/1)',
        subViewId: 'serv-buffet',
      },
      {
        id: 'serv-barfi-tray',
        productId: 'kw-barfi-tray',
        xPercent: 21,
        yPercent: 79,
        functionalRole: 'Mirror-Finish Sweet & Confectionery Display',
        subViewId: 'serv-buffet',
      },
      {
        id: 'serv-lasagna-tray',
        productId: 'kw-lasagna-tray',
        xPercent: 73,
        yPercent: 77,
        functionalRole: 'Deep Banquet Display & Portion Tray',
        subViewId: 'serv-buffet',
      },
      {
        id: 'serv-golden-tray',
        productId: 'kw-golden-tray',
        xPercent: 89,
        yPercent: 76,
        functionalRole: 'Luxury Banquet & Festive Serving Tray',
        subViewId: 'serv-buffet',
      },
      {
        id: 'serv-ice-150',
        productId: 'ice-cream-pan-150',
        xPercent: 48,
        yPercent: 74,
        functionalRole: '210 × 200 × 150 mm Gelato & Ice Cream Tub',
        subViewId: 'serv-cold',
      },
      {
        id: 'serv-ice-200',
        productId: 'ice-cream-pan-200',
        xPercent: 60,
        yPercent: 64,
        functionalRole: '210 × 200 × 200 mm High-Volume Ice Cream Pan',
        subViewId: 'serv-cold',
      },
    ],
  },
];
