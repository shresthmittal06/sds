import type { Product } from '../types/catalog';

export interface ProductSeoProfile {
  slug: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  imageAlt: string;
  overview: string;
  applications: string[];
  benefits: string[];
}

export const PRODUCT_SEO_PROFILES: Record<string, ProductSeoProfile> = {
  'kw-glass-stand': {
    slug: 'stainless-steel-glass-stand-6-to-24-khana',
    seoTitle: 'Stainless Steel Glass Stand (6–24 Khana) | SHREE DURGA STEELS',
    metaDescription:
      'Bulk manufacturer of stainless steel glass stands (6, 8, 12, 15, 18 & 24 Khana) for hotels, homes & catering in India. Heavy-gauge build. Enquire now.',
    keywords: [
      'stainless steel glass stand',
      'steel glass stand manufacturer India',
      '12 khana glass stand',
      '24 khana commercial glass stand',
      'hotel kitchen glass organiser',
      'stainless steel utensils Hathras',
    ],
    imageAlt:
      'Stainless steel modular Glass Stand in 6 to 24 Khana sizes by SHREE DURGA STEELS India',
    overview:
      'Manufactured in Hathras, Uttar Pradesh using heavy-gauge stainless steel, our modular Glass Stands (6 Khana through 24 Khana) offer rust-resistant, hygienic tumbler storage and drying for commercial pantries, hotels, sweet shops, and domestic kitchens.',
    applications: [
      'Hotel, restaurant, and canteen beverage stations and dishwashing drying racks',
      'Domestic kitchens and household crockery organisation',
      'Catering service counters and banquet pantry setups',
    ],
    benefits: [
      'Available in 6, 8, 12, 15, 18, and 24 Khana configurations with consistent slot geometry',
      'Balanced weight distribution (530 gm to 1.350 kg) prevents tipping when fully loaded',
      'Corrosion-resistant food-grade stainless steel finish for easy daily cleaning',
    ],
  },
  'kw-barfi-tray': {
    slug: 'stainless-steel-barfi-tray-mithai-display-tray',
    seoTitle: 'Stainless Steel Barfi Tray (NO. 1–9) Manufacturer | SHREE DURGA STEELS',
    metaDescription:
      'Buy wholesale stainless steel Barfi Trays in NO. 1 to NO. 9 across 0.4", 0.6", 1" & 1.2" heights. Trusted sweet shop tray manufacturer in Uttar Pradesh, India.',
    keywords: [
      'stainless steel barfi tray',
      'mithai tray manufacturer India',
      'sweet shop display tray wholesale',
      'halwai steel barfi tray',
      'buy stainless steel trays online',
      'steel tray supplier Uttar Pradesh',
    ],
    imageAlt:
      'Stainless steel Barfi Tray NO. 1 to NO. 9 for mithai display by SHREE DURGA STEELS',
    overview:
      'SHREE DURGA STEELS is a leading Indian manufacturer of mirror-finish stainless steel Barfi Trays engineered for halwai counters, sweet shops, bakeries, and catering displays. Offered across 9 standard sizes (NO. 1 to NO. 9) and 4 height/depth profiles (0.4", 0.6", 1", and 1.2").',
    applications: [
      'Mithai, barfi, peda, and dry sweet display counters in sweet shops',
      'Halwai preparation, cooling, and portion cutting of Indian sweets',
      'Bakery fudge, brownie, and confectionery showcase presentation',
    ],
    benefits: [
      'Four dedicated depth profiles (0.4", 0.6", 1", 1.2") to suit every sweet variety',
      'Smooth folded edges and flat base ensure uniform heat transfer and neat barfi cuts',
      'Heavy commercial build (up to 1.500 kg per piece) resists warping under daily use',
    ],
  },
  'kw-tray-with-cover': {
    slug: 'stainless-steel-tray-with-cover-mithai-storage',
    seoTitle: 'Stainless Steel Tray With Cover | Sweet Shop & Catering | SHREE DURGA STEELS',
    metaDescription:
      'Hygienic stainless steel Tray With Cover (NO. 1–3 & NO. 7–9, 2" deep) for dust-free sweet storage and catering transit. Direct manufacturer in India.',
    keywords: [
      'stainless steel tray with cover',
      'covered mithai tray stainless steel',
      'sweet shop storage tray with lid',
      'catering food tray with cover',
      'stainless steel trays manufacturer India',
    ],
    imageAlt:
      'Stainless steel Tray With Cover NO. 1 to NO. 9 for sweet shops and catering by SHREE DURGA STEELS',
    overview:
      'Designed for dust-free storage and sanitary transport, our Stainless Steel Tray With Cover comes with precision-fitted lids in NO. 1–3 and NO. 7–9 sizes (from 9.4" × 13.4" × 2" up to 15.4" × 21.4" × 2").',
    applications: [
      'Overnight hygienic storage of prepared sweets and savouries in sweet shops',
      'Outdoor catering food transit and banquet buffet staging',
      'Central kitchen commissary batch storage and stacking',
    ],
    benefits: [
      'Precision-fitted stainless steel cover protects food from dust and moisture',
      'Generous 2-inch tray depth holds layered sweets and snacks securely',
      'Heavy-duty gauge construction (1.340 kg – 2.900 kg) built for transport durability',
    ],
  },
  'kw-rasgulla-tray': {
    slug: 'stainless-steel-rasgulla-tray-deep-syrup-tray',
    seoTitle: 'Stainless Steel Rasgulla Tray (NO. 1–6) | Sweet Shop | SHREE DURGA STEELS',
    metaDescription:
      'Deep stainless steel Rasgulla Tray (2.4"–2.6" depth, NO. 1–6) built for syrup-rich sweets, gulab jamun & rabri display. Wholesale manufacturer in India.',
    keywords: [
      'stainless steel rasgulla tray',
      'deep sweet shop syrup tray',
      'gulab jamun display tray stainless steel',
      'halwai tray manufacturer India',
      'stainless steel mithai trays',
    ],
    imageAlt:
      'Deep stainless steel Rasgulla Tray NO. 1 to NO. 6 for syrup sweets by SHREE DURGA STEELS',
    overview:
      'Our deep-drawn Stainless Steel Rasgulla Tray (2.4" to 2.6" wall height) prevents spillage of sugar syrup while showcasing rasgulla, gulab jamun, rasmalai, and chamcham on sweet shop counters across India.',
    applications: [
      'Countertop display of syrup-soaked Bengali and North Indian sweets',
      'Halwai soaking, chilling, and portion service in commercial kitchens',
      'Catering dessert counters and festival sweet stalls',
    ],
    benefits: [
      'Extra 2.4"–2.6" deep walls contain chashni and milk syrups cleanly without overflow',
      'Available across six calibrated sizes (9" × 13" to 13" × 19")',
      'Non-reactive food-grade stainless steel preserves sweet taste and aroma',
    ],
  },
  'kw-taper-tray': {
    slug: 'stainless-steel-taper-tray-long-display-tray',
    seoTitle: 'Stainless Steel Taper Tray (Long Tray) NO. 1–3 | SHREE DURGA STEELS',
    metaDescription:
      'Long stainless steel Taper Tray (16"×28" to 18"×30", 2.4" deep) for banquet buffets, sweet counters & bulk display. Wholesale supplier in Uttar Pradesh, India.',
    keywords: [
      'stainless steel taper tray',
      'long steel catering tray',
      'large mithai counter tray',
      'banquet buffet steel tray',
      'stainless steel tray manufacturer India',
    ],
    imageAlt:
      'Stainless steel Taper Long Tray NO. 1 to NO. 3 by SHREE DURGA STEELS',
    overview:
      'Built for large-format display and heavy service loads, the Stainless Steel Taper Tray (Long Tray) spans 16" × 28" × 2.4" to 18" × 30" × 2.4" with individual piece weights up to 2.810 kg.',
    applications: [
      'High-volume sweet shop showcase shelves and festive assortment displays',
      'Wedding catering and large banquet buffet counter service',
      'Bakery cooling racks and wholesale batch movement',
    ],
    benefits: [
      'Tapered sidewalls make nesting, unstacking, and counter placement effortless',
      'Extra-long 28"–30" footprint maximises showcase visibility',
      'Heavy-gauge steel build (2.400 kg – 2.810 kg) prevents flexing under bulk loads',
    ],
  },
  'kw-jumbo-tray': {
    slug: 'stainless-steel-jumbo-tray-heavy-duty-commercial',
    seoTitle: 'Heavy Duty Stainless Steel Jumbo Tray (NO. 13–15) | SHREE DURGA STEELS',
    metaDescription:
      'Extra-large stainless steel Jumbo Tray (NO. 13–15, up to 19.4"×29.4") for industrial catering, hotels & halwai kitchens. Bulk manufacturer in India.',
    keywords: [
      'stainless steel jumbo tray',
      'extra large steel catering tray',
      'heavy duty commercial steel tray',
      'industrial kitchen tray manufacturer India',
      'hotel catering supplies Hathras',
    ],
    imageAlt:
      'Heavy-duty stainless steel Jumbo Tray NO. 13 to NO. 15 by SHREE DURGA STEELS',
    overview:
      'Engineered for commercial kitchens, central commissaries, and high-capacity catering operations, our Jumbo Trays (NO. 13, NO. 14, and NO. 15) feature heavy-duty stainless steel sheets up to 19.4" × 29.4" and 2.980 kg weight.',
    applications: [
      'Bulk food preparation, marination, and cooling in hotel & industrial kitchens',
      'High-capacity sweet shop production and dry snack display',
      'Institutional canteen and railway/hospital catering distribution',
    ],
    benefits: [
      'Heavy structural weight (2.600 kg – 2.980 kg) withstands rough commercial handling',
      'Wide 17.4"–19.4" working surface optimises batch prep speed',
      'Hygienic seamless cleaning surface suitable for daily sanitisation',
    ],
  },
  'kw-lasagna-tray': {
    slug: 'stainless-steel-lasagna-tray-mds-rasgulla-deep',
    seoTitle: 'Stainless Steel Lasagna & MDS Rasgulla Tray | SHREE DURGA STEELS',
    metaDescription:
      'Deep stainless steel Lasagna & MDS Rasgulla Tray (2.4"–3" deep, NO. 1–3) for hotel ovens, pasta bakes & deep sweets. Wholesale manufacturer in India.',
    keywords: [
      'stainless steel lasagna tray',
      'MDS rasgulla tray steel',
      'deep stainless steel baking pan',
      'commercial kitchen deep tray India',
      'hotel buffet tray supplier',
    ],
    imageAlt:
      'Deep stainless steel Lasagna and MDS Rasgulla Tray NO. 1 to NO. 3 by SHREE DURGA STEELS',
    overview:
      'Versatile deep-format Stainless Steel Lasagna Tray (MDS Rasgulla) manufactured in NO. 1 to NO. 3 (8" × 12" × 2.4" up to 10" × 15" × 3"), ideal for both deep syrup sweets and hot baked savoury dishes in commercial kitchens.',
    applications: [
      'Multi-layered baked dishes, lasagna, and Continental hot counter pans',
      'Deep syrup sweets, shahi tukda, and chilled dessert trays',
      'Hotel room-service prep and banquet steam table holding',
    ],
    benefits: [
      'Up to 3-inch depth accommodates sauces, baked layers, and rich syrups',
      'Sturdy 820 gm – 1.180 kg stainless steel body retains heat evenly',
      'Rust-proof, food-safe surface easy to scrub after heavy oven or syrup use',
    ],
  },
  'kw-dyna-tray': {
    slug: 'stainless-steel-dyna-tray-sandesh-tray-with-handle',
    seoTitle: 'Stainless Steel Dyna Tray With Handle | Serving & Mithai | SHREE DURGA STEELS',
    metaDescription:
      'Ergonomic stainless steel Dyna Tray (Sandesh Tray With Handle) in NO. 1–3 for safe banquet service, hotel counters & mithai display. Direct India manufacturer.',
    keywords: [
      'stainless steel tray with handle',
      'dyna tray stainless steel',
      'sandesh tray with handle',
      'catering serving tray manufacturer India',
      'hotel service tray supplier',
    ],
    imageAlt:
      'Stainless steel Dyna Tray (Sandesh Tray With Handle) NO. 1 to NO. 3 by SHREE DURGA STEELS',
    overview:
      'Our Stainless Steel Dyna Tray (Sandesh Tray With Handle) pairs smooth serving presentation with sturdy side handles in NO. 1, NO. 2, and NO. 3 sizes (9" × 13" to 11" × 15") for effortless carrying in hotels, sweet shops, and banquets.',
    applications: [
      'Tabletop & buffet serving in hotels, restaurants, and banquets',
      'Easy pull-out showcase service in sweet shops and bakeries',
      'VIP hospitality beverage and dry fruit platter service',
    ],
    benefits: [
      'Integrated ergonomic handles offer a firm grip during busy service',
      'Lightweight yet rigid (520 gm – 850 gm) for fatigue-free carrying',
      'Polished steel finish enhances food presentation',
    ],
  },
  'kw-sandesh-tray-without-bidding': {
    slug: 'stainless-steel-sandesh-tray-without-bidding',
    seoTitle: 'Sandesh Tray Without Bidding (NO. 1–3) | SHREE DURGA STEELS',
    metaDescription:
      'Beadless stainless steel Sandesh Tray Without Bidding (8"×12" to 10"×14") for hygienic mithai display and easy cleaning. Manufacturer in Uttar Pradesh, India.',
    keywords: [
      'sandesh tray without bidding',
      'beadless stainless steel mithai tray',
      'hygienic sweet display tray',
      'halwai tray manufacturer India',
      'stainless steel trays wholesale',
    ],
    imageAlt:
      'Stainless steel Sandesh Tray Without Bidding NO. 1 to NO. 3 by SHREE DURGA STEELS',
    overview:
      'Engineered with open, beadless rims to eliminate grease and syrup traps, the Sandesh Tray (Without Bidding) in NO. 1 to NO. 3 (8" × 12" to 10" × 14") delivers rapid sanitisation and crisp sweet presentation.',
    applications: [
      'Sandesh, kalakand, and delicate milk sweet showcase trays',
      'High-turnover sweet shops prioritising quick wash-down hygiene',
      'Confectionery plating and commercial kitchen prep',
    ],
    benefits: [
      'No rolled rim crevices means zero residue build-up and fast washing',
      'Clean minimalist profile lets colourful sweets stand out on glass counters',
      'Uniform stamping quality across NO. 1, NO. 2, and NO. 3 sizes',
    ],
  },
  'kw-sandesh-tray': {
    slug: 'stainless-steel-sandesh-tray-no-1-to-4',
    seoTitle: 'Stainless Steel Sandesh Tray (NO. 1–4) | SHREE DURGA STEELS',
    metaDescription:
      'Classic stainless steel Sandesh Trays in NO. 1–4 (7"×10" to 11"×15") for sweet shops, bakeries & catering counters. Wholesale supplier in India.',
    keywords: [
      'stainless steel sandesh tray',
      'mithai display tray NO 1 to 4',
      'bengali sweet shop tray steel',
      'buy stainless steel trays online India',
      'halwai equipment manufacturer',
    ],
    imageAlt:
      'Stainless steel Sandesh Tray NO. 1 to NO. 4 for sweet shop display by SHREE DURGA STEELS',
    overview:
      'Our classic Stainless Steel Sandesh Tray is available in four graded sizes (NO. 1 through NO. 4, spanning 7" × 10" to 11" × 15") crafted for Bengali sweet houses, mithai shops, and festive gift packing prep.',
    applications: [
      'Delicate sandesh, kaju katli, and dry mithai counter arrangement',
      'Tea-time snacks, dry fruits, and bakery pastry trays',
      'Compact display racks in sweet shops and cafés',
    ],
    benefits: [
      'Four modular sizes (330 gm – 710 gm) fit narrow and standard display shelves',
      'Mirror-bright steel surface reflects counter lighting onto sweets',
      'Durable everyday build for commercial sweet shops and wholesalers',
    ],
  },
  'kw-mithai-tray-without-joint': {
    slug: 'stainless-steel-mithai-tray-without-joint-seamless',
    seoTitle: 'Seamless Mithai Tray Without Joint (NO. 1–3) | SHREE DURGA STEELS',
    metaDescription:
      'Deep-drawn seamless stainless steel Mithai Tray Without Joint (NO. 1–3, 8"×11" to 10"×15") with leak-proof corners. Top manufacturer in India.',
    keywords: [
      'mithai tray without joint',
      'seamless stainless steel sweet tray',
      'jointless steel barfi tray',
      'sweet shop trays manufacturer India',
      'stainless steel hotel supplies',
    ],
    imageAlt:
      'Seamless deep-drawn stainless steel Mithai Tray Without Joint by SHREE DURGA STEELS',
    overview:
      'Deep-drawn from a single sheet of stainless steel with zero welded corners, our Mithai Tray Without Joint (NO. 1 to NO. 3, 8" × 11" to 10" × 15") guarantees leak-proof performance and unmatched hygiene for Indian sweet makers.',
    applications: [
      'Semi-liquid sweets, halwa, rabri, and ghee-rich mithai without corner leakage',
      'High-hygiene commercial sweet factories and dairy parlours',
      'Premium display counters requiring smooth, joint-free aesthetics',
    ],
    benefits: [
      'One-piece deep-drawn construction eliminates weld seams and corner cracks',
      '100% leak-proof against melted ghee and sugar syrup',
      'Easy wipe-clean rounded interior corners',
    ],
  },
  'kw-samosa-tray': {
    slug: 'stainless-steel-samosa-tray-farsan-namkeen',
    seoTitle: 'Stainless Steel Samosa Tray (NO. 1–3) | Namkeen & Farsan | SHREE DURGA STEELS',
    metaDescription:
      '1-inch deep stainless steel Samosa Tray (7"×10" to 9"×14") for hot samosas, kachori, dhokla & farsan counters. Wholesale manufacturer in India.',
    keywords: [
      'stainless steel samosa tray',
      'farsan display tray steel',
      'kachori namkeen shop tray',
      'chaat counter steel tray',
      'stainless steel utensils manufacturer Uttar Pradesh',
    ],
    imageAlt:
      'Stainless steel Samosa and Farsan Tray NO. 1 to NO. 3 by SHREE DURGA STEELS',
    overview:
      'Designed specifically for hot Indian savoury snacks, our 1-inch deep Stainless Steel Samosa Tray (NO. 1 to NO. 3, 7" × 10" × 1" to 9" × 14" × 1") keeps samosas, kachori, patties, and dhokla neatly organised at fast-moving counters.',
    applications: [
      'Halwai snack counters serving hot samosa, kachori, jalebi, and pakora',
      'Bakery puff, samosa, and savoury patty heated display cabinets',
      'Catering starter trays and street-food/chaat kiosk staging',
    ],
    benefits: [
      'Compact 1-inch sidewall retains snack warmth and prevents items slipping off',
      'Heavy 450 gm – 600 gm steel construction resists oil stains and high heat',
      'Stackable footprint saves space in busy snack kitchens',
    ],
  },
  'kw-mini-ladoo-tray': {
    slug: 'stainless-steel-mini-ladoo-tray-boutique-mithai',
    seoTitle: 'Stainless Steel Mini Ladoo Tray (NO. 1–3) | SHREE DURGA STEELS',
    metaDescription:
      'Compact stainless steel Mini Ladoo Tray (NO. 1–3) for motichoor ladoo, peda & small-batch boutique sweet displays. Direct supplier in India.',
    keywords: [
      'stainless steel mini ladoo tray',
      'small mithai display tray',
      'motichoor ladoo steel tray',
      'sweet shop tray supplier India',
      'stainless steel kitchenware Hathras',
    ],
    imageAlt:
      'Stainless steel Mini Ladoo Tray NO. 1 to NO. 3 for sweet shop counters by SHREE DURGA STEELS',
    overview:
      'Tailored for modular showcase shelves and small-batch sweet varieties, the Stainless Steel Mini Ladoo Tray (NO. 1, NO. 2, and NO. 3) lets sweet shops display high-turnover motichoor ladoo, boondi ladoo, and pedas cleanly without clutter.',
    applications: [
      'Compact mithai showcases and multi-row boutique sweet counters',
      'Dry fruit bites, modak, and festival prasad display arrangements',
      'Tasting trays and counter-top sample platters',
    ],
    benefits: [
      'Compact footprint maximises the number of sweet varieties per shelf',
      'Crisp stainless steel sheen highlights vibrant saffron and pistachio sweets',
      'Manufactured in consistent NO. 1, NO. 2, and NO. 3 trade sizes',
    ],
  },
  'kw-gullak': {
    slug: 'stainless-steel-gullak-money-bank-piggy-bank',
    seoTitle: 'Stainless Steel Gullak (NO. 1–3) Manufacturer | SHREE DURGA STEELS',
    metaDescription:
      'Heavy-duty lockable stainless steel Gullak money banks (NO. 1–3, 5"×3.4" to 7"×5") for homes, temples & retail wholesale. Made in Hathras, India.',
    keywords: [
      'stainless steel gullak',
      'steel piggy bank manufacturer India',
      'stainless steel coin box wholesale',
      'steel home utility items Uttar Pradesh',
      'gullak wholesale supplier',
    ],
    imageAlt:
      'Stainless steel Gullak coin bank NO. 1 to NO. 3 by SHREE DURGA STEELS India',
    overview:
      'Our polished Stainless Steel Gullak is precision-crafted in NO. 1, NO. 2, and NO. 3 sizes (5" × 3.4" to 7" × 5") offering a tamper-resistant, rust-free savings vessel widely stocked by steel utensil dealers and household retailers across India.',
    applications: [
      'Household savings bank for coins and currency notes',
      'Retail shop cash-drop counters and temple/trust collection boxes',
      'Festive and corporate gifting utility item for utensil wholesalers',
    ],
    benefits: [
      'Durable, dent-resistant stainless steel construction outlasts plastic or tin banks',
      'Smooth mirror finish and secure coin slot across all three sizes',
      'Packed efficiently in wholesale cartons (1.00 kg master packing weight)',
    ],
  },
  'kw-jhava-chonga': {
    slug: 'stainless-steel-jhava-chonga-cylindrical-utility',
    seoTitle: 'Stainless Steel Jhava (Chonga) 0 No.–7 No. | SHREE DURGA STEELS',
    metaDescription:
      'Multi-size stainless steel Jhava (Chonga) from 0 No. to 7 No. (1.4"×4.4" to 5"×17") for commercial kitchen prep & utensil dealers. Manufacturer in India.',
    keywords: [
      'stainless steel jhava chonga',
      'steel chonga utensil India',
      'stainless steel utensil manufacturer Hathras',
      'commercial kitchen steel utility',
      'steel kitchenware supplier Uttar Pradesh',
    ],
    imageAlt:
      'Stainless steel Jhava (Chonga) 0 No. to 7 No. graduated set by SHREE DURGA STEELS',
    overview:
      'Produced across 8 graduated trade sizes (0 No. through 7 No., from 1.4" × 4.4" up to 5" × 17"), our Stainless Steel Jhava (Chonga) serves diverse culinary prep, straining, and utensil trade needs.',
    applications: [
      'Halwai & namkeen making tools and deep-frying utensil workflows',
      'Domestic and commercial kitchen prep and storage tasks',
      'Hardware & steel utensil wholesale distribution networks',
    ],
    benefits: [
      'Complete 8-size progression (0 No. to 7 No.) in a single wholesale range',
      'Thick, durable stainless steel body calibrated from 46 gm to 510 gm',
      'Easy-to-clean cylindrical finish resistant to heat and corrosion',
    ],
  },
  'kw-masal-dani-domestic': {
    slug: 'stainless-steel-masal-dani-domestic-6-9-boxes',
    seoTitle: 'Stainless Steel Masal Dani Domestic (6 & 9 Boxes) | SHREE DURGA STEELS',
    metaDescription:
      'Wholesale stainless steel Domestic Masal Dani (6 & 9 spice boxes, 8"×12"×4" & 12"×12"×4") for Indian kitchens & utensil retailers. Direct factory supply.',
    keywords: [
      'stainless steel masal dani',
      'steel masala box manufacturer India',
      '6 box 9 box masala dani',
      'indian spice box stainless steel',
      'stainless steel kitchenware supplier',
    ],
    imageAlt:
      'Stainless steel Domestic Masal Dani 6 Boxes and 9 Boxes by SHREE DURGA STEELS',
    overview:
      'Crafted for everyday Indian home cooking and modern pantry organisation, our Domestic Stainless Steel Masal Dani combines a sturdy outer box (4" deep) with removable fitted spice compartments in 6-Box (8" × 12") and 9-Box (12" × 12") layouts.',
    applications: [
      'Everyday household spice storage for turmeric, chilli, cumin, and garam masala',
      'Boutique restaurant prep stations and home-style catering lines',
      'Retail kitchenware and wedding gift assortment sets',
    ],
    benefits: [
      'Individual removable inner katoris allow effortless spice refilling and washing',
      'Heavy-gauge 850 gm & 1.100 kg construction keeps spices dry and aromatic',
      'Hygienic food-safe stainless steel never absorbs spice odours or stains',
    ],
  },
  'kw-masal-dani-commercial': {
    slug: 'stainless-steel-masal-dani-commercial-4-to-16-boxes',
    seoTitle: 'Commercial Stainless Steel Masal Dani (4–16 Boxes) | SHREE DURGA STEELS',
    metaDescription:
      'Heavy-duty Commercial Masal Dani with 4, 6, 8, 9, 12 & 16 spice boxes (up to 16"×16"×4") for hotels, restaurants & caterers. Indian manufacturer.',
    keywords: [
      'commercial masala box stainless steel',
      'hotel kitchen masal dani 12 box 16 box',
      'restaurant spice container stainless steel',
      'commercial kitchen supplies India',
      'catering masala box manufacturer',
    ],
    imageAlt:
      'Commercial stainless steel Masal Dani 4 to 16 Boxes for hotel kitchens by SHREE DURGA STEELS',
    overview:
      'Purpose-built for high-speed restaurant cooking ranges and banquet caterers, our Commercial Stainless Steel Masal Dani is manufactured in 4, 6, 8, 9, 12, and 16-box configurations spanning 8" × 8" × 4" up to 16" × 16" × 4".',
    applications: [
      'Live Indian tandoor, curry, and tadka chef lines in hotels & restaurants',
      'High-volume outdoor catering masala prep stations',
      'Dry fruit, mouth freshener (mukhwas), and chaat topping stations',
    ],
    benefits: [
      'Up to 16 spacious removable steel compartments keep whole & ground spices sorted',
      'Heavy commercial weight (1.600 kg to 5.900 kg) stays anchored beside busy stoves',
      'Stainless steel lid prevents steam and cooking grease contamination',
    ],
  },
  'kw-masal-dani-jumbo': {
    slug: 'stainless-steel-masal-dani-jumbo-heavy-duty',
    seoTitle: 'Jumbo Stainless Steel Masal Dani (6, 9, 12 Boxes) | SHREE DURGA STEELS',
    metaDescription:
      'Extra-deep 5.4" Jumbo Commercial Masal Dani (6, 9 & 12 boxes, up to 8.17 kg) for mega kitchens, cloud kitchens & caterers. Made in India.',
    keywords: [
      'jumbo stainless steel masala box',
      'heavy duty hotel masala dani',
      'large spice organizer commercial kitchen',
      'bulk catering equipment India',
      'stainless steel kitchen equipment Hathras',
    ],
    imageAlt:
      'Jumbo deep stainless steel Masal Dani 6, 9 and 12 Boxes by SHREE DURGA STEELS',
    overview:
      'Built for mega kitchens, cloud kitchens, and large-scale outdoor caterers, our Jumbo Masal Dani offers an extra-deep 5.4" profile across 6, 9, and 12-box layouts (up to 15.4" × 20.4" × 5.4" and 8.170 kg total weight).',
    applications: [
      'Mass catering & institutional kitchen spice stations serving 500+ covers',
      'Central cloud kitchen prep tables requiring fewer refill cycles',
      'Dry condiment and bulk chaat garnish workstations',
    ],
    benefits: [
      'Deep 5.4-inch compartments store substantially larger spice volumes',
      'Industrial-grade 4.600 kg – 8.170 kg weight delivers extreme longevity',
      'Precision-fitted top cover protects bulk spices from kitchen humidity',
    ],
  },
  'kw-dust-lifter': {
    slug: 'stainless-steel-dust-lifter-commercial-dustpan',
    seoTitle: 'Stainless Steel Dust Lifter (Commercial Dustpan) | SHREE DURGA STEELS',
    metaDescription:
      'Heavy-gauge rust-proof stainless steel Dust Lifter engineered for hotels, commercial kitchens, bakeries & facility maintenance. Direct manufacturer in India.',
    keywords: [
      'stainless steel dust lifter',
      'commercial steel dustpan India',
      'heavy duty kitchen dustpan',
      'hotel housekeeping stainless steel supplies',
      'stainless steel utility manufacturer',
    ],
    imageAlt:
      'Heavy-duty stainless steel Dust Lifter by SHREE DURGA STEELS India',
    overview:
      'Unlike brittle plastic dustpans, our Heavy-Duty Stainless Steel Dust Lifter is fabricated from rigid, rust-resistant stainless steel to withstand heavy debris sweeping in bakeries, commercial kitchens, sweet factories, and warehouses.',
    applications: [
      'Commercial bakery flour, sugar, and kitchen floor cleaning',
      'Hotel, restaurant, and hospital sanitation utility teams',
      'Industrial workshop and warehouse floor upkeep',
    ],
    benefits: [
      'Flush front lip scoops fine powders, grains, and debris cleanly in one pass',
      'Crack-proof metal handle and pan built for years of rigorous use',
      'Washable and fully sanitizable for food-grade commercial environments',
    ],
  },
  'kw-pooja-peti': {
    slug: 'stainless-steel-pooja-peti-utility-box',
    seoTitle: 'Stainless Steel Pooja Peti (0 No.–7 No.) | SHREE DURGA STEELS',
    metaDescription:
      'Buy stainless steel Pooja Peti boxes (0 No. to 7 No., 4"×7" to 11"×14") for pooja essentials & household storage. Wholesale manufacturer in Uttar Pradesh, India.',
    keywords: [
      'stainless steel pooja peti',
      'steel pooja box manufacturer India',
      'pooja saman box stainless steel',
      'indian household steel box',
      'stainless steel utensils Hathras',
    ],
    imageAlt:
      'Stainless steel Pooja Peti box 0 No. to 7 No. by SHREE DURGA STEELS',
    overview:
      'A staple of Indian households and temple utilities, our Stainless Steel Pooja Peti range spans 8 graduated sizes (0 No. through 7 No., from 4" × 7" × 2.4" up to 11" × 14" × 4.2") with hinged lid and clasp for safe, organised storage.',
    applications: [
      'Neat storage of pooja items, camphor, incense, brass bells, and sacred books',
      'Festival and wedding utility gifting across India',
      'Compact household valuables and medicine chest storage',
    ],
    benefits: [
      '8 precision sizes (310 gm to 1.65 kg) suit every family and gift budget',
      'Secure latch keeps contents dust-free and moisture-protected',
      'Bright mirror-polished finish retains lustre for decades',
    ],
  },
  'kw-chowki-patta': {
    slug: 'stainless-steel-chowki-patta-patla-stool',
    seoTitle: 'Stainless Steel Chowki & Patta (Patla) Manufacturer | SHREE DURGA STEELS',
    metaDescription:
      'Heavy-duty stainless steel Chowki & Patta (Small, Medium & Large) for temples, pooja rooms, halwai & household use. Direct manufacturer in Hathras, India.',
    keywords: [
      'stainless steel chowki patta',
      'steel pooja chowki manufacturer India',
      'stainless steel patla stool',
      'steel household utility manufacturer',
      'pooja products wholesale India',
    ],
    imageAlt:
      'Stainless steel Chowki and Patta set in Small, Medium and Large by SHREE DURGA STEELS',
    overview:
      'Manufactured in both low-profile Patla (3" height) and elevated Chowki (6" height) formats, our Stainless Steel Chowki & Patta range offers rock-solid support with a clean brushed/polished steel top for pooja, kitchen, and utility uses.',
    applications: [
      'Home and temple pooja mandir platforms (14.4"×14.4"×6" and 16.4"×16.4"×6" Chowki)',
      'Traditional floor seating and roti/chakla kitchen prep (9"×13" to 11"×15" Patla)',
      'Bathroom and utility step platform resistant to water damage',
    ],
    benefits: [
      'Reinforced stainless steel legs prevent wobble and support heavy loads',
      'Waterproof, termite-proof alternative to wooden chowkis',
      'Easy to wipe clean and maintain daily',
    ],
  },
  'kw-golden-glass-stand': {
    slug: 'golden-stainless-steel-glass-stand-12-khana',
    seoTitle: 'Golden Stainless Steel Glass Stand (12 Khana) | SHREE DURGA STEELS',
    metaDescription:
      'Luxury PVD/Golden finish 12 Khana Glass Stand for wedding catering, banquet hospitality & festive gifting. Bulk supplier in Uttar Pradesh, India.',
    keywords: [
      'golden glass stand 12 khana',
      'gold finish stainless steel glass stand',
      'wedding catering beverage display stand',
      'festive gifting steel utility India',
      'luxury hotel tableware supplier',
    ],
    imageAlt:
      'Golden 12 Khana Stainless Steel Glass Stand for hospitality and gifting by SHREE DURGA STEELS',
    overview:
      'Featuring a rich golden decorative finish over a durable stainless steel 12-Khana frame, our Golden Glass Stand elevates festive dining, wedding hospitality counters, and corporate/wedding gift hampers.',
    applications: [
      'Luxury wedding banquet beverage & welcome drink service',
      'Diwali, wedding, and housewarming giftware assortments',
      'Boutique hotel and fine-dining hospitality presentation',
    ],
    benefits: [
      'High-lustre golden finish combines ornamental appeal with stainless steel strength',
      'Holds 12 tumblers securely with balanced weight distribution',
      'Corrosion-resistant finish suited for repeated hospitality events',
    ],
  },
  'kw-bread-mould': {
    slug: 'stainless-steel-bread-mould-commercial-bakery-loaf-pan',
    seoTitle: 'Stainless Steel Bread Mould (Commercial Bakery Loaf Pan) | SHREE DURGA STEELS',
    metaDescription:
      'Commercial stainless steel Bread Mould / Bakery Loaf Pan engineered for uniform crust baking in bakeries, hotels & confectioneries. Made in India.',
    keywords: [
      'stainless steel bread mould',
      'commercial bakery loaf pan India',
      'sandwich bread baking tin steel',
      'bakery equipment manufacturer Uttar Pradesh',
      'hotel bakery pan supplier',
    ],
    imageAlt:
      'Commercial stainless steel Bread Mould bakery loaf pan by SHREE DURGA STEELS',
    overview:
      'Built for daily high-temperature deck and rotary oven cycles, our Commercial Stainless Steel Bread Mould delivers consistent rectangular loaf geometry and smooth release for artisan bakeries, hotel pastry kitchens, and bread factories.',
    applications: [
      'Commercial sandwich bread, milk bread, and multigrain loaf baking',
      'Hotel breakfast bakery production and café brioche loaves',
      'Confectionery cake and savoury terrine moulding',
    ],
    benefits: [
      'Food-grade stainless steel withstands repetitive commercial oven thermal shocks',
      'Straight, rigid walls produce uniform square loaves ideal for slicing',
      'Non-rusting hygienic interior requires minimal maintenance',
    ],
  },
  'kw-golden-tray': {
    slug: 'golden-stainless-steel-tray-customized-presentation',
    seoTitle: 'Mirror-Finish Golden Tray (Stainless Steel) | SHREE DURGA STEELS',
    metaDescription:
      'High-polish Golden Stainless Steel Tray (9.4"×13.4"×1") for luxury hotel service, boutique sweet gifting & festive platters. Custom B2B supplier in India.',
    keywords: [
      'golden stainless steel tray',
      'gold mirror finish serving tray India',
      'luxury mithai gift tray wholesale',
      'hotel buffet golden tray',
      'custom stainless steel tray manufacturer',
    ],
    imageAlt:
      'Mirror-finish rectangular Golden Stainless Steel Tray by SHREE DURGA STEELS India',
    overview:
      'Manufactured in an eye-catching mirror-polish gold finish over a rigid stainless steel core (9.4" × 13.4" × 1" customised dimensions), our Golden Tray brings high-end banquet and retail elegance to sweet assortments, dry fruit hampers, and hotel service.',
    applications: [
      'Luxury dry fruit, mithai, and festive wedding gift packaging displays',
      'Fine-dining VIP table service and upscale hotel buffet platters',
      'Boutique confectionery showcase counters',
    ],
    benefits: [
      'Mirror-reflective golden lustre resists tarnishing unlike plated brass',
      'Crisp 90-degree vertical wall profile for modern luxury presentation',
      'Solid stainless steel core offers commercial durability with easy cleaning',
    ],
  },
  'gn-pan-2-1': {
    slug: 'stainless-steel-gn-pan-2-1-gastronorm-container',
    seoTitle: 'GN Pan 2/1 Stainless Steel (650×530 mm) | SHREE DURGA STEELS',
    metaDescription:
      'Commercial GN Pan 2/1 (650×530 mm) in 65, 100, 150 & 200 mm depths (19L–62L) for hotels, bain-marie & catering. Leading GN pan manufacturer in India.',
    keywords: [
      'GN pan 2/1 stainless steel',
      '650x530 gastronorm pan',
      'GN pan manufacturer in India',
      'commercial hotel buffet pan 2/1',
      'stainless steel food pan bulk supplier',
    ],
    imageAlt:
      'Standardized Stainless Steel GN Pan 2/1 (650×530 mm) in 65 to 200 mm depths by SHREE DURGA STEELS',
    overview:
      'Conforming to European Gastronorm EN 631-1 dimensions (650 × 530 mm), our double-size Stainless Steel GN Pan 2/1 is available in 65 mm (19 L), 100 mm (29 L), 150 mm (43 L), and 200 mm (62 L) depths for industrial combi ovens, blast chillers, and large-scale banquet holding.',
    applications: [
      'Full-size hotel banquet chafing dishes, hot holding cabinets, and combi ovens',
      'Central kitchen bulk marination, roasting, and blast chilling',
      'High-volume institutional canteen & airline catering logistics',
    ],
    benefits: [
      'Exact 650 × 530 mm Gastronorm compatibility across international kitchen racks',
      'Anti-jam stacking shoulders allow quick air drying and effortless separation',
      'Food-grade stainless steel handles oven, steamer, and freezer cycles',
    ],
  },
  'gn-pan-1-1': {
    slug: 'stainless-steel-gn-pan-1-1-gastronorm-container',
    seoTitle: 'GN Pan 1/1 Stainless Steel (530×325 mm) Manufacturer | SHREE DURGA STEELS',
    metaDescription:
      'Standard full-size GN Pan 1/1 (530×325 mm) in 65, 100, 150 & 200 mm depths (9.5L–28L). Trusted stainless steel GN pan manufacturer & supplier in India.',
    keywords: [
      'GN pan 1/1 stainless steel',
      '530x325 gastronorm pan India',
      'GN pan manufacturer in India',
      'bain marie stainless steel container 1/1',
      'hotel buffet GN pan wholesale',
    ],
    imageAlt:
      'Full-size Stainless Steel GN Pan 1/1 (530×325 mm) for hotel buffets and bain-marie by SHREE DURGA STEELS',
    overview:
      'The industry benchmark full-size Gastronorm container (530 × 325 mm), our Stainless Steel GN Pan 1/1 comes in 65 mm (9.5 L), 100 mm (14 L), 150 mm (21 L), and 200 mm (28 L) depths, seamlessly fitting standard Indian and imported bain-maries, combi ovens, and buffet counters.',
    applications: [
      'Standard hotel buffet chafing dishes and electric/gas bain-marie counters',
      'Combi-steamer baking, steaming, and blast freezer food storage',
      'Restaurant line prep, bulk rice/curry holding, and catering service',
    ],
    benefits: [
      'Universal 530 × 325 mm footprint integrates directly into cold tables and hot racks',
      'Rounded sanitary corners prevent food sticking and speed up pot washing',
      'Pair cleanly with matching GN 1/1 stainless steel cover',
    ],
  },
  'gn-pan-1-2': {
    slug: 'stainless-steel-gn-pan-1-2-gastronorm-container',
    seoTitle: 'GN Pan 1/2 Stainless Steel (325×265 mm) | SHREE DURGA STEELS',
    metaDescription:
      'Half-size stainless steel GN Pan 1/2 (325×265 mm) in 65, 100, 150 & 200 mm depths (4L–12L) for commercial kitchens & buffets. Manufacturer in India.',
    keywords: [
      'GN pan 1/2 stainless steel',
      '325x265 half size gastronorm pan',
      'bain marie pan 1/2',
      'GN pan supplier India',
      'restaurant prep container stainless steel',
    ],
    imageAlt:
      'Half-size Stainless Steel GN Pan 1/2 (325×265 mm) by SHREE DURGA STEELS India',
    overview:
      'Measuring 325 × 265 mm (half of a full GN 1/1 footprint), our Stainless Steel GN Pan 1/2 is offered in 65 mm (4 L), 100 mm (6 L), 150 mm (9 L), and 200 mm (12 L) depths—perfect for pairing two side-by-side dishes inside a single chafing or bain-marie well.',
    applications: [
      'Dual-dish hotel buffet displays and compact bain-marie steam tables',
      'Cloud kitchen & QSR sous-station prep for meats, gravies, and sides',
      'Salad bar chilled wells and commercial refrigerator shelving',
    ],
    benefits: [
      'Two 1/2 pans drop seamlessly into any standard 1/1 GN opening',
      'Smooth reinforced rim resists bending during frequent kitchen swaps',
      'Compatible with matching 1/2 stainless steel lid',
    ],
  },
  'gn-pan-1-3': {
    slug: 'stainless-steel-gn-pan-1-3-gastronorm-container',
    seoTitle: 'GN Pan 1/3 Stainless Steel (325×176 mm) | SHREE DURGA STEELS',
    metaDescription:
      'Third-size stainless steel GN Pan 1/3 (325×176 mm) in 65, 100, 150 & 200 mm depths (2.4L–7.5L) for make-lines & salad counters. Direct India manufacturer.',
    keywords: [
      'GN pan 1/3 stainless steel',
      '325x176 gastronorm pan',
      'pizza make line steel pan 1/3',
      'bain marie third pan India',
      'GN pan supplier Uttar Pradesh',
    ],
    imageAlt:
      'Third-size Stainless Steel GN Pan 1/3 (325×176 mm) for kitchen prep lines by SHREE DURGA STEELS',
    overview:
      'Engineered to fit 3-across in a standard 1/1 well, the Stainless Steel GN Pan 1/3 (325 × 176 mm) spans 65 mm (2.4 L) to 200 mm (7.5 L) depths for pizza make-lines, sandwich prep counters, and multi-curry bain-marie service.',
    applications: [
      'QSR pizza, burger, and sandwich refrigerated make-line ingredient wells',
      'Three-compartment curry, dal, and side-dish hot holding',
      'Ice-cream parlour & dessert counter mix-in organisation',
    ],
    benefits: [
      'Compact 176 mm width fits more menu ingredients in limited counter space',
      'Consistent rim flanges sit flush on undercounter cold-rail adapters',
      'Food-grade stainless steel ensures fast thermal cooling and heating',
    ],
  },
  'gn-pan-1-4': {
    slug: 'stainless-steel-gn-pan-1-4-gastronorm-container',
    seoTitle: 'GN Pan 1/4 Stainless Steel (265×162 mm) | SHREE DURGA STEELS',
    metaDescription:
      'Quarter-size stainless steel GN Pan 1/4 (265×162 mm) in 65, 100, 150 & 200 mm depths (1.7L–5.2L) for commercial prep & toppings. Wholesale in India.',
    keywords: [
      'GN pan 1/4 stainless steel',
      '265x162 gastronorm container',
      'quarter size food pan steel',
      'salad bar steel container',
      'GN pan manufacturer India',
    ],
    imageAlt:
      'Quarter-size Stainless Steel GN Pan 1/4 (265×162 mm) by SHREE DURGA STEELS',
    overview:
      'The quarter-size Stainless Steel GN Pan 1/4 (265 × 162 mm) fits four pans per 1/1 module and is supplied in 65 mm (1.7 L), 100 mm (2.5 L), 150 mm (3.8 L), and 200 mm (5.2 L) depths for tidy mise-en-place and condiment stations.',
    applications: [
      'Chef line mise-en-place for chopped vegetables, proteins, and sauces',
      'Chilled salad dressing, pickle, and chutney display wells',
      'Commercial refrigeration batch storage with matching 1/4 lids',
    ],
    benefits: [
      'Versatile 1.7 L to 5.2 L capacity minimizes ingredient waste during shifts',
      'Stackable tapered profile clears dishroom shelving fast',
      'Built from heavy-duty food-safe stainless steel',
    ],
  },
  'gn-pan-1-6': {
    slug: 'stainless-steel-gn-pan-1-6-gastronorm-container',
    seoTitle: 'GN Pan 1/6 Stainless Steel (176×162 mm) | SHREE DURGA STEELS',
    metaDescription:
      'Sixth-size stainless steel GN Pan 1/6 (176×162 mm) in 65, 100, 150 & 200 mm depths (1L–3.2L) for chaat, pizza toppings & garnishes. Manufacturer in India.',
    keywords: [
      'GN pan 1/6 stainless steel',
      '176x162 gastronorm pan',
      'toppings container stainless steel',
      'chaat counter steel box',
      'commercial kitchen prep pan India',
    ],
    imageAlt:
      'Sixth-size Stainless Steel GN Pan 1/6 (176×162 mm) for toppings and sauces by SHREE DURGA STEELS',
    overview:
      'Ideal for high-variety topping bars and compact chef stations, the Stainless Steel GN Pan 1/6 (176 × 162 mm) provides 1 L, 1.6 L, 2.4 L, and 3.2 L capacities across 65 mm to 200 mm depths.',
    applications: [
      'Chaat counters, pani puri, sev, chutneys, and street-food kiosks',
      'Pizza & pasta toppings make-tables and ice-cream sundae stations',
      'Bar garnish stations (lemons, olives, cherries, mint)',
    ],
    benefits: [
      'Fits 6 pans inside a single 1/1 GN well for maximum topping variety',
      'Hygienic steel replaces plastic squeeze bottles and cracked tubs',
      'Dishwasher safe and stain-resistant against turmeric, chilli, and sauces',
    ],
  },
  'gn-pan-1-9': {
    slug: 'stainless-steel-gn-pan-1-9-gastronorm-container',
    seoTitle: 'GN Pan 1/9 Stainless Steel (176×108 mm) | SHREE DURGA STEELS',
    metaDescription:
      'Compact ninth-size stainless steel GN Pan 1/9 (176×108 mm) in 65, 100 & 150 mm depths (0.5L–1L) for spices, sauces & toppings. Bulk India supplier.',
    keywords: [
      'GN pan 1/9 stainless steel',
      '176x108 gastronorm pan',
      'small condiment pan stainless steel',
      'bar garnish steel tray',
      'hotel kitchen supplies India',
    ],
    imageAlt:
      'Compact Stainless Steel GN Pan 1/9 (176×108 mm) by SHREE DURGA STEELS India',
    overview:
      'Our smallest standard Gastronorm container, the Stainless Steel GN Pan 1/9 (176 × 108 mm), offers 0.5 L (65 mm), 0.75 L (100 mm), and 1 L (150 mm) sizes—ideal for dense spice rails, sauces, and bar garnish organisers.',
    applications: [
      'Condiment rails, sauces, herbs, and micro-garnish prep lines',
      'Cocktail bar garnish caddies and café syrup/powder trays',
      'Quick-service kitchen spice & butter stations',
    ],
    benefits: [
      'Fits 9 separate compartments within a single 1/1 GN rail footprint',
      'Keeps small-batch garnishes fresh and tightly portioned',
      'Precision stamped rim prevents sliding on refrigerated rails',
    ],
  },
  'ice-cream-pan-150': {
    slug: 'stainless-steel-ice-cream-pan-with-lid-210x200x150',
    seoTitle: 'Stainless Steel Ice Cream Pan With Lid (210×200×150 mm) | SHREE DURGA STEELS',
    metaDescription:
      'Food-grade stainless steel Ice Cream Pan With Lid (210×200×150 mm, 2.4 L) for gelato freezers, parlours & kulfi counters. Manufacturer in India.',
    keywords: [
      'stainless steel ice cream pan with lid',
      '210x200x150 gelato tub steel',
      'ice cream display pan manufacturer India',
      '2.4L stainless steel ice cream container',
      'gelato parlour steel pan supplier',
    ],
    imageAlt:
      'Stainless steel Ice Cream Pan With Lid 210×200×150 mm (2.4 L) by SHREE DURGA STEELS',
    overview:
      'Specially proportioned for commercial dipping cabinets and blast freezers, this 2.4 Litre Stainless Steel Ice Cream Pan (210 × 200 × 150 mm / 8" × 8" × 6") comes complete with a precision-fitted stainless steel lid for zero freezer burn.',
    applications: [
      'Artisanal ice cream, gelato, and sorbet display freezers',
      'Cold-stone mixing parlours and kulfi/falooda dessert counters',
      'Commercial ice-cream batch freezing and cold-chain storage',
    ],
    benefits: [
      'Rapid thermal conductivity freezes and holds ice cream cleanly without warm spots',
      'Supplied complete with snug stainless steel lid to block ice crystals',
      'Heavy-gauge food-safe build withstands heavy metal scooping pressure',
    ],
  },
  'ice-cream-pan-200': {
    slug: 'stainless-steel-ice-cream-pan-with-lid-210x200x200',
    seoTitle: 'Deep Stainless Steel Ice Cream Pan With Lid (210×200×200 mm) | SHREE DURGA STEELS',
    metaDescription:
      'High-capacity 3.2 L Deep Stainless Steel Ice Cream Pan With Lid (210×200×200 mm) for commercial parlours & gelato cabinets. Direct manufacturer in India.',
    keywords: [
      'deep stainless steel ice cream pan',
      '210x200x200 gelato container India',
      '3.2L stainless steel ice cream tub with lid',
      'commercial ice cream parlour supplies',
      'GN freezer container supplier',
    ],
    imageAlt:
      'Deep 3.2L Stainless Steel Ice Cream Pan With Lid 210×200×200 mm by SHREE DURGA STEELS',
    overview:
      'Featuring a deep 200 mm profile for 3.2 Litre capacity (210 × 200 × 200 mm / 8" × 8" × 8"), our Deep Stainless Steel Ice Cream Pan With Lid maximises stock volume per freezer slot for high-footfall ice cream parlours and hotel dessert bars.',
    applications: [
      'High-turnover popular flavours in ice cream and gelato parlours',
      'Hotel buffet dessert freezer wells and banquet catering transport',
      'Deep-freeze dairy & frozen mousse commercial storage',
    ],
    benefits: [
      '33% greater batch depth (3.2 L) reduces tub changeover frequency during peak hours',
      'Includes matching tight-fit lid for hygienic transport and overnight storage',
      'Warp-free reinforced corners handle sub-zero freezer storage seamlessly',
    ],
  },
  'gn-lid-1-1': {
    slug: 'stainless-steel-gn-pan-lid-cover-1-1',
    seoTitle: 'GN Pan Cover 1/1 Stainless Steel Lid (530×325 mm) | SHREE DURGA STEELS',
    metaDescription:
      'Precision-fitted stainless steel 1/1 GN Pan Lid (530×325 mm) with recessed handle for commercial kitchens, bain-maries & catering. Made in India.',
    keywords: [
      '1/1 GN pan lid stainless steel',
      '530x325 gastronorm cover',
      'bain marie tray lid steel',
      'GN pan cover manufacturer India',
    ],
    imageAlt:
      'Stainless steel 1/1 GN Pan Cover Lid (530×325 mm) by SHREE DURGA STEELS',
    overview:
      'Precision-stamped to fit all standard 530 × 325 mm GN 1/1 pans, our Stainless Steel 1/1 Lid features a recessed grip handle that lets covered pans stack flat inside cold rooms and transit boxes.',
    applications: [
      'Covering full-size GN 1/1 pans during hot holding and buffet staging',
      'Dust-free refrigerator and walk-in chiller stacking',
      'Outdoor catering food transit insulation and hygiene',
    ],
    benefits: [
      'Flush recessed handle allows secure stacking of filled GN pans',
      'Snug perimeter lip locks in steam heat and freshness',
      'Heavy-gauge stainless steel resists bending and dishwasher chemicals',
    ],
  },
  'gn-lid-1-2': {
    slug: 'stainless-steel-gn-pan-lid-cover-1-2',
    seoTitle: 'GN Pan Cover 1/2 Stainless Steel Lid (325×265 mm) | SHREE DURGA STEELS',
    metaDescription:
      'Fitted stainless steel 1/2 GN Pan Cover (325×265 mm) for half-size Gastronorm containers in hotels & catering. Direct India manufacturer.',
    keywords: [
      '1/2 GN pan lid stainless steel',
      '325x265 gastronorm lid',
      'half size GN pan cover India',
      'hotel buffet container lid',
    ],
    imageAlt:
      'Stainless steel 1/2 GN Pan Cover Lid (325×265 mm) by SHREE DURGA STEELS',
    overview:
      'Designed exclusively for half-size 325 × 265 mm GN 1/2 pans, this Stainless Steel 1/2 Lid shields curries, sides, and chilled salads from contamination while retaining heat and moisture.',
    applications: [
      'Hot holding and buffet cover for half-size GN 1/2 pans',
      'Chiller shelf stacking in restaurant prep kitchens',
      'Catering transport covering for multi-dish vans',
    ],
    benefits: [
      'Low-profile recessed handle enables neat multi-pan stacking',
      'Prevents cross-contamination and odour transfer in fridges',
      'Durable commercial stainless steel finish',
    ],
  },
  'gn-lid-1-3': {
    slug: 'stainless-steel-gn-pan-lid-cover-1-3',
    seoTitle: 'GN Pan Cover 1/3 Stainless Steel Lid (325×176 mm) | SHREE DURGA STEELS',
    metaDescription:
      'Precision stainless steel 1/3 GN Pan Lid (325×176 mm) for make-line prep wells & third-size GN pans. Wholesale supplier in India.',
    keywords: [
      '1/3 GN pan lid stainless steel',
      '325x176 gastronorm cover',
      'third size food pan lid',
      'commercial kitchen GN cover India',
    ],
    imageAlt:
      'Stainless steel 1/3 GN Pan Cover Lid (325×176 mm) by SHREE DURGA STEELS',
    overview:
      'Built to seal standard 325 × 176 mm GN 1/3 pans, our Stainless Steel 1/3 Lid preserves ingredient freshness overnight inside refrigerated make-lines and protects hot counter items during off-peak hours.',
    applications: [
      'Overnight covering of QSR pizza & salad make-line wells',
      'Protecting sauces and gravies in multi-compartment bain-maries',
      'Hygienic prep refrigeration in cloud kitchens',
    ],
    benefits: [
      'Exact GN 1/3 alignment ensures tight sealing against air exposure',
      'Easy-lift integrated center handle for fast kitchen access',
      'Easy to clean and fully dishwasher safe',
    ],
  },
  'gn-lid-1-4': {
    slug: 'stainless-steel-gn-pan-lid-cover-1-4',
    seoTitle: 'GN Pan Cover 1/4 Stainless Steel Lid (265×162 mm) | SHREE DURGA STEELS',
    metaDescription:
      'Fitted stainless steel 1/4 GN Pan Lid (265×162 mm) for quarter-size Gastronorm containers in hotels & cloud kitchens. Manufacturer in India.',
    keywords: [
      '1/4 GN pan lid stainless steel',
      '265x162 gastronorm lid',
      'quarter size GN cover',
      'stainless steel pan lid supplier India',
    ],
    imageAlt:
      'Stainless steel 1/4 GN Pan Cover Lid (265×162 mm) by SHREE DURGA STEELS',
    overview:
      'Precision-formed to match 265 × 162 mm GN 1/4 pans, our Stainless Steel 1/4 Lid keeps prepped vegetables, dressings, and dry ingredients sealed and stackable in commercial fridges.',
    applications: [
      'Covering cold-line ingredients, sauces, and condiments',
      'Stackable prep storage in walk-in chillers and reach-ins',
      'Catering pantry staging and transit',
    ],
    benefits: [
      'Flush-fitting steel cover eliminates disposable cling film waste',
      'Durable commercial stainless steel outlasts polycarbonate lids',
      'Recessed grip handle for ergonomic lifting',
    ],
  },
  'gn-lid-1-6': {
    slug: 'stainless-steel-gn-pan-lid-cover-1-6',
    seoTitle: 'GN Pan Cover 1/6 Stainless Steel Lid (176×162 mm) | SHREE DURGA STEELS',
    metaDescription:
      'Durable stainless steel 1/6 GN Pan Cover (176×162 mm) for chaat counters, pizza toppings & cold rails. Direct manufacturer in Uttar Pradesh, India.',
    keywords: [
      '1/6 GN pan lid stainless steel',
      '176x162 gastronorm cover',
      'toppings container lid steel',
      'GN pan cover India',
    ],
    imageAlt:
      'Stainless steel 1/6 GN Pan Cover Lid (176×162 mm) by SHREE DURGA STEELS',
    overview:
      'Fitted to our 176 × 162 mm GN 1/6 pans, this Stainless Steel 1/6 Lid keeps chaat chutneys, pizza toppings, and dessert mix-ins hygienic during non-service hours and transit.',
    applications: [
      'Sealing chaat, dosa, and pizza topping pans in commercial kitchens',
      'Overnight chilled storage on make-lines without transferring food',
      'Hygienic buffet condiment station covering',
    ],
    benefits: [
      'Tight edge grip stops cold air drying out sensitive toppings',
      'Non-staining steel handles turmeric, chilli, and acidic chutneys',
      'Stack-ready flat top with recessed handle',
    ],
  },
  'gn-lid-1-9': {
    slug: 'stainless-steel-gn-pan-lid-cover-1-9',
    seoTitle: 'GN Pan Cover 1/9 Stainless Steel Lid (176×108 mm) | SHREE DURGA STEELS',
    metaDescription:
      'Stainless steel 1/9 GN Pan Lid (176×108 mm) for small condiment and garnish Gastronorm pans. B2B hospitality supplier in India.',
    keywords: [
      '1/9 GN pan lid stainless steel',
      '176x108 gastronorm lid',
      'small condiment pan lid steel',
      'hospitality kitchenware India',
    ],
    imageAlt:
      'Stainless steel 1/9 GN Pan Cover Lid (176×108 mm) by SHREE DURGA STEELS',
    overview:
      'Sized specifically for 176 × 108 mm GN 1/9 containers, our Stainless Steel 1/9 Lid protects spice rubs, bar garnishes, and specialty sauces from contamination and drying.',
    applications: [
      'Bar garnish caddies and café topping counters',
      'Small-batch prep covering on chef pass stations',
      'Refrigerated condiment organisation',
    ],
    benefits: [
      'Precision fit prevents spills and keeps garnishes crisp',
      'Eliminates cracked plastic covers in busy commercial dishrooms',
      'Easy wipe-clean brushed steel finish',
    ],
  },
  'gn-lid-2-1': {
    slug: 'stainless-steel-gn-pan-lid-cover-2-1',
    seoTitle: 'GN Pan Cover 2/1 Stainless Steel Lid (650×530 mm) | SHREE DURGA STEELS',
    metaDescription:
      'Extra-large double-size stainless steel 2/1 GN Pan Lid (650×530 mm) for hotel bulk holding & banquet ovens. Direct manufacturer in India.',
    keywords: [
      '2/1 GN pan lid stainless steel',
      '650x530 gastronorm cover',
      'double size GN pan lid',
      'banquet catering pan cover India',
    ],
    imageAlt:
      'Double-size Stainless Steel 2/1 GN Pan Cover Lid (650×530 mm) by SHREE DURGA STEELS',
    overview:
      'Manufactured to seal double-size 650 × 530 mm GN 2/1 pans, this heavy-gauge Stainless Steel 2/1 Cover keeps bulk banquet batches hot, clean, and stackable inside commercial hot boxes and chillers.',
    applications: [
      'Sealing GN 2/1 pans in institutional kitchens and hotel banquets',
      'Heat retention inside insulated catering transport cabinets',
      'High-volume central kitchen bulk batch protection',
    ],
    benefits: [
      'Rigid stamped stainless steel resists sagging across its 650 × 530 mm span',
      'Flush center handle supports stable vertical pan stacking',
      'Long-life corrosion-resistant commercial build',
    ],
  },
  'tsl-81': {
    slug: 'commercial-single-tank-6l-electric-fryer-tsl-81',
    seoTitle: 'Single Tank 6L Commercial Electric Deep Fryer (TSL-81) | SHREE DURGA STEELS',
    metaDescription:
      'Compact 2.5 kW Single Tank 6L Stainless Steel Electric Fryer (TSL-81) for cafés, QSRs & cloud kitchens. Commercial kitchen equipment supplier in India.',
    keywords: [
      'stainless steel deep fryer for commercial kitchens',
      'single tank 6L electric fryer TSL-81',
      'commercial electric deep fryer India',
      'restaurant fryer supplier Uttar Pradesh',
      'tabletop electric fryer 6 litre',
    ],
    imageAlt:
      'Commercial Single Tank 6L Stainless Steel Electric Fryer TSL-81 by SHREE DURGA STEELS',
    overview:
      'Engineered for fast-service cafés, snack bars, and cloud kitchens, the TSL-81 Single Tank 6L Electric Fryer delivers rapid oil recovery at 2.5 kW with a compact 285 × 450 × 310 mm stainless steel body and precision thermostatic control.',
    applications: [
      'Frying French fries, nuggets, momos, and crispy starters in cafés & QSRs',
      'Compact food trucks, kiosks, and hotel coffee-shop kitchens',
      'Cloud kitchen snack stations requiring quick heat-up',
    ],
    benefits: [
      'Heavy-duty stainless steel oil tank and removable frying basket simplify oil drainage',
      'Thermostatic temperature control ensures crisp golden frying with low oil absorption',
      'Compact countertop footprint (4.5 kg) plugs into standard 220–240V supply',
    ],
  },
  'tsl-82': {
    slug: 'commercial-double-tank-6l-6l-electric-fryer-tsl-82',
    seoTitle: 'Double Tank 6L+6L Commercial Electric Fryer (TSL-82) | SHREE DURGA STEELS',
    metaDescription:
      'Dual-tank 6L + 6L Commercial Stainless Steel Electric Fryer (TSL-82) with 2 frying baskets for veg/non-veg separation. Supplier in India.',
    keywords: [
      'double tank electric deep fryer 6+6L',
      'commercial twin tank fryer TSL-82',
      'restaurant deep fryer stainless steel India',
      'hotel kitchen equipment supplier',
    ],
    imageAlt:
      'Commercial Double Tank 6L + 6L Stainless Steel Electric Fryer TSL-82 by SHREE DURGA STEELS',
    overview:
      'Built for busy commercial kitchens needing separate frying zones, the TSL-82 Double Tank 6L + 6L Fryer pairs twin 6-litre stainless steel wells and dual frying baskets to avoid flavour transfer between veg and non-veg or sweet and savoury batches.',
    applications: [
      'Simultaneous frying of fries, snacks, and mains without cross-flavouring',
      'Vegetarian / non-vegetarian separation in Indian restaurants and QSRs',
      'High-turnover weekend buffet snack counters',
    ],
    benefits: [
      'Dual independent heating heads allow single-tank operation during lean hours',
      'Stainless steel housing cleans effortlessly after busy service shifts',
      'Includes two heavy-duty mesh frying baskets with cool-touch handles',
    ],
  },
  'tsl-88': {
    slug: 'commercial-single-tank-8l-electric-fryer-tsl-88',
    seoTitle: 'Single Tank 8L Electric Deep Fryer (TSL-88, 2.8 kW) | SHREE DURGA STEELS',
    metaDescription:
      'High-capacity 8L Single Tank Stainless Steel Deep Fryer (TSL-88, 2.8 kW) for higher batch frying in restaurants & caterers. Made for Indian kitchens.',
    keywords: [
      '8 litre commercial electric fryer TSL-88',
      'single tank 8L deep fryer stainless steel',
      'commercial deep fryer 2.8 kW India',
      'restaurant kitchen equipment manufacturer',
    ],
    imageAlt:
      'Commercial Single Tank 8L Stainless Steel Electric Fryer TSL-88 by SHREE DURGA STEELS',
    overview:
      'With an increased 8-litre oil well and 2.8 kW heating output, the TSL-88 Single Tank Electric Fryer handles larger single batches of wings, fries, and Indian snacks while maintaining crisp oil temperature recovery.',
    applications: [
      'Medium-to-high volume restaurant fry stations and burger joints',
      'Hotel banquet starter prep and catering outdoor fryers',
      'Quick-service fried chicken, samosa, and pakora production',
    ],
    benefits: [
      'Higher 8L capacity & 2.8 kW element prevent oil temperature drops on large drops',
      'Deep stainless steel tank (360 mm height) accommodates fuller baskets cleanly',
      'Robust 5.3 kg construction designed for continuous commercial shifts',
    ],
  },
  'tsl-82a': {
    slug: 'heavy-duty-double-tank-6l-6l-fryer-tsl-82a',
    seoTitle: 'Heavy Duty Double Tank 6L+6L Fryer (TSL-82A) | SHREE DURGA STEELS',
    metaDescription:
      'Heavy-duty 5.0 kW (2.5+2.5 kW) Double Tank 6L+6L Electric Fryer (TSL-82A) with dual 50–190°C thermostats. Commercial kitchen equipment supplier in India.',
    keywords: [
      'heavy duty double tank fryer TSL-82A',
      'commercial dual thermostat deep fryer India',
      '5kW twin electric fryer stainless steel',
      'hotel kitchen equipment wholesale supplier',
    ],
    imageAlt:
      'Heavy Duty Double Tank 6L + 6L Electric Fryer TSL-82A by SHREE DURGA STEELS',
    overview:
      'Upgraded for intensive commercial service, the TSL-82A Heavy Duty Double Tank Fryer packs 2.5 kW + 2.5 kW dual heating systems with independent 50–190°C thermostats inside a wider 570 × 450 × 310 mm heavy-gauge chassis.',
    applications: [
      'Continuous rush-hour frying in QSR chains, pubs, and highway dhabas',
      'Separate temperature zones (e.g., blanching vs. crisping fries)',
      'Heavy restaurant and hotel room-service fry lines',
    ],
    benefits: [
      'Dual independent 50–190°C thermostats enable two different frying temperatures at once',
      '5.0 kW combined power delivers ultra-fast heat recovery',
      'Heavy 8.26 kg reinforced stainless steel frame resists vibration and wear',
    ],
  },
  'tsl-89': {
    slug: 'commercial-double-tank-8l-8l-electric-fryer-tsl-89',
    seoTitle: 'Double Tank 8L+8L Commercial Fryer (TSL-89, 5.6 kW) | SHREE DURGA STEELS',
    metaDescription:
      'Max-capacity Double Tank 8L+8L Electric Deep Fryer (TSL-89, 2.8+2.8 kW) for large restaurants, cloud kitchens & catering. Supplier in India.',
    keywords: [
      'double tank 8L fryer TSL-89',
      '16 litre twin electric commercial fryer India',
      'high capacity restaurant fryer stainless steel',
      'commercial kitchen equipment Uttar Pradesh',
    ],
    imageAlt:
      'Commercial Double Tank 8L + 8L Electric Fryer TSL-89 by SHREE DURGA STEELS',
    overview:
      'Our highest-capacity tabletop twin fryer, the TSL-89 Double Tank 8L + 8L Fryer combines 16 litres of total oil volume with 2.8 + 2.8 kW heating power for high-output restaurant kitchens and catering stations.',
    applications: [
      'High-volume fried food kitchens, QSR outlets, and multiplex food courts',
      'Dual-line catering counters serving large banquet gatherings',
      'Busy pub kitchens running continuous appetiser orders',
    ],
    benefits: [
      'Twin 8L tanks deliver 5.6 kW total power for peak-hour throughput',
      'Dual baskets and stainless steel oil tanks make cleaning fast between shifts',
      'Food-grade stainless steel housing ensures durability and hygiene',
    ],
  },
  'tsl-81a': {
    slug: 'heavy-duty-single-tank-6l-fryer-tsl-81a',
    seoTitle: 'Heavy Duty Single Tank 6L Fryer (TSL-81A, 2.5 kW) | SHREE DURGA STEELS',
    metaDescription:
      'Reinforced Heavy Duty Single Tank 6L Commercial Electric Fryer (TSL-81A, 2.5 kW) built for rigorous restaurant & café use. India B2B supplier.',
    keywords: [
      'heavy duty single tank 6L fryer TSL-81A',
      'commercial stainless steel fryer India',
      'tabletop electric fryer 2.5kW',
      'hotel kitchen equipment manufacturer',
    ],
    imageAlt:
      'Heavy Duty Single Tank 6L Stainless Steel Fryer TSL-81A by SHREE DURGA STEELS',
    overview:
      'An industrialised version of our 6-litre fryer, the TSL-81A features heavier gauge stainless steel construction (4.71 kg), 2.5 kW heating output, and 220–240V operation for round-the-clock café and restaurant duty.',
    applications: [
      'Daily continuous frying in cloud kitchens, cafés, and bistros',
      'Dedicated gluten-free or allergen-free frying station',
      'Compact hotel bar & snack kitchen counters',
    ],
    benefits: [
      'Heavy-gauge stainless steel chassis withstands continuous heat cycling',
      'Quick-remove element head allows safe tank lifting and cleaning',
      'Compact 285 × 450 × 310 mm footprint saves valuable counter space',
    ],
  },
  'tsl-811': {
    slug: 'commercial-electric-contact-grill-single-tsl-811',
    seoTitle: 'Electric Contact Grill Single (TSL-811, 1.8 kW) | SHREE DURGA STEELS',
    metaDescription:
      'Stainless steel Single Electric Contact Sandwich Grill (TSL-811, 1.8 kW) with heavy cast-iron plates for cafés & restaurants. India supplier.',
    keywords: [
      'commercial electric contact grill TSL-811',
      'single sandwich griller stainless steel India',
      'commercial panini grill machine',
      'cafe kitchen equipment supplier Uttar Pradesh',
    ],
    imageAlt:
      'Commercial Single Electric Contact Grill TSL-811 by SHREE DURGA STEELS',
    overview:
      'The TSL-811 Single Electric Contact Grill delivers café-grade grilling performance with heavy heat-retaining cast iron combination plates, 1.8 kW power, and a hygienic 310 × 362 × 220 mm stainless steel housing.',
    applications: [
      'Grilled paninis, club sandwiches, burgers, and wraps in cafés & bistros',
      'Breakfast stations grilling paneer tikka, vegetables, and sausages',
      'Quick-service kiosks and office cafeteria snack counters',
    ],
    benefits: [
      'Cast-iron cooking plates hold steady thermal mass for crisp sear marks',
      '14 kg sturdy countertop weight ensures stable pressing action',
      'Stainless steel exterior and grease drip tray streamline cleaning',
    ],
  },
  'tsl-813': {
    slug: 'commercial-electric-contact-grill-double-tsl-813',
    seoTitle: 'Double Electric Contact Grill (TSL-813, 3.6 kW) | SHREE DURGA STEELS',
    metaDescription:
      'Wide Double Electric Contact Grill (TSL-813, 1.8+1.8 kW, 580×400 mm) with cast-iron plates for busy cafés, restaurants & hotels in India.',
    keywords: [
      'double electric contact grill TSL-813',
      'twin commercial sandwich griller India',
      'heavy duty panini press supplier',
      'restaurant kitchen equipment manufacturer',
    ],
    imageAlt:
      'Commercial Double Electric Contact Grill TSL-813 with twin press heads by SHREE DURGA STEELS',
    overview:
      'Doubling grilling throughput, the TSL-813 Double Electric Contact Grill features twin independent cast-iron pressing heads powered by 1.8 kW + 1.8 kW inside a wide 580 × 400 × 210 mm stainless steel frame.',
    applications: [
      'High-volume sandwich, panini, and roll grilling in multiplex cafés and QSRs',
      'Cooking simultaneous veg and non-veg orders on separate platens',
      'Hotel breakfast buffet live toast and grill counters',
    ],
    benefits: [
      'Two independent press heads let chefs run half capacity during off-peak times',
      '24 kg heavy cast-iron and stainless steel build delivers uniform press contact',
      'Combination plates sear evenly for restaurant-quality grill marks',
    ],
  },
  'tsl-811-e': {
    slug: 'heavy-duty-electric-contact-grill-single-2-2kw-tsl-811e',
    seoTitle: 'Electric Contact Grill Single 2.2 kW (TSL-811 E) | SHREE DURGA STEELS',
    metaDescription:
      'High-power 2.2 kW Single Electric Contact Grill (TSL-811 E, 425×400 mm) with wide cast-iron plates for faster commercial sandwich & meat grilling.',
    keywords: [
      '2.2kW electric contact grill TSL-811E',
      'wide single sandwich griller commercial India',
      'heavy duty panini grill stainless steel',
      'commercial kitchen equipment supplier',
    ],
    imageAlt:
      'Heavy-duty 2.2 kW Single Electric Contact Grill TSL-811 E by SHREE DURGA STEELS',
    overview:
      'With an enlarged 425 × 400 × 210 mm pressing surface and upgraded 2.2 kW element, the TSL-811 E Electric Contact Grill delivers faster searing and handles oversized jumbo sandwiches, wraps, and steaks effortlessly.',
    applications: [
      'Jumbo subs, kulcha sandwiches, shawarma wraps, and flatbreads',
      'Seared chicken fillets, paneer steaks, and café grill platters',
      'Fast-moving commercial grill lines needing rapid recovery',
    ],
    benefits: [
      '2.2 kW rapid-heat power cuts turnaround time per sandwich batch',
      '16 kg heavy cast-iron platen maintains consistent sear across the wider plate',
      'Food-grade stainless steel housing built for long commercial shifts',
    ],
  },
  'tsl-813-e': {
    slug: 'heavy-duty-electric-contact-grill-double-4-4kw-tsl-813e',
    seoTitle: 'Double Electric Contact Grill 2.2+2.2 kW (TSL-813 E) | SHREE DURGA STEELS',
    metaDescription:
      'Extra-wide 4.4 kW Double Electric Contact Grill (TSL-813 E, 845×400 mm, 34 kg) for high-volume commercial cafés, hotels & restaurants in India.',
    keywords: [
      'TSL-813E double electric contact grill',
      '4.4kW commercial sandwich griller India',
      'extra wide double panini press',
      'hotel kitchen equipment manufacturer',
    ],
    imageAlt:
      'Extra-wide 4.4 kW Double Electric Contact Grill TSL-813 E by SHREE DURGA STEELS',
    overview:
      'Our flagship jumbo twin contact grill, the TSL-813 E packs 2.2 kW + 2.2 kW power into an extra-wide 845 × 400 × 210 mm stainless steel body weighing 34 kg—engineered for peak rush-hour QSR and hotel production.',
    applications: [
      'Peak-hour mass grilling of sandwiches, wraps, and flatbreads in QSRs',
      'Dual-station banquet breakfast and live catering grill setups',
      'Large food courts and campus canteens',
    ],
    benefits: [
      '4.4 kW combined power delivers maximum output across twin wide plates',
      '34 kg cast-iron and steel build provides rock-steady contact pressure',
      'Dual independent controls optimise energy usage across shifts',
    ],
  },
  'tsl-46': {
    slug: 'commercial-stone-pizza-oven-16x24-tsl-46',
    seoTitle: 'Commercial Stone Pizza Oven 16×24 (TSL-46, 3.2 kW) | SHREE DURGA STEELS',
    metaDescription:
      'Wide 16×24 inch Commercial Electric Stone Pizza Oven (TSL-46, 50–350°C, 3.2 kW) in food-grade stainless steel for pizzerias & cafés in India.',
    keywords: [
      'commercial stone pizza oven 16x24 TSL-46',
      'electric deck pizza oven stainless steel India',
      '350 degree pizza oven pizzeria',
      'bakery stone deck oven supplier',
    ],
    imageAlt:
      'Commercial Stone Deck Pizza Oven 16×24 TSL-46 in stainless steel by SHREE DURGA STEELS',
    overview:
      'Featuring a wide 16 × 24 inch refractory baking stone and dual temperature control up to 350°C (3.2 kW, 220–240V), the TSL-46 Commercial Stone Pizza Oven bakes crisp thin-crust pizzas, naan, garlic bread, and artisan flatbreads rapidly.',
    applications: [
      'Pizzerias, cloud kitchens, and cafés baking multiple medium or large pizzas simultaneously',
      'Baking garlic bread, calzones, focaccia, and baked pasta dishes',
      'Hotel bakery and room-service hot baking counters',
    ],
    benefits: [
      'High-retention baking stone delivers authentic crisp crust bottom',
      '50–350°C wide thermostat range with viewing window & interior light',
      'Food-grade stainless steel body stays cool-walled and easy to clean',
    ],
  },
  'tsl-1-st': {
    slug: 'commercial-stone-pizza-oven-16x16-tsl-1-st',
    seoTitle: 'Single Deck Stone Pizza Oven 16×16 (TSL-1-ST, 2 kW) | SHREE DURGA STEELS',
    metaDescription:
      'Compact 16×16 inch Single Deck Stone Pizza Oven (TSL-1-ST, 2.0 kW, up to 350°C) in stainless steel for cafés & cloud kitchens in India.',
    keywords: [
      'single deck stone pizza oven 16x16',
      'TSL-1-ST pizza oven India',
      'compact electric pizza oven stainless steel',
      'cloud kitchen baking equipment supplier',
    ],
    imageAlt:
      'Compact Single Deck Stone Pizza Oven 16×16 TSL-1-ST by SHREE DURGA STEELS',
    overview:
      'Built for space-conscious cafés, kiosks, and cloud kitchens, the TSL-1-ST Single Deck Stone Pizza Oven pairs a genuine 16 × 16 inch cordierite/refractory baking stone with a 2.0 kW heating system reaching 350°C.',
    applications: [
      'Small cafés, coffee shops, and pizza kiosks serving fresh 12"–14" pizzas',
      'Finishing baked mac & cheese, lasagnas, and toasted garlic bread',
      'Cloud kitchens expanding into baked pizza menus on standard 220–240V lines',
    ],
    benefits: [
      'Space-saving single deck fits compact back-of-house counters',
      'Reaches 350°C quickly for authentic pizzeria crust blistering',
      'Durable stainless steel interior and exterior built for daily baking',
    ],
  },
  'tsl-2-st': {
    slug: 'commercial-double-deck-stone-pizza-oven-16x16-tsl-2-st',
    seoTitle: 'Double Deck Stone Pizza Oven 16×16 (TSL-2-ST, 4 kW) | SHREE DURGA STEELS',
    metaDescription:
      'Twin-chamber Double Deck 16×16 Stone Pizza Oven (TSL-2-ST, 4.0 kW, 120-min timer) for high-output pizzerias & restaurants across India.',
    keywords: [
      'double deck stone pizza oven 16x16',
      'TSL-2-ST commercial pizza oven India',
      'two deck electric deck oven stainless steel',
      'commercial kitchen equipment Hathras Agra Delhi',
    ],
    imageAlt:
      'Double Deck Stone Pizza Oven 16×16 TSL-2-ST in stainless steel by SHREE DURGA STEELS',
    overview:
      'Stacking two independent 16 × 16 inch stone baking chambers in one slim vertical footprint, the TSL-2-ST Double Deck Stone Pizza Oven (4.0 kW, 120-minute timer) doubles your pizza baking output without consuming extra counter space.',
    applications: [
      'Busy pizzerias & delivery kitchens baking two pizzas or batches at once',
      'Separating vegetarian and non-vegetarian pizza baking decks',
      'Restaurants running concurrent flatbread and baked dish orders',
    ],
    benefits: [
      'Two independent baking decks conserve floor/counter space while doubling output',
      'Built-in 120-minute timer prevents over-baking during rush hours',
      'Food-grade stainless steel housing with stone-deck heat stability',
    ],
  },
  'tsl-55-1': {
    slug: 'commercial-single-deck-stone-pizza-oven-20x20-tsl-55-1',
    seoTitle: 'Single Deck Stone Pizza Oven 20×20 (TSL-55-1, 3.2 kW) | SHREE DURGA STEELS',
    metaDescription:
      'Heavy-duty 20×20 inch Stone Pizza Oven (TSL-55-1, 3.2 kW, 50–350°C) in food-grade stainless steel for large pizzas & commercial bakeries in India.',
    keywords: [
      '20x20 stone pizza oven TSL-55-1',
      'large deck commercial pizza oven India',
      'stainless steel bakery pizza oven',
      'hotel restaurant baking oven supplier',
    ],
    imageAlt:
      'Large 20×20 Single Deck Stone Pizza Oven TSL-55-1 by SHREE DURGA STEELS',
    overview:
      'Providing an expansive 20 × 20 inch stone baking deck at 3.2 kW power (50–350°C), the TSL-55-1 Single Deck Pizza Oven accommodates extra-large family pizzas or multiple medium pies simultaneously with crisp bottom heat.',
    applications: [
      'Commercial pizzerias baking 16"–18" oversized pizzas or multi-pie batches',
      'Artisan bakery flatbreads, pita, and hearth bread production',
      'Hotel all-day-dining and banquet hot baking kitchens',
    ],
    benefits: [
      'Generous 20 × 20 inch cooking surface improves kitchen throughput per cycle',
      'High-temperature 350°C elements maintain steady heat across repeated door openings',
      '32 kg heavy stainless steel build for multi-year commercial life',
    ],
  },
  'tsl-55-2': {
    slug: 'commercial-double-deck-stone-pizza-oven-20x20-tsl-55-2',
    seoTitle: 'Double Deck Stone Pizza Oven 20×20 (TSL-55-2, 6.4 kW) | SHREE DURGA STEELS',
    metaDescription:
      'Industrial 6.4 kW Double Deck 20×20 Stone Pizza Oven (TSL-55-2, 61 kg) for high-volume pizzerias, hotels & food courts. Direct supplier in India.',
    keywords: [
      'double deck 20x20 pizza oven TSL-55-2',
      'heavy duty commercial pizza oven India',
      '6.4kW double deck bakery oven',
      'industrial kitchen equipment supplier',
    ],
    imageAlt:
      'Industrial Double Deck 20×20 Stone Pizza Oven TSL-55-2 by SHREE DURGA STEELS',
    overview:
      'Our highest-output baking deck oven, the TSL-55-2 Double Deck 20 × 20 Stone Pizza Oven delivers 6.4 kW total power across twin full-size refractory stone chambers inside a rugged 61 kg food-grade stainless steel body.',
    applications: [
      'High-volume pizzeria chains, food courts, and resort banquet kitchens',
      'Multi-tray commercial bakery & savoury pastry operations',
      'Continuous weekend rush pizza production without wait times',
    ],
    benefits: [
      '6.4 kW dual-chamber heating ensures zero thermal lag during continuous baking',
      'Twin 20 × 20 inch stone decks accommodate up to four medium pizzas simultaneously',
      'Heavy 61 kg commercial construction designed for industrial endurance',
    ],
  },
  'tsl-3500': {
    slug: 'commercial-induction-cooker-3-5kw-flat-tsl-3500',
    seoTitle: 'Commercial Induction Cooker 3.5 kW (TSL-3500) | SHREE DURGA STEELS',
    metaDescription:
      'Heavy-duty 3.5 kW Flat Commercial Induction Cooker (TSL-3500, 120 kg load capacity) in stainless steel for hotels, caterers & cloud kitchens in India.',
    keywords: [
      'commercial induction cooker 3.5 kW TSL-3500',
      'heavy duty hotel induction stove India',
      'stainless steel induction cooktop 120kg load',
      'commercial kitchen equipment manufacturer',
    ],
    imageAlt:
      'Heavy-duty 3.5 kW Flat Commercial Induction Cooker TSL-3500 by SHREE DURGA STEELS',
    overview:
      'Engineered to replace open-flame gas burners cleanly, the TSL-3500 3.5 kW Commercial Induction Cooker supports up to 120 kg stockpot loads inside a reinforced 355 × 435 × 145 mm stainless steel housing.',
    applications: [
      'Simmering large curries, dals, soups, and stocks in commercial kitchens',
      'Live buffet & outdoor catering stations where open gas is restricted',
      'Cooler, flameless cooking lines in hotel basements and mall food courts',
    ],
    benefits: [
      'Up to 120 kg heavy vessel load capacity handles oversized commercial handis',
      'High energy efficiency reduces kitchen ambient heat and fuel cost vs LPG',
      'Smooth stainless steel body with sealed controls resists spills',
    ],
  },
  'tsl-3500a': {
    slug: 'commercial-induction-wok-cooker-3-5kw-tsl-3500a',
    seoTitle: 'Commercial Induction Wok Cooker 3.5 kW (TSL-3500A) | SHREE DURGA STEELS',
    metaDescription:
      'Concave 3.5 kW Commercial Induction Wok Cooker (TSL-3500A, 120 kg load) for Indo-Chinese, Pan-Asian stir-frying & live counters across India.',
    keywords: [
      'commercial induction wok 3.5 kW TSL-3500A',
      'concave induction kadhai stove India',
      'chinese wok induction cooker commercial',
      'restaurant kitchen equipment supplier',
    ],
    imageAlt:
      'Concave 3.5 kW Commercial Induction Wok Cooker TSL-3500A by SHREE DURGA STEELS',
    overview:
      'Built around a recessed concave ceramic glass well for round-bottom woks and kadais, the TSL-3500A 3.5 kW Commercial Induction Wok delivers intense stir-fry heat with up to 120 kg load support.',
    applications: [
      'High-heat Indo-Chinese and Pan-Asian wok stir-frying in restaurants & QSRs',
      'Live noodle, fried rice, and pasta catering stations',
      'Halwai kadai cooking in malls and enclosed kitchens without gas exhaust lines',
    ],
    benefits: [
      'Concave induction coil wraps heat directly up the curved wok walls',
      'Heavy-duty 120 kg load rating supports large commercial kadais',
      'Stainless steel chassis stays cool to touch and cleans quickly',
    ],
  },
  'tsl-5000': {
    slug: 'commercial-induction-cooker-5kw-heavy-duty-tsl-5000',
    seoTitle: 'Heavy Duty 5.0 kW Commercial Induction Cooker (TSL-5000) | SHREE DURGA STEELS',
    metaDescription:
      'Industrial 5.0 kW Commercial Induction Stove (TSL-5000, 200 kg load capacity) in stainless steel for mega kitchens, hotels & caterers in India.',
    keywords: [
      'commercial induction cooker 5 kW TSL-5000',
      '200kg load capacity induction stove India',
      'heavy duty stainless steel commercial induction',
      'bulk catering cooking equipment',
    ],
    imageAlt:
      'Industrial 5.0 kW Commercial Induction Cooker TSL-5000 by SHREE DURGA STEELS',
    overview:
      'Our industrial-strength 5.0 kW Flat Commercial Induction Cooker (TSL-5000) supports massive 200 kg vessel weights inside a reinforced 400 × 515 × 195 mm stainless steel housing for rapid boiling and bulk stock preparation.',
    applications: [
      'Industrial base kitchens, hospital/hostel mess halls, and sweet factories',
      'Rapidly boiling 50–100+ litre bulk pots of milk, water, biryani, or gravy',
      'Zero-flame commercial kitchens in IT parks and malls',
    ],
    benefits: [
      'Extreme 200 kg structural load capacity built for giant patilas and bhagonas',
      '5.0 kW instant electromagnetic heat dramatically cuts boiling time',
      'Heavy stainless steel casing engineered for continuous institutional duty',
    ],
  },
  'tsl-5000a': {
    slug: 'commercial-induction-wok-cooker-5kw-heavy-duty-tsl-5000a',
    seoTitle: 'Heavy Duty 5.0 kW Commercial Induction Wok (TSL-5000A) | SHREE DURGA STEELS',
    metaDescription:
      'High-output 5.0 kW Commercial Induction Wok / Kadhai Cooker (TSL-5000A, 200 kg load) for heavy restaurant stir-fry & halwai use in India.',
    keywords: [
      'commercial 5 kW induction wok TSL-5000A',
      'heavy duty induction kadai cooker India',
      '5000W restaurant wok induction stove',
      'hotel kitchen equipment Uttar Pradesh',
    ],
    imageAlt:
      'Heavy Duty 5.0 kW Commercial Induction Wok Cooker TSL-5000A by SHREE DURGA STEELS',
    overview:
      'Delivering intense commercial wok sear without LPG flames, the TSL-5000A 5.0 kW Concave Induction Wok supports up to 200 kg load for continuous high-flame-equivalent Asian wok cooking and heavy halwai kadai simmering.',
    applications: [
      'High-speed wok stations in Asian restaurants, hotels, and food courts',
      'Continuous milk reduction (khoya/rabri) and large kadai frying',
      'Commercial central kitchens transitioning to electric induction cooking',
    ],
    benefits: [
      '5.0 kW high-power output matches commercial gas wok burner intensity',
      '200 kg load-bearing stainless steel housing supports large steel woks',
      'Zero open flame reduces kitchen ventilation load and fire risk',
    ],
  },
  'tsl-t4': {
    slug: 'commercial-4-slice-popup-toaster-tsl-t4',
    seoTitle: '4 Slice Commercial Pop-Up Toaster (TSL-T4, 2.24 kW) | SHREE DURGA STEELS',
    metaDescription:
      'Heavy-duty 4 Slice Stainless Steel Commercial Pop-Up Toaster (TSL-T4, 2.24 kW) for hotel breakfast buffets, cafés & bakeries in India.',
    keywords: [
      'commercial 4 slice popup toaster TSL-T4',
      'stainless steel hotel breakfast toaster India',
      'heavy duty 4 slice bread toaster',
      'hospitality kitchen equipment supplier',
    ],
    imageAlt:
      'Commercial 4 Slice Stainless Steel Pop-Up Toaster TSL-T4 by SHREE DURGA STEELS',
    overview:
      'Built for commercial breakfast rushes rather than fragile home use, the TSL-T4 4 Slice Pop-Up Toaster (2.24 kW, 330 × 260 × 220 mm) delivers even golden toasting inside a sleek stainless steel shell with dual-slot selector control.',
    applications: [
      'Hotel breakfast self-service buffet bread bars',
      'Cafés, sandwich counters, and room-service toast prep',
      'Office pantries and small hospital kitchens',
    ],
    benefits: [
      '2.24 kW commercial heating elements toast 4 slices rapidly and evenly',
      '2-slice / 4-slice bank control conserves power during quiet periods',
      'Brushed stainless steel body with removable crumb tray for quick clean-up',
    ],
  },
  'tsl-t6': {
    slug: 'commercial-6-slice-popup-toaster-tsl-t6',
    seoTitle: '6 Slice Commercial Pop-Up Toaster (TSL-T6, 3.2 kW) | SHREE DURGA STEELS',
    metaDescription:
      'High-capacity 6 Slice Stainless Steel Commercial Pop-Up Toaster (TSL-T6, 3.2 kW) engineered for busy hotel buffets & institutional dining in India.',
    keywords: [
      'commercial 6 slice toaster TSL-T6',
      '6 slot hotel buffet pop up toaster India',
      'heavy duty stainless steel toaster 3.2kW',
      'catering equipment manufacturer India',
    ],
    imageAlt:
      'Commercial 6 Slice Stainless Steel Pop-Up Toaster TSL-T6 by SHREE DURGA STEELS',
    overview:
      'Built for high-occupancy hotels, hostels, and busy breakfast restaurants, the TSL-T6 6 Slice Commercial Pop-Up Toaster packs 3.2 kW toasting power into a durable 460 × 210 × 225 mm stainless steel chassis.',
    applications: [
      'High-traffic hotel breakfast buffets and resort dining halls',
      'Hostel canteens, corporate cafeterias, and institutional kitchens',
      'Club sandwich and burger bun prep stations',
    ],
    benefits: [
      'Toasts up to 6 bread slices per cycle for 50% higher breakfast throughput',
      'Selectable slot banking and variable browning timer',
      'Rugged 5.9 kg stainless steel construction stands up to public self-service',
    ],
  },
  'tsl-936': {
    slug: 'commercial-electric-salamander-2kw-tsl-936',
    seoTitle: 'Commercial Electric Salamander 2 kW (TSL-936) | SHREE DURGA STEELS',
    metaDescription:
      'Stainless steel Commercial Electric Salamander Griller (TSL-936, 2.0 kW, 610×310 mm) for finishing, melting cheese & broiling in restaurants in India.',
    keywords: [
      'commercial electric salamander 2 kW TSL-936',
      'stainless steel cheese melter broiler India',
      'restaurant salamander grill equipment',
      'hotel kitchen equipment supplier',
    ],
    imageAlt:
      'Commercial 2 kW Stainless Steel Electric Salamander TSL-936 by SHREE DURGA STEELS',
    overview:
      'Ideal for culinary finishing, gratinating, and cheese melting on the chef pass, the TSL-936 Electric Salamander (2.0 kW, 610 × 310 × 280 mm) features an adjustable height stainless steel rack and heavy overhead heating elements.',
    applications: [
      'Melting cheese over nachos, pastas, au gratin, and French onion soup',
      'Toasting garlic bread, bruschetta, and open-faced sandwiches',
      'Caramelising desserts and keeping plated dishes piping hot at pass',
    ],
    benefits: [
      'Overhead radiant heat finishes toppings cleanly without scorching dish bottoms',
      'Multi-level adjustable rack positions for thin or tall dishes',
      'All-stainless steel chamber wipes clean effortlessly',
    ],
  },
  'tsl-938': {
    slug: 'commercial-electric-salamander-2-2kw-tsl-938',
    seoTitle: 'Liftable Electric Salamander 2.2 kW (TSL-938) | SHREE DURGA STEELS',
    metaDescription:
      'Height-adjustable 2.2 kW Commercial Electric Salamander (TSL-938, 580×390×380 mm) in stainless steel for restaurants, cafés & hotels in India.',
    keywords: [
      'electric salamander 2.2 kW TSL-938',
      'liftable top commercial salamander India',
      'stainless steel restaurant broiler',
      'commercial roasting equipment supplier',
    ],
    imageAlt:
      'Commercial 2.2 kW Stainless Steel Electric Salamander TSL-938 by SHREE DURGA STEELS',
    overview:
      'Providing generous 580 × 390 × 380 mm vertical clearance and 2.2 kW overhead radiant heating, the TSL-938 Electric Salamander excels at rapid broiling, gratinating, and toast finishing in professional kitchens.',
    applications: [
      'Gratinating casserole pans, baked pastas, and plated platters',
      'Fast broiling of fish fillets, skewers, and bruschetta',
      'Finishing tandoori & Continental dishes prior to table pass',
    ],
    benefits: [
      'Deep 390 mm chamber accommodates full Gastronorm trays cleanly',
      '2.2 kW overhead element delivers uniform golden browning',
      'Heavy-duty stainless steel construction with removable drip pan',
    ],
  },
  'tsl-937': {
    slug: 'heavy-duty-electric-salamander-4kw-tsl-937',
    seoTitle: 'Heavy Duty Electric Salamander 4 kW (TSL-937) | SHREE DURGA STEELS',
    metaDescription:
      'Wide 4.0 kW Heavy Duty Stainless Steel Electric Salamander (TSL-937, 790×450×490 mm) for hotel kitchens, steakhouses & multi-plate finishing in India.',
    keywords: [
      'heavy duty 4kW electric salamander TSL-937',
      'large commercial salamander broiler India',
      'hotel pass salamander stainless steel',
      'industrial kitchen equipment manufacturer',
    ],
    imageAlt:
      'Heavy Duty 4 kW Commercial Electric Salamander TSL-937 by SHREE DURGA STEELS',
    overview:
      'Our largest heavy-duty commercial salamander, the TSL-937 delivers 4.0 kW of overhead radiant power across a wide 790 × 450 × 490 mm stainless steel chamber capable of finishing multiple plates or full-size GN pans at once.',
    applications: [
      'High-volume fine-dining pass stations finishing 3–4 plates simultaneously',
      'Hotel steakhouse & grill kitchens broiling meats and seafood',
      'Large resort buffets and banquet finishing lines',
    ],
    benefits: [
      '4.0 kW high-output overhead elements sear and caramelise in seconds',
      'Wide 790 mm open-three-side chamber handles oversized platters cleanly',
      'Industrial stainless steel build for continuous evening service',
    ],
  },
  'tsl-820': {
    slug: 'commercial-electric-griddle-full-plain-730x430-tsl-820',
    seoTitle: 'Commercial Electric Griddle Full Plain 730×430 mm (TSL-820) | SHREE DURGA STEELS',
    metaDescription:
      'Heavy 4.4 kW Commercial Electric Griddle – Full Plain (TSL-820, 730×430 mm, 8 mm steel plate) for burgers, dosas, parathas & teppanyaki in India.',
    keywords: [
      'commercial electric griddle 730x430 TSL-820',
      'full plain electric hot plate India',
      'stainless steel burger dosa hotplate 4.4kW',
      'restaurant cooking equipment supplier',
    ],
    imageAlt:
      'Commercial Electric Griddle Full Plain 730×430 mm TSL-820 by SHREE DURGA STEELS',
    overview:
      'Built around a thick 8 mm mild-steel cooking plate measuring 730 × 430 mm and driven by 4.4 kW dual-zone heating, the TSL-820 Full Plain Electric Griddle handles high-volume smash burgers, dosas, parathas, and grilled breakfast orders with ease.',
    applications: [
      'Large QSR smash burger patties, hot dogs, and breakfast eggs/bacon',
      'Commercial dosa, uttapam, chilla, and tawa paratha production',
      'Live teppanyaki and street-food catering hot plates',
    ],
    benefits: [
      '8 mm thick steel griddle plate retains intense heat without warping',
      'Dual adjustable thermostats allow independent left/right temperature control',
      '34 kg heavy stainless steel base with perimeter splash guard & grease drawer',
    ],
  },
  'tsl-828a': {
    slug: 'commercial-electric-griddle-half-groove-half-plain-550x430-tsl-828a',
    seoTitle: 'Electric Griddle Half Groove & Plain 550×430 (TSL-828A) | SHREE DURGA STEELS',
    metaDescription:
      'Versatile 3.0 kW Commercial Electric Griddle – Half Groove & Half Plain (TSL-828A, 550×430 mm, 8 mm plate) for cafés & kitchens across India.',
    keywords: [
      'electric griddle half groove half plain TSL-828A',
      '550x430 commercial hotplate grill India',
      '3kW stainless steel griddle machine',
      'cafe restaurant equipment supplier',
    ],
    imageAlt:
      'Commercial Electric Griddle Half Groove & Half Plain 550×430 mm TSL-828A by SHREE DURGA STEELS',
    overview:
      'Combining a ribbed sear section and a flat hotplate on one 550 × 430 mm (8 mm thick) plate at 3.0 kW, the TSL-828A Half Groove & Half Plain Griddle gives cafés and bistros maximum menu versatility in a compact 25 kg footprint.',
    applications: [
      'Grilling char-marked steaks/paneer on the grooved side while toasting buns or cooking eggs on the plain side',
      'Multi-item breakfast & burger QSR prep stations',
      'Cloud kitchens seeking 2-in-1 griddle and char-grill functionality',
    ],
    benefits: [
      'Dual half-groove / half-plain surface replaces two separate machines',
      '8 mm solid plate distributes heat evenly across 50–300°C',
      'Stainless steel grease trough channels runoff away cleanly',
    ],
  },
  'tsl-818a': {
    slug: 'commercial-electric-griddle-full-plain-550x430-tsl-818a',
    seoTitle: 'Commercial Electric Griddle Full Plain 550×430 (TSL-818A) | SHREE DURGA STEELS',
    metaDescription:
      'Compact 3.0 kW Commercial Electric Griddle – Full Plain (TSL-818A, 550×430 mm, 8 mm plate, 50–300°C) in stainless steel for cafés & kiosks in India.',
    keywords: [
      'commercial electric griddle 550x430 TSL-818A',
      'compact flat hot plate commercial India',
      '3kW burger pancake griddle machine',
      'commercial kitchen equipment Hathras Delhi NCR',
    ],
    imageAlt:
      'Commercial Electric Griddle Full Plain 550×430 mm TSL-818A by SHREE DURGA STEELS',
    overview:
      'Sized for streamlined counters, the TSL-818A Full Plain Electric Griddle delivers 3.0 kW thermostatic heating (50–300°C) across a thick 8 mm 550 × 430 mm cooking plate mounted on a sturdy 25 kg stainless steel base.',
    applications: [
      'Pancakes, French toast, burgers, and omelettes in cafés and resorts',
      'Tawa chaat, pav bhaji, and tikki counters in food courts',
      'Compact cloud kitchen flat-top cooking stations',
    ],
    benefits: [
      '8 mm heavy cooking plate resists cool spots when loading chilled patties',
      'Precise 50–300°C thermostat maintains delicate or high-sear temperatures',
      'Wrap-around splash guard & front grease tray keep counters clean',
    ],
  },
  'tsl-822': {
    slug: 'commercial-electric-griddle-half-groove-half-plain-730x430-tsl-822',
    seoTitle: 'Electric Griddle Half Groove & Plain 730×430 (TSL-822) | SHREE DURGA STEELS',
    metaDescription:
      'Wide 4.4 kW Commercial Electric Griddle – Half Groove & Half Plain (TSL-822, 730×430 mm, 8 mm plate) for high-volume restaurants & hotels in India.',
    keywords: [
      'electric griddle 730x430 half groove half plain TSL-822',
      '4.4kW commercial grill hotplate India',
      'heavy duty hotel griddle machine',
      'stainless steel kitchen equipment supplier',
    ],
    imageAlt:
      'Wide Commercial Electric Griddle Half Groove & Half Plain 730×430 mm TSL-822 by SHREE DURGA STEELS',
    overview:
      'Built for busy grill lines, the wide TSL-822 Electric Griddle (730 × 430 mm, 4.4 kW, 34 kg) offers half ribbed groove and half smooth plain surface on an 8 mm steel plate with dual temperature controls.',
    applications: [
      'High-output burger, steak, kebab, and grilled sandwich restaurants',
      'Simultaneous grilling and flat-top sautéing during busy service hours',
      'Resort live breakfast and dinner grill stations',
    ],
    benefits: [
      'Wide 730 mm cooking deck supports two chefs working side-by-side',
      '4.4 kW dual-zone heating holds steady temperature under continuous batch loads',
      'Heavy stainless steel body with deep drainage drawer',
    ],
  },
  'tsl-wb1': {
    slug: 'commercial-stainless-steel-waffle-baker-tsl-wb1',
    seoTitle: 'Commercial Electric Waffle Baker (TSL-WB1, 1.2 kW) | SHREE DURGA STEELS',
    metaDescription:
      'Heavy-duty Commercial Electric Waffle Baker (TSL-WB1, 1.2 kW, 50–300°C) in stainless steel for cafés, dessert bars & hotel buffets across India.',
    keywords: [
      'commercial waffle baker TSL-WB1',
      'stainless steel belgian waffle maker India',
      'dessert cafe waffle machine 1.2kW',
      'hotel breakfast waffle equipment supplier',
    ],
    imageAlt:
      'Commercial Electric Waffle Baker TSL-WB1 in stainless steel by SHREE DURGA STEELS',
    overview:
      'Engineered for dessert parlours, Belgian waffle kiosks, and hotel breakfast bars, the TSL-WB1 Commercial Waffle Baker (1.2 kW, 50–300°C, 385 × 310 × 295 mm) features a rugged stainless steel housing and uniform heat plates for crisp, fluffy waffles.',
    applications: [
      'Belgian waffles and dessert sundae parlours',
      'Hotel weekend brunch and live breakfast buffet stations',
      'Specialty coffee shops and campus dessert cafés',
    ],
    benefits: [
      '50–300°C accurate thermostat and timer deliver consistent golden crust',
      'Stainless steel chassis with drip tray makes batter cleanup easy',
      'Plug-and-play 1.2 kW rating works on standard 220–240V commercial outlets',
    ],
  },
  'tsl-ms-01': {
    slug: 'commercial-stainless-steel-momo-steamer-tsl-ms-01',
    seoTitle: 'Stainless Steel Momo Steamer (28–36 cm, TSL-MS-01) | SHREE DURGA STEELS',
    metaDescription:
      'Food-grade stainless steel Commercial Momo Steamer (TSL-MS-01) in 28, 30, 32 & 36 cm sizes compatible with induction & gas stoves. Supplier in India.',
    keywords: [
      'commercial momo steamer stainless steel TSL-MS-01',
      'multi tier momo dumpling steamer India',
      'induction gas compatible steel steamer',
      'restaurant steaming equipment supplier',
    ],
    imageAlt:
      'Multi-size Stainless Steel Commercial Momo Steamer TSL-MS-01 by SHREE DURGA STEELS',
    overview:
      'Available in 28 cm, 30 cm, 32 cm, and 36 cm diameters, the TSL-MS-01 Commercial Momo Steamer is crafted from heavy food-grade stainless steel with an induction- and gas-compatible base for high-volume steaming of momos, dim sum, idlis, and modaks.',
    applications: [
      'Momos, dim sum, and baos in Pan-Asian restaurants, QSRs, and street kiosks',
      'Steaming dhokla, idli, and vegetable medleys in commercial kitchens',
      'Outdoor catering live dim sum & momo stations',
    ],
    benefits: [
      'Multi-tier perforated stainless steel trays circulate steam evenly',
      'Encapsulated bottom works efficiently on both commercial induction & gas stoves',
      'Four diameter options (28–36 cm) scale from kiosks to large restaurants',
    ],
  },
};

export function slugifyText(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

export function getProductSlug(product: Product): string {
  return PRODUCT_SEO_PROFILES[product.id]?.slug || slugifyText(`${product.name}-${product.id}`);
}

export function getProductPath(product: Product): string {
  return `/product/${getProductSlug(product)}`;
}

export function resolveProductByParam(
  param: string,
  products: Product[]
): Product | undefined {
  const clean = decodeURIComponent(param).replace(/\/+$/, '').trim();
  const byId = products.find((p) => p.id === clean);
  if (byId) return byId;

  const bySlug = products.find((p) => getProductSlug(p) === clean);
  if (bySlug) return bySlug;

  const lower = clean.toLowerCase();
  return products.find(
    (p) => p.id.toLowerCase() === lower || getProductSlug(p).toLowerCase() === lower
  );
}

export function getProductSeo(product: Product): ProductSeoProfile {
  const explicit = PRODUCT_SEO_PROFILES[product.id];
  if (explicit) return explicit;

  const subCat = product.subCategory || 'Stainless Steel Products';
  const modelText = product.modelNumber ? ` (${product.modelNumber})` : '';
  return {
    slug: getProductSlug(product),
    seoTitle: `${product.name}${modelText} Manufacturer India | SHREE DURGA STEELS`,
    metaDescription: `${product.name} in food-grade stainless steel by SHREE DURGA STEELS, Hathras, India. ${product.description}`.slice(
      0,
      158
    ),
    keywords: [
      product.name.toLowerCase(),
      `${product.name.toLowerCase()} manufacturer India`,
      `${subCat.toLowerCase()} supplier`,
      'stainless steel kitchen equipment India',
      'SHREE DURGA STEELS Hathras',
    ],
    imageAlt: `${product.name}${modelText} stainless steel ${subCat} manufactured by SHREE DURGA STEELS India`,
    overview:
      product.description ||
      `${product.name} is manufactured and supplied by SHREE DURGA STEELS in Hathras, Uttar Pradesh for commercial kitchens, hotels, restaurants, and wholesale trade buyers across India.`,
    applications: [
      'Commercial kitchens, hotels, and restaurants',
      'Catering services and wholesale kitchenware distribution',
    ],
    benefits: [
      'Precision stainless steel fabrication for heavy daily commercial use',
      'Available for bulk B2B supply across Uttar Pradesh, Delhi NCR & Pan-India',
    ],
  };
}
