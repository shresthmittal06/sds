export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bulletPoints?: string[];
}

export interface GuideArticle {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  categoryLabel: string;
  readTime: string;
  publishedDate: string;
  updatedDate: string;
  keywords: string[];
  summary: string;
  heroImage: string;
  heroImageAlt: string;
  sections: GuideSection[];
  relatedLinks: Array<{ label: string; path: string }>;
}

export const SEO_GUIDES: GuideArticle[] = [
  {
    slug: 'how-to-choose-commercial-kitchen-equipment',
    title: 'How to Choose the Right Commercial Kitchen Equipment in India',
    seoTitle: 'How to Choose Commercial Kitchen Equipment in India | SHREE DURGA STEELS',
    metaDescription:
      'Practical B2B buying guide on selecting stainless steel commercial kitchen equipment in India by power load, kitchen layout, durability & hygiene standards.',
    categoryLabel: 'Procurement Guide',
    readTime: '6 min read',
    publishedDate: '2026-11-18',
    updatedDate: '2026-12-20',
    keywords: [
      'how to choose commercial kitchen equipment',
      'commercial kitchen equipment manufacturer in India',
      'restaurant kitchen equipment buying guide',
      'commercial deep fryer griddle pizza oven India',
    ],
    summary:
      'Selecting equipment for a new restaurant, hotel, or cloud kitchen impacts daily food speed, electricity costs, and maintenance. Use this engineering checklist to evaluate power ratings, plate thickness, tank volumes, and stainless steel construction.',
    heroImage: '/images/category_commercial_kitchen_1794728249594.jpg',
    heroImageAlt:
      'Commercial stainless steel deep fryer, pizza oven, contact grill and griddle line by SHREE DURGA STEELS',
    sections: [
      {
        heading: '1. Match Equipment Capacity to Peak Service Cover Count',
        paragraphs: [
          'Undersized appliances bottleneck dinner rushes, while oversized machinery wastes electricity during mid-afternoon lulls. Before ordering, calculate your peak 60-minute ticket output for fried snacks, baked pizzas, or grilled sandwiches.',
          'For cafés and boutique kitchens, a Single Tank 6L Fryer (2.5 kW, model TSL-81) or Single Contact Grill (1.8 kW, model TSL-811) delivers rapid heat recovery without taking up counter space. High-volume QSR outlets and multi-cuisine restaurants should step up to Twin 6L+6L or 8L+8L fryers (models TSL-82A / TSL-89) so vegetarian and non-vegetarian items fry separately without flavour transfer.',
        ],
        bulletPoints: [
          'Small Cafés & Kiosks: 6L Single Tank Fryer (2.5 kW), 16×16 Stone Pizza Oven (TSL-1-ST), Single Contact Grill (TSL-811)',
          'Full-Service Restaurants: Double Tank 6L+6L / 8L+8L Fryers, Double Deck 16×16 or 20×20 Stone Pizza Ovens, 730×430 mm Electric Griddles',
          'Catering & Institutional Kitchens: 5.0 kW Commercial Induction Cookers rated up to 200 kg load (TSL-5000 / TSL-5000A)',
        ],
      },
      {
        heading: '2. Inspect Plate Thickness, Insulation & Structural Load Ratings',
        paragraphs: [
          'In commercial griddles and induction stoves, structural steel mass directly governs cooking consistency. Thin cooking surfaces suffer sudden temperature drops when chilled patties or batters hit the plate.',
          'Look for heavy 8 mm solid steel cooking plates on commercial griddles (like our TSL-818A, TSL-820, TSL-822, and TSL-828A units) paired with adjustable 50–300°C thermostats. Similarly, commercial induction stoves should specify structural load capacities—120 kg on 3.5 kW models and 200 kg on heavy-duty 5.0 kW units—to support giant stockpots and bhagonas safely.',
        ],
      },
      {
        heading: '3. Verify Electrical Compatibility (220–240V / 50 Hz Indian Supply)',
        paragraphs: [
          'Always verify voltage and kilowatt draw against your kitchen distribution board. All single-phase commercial tabletop appliances in our range operate cleanly on standard Indian 220–240V / 50 Hz supply, allowing straightforward installation in shopping malls, cloud kitchens, and basement hotels where LPG lines are restricted.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Commercial Kitchen Equipment Catalogue', path: '/products/commercial-kitchen-equipment' },
      { label: 'Heavy Duty Double Tank 6L+6L Fryer (TSL-82A)', path: '/product/heavy-duty-double-tank-6l-6l-fryer-tsl-82a' },
      { label: 'Double Deck Stone Pizza Oven 20×20 (TSL-55-2)', path: '/product/commercial-double-deck-stone-pizza-oven-20x20-tsl-55-2' },
      { label: 'Electric Griddle Full Plain 730×430 (TSL-820)', path: '/product/commercial-electric-griddle-full-plain-730x430-tsl-820' },
    ],
  },
  {
    slug: 'essential-stainless-steel-equipment-for-hotels',
    title: 'Essential Stainless Steel Equipment for Hotels & Hospitality Kitchens',
    seoTitle: 'Essential Stainless Steel Equipment for Hotels | SHREE DURGA STEELS',
    metaDescription:
      'Complete checklist of stainless steel hotel supplies, Gastronorm buffet pans, spice boxes & heavy-duty appliances supplied across Uttar Pradesh & India.',
    categoryLabel: 'Hospitality Checklist',
    readTime: '5 min read',
    publishedDate: '2026-11-20',
    updatedDate: '2026-12-20',
    keywords: [
      'essential stainless steel equipment for hotels',
      'hotel kitchen equipment wholesale supplier',
      'hotel supplies manufacturer India',
      'hotel kitchen equipment supplier in Agra Delhi NCR',
    ],
    summary:
      'From back-of-house Indian tandoor & curry prep lines to morning breakfast buffets and banquet chafing setups, hotels rely on standardised stainless steel systems that withstand daily sanitisation.',
    heroImage: '/images/about_manufacturing_craft_1794728250935.jpg',
    heroImageAlt:
      'Stainless steel hospitality equipment production at SHREE DURGA STEELS factory in Hathras, India',
    sections: [
      {
        heading: '1. Back-of-House Prep & Spice Organisation',
        paragraphs: [
          'Indian hotel and banquet kitchens move fast when spices, garnishes, and mise-en-place are modularised. Commercial Masal Danis (available in 4, 6, 8, 9, 12, and 16 removable steel compartments, plus Jumbo 5.4" deep boxes) allow curry and tandoor stations to keep dozens of spices dry, covered, and cleanly accessible.',
          'Pairing spice stations with quarter-size (GN 1/4) and sixth-size (GN 1/6) Gastronorm containers keeps chopped aromatics, marinades, and sauces chilled inside undercounter refrigerators.',
        ],
      },
      {
        heading: '2. Buffet Service, Chafing Dishes & Breakfast Counters',
        paragraphs: [
          'Every standard hotel buffet counter is built around European Gastronorm EN 631 footprints. Stocking full-size GN 1/1 pans (530 × 325 mm) alongside split GN 1/2 (325 × 265 mm) and GN 1/3 (325 × 176 mm) inserts with matching fitted stainless steel covers enables quick kitchen-to-buffet swap-outs without re-plating food.',
          'On the live breakfast line, commercial 4-slice and 6-slice stainless steel pop-up toasters (TSL-T4 & TSL-T6), waffle bakers (TSL-WB1), and 2.2 kW–4 kW electric salamanders deliver consistent morning rush service.',
        ],
      },
      {
        heading: '3. Sweets, Mithai & Beverage Hospitality Displays',
        paragraphs: [
          'Hotels hosting weddings and corporate banquets benefit from heavy-duty stainless steel Barfi Trays, Tray With Covers for hygienic overnight storage, Dyna Trays with integrated handles for banquet pass service, and luxury mirror-finish Golden Trays & 12-Khana Golden Glass Stands for VIP hospitality.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'GN Pans & Accessories Range', path: '/products/gn-pans' },
      { label: 'Commercial Masal Dani (4–16 Boxes)', path: '/product/stainless-steel-masal-dani-commercial-4-to-16-boxes' },
      { label: '6 Slice Pop-Up Toaster (TSL-T6)', path: '/product/commercial-6-slice-popup-toaster-tsl-t6' },
      { label: 'Request Bulk Hotel Quotation', path: '/quote' },
    ],
  },
  {
    slug: 'types-of-gn-pans-and-applications',
    title: 'Different Types of GN Pans (Gastronorm Sizes & Depths) and Their Applications',
    seoTitle: 'Types of GN Pans, Sizes & Depths Guide | SHREE DURGA STEELS India',
    metaDescription:
      'Complete Gastronorm (GN) pan size & depth chart from GN 2/1 to GN 1/9 and 65–200 mm depths, plus matching lids & ice cream pans for commercial kitchens.',
    categoryLabel: 'Technical Reference',
    readTime: '6 min read',
    publishedDate: '2026-11-22',
    updatedDate: '2026-12-20',
    keywords: [
      'types of GN pans and their applications',
      'GN pan sizes chart mm',
      'GN pan manufacturer in India',
      'gastronorm pan 1/1 1/2 1/3 1/4 1/6 1/9',
    ],
    summary:
      'Understanding Gastronorm (GN) fractional sizing ensures your food pans drop cleanly into bain-maries, combi ovens, saladette chillers, and chafing frames without gaps or wasted space.',
    heroImage: '/images/category_gn_pans_1794728248987.jpg',
    heroImageAlt:
      'Standardized stainless steel GN pans in nested sizes and matching lids by SHREE DURGA STEELS',
    sections: [
      {
        heading: 'How the Modular Gastronorm Grid Works',
        paragraphs: [
          'The Gastronorm standard starts with the full-size GN 1/1 module measuring 530 × 325 mm. Every fractional GN size divides this exact footprint cleanly so different dishes mix and match inside a single steam-table or cold-well cutout:',
        ],
        bulletPoints: [
          'GN 2/1 (650 × 530 mm, 19L–62L): Double the size of a 1/1 pan—built for industrial banquet ovens, central kitchen marination, and institutional holding.',
          'GN 1/1 (530 × 325 mm, 9.5L–28L): Standard full chafing dish and combi-oven pan for main courses, biryanis, gravies, and roasts.',
          'GN 1/2 (325 × 265 mm, 4L–12L): Half-size module—two 1/2 pans sit side-by-side inside one 1/1 well for dual dish service.',
          'GN 1/3 (325 × 176 mm, 2.4L–7.5L): Three-across modular well pan ideal for pizza make-lines, curries, and dals.',
          'GN 1/4 (265 × 162 mm, 1.7L–5.2L): Four-across quarter pan widely used for chopped mise-en-place and chilled dressings.',
          'GN 1/6 (176 × 162 mm, 1L–3.2L) & GN 1/9 (176 × 108 mm, 0.5L–1L): Multi-compartment topping wells for chaat counters, chutneys, bar garnishes, and spices.',
        ],
      },
      {
        heading: 'Choosing the Right Depth: 65 mm, 100 mm, 150 mm or 200 mm',
        paragraphs: [
          'Shallow 65 mm pans excel at baking, roasting, delicate fish/paneer plating, and buffet display where rapid turnover keeps food looking fresh. Mid-depth 100 mm pans are the everyday all-rounder for curries, pasta, and refrigerated prep. Deep 150 mm and 200 mm pans maximise volume for soups, gravies, boiling stocks, and ice cream tubs.',
        ],
      },
      {
        heading: 'Specialised Ice Cream Pans & Fitted GN Lids',
        paragraphs: [
          'Commercial parlours require narrow, deep tubs engineered specifically for dipping cabinets. Our stainless steel Ice Cream Pans With Lids (210 × 200 × 150 mm / 2.4 L and 210 × 200 × 200 mm / 3.2 L) resist metal scooping wear while transferring cold uniformly. Pair all standard GN pans with precision-fitted Stainless Steel GN Covers featuring recessed stackable handles.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Browse All GN Pans & Covers', path: '/products/gn-pans' },
      { label: 'GN Pan 1/1 (530 × 325 mm)', path: '/product/stainless-steel-gn-pan-1-1-gastronorm-container' },
      { label: 'GN Pan 1/2 (325 × 265 mm)', path: '/product/stainless-steel-gn-pan-1-2-gastronorm-container' },
      { label: 'Ice Cream Pan With Lid (210×200×150)', path: '/product/stainless-steel-ice-cream-pan-with-lid-210x200x150' },
    ],
  },
  {
    slug: 'benefits-of-stainless-steel-equipment-in-commercial-kitchens',
    title: 'Benefits of Stainless Steel Equipment in Commercial Kitchens',
    seoTitle: 'Benefits of Stainless Steel in Commercial Kitchens | SHREE DURGA STEELS',
    metaDescription:
      'Discover why food-grade stainless steel trays, GN pans & kitchen machines outperform plastic or aluminium in Indian commercial kitchens for hygiene, heat & ROI.',
    categoryLabel: 'Materials & Quality',
    readTime: '4 min read',
    publishedDate: '2026-11-25',
    updatedDate: '2026-12-20',
    keywords: [
      'benefits of stainless steel equipment in commercial kitchens',
      'food grade stainless steel kitchenware India',
      'stainless steel vs aluminium commercial trays',
      'stainless steel product manufacturer Uttar Pradesh',
    ],
    summary:
      'Commercial kitchens subject cookware, storage containers, and equipment to high heat, acidic spices, constant scrubbing, and heavy loads. Food-grade stainless steel delivers the lowest lifetime cost and highest hygiene standard.',
    heroImage: '/images/category_kitchenware_utility_1794728249070.jpg',
    heroImageAlt:
      'Food-grade stainless steel mixing bowls, spice boxes and sweet shop trays by SHREE DURGA STEELS',
    sections: [
      {
        heading: '1. Zero Chemical Reactivity with Indian Spices, Dairy & Syrups',
        paragraphs: [
          'Indian cuisine relies heavily on acidic tomatoes, tamarind, lemon juice, fermented batters, warm milk syrups, and rich spices like turmeric. Unlike reactive aluminium or porous plastic tubs, non-porous stainless steel never leaches metallic taste, resists stubborn spice staining, and preserves natural flavour and shelf life.',
        ],
      },
      {
        heading: '2. Seamless Sanitation & FSSAI Hygiene Compliance',
        paragraphs: [
          'Microscopic scratches on plastic containers trap bacteria and odours over time. Smooth mirror and satin stainless steel finishes—especially deep-drawn jointless vessels like our Mithai Tray Without Joint and Gastronorm pans—wipe and sterilise clean in commercial dishwashers or high-temperature hot water washes.',
        ],
      },
      {
        heading: '3. Superior Structural Strength & Multi-Year Lifecycle ROI',
        paragraphs: [
          'Plastic tubs crack in deep freezers and warp near fryers; soft metals dent on the first drop. Heavy-gauge stainless steel trays, commercial masal danis, dust lifters, and machine housings retain dimensional stability for years, dramatically lowering annual replacement expenditure for hotels, caterers, and halwais.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Kitchenware & Sweet Shop Trays', path: '/products/kitchenware-home-utility' },
      { label: 'Seamless Mithai Tray Without Joint', path: '/product/stainless-steel-mithai-tray-without-joint-seamless' },
      { label: 'About Our Manufacturing Facility', path: '/about' },
    ],
  },
  {
    slug: 'complete-guide-to-restaurant-kitchen-equipment',
    title: 'Complete Guide to Restaurant & Catering Kitchen Equipment Setup',
    seoTitle: 'Complete Guide to Restaurant Kitchen Equipment Setup | SHREE DURGA STEELS',
    metaDescription:
      'Step-by-step planning guide covering hot-line appliances, cold prep GN pans, halwai trays & bulk procurement from a direct manufacturer in Hathras, India.',
    categoryLabel: 'Kitchen Setup Guide',
    readTime: '6 min read',
    publishedDate: '2026-12-01',
    updatedDate: '2026-12-20',
    keywords: [
      'complete guide to restaurant kitchen equipment',
      'restaurant equipment manufacturers in India',
      'catering equipment wholesale supplier',
      'commercial kitchen equipment Uttar Pradesh Delhi NCR',
    ],
    summary:
      'Setting up a profitable restaurant, sweet house, or outdoor catering kitchen requires balancing five operational zones: storage, cold prep, hot cooking, pass finishing, and buffet service.',
    heroImage: '/images/hero_stainless_manufacturing_1794728248058.jpg',
    heroImageAlt:
      'Commercial restaurant kitchen setup and stainless steel equipment by SHREE DURGA STEELS',
    sections: [
      {
        heading: 'Zone 1: Prep & Spice Workflow',
        paragraphs: [
          'Equip prep tables with modular GN 1/4, GN 1/6, and GN 1/9 pans with lids for fast mise-en-place, heavy-duty Commercial or Jumbo Masal Danis for dry spices, and Stainless Steel Barfi/Rasgulla/Samosa trays for halwai & snack staging.',
        ],
      },
      {
        heading: 'Zone 2: Hot Line Cooking & Baking',
        paragraphs: [
          'Anchor your fry station with thermostatic Single or Double Tank Electric Fryers (6L or 8L), your grill station with 8 mm heavy-plate Electric Griddles and Cast-Iron Contact Grills, your Asian/bulk pot line with 3.5 kW or 5.0 kW Commercial Induction Cookers, and your baking station with single or double-deck Stone Pizza Ovens.',
        ],
      },
      {
        heading: 'Zone 3: Finishing Pass & Buffet Presentation',
        paragraphs: [
          'Mount a 2 kW to 4 kW Electric Salamander above the chef pass for fast gratinating and cheese melting. On the service side, standardise chafing counters on GN 1/1, 1/2, and 2/1 pans with recessed-handle lids, paired with 4/6-slice commercial toasters, waffle bakers, and momo steamers where menu items demand.',
        ],
      },
      {
        heading: 'Direct Factory Sourcing from Hathras, Uttar Pradesh',
        paragraphs: [
          'Partnering directly with SHREE DURGA STEELS eliminates multi-tier distributor markups and guarantees reliable wholesale availability across Hathras, Agra, Aligarh, Mathura, Delhi NCR, and Pan-India transport networks.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Browse Complete Product Catalogue', path: '/products' },
      { label: 'Request Bulk B2B Quotation', path: '/quote' },
      { label: 'Commercial Induction Cooker 5 kW (TSL-5000)', path: '/product/commercial-induction-cooker-5kw-heavy-duty-tsl-5000' },
      { label: 'Electric Salamander 4 kW (TSL-937)', path: '/product/heavy-duty-electric-salamander-4kw-tsl-937' },
    ],
  },
  {
    slug: 'types-of-stainless-steel-trays-and-applications',
    title: 'Types of Stainless Steel Trays and Their Applications in Sweet Shops, Hotels & Catering',
    seoTitle: 'Types of Stainless Steel Trays & Applications | SHREE DURGA STEELS India',
    metaDescription:
      'Compare stainless steel Barfi Trays, Rasgulla Trays, Trays With Cover, Seamless Mithai Trays, Dyna Trays, Samosa Trays & Golden Trays for halwais and hotels.',
    categoryLabel: 'Tray Selection Guide',
    readTime: '5 min read',
    publishedDate: '2026-12-20',
    updatedDate: '2026-12-20',
    keywords: [
      'types of stainless steel trays and their applications',
      'stainless steel barfi tray vs rasgulla tray',
      'sweet shop mithai display tray India',
      'hotel stainless steel serving tray wholesale',
    ],
    summary:
      'Different sweets, savoury snacks, and hotel buffet dishes call for distinct tray depths, rim profiles, and seam construction. Compare every commercial tray family manufactured by SHREE DURGA STEELS.',
    heroImage: '/images/category_kitchenware_utility_1794728249070.jpg',
    heroImageAlt:
      'Commercial stainless steel Barfi, Rasgulla, Mithai and Serving Trays manufactured by SHREE DURGA STEELS',
    sections: [
      {
        heading: '1. Shallow & Multi-Depth Mithai Setting Trays (Barfi, Sandesh & Mini Ladoo Trays)',
        paragraphs: [
          'For setting fudge, kaju katli, milk cake, and barfi blocks cleanly, flat-base Barfi Trays (NO. 1 to NO. 9 across 0.4", 0.6", 1", and 1.2" heights) deliver sharp square cuts and mirror-polish presentation. Sandesh Trays (including Sandesh Tray Without Bidding for rapid edge-free sanitisation) and Mini Ladoo Trays organise delicate milk sweets and ladoos across display shelves.',
        ],
      },
      {
        heading: '2. Deep Syrup & Jointless Halwai Trays (Rasgulla, Lasagna & Mithai Without Joint)',
        paragraphs: [
          'Syrup-soaked sweets like rasgulla, gulab jamun, and rabri require 2.4" to 3" wall heights found in our Rasgulla Tray (NO. 1–6) and Lasagna Tray (MDS Rasgulla). For ghee-laden sweets or liquids where weld-seam leakage is unacceptable, deep-drawn Seamless Mithai Trays Without Joint guarantee 100% leak-proof corners.',
        ],
      },
      {
        heading: '3. Covered Transit, High-Volume & Luxury Hospitality Trays',
        paragraphs: [
          'Use 2"-deep Stainless Steel Trays With Cover (NO. 1–9) for hygienic overnight storage and dust-free catering delivery. High-output counters and hotel prep kitchens rely on heavy Taper Trays (up to 18" × 30") and Jumbo Trays (up to 19.4" × 29.4", 2.98 kg), while Samosa Trays (1" height), Dyna Trays With Handles, and Mirror-Finish Golden Trays cover snack service, banquet passing, and premium gift assortments.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Stainless Steel Kitchenware & Trays Catalogue', path: '/products/kitchenware-home-utility' },
      { label: 'Barfi Tray (NO. 1 – NO. 9)', path: '/product/stainless-steel-barfi-tray-mithai-display-tray' },
      { label: 'Seamless Mithai Tray Without Joint', path: '/product/stainless-steel-mithai-tray-without-joint-seamless' },
      { label: 'Mirror-Finish Golden Tray', path: '/product/golden-stainless-steel-tray-customized-presentation' },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  const clean = slug.replace(/\/+$/, '').trim().toLowerCase();
  return SEO_GUIDES.find((g) => g.slug.toLowerCase() === clean);
}
