export interface ProductSpotlightItem {
  id: string;
  productId: string;
  brand: 'SHREE DURGA STEELS' | 'THE SILVER LINING';
  title: string;
  subtitle: string;
  badgeText: string;
  howItIsUsed: string;
  whereItIsUsed: string;
  foodPrepared: string[];
  /** Focal region on the kitchen backdrop photo (CSS object-position & scale when focused) */
  cameraFocus: {
    scale: number;
    originX: number;
    originY: number;
  };
  /** Position of subtle interactive hotspot pin on desktop scene */
  hotspot: {
    xPct: number;
    yPct: number;
  };
  /** Companion products frequently paired with this unit */
  pairedIds?: string[];
}

export interface KitchenStation {
  id: string;
  number: string;
  shortLabel: string;
  navTitle: string;
  sectionTitle: string;
  educationalHeading: string;
  educationalSummary: string;
  educationalPoints: string[];
  sceneImage: string;
  sceneAlt: string;
  /** Atmosphere backdrop tint inspired by continuous scroll color choreography */
  atmosphereBg: string;
  /** Subtle ambient glow accent (champagne / warm amber / slate / ice blue) */
  accentColor: string;
  chefActionCaption: string;
  spotlights: ProductSpotlightItem[];
}

export const KITCHEN_EXPERIENCE_STATIONS: KitchenStation[] = [
  {
    id: 'prep',
    number: '01',
    shortLabel: 'Prep',
    navTitle: 'Preparation',
    sectionTitle: 'Food Preparation',
    educationalHeading: 'GN PANS — ORGANISATION MEETS EFFICIENCY',
    educationalSummary:
      'Every organised service begins at the stainless steel prep pass. Preparation trays and standardised Gastronorm pans keep mise en place sorted, hygienic, and immediately transferable to the hot line.',
    educationalPoints: [
      'Organised food preparation across dedicated vegetable, herb, and marinade pans',
      'Easy ingredient access during high-volume banquet and restaurant prep',
      'Seamless workflow moving prepped ingredients directly from table to cooking line',
      'Standardised modular footprints compatible with professional kitchen counters & racks',
    ],
    sceneImage: '/images/kitchen-experience/scene-01-prep.jpg',
    sceneAlt:
      'Chef working at a stainless steel preparation island organising chopped vegetables into rectangular stainless steel trays and GN pans inside The Grand Kitchen',
    atmosphereBg: '#F6F5F2',
    accentColor: '#C9A87C',
    chefActionCaption:
      'Chef portions fresh bell peppers, herbs, and sliced vegetables across modular stainless steel GN pans and Barfi prep trays.',
    spotlights: [
      {
        id: 'prep-barfi-tray',
        productId: 'kw-barfi-tray',
        brand: 'SHREE DURGA STEELS',
        title: 'Barfi Tray (SS Preparation & Mithai Trays)',
        subtitle: 'NO. 1 – NO. 9 · Four Height Profiles (0.4" to 1.2")',
        badgeText: 'Preparation & Transfer',
        howItIsUsed:
          'Used on stainless workstations for chopping, collecting julienned vegetables, holding marinated paneer or proteins, and transferring prepped batches smoothly to cooking stations.',
        whereItIsUsed:
          'Five-star hotel prep kitchens, sweet workshops, banquet commissaries, and catering production lines.',
        foodPrepared: [
          'Chopped Bell Peppers & Herbs',
          'Marinated Mise en Place',
          'Cut Vegetables & Garnishes',
          'Transferred Prep Batches',
        ],
        cameraFocus: { scale: 1.15, originX: 36, originY: 72 },
        hotspot: { xPct: 36, yPct: 72 },
        pairedIds: ['gn-pan-1-1', 'kw-jumbo-tray'],
      },
      {
        id: 'prep-gn-pan-1-1',
        productId: 'gn-pan-1-1',
        brand: 'SHREE DURGA STEELS',
        title: 'GN Pan 1/1 (Gastronorm Pan)',
        subtitle: 'GN-1/1 · 530 × 325 mm · 65 / 100 / 150 / 200 MM Depths',
        badgeText: 'Modular Kitchen Standard',
        howItIsUsed:
          'Standardised stainless steel pan engineered to sit flush inside prep tables, chilled undercounters, and bain-marie wells—keeping chopped vegetables, sauces, and marinades cleanly separated.',
        whereItIsUsed:
          'Hotels, restaurants, commercial central kitchens, salad bars, and institutional catering setups.',
        foodPrepared: [
          'Diced Salad Greens',
          'Prepped Curry Bases & Sauces',
          'Marinated Kitchen Stock',
          'Chilled Line Ingredients',
        ],
        cameraFocus: { scale: 1.24, originX: 45, originY: 75 },
        hotspot: { xPct: 45, yPct: 76 },
        pairedIds: ['gn-lid-1-1', 'gn-pan-1-2'],
      },
      {
        id: 'prep-gn-pan-1-2',
        productId: 'gn-pan-1-2',
        brand: 'SHREE DURGA STEELS',
        title: 'GN Pan 1/2 (Half Gastronorm Pan)',
        subtitle: 'GN-1/2 · 325 × 265 mm · 65 / 100 / 150 / 200 MM Depths',
        badgeText: 'Compact Mise en Place',
        howItIsUsed:
          'Two GN 1/2 pans fit side-by-side inside a single 1/1 counter opening, allowing chefs to double ingredient variety in tight line stations for dressings, herbs, and garnishes.',
        whereItIsUsed:
          'Restaurant pass lines, cloud kitchens, café prep counters, and live buffet workstations.',
        foodPrepared: [
          'Sliced Cucumbers & Carrots',
          'Fresh Coriander & Garnish',
          'House Marinades & Dressings',
          'Pre-Portioned Toppings',
        ],
        cameraFocus: { scale: 1.28, originX: 55, originY: 66 },
        hotspot: { xPct: 57, yPct: 65 },
        pairedIds: ['gn-pan-1-3', 'gn-pan-1-4'],
      },
    ],
  },
  {
    id: 'storage',
    number: '02',
    shortLabel: 'Storage',
    navTitle: 'Storage',
    sectionTitle: 'Professional Food Storage',
    educationalHeading: 'AN ORGANISED KITCHEN IS AN EFFICIENT KITCHEN.',
    educationalSummary:
      'Consistent spice organisation, stackable covered GN pans, and hygienic stainless covered trays minimise unnecessary movement and keep dry, wet, and marinated stock protected.',
    educationalPoints: [
      'Reduces unnecessary chef movement by keeping core spices right at the cooking pass',
      'Protects pre-prepped trays hygienically with fitted stainless steel covers',
      'Separates cheeses, sauces, marinades, and bulk prep cleanly on steel shelving',
      'Built from heavy-gauge stainless steel for daily washing and sanitisation',
    ],
    sceneImage: '/images/kitchen-experience/scene-02-storage.jpg',
    sceneAlt:
      'Chef inspecting stainless steel food storage shelves lined with covered GN pans, stainless Tray With Cover units, Jumbo Trays, and an open stainless Masala Box filled with spices',
    atmosphereBg: '#F1EFEA',
    accentColor: '#B5895A',
    chefActionCaption:
      'Chef lifts spices from the stainless Masal Dani beside neatly stacked GN pan lids and hygienic covered storage trays.',
    spotlights: [
      {
        id: 'storage-masal-dani',
        productId: 'kw-masal-dani-commercial',
        brand: 'SHREE DURGA STEELS',
        title: 'Masal Dani (Commercial Spice Box)',
        subtitle: '4 – 16 Removable Compartments · 8" × 8" × 4" to 16" × 16" × 4"',
        badgeText: 'Active Spice Station',
        howItIsUsed:
          'Positioned right beside the chef during service, keeping turmeric, cumin, cardamom, and whole or ground spices organised inside individual steel cups under one protective cover.',
        whereItIsUsed:
          'Indian hotel kitchens, tandoor & curry lines, commercial caterers, and cloud kitchens.',
        foodPrepared: [
          'Whole & Ground Indian Spices',
          'Finishing Herbs & Seasonings',
          'Tadka Temperings',
          'Masala Blends',
        ],
        cameraFocus: { scale: 1.24, originX: 35, originY: 74 },
        hotspot: { xPct: 35, yPct: 75 },
        pairedIds: ['kw-masal-dani-domestic', 'gn-lid-1-1'],
      },
      {
        id: 'storage-gn-lids',
        productId: 'gn-lid-1-1',
        brand: 'SHREE DURGA STEELS',
        title: 'Stainless GN Pans & Matching Lids',
        subtitle: 'GN-LID-1/1 · 530 × 325 mm (Full Modular Lid Range)',
        badgeText: 'Covered Hygiene',
        howItIsUsed:
          'Matching precision-pressed lids seal Gastronorm pans on storage racks and refrigerated counters, keeping sauces, shredded cheese, and marinated ingredients dust-free and stackable.',
        whereItIsUsed:
          'Walk-in chillers, dry storage racks, hotel commissaries, and cold prep stations.',
        foodPrepared: [
          'Grated Cheese & Dairy',
          'Marinated Proteins & Paneer',
          'Prepared Mother Sauces',
          'Overnight Stock Prep',
        ],
        cameraFocus: { scale: 1.22, originX: 43, originY: 80 },
        hotspot: { xPct: 42, yPct: 82 },
        pairedIds: ['gn-pan-1-1', 'gn-pan-1-3'],
      },
      {
        id: 'storage-tray-cover',
        productId: 'kw-tray-with-cover',
        brand: 'SHREE DURGA STEELS',
        title: 'Tray With Cover & Jumbo Trays',
        subtitle: 'NO. 1 – 3, NO. 7 – 9 · Deep 2" Hygienic Storage',
        badgeText: 'Protected Batch Storage',
        howItIsUsed:
          'Tray With Cover seals large batches cleanly between prep and dispatch, while Jumbo Trays (NO. 13 – NO. 15) handle bulk volume movement across banquet kitchens.',
        whereItIsUsed:
          'Banquet halls, flight catering units, sweet manufactories, and central prep hubs.',
        foodPrepared: [
          'Bulk Dough & Rested Batters',
          'Pre-Cooked Parboiled Rice',
          'Banquet Snack Batches',
          'Pre-Plated Desserts',
        ],
        cameraFocus: { scale: 1.18, originX: 54, originY: 68 },
        hotspot: { xPct: 54, yPct: 68 },
        pairedIds: ['kw-jumbo-tray', 'kw-barfi-tray'],
      },
    ],
  },
  {
    id: 'cooking',
    number: '03',
    shortLabel: 'Cooking',
    navTitle: 'Cooking',
    sectionTitle: 'The Cooking Station',
    educationalHeading: 'PRECISION COOKING. BUILT FOR HIGH-ENERGY SERVICE.',
    educationalSummary:
      'At the heart of The Grand Kitchen, Silver Lining commercial inductions and stainless steel 8-litre fryers deliver rapid thermal response, high load stability, and safe repeatability.',
    educationalPoints: [
      'Flat Induction (TSL-3500) delivers steady simmer-to-sear power for gravies and sauces',
      'Concave Wok Induction (TSL-3500A) concentrates heat cleanly for high-flame-style tossing',
      'Single Tank 8L Fryer (TSL-88) brings 2.8 kW recovery & auto cut-off safety to busy fry stations',
      'Modular stainless construction wipes clean immediately between meal periods',
    ],
    sceneImage: '/images/kitchen-experience/scene-03-cooking.jpg',
    sceneAlt:
      'Chef actively cooking at the main stainless steel hot-line island with a commercial Wok Induction tossing Hakka noodles, a Flat Induction simmering curry, and an 8-litre stainless deep fryer draining crispy fries',
    atmosphereBg: '#EAE6DF',
    accentColor: '#C57B45',
    chefActionCaption:
      'Chef tosses stir-fried vegetables & noodles on the 3.5 kW Wok Induction beside simmering curry on Flat Induction and crisp fries from the 8L Fryer.',
    spotlights: [
      {
        id: 'cooking-flat-induction',
        productId: 'tsl-3500',
        brand: 'THE SILVER LINING',
        title: 'Flat Induction — Induction Cooker 3.5 kW',
        subtitle: 'Model TSL-3500 · 3.5 kW · Load Capacity Up to 120 kg · 355 × 435 × 145 mm',
        badgeText: 'Precision Cooking',
        howItIsUsed:
          'Powers heavy commercial stockpots and saucepans for rich Indian gravies, slow-reduced sauces, curries, boiled noodles, and sautéed vegetables with instant digital power & temperature steps.',
        whereItIsUsed:
          'Five-star hotel hot kitchens, cloud kitchens, QSR outlets, and indoor banquet lines without open gas flame.',
        foodPrepared: [
          'Signature Indian Gravies & Curries',
          'Reduced Reduction Sauces',
          'Sautéed Line Vegetables',
          'Batch Pasta & Noodle Boiling',
        ],
        cameraFocus: { scale: 1.24, originX: 53, originY: 66 },
        hotspot: { xPct: 53, yPct: 66 },
        pairedIds: ['tsl-5000', 'kw-masal-dani-commercial'],
      },
      {
        id: 'cooking-wok-induction',
        productId: 'tsl-3500a',
        brand: 'THE SILVER LINING',
        title: 'Wok Induction — 3.5 kW Concave Wok Unit',
        subtitle: 'Model TSL-3500A · 3.5 kW · Recessed Wok Bowl · 355 × 435 × 145 mm',
        badgeText: 'Built For High-Energy Wok Cooking',
        howItIsUsed:
          'Its curved concave ceramic well cradles round-bottom commercial woks cleanly, transferring intense 3.5 kW electromagnetic heat directly into stir-fries, fried rice, and Hakka noodles.',
        whereItIsUsed:
          'Pan-Asian specialty restaurants, hotel live wok counters, food courts, and Indo-Chinese cloud kitchens.',
        foodPrepared: [
          'Wok-Tossed Hakka Noodles',
          'Smoky Burnt-Garlic Fried Rice',
          'Crispy Stir-Fried Vegetables',
          'Saucy Chilli & Manchurian Batches',
        ],
        cameraFocus: { scale: 1.24, originX: 41, originY: 72 },
        hotspot: { xPct: 41, yPct: 74 },
        pairedIds: ['tsl-5000a', 'gn-pan-1-3'],
      },
      {
        id: 'cooking-fryer-8l',
        productId: 'tsl-88',
        brand: 'THE SILVER LINING',
        title: 'Commercial Deep Fryer — 8 Litre',
        subtitle: 'Model TSL-88 · 8L Single Tank · 2.8 kW · 60–240°C with Auto Cut-Off',
        badgeText: 'Consistent Frying',
        howItIsUsed:
          'Equipped with a removable wire frying basket, resting drain hook, and overheat auto cut-off protection so chefs safely lower potatoes or snacks and lift out crisp, evenly browned batches onto SS trays.',
        whereItIsUsed:
          'Burger cafés, QSR fry lines, pub kitchens, hotel room-service counters, and snack stations.',
        foodPrepared: [
          'Crisp Golden French Fries',
          'Seasoned Potato Wedges',
          'Crispy Burger Patties',
          'Fritters & Fried Appetisers',
        ],
        cameraFocus: { scale: 1.26, originX: 62, originY: 56 },
        hotspot: { xPct: 62, yPct: 56 },
        pairedIds: ['tsl-89', 'kw-barfi-tray'],
      },
    ],
  },
  {
    id: 'grilling',
    number: '04',
    shortLabel: 'Grilling',
    navTitle: 'Grilling',
    sectionTitle: 'Grilling Station',
    educationalHeading: 'THE PERFECT SURFACE FOR PROFESSIONAL GRILLING.',
    educationalSummary:
      'From crisp grooved panini press lines on cast-iron contact plates to high-throughput searing on an 8 mm thick commercial griddle, every rush order leaves the pass with consistent char and texture.',
    educationalPoints: [
      'Single Contact Grill (TSL-811) saves counter space while delivering crisp panini marks',
      'Double Contact Grill (TSL-813) doubles side-by-side capacity during peak service',
      'Commercial Griddle (TSL-820) combines a 730 × 430 mm steel plate with adjustable thermostat',
      'Heavy stainless steel housing and cast-iron plates engineered for continuous commercial operation',
    ],
    sceneImage: '/images/kitchen-experience/scene-04-grilling.jpg',
    sceneAlt:
      'Chef working at the stainless steel grilling station turning seared patties on a wide commercial griddle next to single and double grooved contact panini grills',
    atmosphereBg: '#E6E1D9',
    accentColor: '#A86239',
    chefActionCaption:
      'Chef turns sizzling patties on the 730 × 430 mm Steel Griddle while crisp grilled paninis finish inside the cast-iron Contact Grills.',
    spotlights: [
      {
        id: 'grill-single',
        productId: 'tsl-811',
        brand: 'THE SILVER LINING',
        title: 'Single Contact Grill',
        subtitle: 'Model TSL-811 · 310 × 362 × 220 mm · Cast Iron Combination Plates',
        badgeText: 'Compact Café Grill',
        howItIsUsed:
          'Chefs place filled sandwiches, paninis, or marinated vegetables on the heated cast-iron surface and lower the counter-balanced top plate to toast both sides simultaneously with crisp sear lines.',
        whereItIsUsed:
          'Specialty coffee shops, boutique bistros, hotel breakfast bars, and deli sandwich counters.',
        foodPrepared: [
          'Pressed Artisanal Panini',
          'Toasted Sub Rolls',
          'Club Grilled Sandwiches',
          'Char-Marked Courgettes & Paneer',
        ],
        cameraFocus: { scale: 1.24, originX: 58, originY: 72 },
        hotspot: { xPct: 58, yPct: 72 },
        pairedIds: ['tsl-811-e'],
      },
      {
        id: 'grill-double',
        productId: 'tsl-813',
        brand: 'THE SILVER LINING',
        title: 'Double Contact Grill',
        subtitle: 'Model TSL-813 · 580 × 400 × 210 mm · Cast Iron Combination Plates',
        badgeText: 'High-Throughput Press',
        howItIsUsed:
          'Built for rush hours where multiple paninis, toasted burger buns, and hot subs must be pressed together—delivering twice the deck area within a sturdy stainless steel frame.',
        whereItIsUsed:
          'High-volume QSR chains, busy hotel cafés, university food halls, and catering kiosks.',
        foodPrepared: [
          'Multi-Batch Grilled Sandwiches',
          'Buttered Burger Buns',
          'Loaded Café Melts & Subs',
          'Pressed Wraps & Quesadillas',
        ],
        cameraFocus: { scale: 1.22, originX: 78, originY: 74 },
        hotspot: { xPct: 78, yPct: 75 },
        pairedIds: ['tsl-813-e'],
      },
      {
        id: 'grill-griddle',
        productId: 'tsl-820',
        brand: 'THE SILVER LINING',
        title: 'Commercial Griddle — 730 × 430 mm Plate',
        subtitle: 'Model TSL-820 · 4.4 kW · 8 mm Thick Steel Plate · 730 × 470 × 240 mm',
        badgeText: 'The Perfect Surface',
        howItIsUsed:
          'With its expansive 8 mm thick steel plate and responsive thermostat, chefs sear juicy patties, caramelise onions, crisp up breakfast eggs, and butter-toast burger buns cleanly on one broad surface.',
        whereItIsUsed:
          'All-day dining hotels, burger houses, gourmet breakfast stations, and live teppanyaki passes.',
        foodPrepared: [
          'Smashed & Gourmet Burger Patties',
          'Toasted Brioche Burger Buns',
          'Griddled Breakfast Eggs & Hash',
          'Seared Vegetables & Onions',
        ],
        cameraFocus: { scale: 1.22, originX: 34, originY: 72 },
        hotspot: { xPct: 34, yPct: 72 },
        pairedIds: ['tsl-828a', 'tsl-822'],
      },
    ],
  },
  {
    id: 'baking',
    number: '05',
    shortLabel: 'Baking',
    navTitle: 'Baking & Pizza',
    sectionTitle: 'Baking & Speciality Food Prep',
    educationalHeading: 'FROM GOLDEN BATTER TO STONE-BAKED PERFECTION.',
    educationalSummary:
      'Step into the bakery and finishing pass where precision 50–350°C stone deck ovens, cast-mould waffle bakers, and overhead electric salamanders give breads, waffles, and gratins their signature finish.',
    educationalPoints: [
      'Waffle Baker (TSL-WB1) reaches 50–300°C with crisp uniform browning across deep Belgian pockets',
      'Stone Pizza Oven (TSL-46) pairs a 16 × 24 inch hearth with 50–350°C baking temperature',
      'Electric Salamander (TSL-936) concentrates overhead heat to melt cheese and finish garlic bread',
      'Durable stainless steel exteriors stay aligned with every piece on The Grand Kitchen pass',
    ],
    sceneImage: '/images/kitchen-experience/scene-05-baking.jpg',
    sceneAlt:
      'Chef at the bakery and pizza station sliding a fresh pizza into a stainless steel Stone Pizza Oven beside an open Waffle Baker with golden waffles and an Electric Salamander finishing garlic bread',
    atmosphereBg: '#ECE5D8',
    accentColor: '#C59A5B',
    chefActionCaption:
      'Chef launches an artisan pizza into the 50–350°C Stone Pizza Oven beside freshly baked Belgian waffles and cheese-finished garlic bread.',
    spotlights: [
      {
        id: 'baking-waffle',
        productId: 'tsl-wb1',
        brand: 'THE SILVER LINING',
        title: 'Waffle Baker',
        subtitle: 'Model TSL-WB1 · 1.2 kW · 50–300°C · 385 × 310 × 295 mm',
        badgeText: 'From Batter to Waffle',
        howItIsUsed:
          'Chefs pour whisked batter onto the heated plates, close the insulated handle, bake evenly at controlled 50–300°C heat, and lift out golden crisp waffles ready for chocolate sauce and fresh fruit.',
        whereItIsUsed:
          'Hotel breakfast buffets, dessert parlours, artisan bakeries, waffles & gelato cafés.',
        foodPrepared: [
          'Crisp Classic Belgian Waffles',
          'Chocolate-Drizzled Dessert Waffles',
          'Berry & Cream Breakfast Plates',
          'Warm Café Waffle Sandwiches',
        ],
        cameraFocus: { scale: 1.25, originX: 82, originY: 74 },
        hotspot: { xPct: 82, yPct: 74 },
        pairedIds: ['ice-cream-pan-150'],
      },
      {
        id: 'baking-pizza-oven',
        productId: 'tsl-46',
        brand: 'THE SILVER LINING',
        title: 'Commercial Stone Pizza Oven — 16×24',
        subtitle: 'Model TSL-46 · 16 × 24" Cooking Area · 50–350°C · Stainless Body',
        badgeText: 'Stone Hearth Baking',
        howItIsUsed:
          'After stretching dough, spreading tomato sauce, layering mozzarella, and adding toppings, chefs slide pizzas or garlic bread directly onto the superheated stone deck for blistered, crisp crusts.',
        whereItIsUsed:
          'Artisan pizzerias, hotel Italian kitchens, gourmet bakeries, and café bake-off lines.',
        foodPrepared: [
          'Wood-Fired-Style Margherita Pizza',
          'Gourmet Topping Thin-Crust Pizzas',
          'Toasted Herb Garlic Bread',
          'Warm Focaccia & Flatbreads',
        ],
        cameraFocus: { scale: 1.22, originX: 54, originY: 63 },
        hotspot: { xPct: 54, yPct: 63 },
        pairedIds: ['tsl-1-st', 'tsl-2-st'],
      },
      {
        id: 'baking-salamander',
        productId: 'tsl-936',
        brand: 'THE SILVER LINING',
        title: 'Electric Salamander — 2 kW',
        subtitle: 'Model TSL-936 · 2 kW Overhead Heat · 610 × 310 × 280 mm',
        badgeText: 'The Perfect Finish',
        howItIsUsed:
          'Mounted cleanly at eye level, the salamander radiates downward finishing heat to bubble mozzarella on garlic bread, melt cheese over baked dishes, and caramelise gratin crusts in seconds.',
        whereItIsUsed:
          'Fine dining pass stations, continental bistros, steak & grill houses, and banquet service passes.',
        foodPrepared: [
          'Melted-Cheese Garlic Bread',
          'Golden Baked Lasagna Gratin',
          'Broiled Bruschetta & Crostini',
          'Caramelised Finishing Tops',
        ],
        cameraFocus: { scale: 1.24, originX: 70, originY: 30 },
        hotspot: { xPct: 70, yPct: 29 },
        pairedIds: ['tsl-937', 'kw-lasagna-tray'],
      },
    ],
  },
  {
    id: 'display',
    number: '06',
    shortLabel: 'Display',
    navTitle: 'Display & Serving',
    sectionTitle: 'Food Display & Serving',
    educationalHeading: 'CRAFTED TO PRESENT EVERY CREATION WITH PRIDE.',
    educationalSummary:
      'At the banquet and sweet-counter pass, precision-folded Shree Durga Steels trays transition effortlessly from kitchen preparation to front-of-house hospitality display.',
    educationalPoints: [
      'Sharp mirror-satin stainless steel construction frames food cleanly under display lighting',
      'Barfi & Mithai Trays sized systematically (NO. 1 upwards) for neat showcase geometry',
      'Deep Lasagna Trays handle layered bakes, rasgulla service, and hot banquet presentation',
      'Hygienic food-grade stainless steel keeps sweets and delicacies crisp and uncontaminated',
    ],
    sceneImage: '/images/kitchen-experience/scene-06-display.jpg',
    sceneAlt:
      'Chef arranging gleaming stainless steel Barfi Trays, seamless Mithai Trays, Sandesh Trays, and Lasagna Serving Trays filled with pistachio mithai and baked dishes at a luxury hotel display pass',
    atmosphereBg: '#F4F1EA',
    accentColor: '#B89768',
    chefActionCaption:
      'Chef aligns authentic SHREE DURGA Barfi Trays, Mithai Trays, Sandesh Trays, and Lasagna Trays along the five-star serving pass.',
    spotlights: [
      {
        id: 'display-mithai',
        productId: 'kw-mithai-tray-without-joint',
        brand: 'SHREE DURGA STEELS',
        title: 'Mithai Tray (Without Joint) & Barfi Tray',
        subtitle: 'Seamless Die-Drawn Corners · NO. 1 – NO. 3 & Full NO. 1 – NO. 9 Family',
        badgeText: 'Sweet Shop & Buffet Pass',
        howItIsUsed:
          'Seamless corners make mithai setting and square cutting effortless—allowing sweet makers and hotel pastry chefs to display burfi, kaju katli, and pastries in gleaming showcase lines.',
        whereItIsUsed:
          'Heritage mithai shops, luxury hotel festive buffets, wedding caterers, and sweet bakeries.',
        foodPrepared: [
          'Pistachio & Kaju Barfi Squares',
          'Milk Cake & Kalakand Blocks',
          'Festive Assorted Indian Sweets',
          'Pastry Counter Petit Fours',
        ],
        cameraFocus: { scale: 1.22, originX: 22, originY: 78 },
        hotspot: { xPct: 21, yPct: 79 },
        pairedIds: ['kw-barfi-tray', 'kw-tray-with-cover'],
      },
      {
        id: 'display-sandesh',
        productId: 'kw-sandesh-tray',
        brand: 'SHREE DURGA STEELS',
        title: 'Sandesh Tray',
        subtitle: 'Model NO. 1 – NO. 4 · 7" × 10" to 11" × 15"',
        badgeText: 'Delicate Confectionery Display',
        howItIsUsed:
          'Low-profile gleaming tray calibrated for delicate sweets, dry fruit confections, bakery tarts, and chilled counter rows where visual clarity matters most.',
        whereItIsUsed:
          'Bengali & North Indian sweet counters, bakery vitrines, and luxury tea service.',
        foodPrepared: [
          'Artisan Sandesh & Peda',
          'Gourmet Truffles & Chocolates',
          'Mini Bakery Tarts',
          'Plated Tea-Time Desserts',
        ],
        cameraFocus: { scale: 1.24, originX: 73, originY: 76 },
        hotspot: { xPct: 73, yPct: 77 },
        pairedIds: ['kw-mini-ladoo-tray', 'kw-taper-tray'],
      },
      {
        id: 'display-lasagna',
        productId: 'kw-lasagna-tray',
        brand: 'SHREE DURGA STEELS',
        title: 'Lasagna Tray (MDS Rasgulla)',
        subtitle: 'Model NO. 1 – NO. 3 · 8" × 12" × 2.4" to 10" × 15" × 3"',
        badgeText: 'Deep Display & Banquet Service',
        howItIsUsed:
          'Deep rectangular steel walls comfortably hold baked layered lasagna, syrupy rasgulla or gulab jamun batches, and hot banquet chafing servings with sturdy rolled rims.',
        whereItIsUsed:
          'Hotel buffet passes, banquet catering counters, sweet shop syrupy displays, and bakery ovens.',
        foodPrepared: [
          'Layered Vegetable & Classic Lasagna',
          'Syrupy Rasgulla & Chhena Displays',
          'Baked Au Gratin Portions',
          'Hot Buffet Entrée Rows',
        ],
        cameraFocus: { scale: 1.22, originX: 51, originY: 76 },
        hotspot: { xPct: 51, yPct: 76 },
        pairedIds: ['kw-jumbo-tray', 'tsl-936'],
      },
    ],
  },
  {
    id: 'ice-cream',
    number: '07',
    shortLabel: 'Ice Cream',
    navTitle: 'Ice Cream',
    sectionTitle: 'Ice Cream Display & Serving',
    educationalHeading: 'FROM STORAGE TO SERVING.',
    educationalSummary:
      'Completing the culinary journey at the chilled dessert gallery: precision 210 × 200 mm stainless steel Ice Cream Pans keep artisan flavours cleanly separated, visually inviting, and effortless to scoop.',
    educationalPoints: [
      'Organised flavour separation across 2.4 L (150 mm) and 3.2 L (200 mm) deep pans',
      'Supplied complete with fitted brushed stainless lids for freezer storage before service',
      'Uniform 210 × 200 mm footprint locks cleanly edge-to-edge in commercial gelato cabinets',
      'Smooth interior corners let staff scoop cleanly down to the final portion',
    ],
    sceneImage: '/images/kitchen-experience/scene-07-icecream.jpg',
    sceneAlt:
      'Chef scooping vibrant pistachio gelato from rows of stainless steel Ice Cream Pans (210 x 200 mm) inside an illuminated commercial ice cream display cabinet',
    atmosphereBg: '#EEF2F3',
    accentColor: '#6D8C96',
    chefActionCaption:
      'Chef scoops roasted pistachio gelato from recessed 210 × 200 mm stainless steel Ice Cream Pans lined cleanly inside the chilled cabinet.',
    spotlights: [
      {
        id: 'ice-cream-150',
        productId: 'ice-cream-pan-150',
        brand: 'SHREE DURGA STEELS',
        title: 'Ice Cream Pan With Lid (210 × 200 × 150)',
        subtitle: 'Model ICP-210-150 · 210 × 200 × 150 mm · 2.4 L Capacity',
        badgeText: 'Standard Gelato Display Pan',
        howItIsUsed:
          'Filled neatly in batch production, sealed with its fitted stainless lid in deep storage, then unveiled side-by-side inside refrigerated display cabinets for fast customer scooping.',
        whereItIsUsed:
          'Gelaterias, hotel dessert parlours, ice cream parlours, waffle & dessert lounges, and wedding counters.',
        foodPrepared: [
          'Alphonso Mango Gelato',
          'Roasted Pistachio Ice Cream',
          'Berry Ripple Sorbets',
          'Artisanal Kulfi & Cream Batches',
        ],
        cameraFocus: { scale: 1.24, originX: 46, originY: 82 },
        hotspot: { xPct: 46, yPct: 84 },
        pairedIds: ['ice-cream-pan-200', 'tsl-wb1'],
      },
      {
        id: 'ice-cream-200',
        productId: 'ice-cream-pan-200',
        brand: 'SHREE DURGA STEELS',
        title: 'Ice Cream Pan With Lid (210 × 200 × 200)',
        subtitle: 'Model ICP-210-200 · 210 × 200 × 200 mm · 3.2 L Capacity',
        badgeText: 'High-Volume Deep Pan',
        howItIsUsed:
          'Deeper 200 mm vertical profile expands volume to 3.2 litres for top-selling flagship flavours like Belgian chocolate or vanilla bean—reducing pan swaps during peak evening rush.',
        whereItIsUsed:
          'Busy ice cream parlours, food courts, hotel buffet sundae bars, and large catering events.',
        foodPrepared: [
          'Belgian Dark Chocolate',
          'Madagascar Vanilla Bean',
          'Salted Caramel Swirl',
          'High-Volume Signature Flavours',
        ],
        cameraFocus: { scale: 1.25, originX: 56, originY: 71 },
        hotspot: { xPct: 56, yPct: 71 },
        pairedIds: ['ice-cream-pan-150', 'gn-pan-1-4'],
      },
    ],
  },
];
