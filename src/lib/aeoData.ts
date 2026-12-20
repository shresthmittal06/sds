import type { Product } from '../types/catalog';
import { getProductPath, getProductSeo } from './productSeoData';
import { BUSINESS_SEO } from './seoConfig';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProductAeoProfile {
  mainPurpose: string;
  industriesServed: string[];
  supplyInfo: string;
  faqs: FaqItem[];
}

function getIndustriesForProduct(product: Product): string[] {
  if (product.category === 'gn-pans') {
    if (product.productType === 'ice-cream-pan') {
      return [
        'Ice Cream & Gelato Parlours',
        'Kulfi & Dessert Bars',
        'Hotels & Resorts',
        'Banquet Catering Services',
        'Commercial Hospitality Supply Dealers',
      ];
    }
    return [
      'Hotels & Hospitality Buffets',
      'Restaurants & Cloud Kitchens',
      'Outdoor & Institutional Catering',
      'QSR Make-Lines & Salad Bars',
      'Commercial Kitchen Equipment Dealers',
    ];
  }

  if (product.category === 'commercial-kitchen-equipment') {
    const sub = (product.subCategory || '').toLowerCase();
    if (sub.includes('pizza')) {
      return [
        'Pizzerias & Italian Restaurants',
        'Cafés & Cloud Kitchens',
        'Commercial Bakeries',
        'Hotels & Food Courts',
        'Restaurant Equipment Distributors',
      ];
    }
    if (sub.includes('bakery') || sub.includes('baking') || sub.includes('toast')) {
      return [
        'Hotels & Breakfast Buffets',
        'Cafés, Bakeries & Dessert Parlours',
        'Quick-Service Restaurants (QSR)',
        'Hostel & Corporate Canteens',
      ];
    }
    return [
      'Restaurants & Quick-Service Outlets (QSR)',
      'Hotels, Resorts & Cloud Kitchens',
      'Cafés, Fast-Food & Snack Counters',
      'Catering & Institutional Kitchens',
      'Commercial Kitchen Equipment Wholesalers',
    ];
  }

  // Kitchenware & Home Utility
  if (product.filterTags?.includes('sweet-shop') || product.subCategory === 'Trays & Sweet Shop Products') {
    return [
      'Sweet Shops (Halwai) & Mithai Counters',
      'Hotels, Banquets & Catering Services',
      'Bakeries & Confectionery Showcases',
      'Wholesale Stainless Steel Utensil Dealers',
    ];
  }
  if (product.filterTags?.includes('pooja')) {
    return [
      'Households & Domestic Utility Buyers',
      'Temples & Religious Institutions',
      'Festive & Wedding Gift Suppliers',
      'Wholesale Stainless Steel Utensil Retailers',
    ];
  }
  if (product.id === 'kw-bread-mould') {
    return [
      'Commercial Bakeries & Bread Factories',
      'Hotel Pastry Kitchens',
      'Cafés & Confectionery Producers',
    ];
  }
  if (product.id === 'kw-golden-tray' || product.id === 'kw-golden-glass-stand') {
    return [
      'Luxury Hotel & Wedding Hospitality',
      'Boutique Mithai & Dry Fruit Gifting',
      'Banquet Catering Presentation',
      'Wholesale Utility & Giftware Dealers',
    ];
  }
  return [
    'Commercial & Hotel Kitchens',
    'Restaurants, Cafés & Caterers',
    'Domestic Households',
    'Wholesale Stainless Steel Kitchen Utensil Dealers',
  ];
}

function summarizeVariantsForAnswer(product: Product): string {
  const variants = product.variants || [];
  if (variants.length === 0) {
    const sizes = product.availableSizes?.filter(Boolean) || [];
    if (sizes.length > 0 && product.dimensions && product.dimensions !== 'Contact for Details') {
      return `Available in ${sizes.join(', ')} with overall dimensions of ${product.dimensions}.`;
    }
    if (sizes.length > 0) {
      return `Available in ${sizes.join(', ')}.`;
    }
    if (product.dimensions && product.dimensions !== 'Contact for Details') {
      return `Standard dimensions are ${product.dimensions}.`;
    }
    return `Detailed dimensions and model configurations are provided on request from SHREE DURGA STEELS.`;
  }

  const labels = variants.map((v) => v.modelCode || v.depthMm || v.label).filter(Boolean);
  const sampleLabels =
    labels.length > 6
      ? `${labels[0]} through ${labels[labels.length - 1]} (${variants.length} total configurations)`
      : labels.join(', ');

  const caps = variants.map((v) => v.capacity).filter(Boolean);
  const weights = variants
    .map((v) => v.individualWeight)
    .filter((w): w is string => Boolean(w) && w !== 'Contact for Details');

  const parts: string[] = [`Offered in ${sampleLabels}`];
  if (product.dimensions && product.dimensions !== 'Contact for Details') {
    parts.push(`spanning dimensions ${product.dimensions}`);
  }
  if (caps.length > 0) {
    parts.push(
      caps.length > 1
        ? `with capacities from ${caps[0]} to ${caps[caps.length - 1]}`
        : `with ${caps[0]} capacity`
    );
  } else if (weights.length > 0) {
    parts.push(
      weights.length > 1
        ? `and individual weights from ${weights[0]} to ${weights[weights.length - 1]}`
        : `and individual weight of ${weights[0]}`
    );
  }
  return `${parts.join(' ')}.`;
}

function summarizeSpecsForAnswer(product: Product): string {
  const specs = (product.specifications || [])
    .filter((s) => s.value && s.value !== 'Contact for Details')
    .slice(0, 4)
    .map((s) => `${s.label}: ${s.value}`);
  if (specs.length === 0) {
    return `${product.name} is fabricated in stainless steel for reliable commercial and everyday performance.`;
  }
  return `Key documented specifications include ${specs.join('; ')}.`;
}

export function getProductAeo(
  product: Product,
  allProducts: Product[] = []
): ProductAeoProfile {
  const seo = getProductSeo(product);
  const industriesServed = getIndustriesForProduct(product);
  const matchingLid = product.matchingLidId
    ? allProducts.find((p) => p.id === product.matchingLidId)
    : undefined;

  const brandName = product.brandLine
    ? `${product.brandLine} (supplied by ${BUSINESS_SEO.name})`
    : BUSINESS_SEO.name;

  const mainPurpose =
    product.description?.trim() ||
    `${product.name} is manufactured and supplied in stainless steel by ${BUSINESS_SEO.name} for commercial and utility use.`;

  const supplyInfo = `${BUSINESS_SEO.name} supplies ${product.name} for B2B wholesale, hospitality, catering, and trade enquiries from ${BUSINESS_SEO.addressLocality}, ${BUSINESS_SEO.addressRegion} (${BUSINESS_SEO.postalCode}), India, serving Agra, Aligarh, Mathura, Delhi NCR, and Pan-India buyers.`;

  const faqs: FaqItem[] = [];

  // FAQ 1: What is the product used for / main purpose
  faqs.push({
    question: `What is the ${product.name} used for?`,
    answer: `${mainPurpose} Common applications include ${seo.applications.slice(0, 2).join('; ')}.`,
  });

  // FAQ 2: Sizes, dimensions & specs grounded strictly in product data
  faqs.push({
    question: `What sizes, dimensions, and specifications are available for ${product.name}?`,
    answer: `${summarizeVariantsForAnswer(product)} ${summarizeSpecsForAnswer(product)}`,
  });

  // FAQ 3: Product-type specific factual question
  if (product.productType === 'gn-pan' && matchingLid) {
    const lidDims = matchingLid.variants?.[0]?.dimensionsMm || matchingLid.dimensions;
    faqs.push({
      question: `Which cover or lid fits ${product.name}?`,
      answer: `${product.name} pairs directly with the ${matchingLid.name} (${matchingLid.modelNumber}${
        lidDims ? `, ${lidDims} mm` : ''
      }), which features a recessed grip handle for flat stacking in chillers and hot boxes.`,
    });
  } else if (product.category === 'commercial-kitchen-equipment') {
    faqs.push({
      question: `Which businesses use ${product.name} (${product.modelNumber}) and how is it supplied?`,
      answer: `${product.name} under the ${brandName} line is built for ${industriesServed
        .slice(0, 3)
        .join(', ')}. ${supplyInfo}`,
    });
  } else {
    faqs.push({
      question: `Who manufactures and supplies ${product.name} in India?`,
      answer: `${supplyInfo} Buyers can request bulk quantities or multi-item quotations via the website quote form (/quote) or WhatsApp (${BUSINESS_SEO.whatsappNumber}).`,
    });
  }

  return {
    mainPurpose,
    industriesServed,
    supplyInfo,
    faqs,
  };
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'Who is SHREE DURGA STEELS and what does the company manufacture?',
    answer:
      'SHREE DURGA STEELS is a stainless steel manufacturing and B2B supply business located in Hathras, Uttar Pradesh, India. We manufacture and supply Stainless Steel Kitchenware & Home Utility products (including sweet shop Barfi, Rasgulla, Sandesh, and Golden trays, Masal Danis, Glass Stands, and Pooja Petis), standardised Gastronorm (GN) Pans & Covers, and commercial kitchen appliances under THE SILVER LINING line.',
  },
  {
    question: 'Where is SHREE DURGA STEELS located and which regions in India do you supply?',
    answer:
      'Our factory and head office are located In-front of Ganesh City Colony, Kalwari Road, Near FCI Godown, Hathras, Uttar Pradesh 204101, India. We supply wholesalers, sweet shops, hotels, restaurants, and catering businesses across Hathras, Agra, Aligarh, Mathura, Delhi NCR, Uttar Pradesh, and Pan-India.',
  },
  {
    question: 'Which industries and commercial buyers use SHREE DURGA STEELS products?',
    answer:
      'Our catalogue serves hotels, restaurants, cafés, cloud kitchens, outdoor and institutional caterers, halwai and mithai sweet shops, ice cream parlours, bakeries, hospitals, canteens, and wholesale stainless steel utensil distributors.',
  },
  {
    question: 'What commercial kitchen equipment does SHREE DURGA STEELS supply?',
    answer:
      'Through THE SILVER LINING commercial kitchen equipment division, we supply Electric Deep Fryers (6L and 8L single/double tank), Cast-Iron Electric Contact Grills, Single & Double Deck Stone Pizza Ovens, 3.5 kW and 5.0 kW Commercial Induction Cookers & Woks, 4-Slice and 6-Slice Pop-Up Toasters, Electric Salamanders, Heavy-Plate Electric Griddles, Waffle Bakers, and Stainless Steel Momo Steamers.',
  },
  {
    question: 'How can B2B buyers and wholesalers request a bulk quotation?',
    answer:
      'You can build a multi-item enquiry list directly on the Get a Quote page (/quote) by selecting products, models, and quantities, or message our sales desk directly on WhatsApp (+91 7017823423), phone (+91 9997890127 / +91 8445077779), or email (infoshridurgasteels@gmail.com).',
  },
];

export const ALL_PRODUCTS_FAQS: FaqItem[] = [
  {
    question: 'What categories of products are available at SHREE DURGA STEELS?',
    answer:
      'Our product catalogue is organised into three core categories: (1) Kitchenware & Home Utility (24 product families including mithai trays, domestic/commercial/jumbo Masal Danis, glass stands, pooja utilities, and golden presentation items), (2) GN Pans & Accessories (16 items spanning GN 2/1 through GN 1/9 pans, fitted GN covers, and ice cream pans with lids), and (3) Commercial Kitchen Equipment (30 appliances across 9 equipment sub-lines).',
  },
  {
    question: 'Are full dimensions, variant tables, and specifications listed for every product?',
    answer:
      'Yes. Clicking View Details on any product opens its dedicated specification page with available model numbers, variant selectors, millimetre and inch dimensions, capacities, individual weights, packaging quantities, and compatible accessories.',
  },
  {
    question: 'Can buyers purchase commercial kitchen equipment and stainless steel utensils in bulk in India?',
    answer:
      'Yes. SHREE DURGA STEELS specialises in B2B wholesale, dealer supply, hotel project procurement, and catering bulk orders dispatched from Hathras, Uttar Pradesh across India.',
  },
];

export const COMMERCIAL_EQUIPMENT_FAQS: FaqItem[] = [
  {
    question: 'What equipment is required for a commercial kitchen?',
    answer:
      'A functional commercial kitchen typically requires cooking & frying appliances (Electric Deep Fryers, 8 mm Steel Griddles, Commercial Induction Cookers/Woks), baking & toasting equipment (Stone Pizza Ovens, Pop-Up Toasters, Waffle Bakers), grilling & finishing units (Contact Sandwich Grills, Overhead Electric Salamanders), steaming vessels (Momo Steamers), and standardised GN Pans and Stainless Steel Masal Danis for organised food preparation and holding.',
  },
  {
    question: 'Which stainless steel equipment is best for hotels and restaurants?',
    answer:
      'Hotels and multi-cuisine restaurants rely on equipment built with food-grade stainless steel housings, heavy thermal mass cooking surfaces (such as 8 mm thick steel griddle plates and cast-iron contact grill platens), independent thermostats, and European-standard Gastronorm (GN) containers for seamless prep-to-buffet workflow.',
  },
  {
    question: 'What is a commercial deep fryer and which fryer is suitable for restaurants?',
    answer:
      'A commercial deep fryer is a thermostatically controlled stainless steel appliance engineered for rapid oil recovery during continuous frying. Compact Single Tank 6L (TSL-81, 2.5 kW) or 8L (TSL-88, 2.8 kW) fryers suit cafés and cloud kitchens, while Double Tank 6L+6L (TSL-82, TSL-82A) and 8L+8L (TSL-89) models allow restaurants to fry vegetarian and non-vegetarian items simultaneously without flavour transfer.',
  },
  {
    question: 'What should buyers consider before buying a commercial deep fryer or restaurant kitchen equipment?',
    answer:
      'Evaluate hourly batch capacity (litres or pizza deck size), electrical power draw (kW) against your 220–240V / 50 Hz connection, temperature range (e.g., 50–190°C for fryers, 50–350°C for stone pizza ovens), structural load capacity (120 kg–200 kg for heavy induction stockpots), stainless steel body cleanability, and spare/service accessibility.',
  },
  {
    question: 'Where can I purchase commercial kitchen equipment in India?',
    answer:
      'You can enquire directly with SHREE DURGA STEELS in Hathras, Uttar Pradesh, India, which supplies THE SILVER LINING range of 30 commercial kitchen equipment models along with stainless steel GN pans and kitchenware to buyers across Agra, Uttar Pradesh, Delhi NCR, and Pan-India.',
  },
];

export const GN_PANS_FAQS: FaqItem[] = [
  {
    question: 'What is a GN pan?',
    answer:
      'A GN pan (Gastronorm pan) is a standardised stainless steel food container sized to universal European EN 631 dimensional ratios so trays drop interchangeably into commercial bain-maries, hotel chafing dishes, combi ovens, saladettes, and walk-in refrigerators.',
  },
  {
    question: 'What are the different sizes and depths of GN pans?',
    answer:
      'SHREE DURGA STEELS supplies 7 fractional GN footprint sizes—GN 2/1 (650 × 530 mm), full-size GN 1/1 (530 × 325 mm), GN 1/2 (325 × 265 mm), GN 1/3 (325 × 176 mm), GN 1/4 (265 × 162 mm), GN 1/6 (176 × 162 mm), and GN 1/9 (176 × 108 mm)—in standard depths of 65 mm, 100 mm, 150 mm, and 200 mm (with GN 1/9 in 65, 100, and 150 mm).',
  },
  {
    question: 'Where are GN pans used?',
    answer:
      'Stainless steel GN pans are used in hotel breakfast and dinner buffets, restaurant bain-marie holding lines, cloud kitchen mise-en-place prep stations, QSR pizza and sandwich cold-rails, chaat and chutney counters, commercial bakery steaming, and outdoor catering transport.',
  },
  {
    question: 'Which GN pan size and depth is suitable for commercial kitchens?',
    answer:
      'Choose GN 1/1 or GN 2/1 in 65–100 mm depths for banquet roasts and main dishes, 150–200 mm depths for curries, biryanis, gravies, and bulk stocks, GN 1/2 or GN 1/3 for dual or triple buffet dishes inside one well, and GN 1/4, 1/6, or 1/9 for chopped toppings, spices, and garnishes. Fitted matching Stainless Steel Covers (1/1 through 2/1) and 2.4 L / 3.2 L Ice Cream Pans With Lids are also available.',
  },
];

export const KITCHENWARE_FAQS: FaqItem[] = [
  {
    question: 'What are stainless steel trays used for?',
    answer:
      'Commercial stainless steel trays are used across Indian sweet shops (halwais), hotels, bakeries, and caterers for preparing, cooling, cutting, storing, transporting, and displaying sweets (barfi, rasgulla, sandesh, ladoo), savoury snacks (samosa, farsan, kachori), baked dishes, and VIP hospitality platters.',
  },
  {
    question: 'Which stainless steel trays are suitable for sweet shops and hotels?',
    answer:
      'Barfi Trays (NO. 1–9 across 0.4" to 1.2" heights) and Mithai Trays Without Joint fit dry mithai and halwai slab cutting; deep Rasgulla Trays (2.4"–2.6") hold syrup sweets; Trays With Cover (2" deep) protect food during overnight storage and catering transit; Jumbo and Taper Trays handle high-volume displays; and Dyna Trays with Handles or Mirror-Finish Golden Trays elevate hotel table service.',
  },
  {
    question: 'What are the benefits of using stainless steel trays and containers?',
    answer:
      'Food-grade stainless steel is non-reactive with dairy, ghee, sugar syrup, turmeric, and acidic Indian spices. It resists rust, warping, and corner leakage (especially seamless jointless trays), wipes clean easily for daily hygiene, and lasts significantly longer than plastic or aluminium alternatives.',
  },
  {
    question: 'What types of Masal Dani and utility storage items does SHREE DURGA STEELS make?',
    answer:
      'We manufacture Domestic Masal Dani (6 & 9 Boxes), Commercial Masal Dani (4, 6, 8, 9, 12 & 16 Boxes up to 16"×16"×4"), extra-deep 5.4" Jumbo Masal Dani (6, 9 & 12 Boxes), modular Glass Stands (6–24 Khana and 12-Khana Golden Glass Stand), Gullaks, Jhava (Chonga), Dust Lifters, Pooja Peti, Chowki & Patta, and Bread Moulds.',
  },
];

export const ABOUT_FAQS: FaqItem[] = [
  {
    question: 'What are the manufacturing capabilities of SHREE DURGA STEELS?',
    answer:
      'Our Hathras facility operates hydraulic presses, deep-drawing machinery for seamless jointless vessels, precision sheet forming, robotic polishing, and quality inspection across stainless steel kitchenware, GN pans, and utility fabrication.',
  },
  {
    question: 'What stainless steel grades and finishes does SHREE DURGA STEELS offer?',
    answer:
      'We work with food-grade AISI 304 and 200 series stainless steel specifications with uniform gauge thickness, mirror and satin dual finishes, and decorative golden mirror finishes for specialty hospitality items.',
  },
  {
    question: 'Does SHREE DURGA STEELS supply outside Hathras and Uttar Pradesh?',
    answer:
      'Yes. While manufactured in Hathras, Uttar Pradesh (serving nearby hubs including Agra, Aligarh, Mathura, and Delhi NCR), we coordinate bulk wholesale and institutional supply nationwide across India.',
  },
];

export const QUOTE_FAQS: FaqItem[] = [
  {
    question: 'How do I get wholesale pricing or request a quotation from SHREE DURGA STEELS?',
    answer:
      'Select any category, product, model or size, and required quantity on the Build Your Enquiry List form (/quote) and submit your company details, or contact our team directly via WhatsApp (+91 7017823423), phone (+91 9997890127 / +91 8445077779), or email (infoshridurgasteels@gmail.com).',
  },
  {
    question: 'Can I request a mixed bulk quote covering trays, GN pans, and kitchen equipment together?',
    answer:
      'Yes. You can add multiple items from Kitchenware & Home Utility, GN Pans & Accessories, and Commercial Kitchen Equipment into one unified quotation list before submitting or sharing via WhatsApp.',
  },
  {
    question: 'Can I request customised stainless steel dimensions or custom trade quantities?',
    answer:
      'Yes. Custom requirements and bulk dealer assortments can be described in the enquiry notes field or discussed directly with our Hathras factory team.',
  },
];

export function buildKnowledgeSummaryText(product: Product): string {
  const seo = getProductSeo(product);
  return `${product.name} (${product.modelNumber || product.id}) — ${seo.metaDescription} URL: ${getProductPath(
    product
  )}`;
}
