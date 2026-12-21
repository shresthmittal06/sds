import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BUSINESS_SEO } from '../src/lib/seoConfig';
import { getProductPath, getProductSeo, getProductSlug } from '../src/lib/productSeoData';
import {
  ABOUT_FAQS,
  ALL_PRODUCTS_FAQS,
  COMMERCIAL_EQUIPMENT_FAQS,
  GN_PANS_FAQS,
  HOME_FAQS,
  KITCHENWARE_FAQS,
  QUOTE_FAQS,
  getProductAeo,
  type FaqItem,
} from '../src/lib/aeoData';
import { SEO_GUIDES } from '../src/data/guidesData';
import { CATEGORIES, type Product } from '../src/types/catalog';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const PUBLIC_DIR = path.join(ROOT, 'public');

const rawSiteUrl =
  process.env.SITE_URL ||
  process.env.VITE_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : 'https://www.shreedurgasteel.com');

const SITE_URL = rawSiteUrl.trim().replace(/\/+$/, '');
const TODAY = new Date().toISOString().slice(0, 10);

const GSC_VERIFICATION = (process.env.VITE_GSC_VERIFICATION || '').trim();
const BING_VERIFICATION = (process.env.VITE_BING_VERIFICATION || '').trim();
const GA_ID = (process.env.VITE_GA_MEASUREMENT_ID || '').trim();

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeXml(str: string): string {
  return escapeHtml(str).replace(/'/g, '&apos;');
}

function absUrl(pathOrAsset: string): string {
  if (/^https?:\/\//i.test(pathOrAsset)) return pathOrAsset;
  const clean = pathOrAsset.startsWith('/') ? pathOrAsset : `/${pathOrAsset}`;
  return `${SITE_URL}${clean}`;
}

function resolveMediaAssetPath(
  src: string | undefined,
  mediaMap: Record<string, { dataUrl?: string }>
): string {
  if (!src) return '/images/products/kitchenware.jpg';
  if (src.startsWith('media://')) {
    const id = src.slice('media://'.length);
    if (mediaMap[id]?.dataUrl && !mediaMap[id].dataUrl!.startsWith('data:')) {
      return mediaMap[id].dataUrl!;
    }
    return `/media/${id}.webp`;
  }
  return src;
}

const productsMap = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'data/cms/products.json'), 'utf8')
) as Record<string, Product>;
const mediaMap = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'data/cms/media-assets.json'), 'utf8')
) as Record<string, { dataUrl?: string }>;
const allProducts = Object.values(productsMap);

const templateHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');

function injectVerificationAndAnalytics(html: string): string {
  const gscTag = GSC_VERIFICATION
    ? `<meta name="google-site-verification" content="${escapeHtml(GSC_VERIFICATION)}" />`
    : '<!-- Google Search Console: set VITE_GSC_VERIFICATION in Vercel env to auto-inject verification tag -->';
  const bingTag = BING_VERIFICATION
    ? `<meta name="msvalidate.01" content="${escapeHtml(BING_VERIFICATION)}" />`
    : '<!-- Bing Webmaster Tools: set VITE_BING_VERIFICATION in Vercel env to auto-inject verification tag -->';
  const gaTag = GA_ID
    ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${escapeHtml(GA_ID)}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${escapeHtml(GA_ID)}');</script>`
    : '<!-- Google Analytics 4: set VITE_GA_MEASUREMENT_ID (e.g. G-XXXXXXXXXX) in Vercel env to activate -->';

  return html
    .replace('<!--%GSC_META%-->', gscTag)
    .replace('<!--%BING_META%-->', bingTag)
    .replace('<!--%GA4_SCRIPT%-->', gaTag)
    .replace(/https:\/\/www\.shreedurgasteel\.com/g, SITE_URL);
}

interface RouteSeoSpec {
  routePath: string;
  title: string;
  description: string;
  keywords: string[];
  canonicalPath: string;
  ogType?: 'website' | 'product' | 'article';
  image?: string;
  noindex?: boolean;
  schemas: Record<string, unknown>[];
  bodyHtml: string;
}

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness'],
  '@id': `${SITE_URL}/#organization`,
  name: BUSINESS_SEO.name,
  alternateName: BUSINESS_SEO.alternateName,
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: absUrl(BUSINESS_SEO.logoImage),
    width: 500,
    height: 500,
  },
  image: absUrl(BUSINESS_SEO.defaultOgImage),
  description: BUSINESS_SEO.description,
  email: BUSINESS_SEO.email,
  telephone: BUSINESS_SEO.phonePrimary,
  brand: [
    { '@type': 'Brand', name: 'SHREE DURGA STEELS' },
    { '@type': 'Brand', name: 'THE SILVER LINING' },
  ],
  knowsAbout: [
    'Stainless Steel Kitchenware Manufacturing',
    'Commercial Kitchen Equipment Supply',
    'Gastronorm GN Pans & Covers',
    'Sweet Shop & Halwai Stainless Steel Trays',
    'Hotel & Catering Equipment India',
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: BUSINESS_SEO.phonePrimary,
      contactType: 'sales',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
    {
      '@type': 'ContactPoint',
      telephone: BUSINESS_SEO.phoneSecondary,
      contactType: 'customer support',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS_SEO.streetAddress,
    addressLocality: BUSINESS_SEO.addressLocality,
    addressRegion: BUSINESS_SEO.addressRegion,
    postalCode: BUSINESS_SEO.postalCode,
    addressCountry: BUSINESS_SEO.addressCountry,
  },
  areaServed: BUSINESS_SEO.areaServed.map((area) => ({
    '@type': area === 'India' ? 'Country' : 'Place',
    name: area,
  })),
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: BUSINESS_SEO.name,
  description: BUSINESS_SEO.tagline,
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en-IN',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/products?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absUrl(item.path),
    })),
  };
}

function faqSchema(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

function renderFaqHtml(heading: string, faqs: FaqItem[]): string {
  return `<section><h2>${escapeHtml(heading)}</h2><dl>${faqs
    .map(
      (f) =>
        `<div><dt>${escapeHtml(f.question)}</dt><dd>${escapeHtml(f.answer)}</dd></div>`
    )
    .join('')}</dl></section>`;
}

function buildRouteHtml(spec: RouteSeoSpec): string {
  const canonicalUrl = absUrl(spec.canonicalPath);
  const ogImg = absUrl(spec.image || BUSINESS_SEO.defaultOgImage);
  const robots = spec.noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  const schemas = spec.noindex
    ? []
    : [orgSchema, websiteSchema, ...spec.schemas];

  const schemaScripts = schemas
    .map(
      (s) =>
        `<script type="application/ld+json" data-seo-managed="true">${JSON.stringify(s)}</script>`
    )
    .join('\n    ');

  let out = injectVerificationAndAnalytics(templateHtml);

  // Strip base ld+json and insert page-specific schemas
  out = out.replace(/<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g, '');

  out = out
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(spec.title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${escapeHtml(spec.description)}" />`
    )
    .replace(
      /<meta\s+name="keywords"[\s\S]*?\/>/,
      `<meta name="keywords" content="${escapeHtml(spec.keywords.join(', '))}" />`
    )
    .replace(
      /<meta\s+name="robots"[\s\S]*?\/>/,
      `<meta name="robots" content="${robots}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
    )
    .replace(
      /<meta property="og:type" content="[^"]*" \/>/,
      `<meta property="og:type" content="${spec.ogType || 'website'}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${escapeHtml(spec.title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${escapeHtml(spec.description)}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*" \/>/,
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
    )
    .replace(
      /<meta property="og:image" content="[^"]*" \/>/,
      `<meta property="og:image" content="${escapeHtml(ogImg)}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/,
      `<meta name="twitter:title" content="${escapeHtml(spec.title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${escapeHtml(spec.description)}" />`
    )
    .replace(
      /<meta name="twitter:image" content="[^"]*" \/>/,
      `<meta name="twitter:image" content="${escapeHtml(ogImg)}" />`
    )
    .replace('</head>', `    ${schemaScripts}\n  </head>`)
    .replace(
      '<div id="root"></div>',
      `<div id="root">${spec.bodyHtml}</div>`
    );

  return out;
}

function writeDistRoute(routePath: string, html: string) {
  const clean = routePath.replace(/^\/+|\/+$/g, '');
  const targetDir = clean ? path.join(DIST_DIR, clean) : DIST_DIR;
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

const heroVideoSchema = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: 'SHREE DURGA STEELS — Stainless Steel Kitchenware & Commercial Kitchen Equipment Manufacturing',
  description:
    'Manufacturing showcase of stainless steel kitchenware, Gastronorm GN pans, and commercial kitchen equipment by SHREE DURGA STEELS in Hathras, Uttar Pradesh, India.',
  thumbnailUrl: [absUrl('/images/hero_stainless_manufacturing_1794728248058.jpg')],
  contentUrl: absUrl('/videos/background.mp4'),
  uploadDate: '2026-11-17T00:00:00+05:30',
};

const routeSpecs: RouteSeoSpec[] = [
  {
    routePath: '/',
    canonicalPath: '/',
    title:
      'SHREE DURGA STEELS | Stainless Steel Kitchen Equipment & Kitchenware Manufacturer India',
    description:
      'Manufacturer & B2B supplier of stainless steel kitchenware, mithai trays, GN pans & commercial kitchen equipment in Hathras, Uttar Pradesh supplying Agra, Delhi NCR & Pan-India.',
    keywords: [
      'commercial kitchen equipment manufacturer in India',
      'stainless steel kitchen equipment',
      'stainless steel kitchenware manufacturer Uttar Pradesh',
      'GN pan manufacturer in India',
      'hotel kitchen equipment wholesale supplier',
    ],
    schemas: [
      breadcrumbSchema([{ name: 'Home', path: '/' }]),
      heroVideoSchema,
      faqSchema(HOME_FAQS),
    ],
    bodyHtml: `<main><h1>ENGINEERED FOR QUALITY. BUILT FOR EVERY KITCHEN.</h1><p>${escapeHtml(
      BUSINESS_SEO.description
    )}</p><section><h2>Product Categories</h2><ul>${CATEGORIES.map(
      (c) =>
        `<li><a href="/products/${c.id}">${escapeHtml(c.title)}</a> — ${escapeHtml(
          c.shortDescription
        )}</li>`
    ).join('')}<li><a href="/guides">Commercial Kitchen &amp; Equipment Buying Guides</a></li></ul></section>${renderFaqHtml(
      'Frequently Asked Questions About SHREE DURGA STEELS',
      HOME_FAQS
    )}</main>`,
  },
  {
    routePath: '/products',
    canonicalPath: '/products',
    title: 'All Stainless Steel Kitchen Equipment & Kitchenware Products | SHREE DURGA STEELS',
    description:
      'Complete B2B catalog of stainless steel kitchenware, mithai trays, Gastronorm GN pans & commercial kitchen equipment manufactured in Hathras, India.',
    keywords: ['stainless steel kitchen equipment India', 'commercial kitchen supplies', 'hotel equipment supplier'],
    schemas: [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
      ]),
      faqSchema(ALL_PRODUCTS_FAQS),
    ],
    bodyHtml: `<main><h1>All Stainless Steel Products</h1><ul>${allProducts
      .map(
        (p) =>
          `<li><a href="${getProductPath(p)}">${escapeHtml(p.name)}</a> (${escapeHtml(
            p.modelNumber || p.id
          )}) — ${escapeHtml(p.description)}</li>`
      )
      .join('')}</ul>${renderFaqHtml(
      'Product Catalogue & Wholesale Supply FAQs',
      ALL_PRODUCTS_FAQS
    )}</main>`,
  },
  {
    routePath: '/products/kitchenware-home-utility',
    canonicalPath: '/products/kitchenware-home-utility',
    title: 'Stainless Steel Kitchenware & Mithai Trays Manufacturer India | SHREE DURGA STEELS',
    description:
      'Wholesale manufacturer of stainless steel Barfi Trays, Rasgulla Trays, Masal Danis, Glass Stands, Pooja Petis & Golden Trays in Hathras, Uttar Pradesh, India.',
    keywords: ['buy stainless steel trays online', 'barfi tray manufacturer India', 'masala box wholesale'],
    image: '/images/category_kitchenware_utility_1794728249070.jpg',
    schemas: [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: 'Kitchenware & Home Utility', path: '/products/kitchenware-home-utility' },
      ]),
      faqSchema(KITCHENWARE_FAQS),
    ],
    bodyHtml: `<main><h1>Kitchenware &amp; Home Utility</h1><ul>${allProducts
      .filter((p) => p.category === 'kitchenware-home-utility')
      .map(
        (p) =>
          `<li><a href="${getProductPath(p)}">${escapeHtml(p.name)}</a> (${escapeHtml(
            p.modelNumber || p.id
          )}) — ${escapeHtml(p.description)}</li>`
      )
      .join('')}</ul>${renderFaqHtml(
      'Stainless Steel Trays, Masal Danis & Utility Products — FAQs',
      KITCHENWARE_FAQS
    )}</main>`,
  },
  {
    routePath: '/products/gn-pans',
    canonicalPath: '/products/gn-pans',
    title: 'GN Pan Manufacturer in India | Stainless Steel Gastronorm Pans & Lids | SHREE DURGA STEELS',
    description:
      'Shop standardized stainless steel GN pans (2/1, 1/1, 1/2, 1/3, 1/4, 1/6, 1/9), GN lids & ice cream pans in 65–200 mm depths from SHREE DURGA STEELS, Hathras, India.',
    keywords: ['GN pan manufacturer in India', 'stainless steel GN pans', 'ice cream pan with lid'],
    image: '/images/category_gn_pans_1794728248987.jpg',
    schemas: [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: 'GN Pans & Accessories', path: '/products/gn-pans' },
      ]),
      faqSchema(GN_PANS_FAQS),
    ],
    bodyHtml: `<main><h1>GN Pans &amp; Accessories</h1><ul>${allProducts
      .filter((p) => p.category === 'gn-pans')
      .map(
        (p) =>
          `<li><a href="${getProductPath(p)}">${escapeHtml(p.name)}</a> (${escapeHtml(
            p.modelNumber || p.id
          )}) — ${escapeHtml(p.description)}</li>`
      )
      .join('')}</ul>${renderFaqHtml(
      'GN Pans Sizes, Depths & Applications — Frequently Asked Questions',
      GN_PANS_FAQS
    )}</main>`,
  },
  {
    routePath: '/products/commercial-kitchen-equipment',
    canonicalPath: '/products/commercial-kitchen-equipment',
    title: 'Commercial Kitchen Equipment Manufacturer India | Fryers, Pizza Ovens & Grills | SHREE DURGA STEELS',
    description:
      'Buy commercial stainless steel deep fryers, pizza ovens, contact grills, induction cookers, griddles, salamanders & momo steamers in Hathras, UP & Pan-India.',
    keywords: ['commercial kitchen equipment manufacturer in India', 'stainless steel deep fryer', 'stone pizza oven'],
    image: '/images/category_commercial_kitchen_1794728249594.jpg',
    schemas: [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: 'Commercial Kitchen Equipment', path: '/products/commercial-kitchen-equipment' },
      ]),
      faqSchema(COMMERCIAL_EQUIPMENT_FAQS),
    ],
    bodyHtml: `<main><h1>Commercial Kitchen Equipment — THE SILVER LINING</h1><ul>${allProducts
      .filter((p) => p.category === 'commercial-kitchen-equipment')
      .map(
        (p) =>
          `<li><a href="${getProductPath(p)}">${escapeHtml(p.name)}</a> (${escapeHtml(
            p.modelNumber || p.id
          )}) — ${escapeHtml(p.description)}</li>`
      )
      .join('')}</ul>${renderFaqHtml(
      'Commercial Kitchen Equipment Frequently Asked Questions',
      COMMERCIAL_EQUIPMENT_FAQS
    )}</main>`,
  },
  {
    routePath: '/about',
    canonicalPath: '/about',
    title: 'About SHREE DURGA STEELS | Stainless Steel Manufacturer in Hathras, Uttar Pradesh, India',
    description:
      'Learn about SHREE DURGA STEELS — B2B stainless steel kitchenware, GN pans & commercial kitchen equipment manufacturer in Hathras, Uttar Pradesh serving Agra, Delhi NCR & Pan-India.',
    keywords: ['SHREE DURGA STEELS Hathras', 'kitchen equipment manufacturer in Uttar Pradesh'],
    image: '/images/about_manufacturing_craft_1794728250935.jpg',
    schemas: [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
      ]),
      faqSchema(ABOUT_FAQS),
    ],
    bodyHtml: `<main><h1>About SHREE DURGA STEELS</h1><p>${escapeHtml(
      BUSINESS_SEO.description
    )}</p><p>Factory &amp; Head Office: ${escapeHtml(
      BUSINESS_SEO.streetAddress
    )}, ${escapeHtml(BUSINESS_SEO.addressLocality)}, ${escapeHtml(
      BUSINESS_SEO.addressRegion
    )} ${BUSINESS_SEO.postalCode}, India. Phone: ${BUSINESS_SEO.phonePrimary}, ${BUSINESS_SEO.phoneSecondary}. Email: ${BUSINESS_SEO.email}</p>${renderFaqHtml(
      'About SHREE DURGA STEELS — Frequently Asked Questions',
      ABOUT_FAQS
    )}</main>`,
  },
  {
    routePath: '/quote',
    canonicalPath: '/quote',
    title: 'Request Bulk B2B Quotation & Contact | SHREE DURGA STEELS India',
    description:
      'Request wholesale prices and B2B quotes for stainless steel kitchenware, GN pans & commercial kitchen equipment from SHREE DURGA STEELS in Hathras, UP, India.',
    keywords: ['commercial kitchen equipment quotation India', 'SHREE DURGA STEELS contact'],
    schemas: [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Get a Quote', path: '/quote' },
      ]),
      faqSchema(QUOTE_FAQS),
    ],
    bodyHtml: `<main><h1>Request a Business Quotation</h1><p>Contact SHREE DURGA STEELS in Hathras, Uttar Pradesh at ${BUSINESS_SEO.phonePrimary}, ${BUSINESS_SEO.phoneSecondary}, WhatsApp ${BUSINESS_SEO.whatsappNumber}, or ${BUSINESS_SEO.email}.</p>${renderFaqHtml(
      'Bulk Quotation & Order Coordination — Frequently Asked Questions',
      QUOTE_FAQS
    )}</main>`,
  },
  {
    routePath: '/contact',
    canonicalPath: '/quote',
    title: 'Contact SHREE DURGA STEELS | Hathras, Uttar Pradesh, India',
    description:
      'Contact SHREE DURGA STEELS for bulk wholesale inquiries on stainless steel kitchenware, GN pans, and commercial kitchen equipment across India.',
    keywords: ['SHREE DURGA STEELS contact', 'commercial kitchen equipment supplier near me'],
    schemas: [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/quote' },
      ]),
    ],
    bodyHtml: `<main><h1>Contact SHREE DURGA STEELS</h1><p>${escapeHtml(
      BUSINESS_SEO.streetAddress
    )}, Hathras, Uttar Pradesh ${BUSINESS_SEO.postalCode}, India. Phone: ${BUSINESS_SEO.phonePrimary}.</p></main>`,
  },
  {
    routePath: '/virtual-kitchen',
    canonicalPath: '/virtual-kitchen',
    title: 'Virtual Commercial Kitchen Showroom | SHREE DURGA STEELS India',
    description:
      'Interactive scroll-driven virtual commercial kitchen tour showcasing SHREE DURGA STEELS Food Preparation, Cooking, Frying, and Food Holding & Serving equipment.',
    keywords: [
      'virtual commercial kitchen showroom India',
      'hotel kitchen equipment layout stainless steel',
      'commercial kitchen equipment manufacturer India',
    ],
    image: '/images/kitchen-experience/scene-00-overview-v2.jpg',
    schemas: [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Virtual Commercial Kitchen', path: '/virtual-kitchen' },
      ]),
    ],
    bodyHtml:
      '<main><h1>Virtual Commercial Kitchen Showroom</h1><p>Explore SHREE DURGA STEELS equipment across four functional commercial kitchen zones: Food Preparation, Cooking, Frying, and Food Holding &amp; Serving.</p></main>',
  },
  {
    routePath: '/guides',
    canonicalPath: '/guides',
    title: 'Commercial Kitchen & Stainless Steel Buying Guides | SHREE DURGA STEELS India',
    description:
      'Technical B2B guides on choosing stainless steel commercial kitchen equipment, GN pan sizes, stainless steel trays, hotel supplies, and restaurant setups in India.',
    keywords: ['commercial kitchen equipment guide India', 'GN pans guide', 'stainless steel trays applications'],
    schemas: [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Buying Guides', path: '/guides' },
      ]),
    ],
    bodyHtml: `<main><h1>Commercial Kitchen &amp; Stainless Steel Equipment Guides</h1><ul>${SEO_GUIDES.map(
      (g) =>
        `<li><a href="/guides/${g.slug}">${escapeHtml(g.title)}</a> — ${escapeHtml(
          g.summary
        )}</li>`
    ).join('')}</ul></main>`,
  },
  {
    routePath: '/admin',
    canonicalPath: '/admin',
    title: 'Admin Console | SHREE DURGA STEELS',
    description: 'Internal management console.',
    keywords: [],
    noindex: true,
    schemas: [],
    bodyHtml: '<main><h1>Admin Console</h1></main>',
  },
];

// Add all 6 SEO/AEO Guide routes
for (const guide of SEO_GUIDES) {
  routeSpecs.push({
    routePath: `/guides/${guide.slug}`,
    canonicalPath: `/guides/${guide.slug}`,
    title: guide.seoTitle,
    description: guide.metaDescription,
    keywords: guide.keywords,
    ogType: 'article',
    image: guide.heroImage,
    schemas: [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Buying Guides', path: '/guides' },
        { name: guide.title, path: `/guides/${guide.slug}` },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: guide.title,
        description: guide.metaDescription,
        image: [absUrl(guide.heroImage)],
        datePublished: guide.publishedDate,
        dateModified: guide.updatedDate,
        author: { '@type': 'Organization', name: BUSINESS_SEO.name },
        publisher: { '@type': 'Organization', name: BUSINESS_SEO.name },
        mainEntityOfPage: { '@type': 'WebPage', '@id': absUrl(`/guides/${guide.slug}`) },
      },
    ],
    bodyHtml: `<main><article><h1>${escapeHtml(guide.title)}</h1><p>${escapeHtml(
      guide.summary
    )}</p>${guide.sections
      .map(
        (s) =>
          `<section><h2>${escapeHtml(s.heading)}</h2>${s.paragraphs
            .map((p) => `<p>${escapeHtml(p)}</p>`)
            .join('')}${
            s.bulletPoints
              ? `<ul>${s.bulletPoints
                  .map((b) => `<li>${escapeHtml(b)}</li>`)
                  .join('')}</ul>`
              : ''
          }</section>`
      )
      .join('')}<h2>Related Products &amp; Resources</h2><ul>${guide.relatedLinks
      .map((l) => `<li><a href="${escapeHtml(l.path)}">${escapeHtml(l.label)}</a></li>`)
      .join('')}</ul></article></main>`,
  });
}

// Add all 70 Individual Product pages with FULL AEO machine-readable HTML + Schema
for (const product of allProducts) {
  const seo = getProductSeo(product);
  const aeo = getProductAeo(product, allProducts);
  const canonicalPath = getProductPath(product);
  const legacyPath = `/product/${product.id}`;
  const imgRel = resolveMediaAssetPath(product.mainImage, mediaMap);
  const categoryTitle =
    CATEGORIES.find((c) => c.id === product.category)?.title || product.category;

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: aeo.mainPurpose,
    image: [absUrl(imgRel)],
    sku: product.modelNumber || product.id,
    mpn: product.modelNumber || product.id,
    category: `${categoryTitle}${product.subCategory ? ` > ${product.subCategory}` : ''}`,
    material: product.materialDetails || 'Stainless Steel',
    brand: { '@type': 'Brand', name: product.brandLine || BUSINESS_SEO.name },
    manufacturer: { '@type': 'Organization', name: BUSINESS_SEO.name, url: SITE_URL },
    audience: {
      '@type': 'BusinessAudience',
      audienceType: aeo.industriesServed.join(', '),
    },
    url: absUrl(canonicalPath),
    additionalProperty: (product.specifications || []).map((s) => ({
      '@type': 'PropertyValue',
      name: s.label,
      value: s.value,
    })),
  };

  const variantsHtml =
    product.variants && product.variants.length > 0
      ? `<h2>Available Variants, Dimensions &amp; Weights</h2><table><thead><tr><th>Model / Variant</th><th>Dimensions (mm)</th><th>Dimensions (Inches)</th><th>Capacity</th><th>Weight</th></tr></thead><tbody>${product.variants
          .map(
            (v) =>
              `<tr><td>${escapeHtml(v.modelCode || v.label)}</td><td>${escapeHtml(
                v.dimensionsMm || '—'
              )}</td><td>${escapeHtml(v.dimensionsIn || '—')}</td><td>${escapeHtml(
                v.capacity || '—'
              )}</td><td>${escapeHtml(v.individualWeight || '—')}</td></tr>`
          )
          .join('')}</tbody></table>`
      : '';

  const specsHtml =
    product.specifications && product.specifications.length > 0
      ? `<h2>Technical Specifications</h2><dl>${product.specifications
          .map(
            (s) =>
              `<div><dt>${escapeHtml(s.label)}</dt><dd>${escapeHtml(s.value)}</dd></div>`
          )
          .join('')}</dl>`
      : '';

  const relatedHtml =
    product.relatedProductIds && product.relatedProductIds.length > 0
      ? `<h2>Related Products</h2><ul>${product.relatedProductIds
          .map((rid) => allProducts.find((p) => p.id === rid))
          .filter((rp): rp is Product => Boolean(rp))
          .map(
            (rp) =>
              `<li><a href="${getProductPath(rp)}">${escapeHtml(rp.name)}</a></li>`
          )
          .join('')}</ul>`
      : '';

  const productBody = `<main><article><p>${escapeHtml(
    categoryTitle
  )} — ${escapeHtml(product.subCategory || '')} (${escapeHtml(
    product.modelNumber || product.id
  )})</p><h1>${escapeHtml(product.name)}</h1><p>${escapeHtml(
    aeo.mainPurpose
  )}</p><p>${escapeHtml(seo.overview)}</p><img src="${escapeHtml(
    imgRel
  )}" alt="${escapeHtml(seo.imageAlt)}" />${variantsHtml}${specsHtml}<h2>Applications</h2><ul>${seo.applications
    .map((a) => `<li>${escapeHtml(a)}</li>`)
    .join('')}</ul><h2>Benefits</h2><ul>${seo.benefits
    .map((b) => `<li>${escapeHtml(b)}</li>`)
    .join('')}</ul><h2>Industries Served</h2><ul>${aeo.industriesServed
    .map((ind) => `<li>${escapeHtml(ind)}</li>`)
    .join('')}</ul><p>${escapeHtml(aeo.supplyInfo)}</p>${renderFaqHtml(
    `Frequently Asked Questions About ${product.name}`,
    aeo.faqs
  )}${relatedHtml}</article></main>`;

  routeSpecs.push({
    routePath: canonicalPath,
    canonicalPath,
    title: seo.seoTitle,
    description: seo.metaDescription,
    keywords: seo.keywords,
    ogType: 'product',
    image: imgRel,
    schemas: [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: categoryTitle, path: `/products/${product.category}` },
        { name: product.name, path: canonicalPath },
      ]),
      productSchema,
      faqSchema(aeo.faqs),
    ],
    bodyHtml: productBody,
  });

  if (legacyPath !== canonicalPath) {
    routeSpecs.push({
      routePath: legacyPath,
      canonicalPath,
      title: seo.seoTitle,
      description: seo.metaDescription,
      keywords: seo.keywords,
      ogType: 'product',
      image: imgRel,
      noindex: true,
      schemas: [],
      bodyHtml: productBody,
    });
  }
}

for (const spec of routeSpecs) {
  writeDistRoute(spec.routePath, buildRouteHtml(spec));
}

// Generate AI-crawler friendly robots.txt
const robotsTxt = `User-agent: *
Allow: /
Disallow: /admin

User-agent: OAI-SearchBot
Allow: /
Disallow: /admin

User-agent: GPTBot
Allow: /
Disallow: /admin

User-agent: ChatGPT-User
Allow: /
Disallow: /admin

User-agent: PerplexityBot
Allow: /
Disallow: /admin

User-agent: Googlebot
Allow: /
Disallow: /admin

User-agent: Google-Extended
Allow: /
Disallow: /admin

User-agent: Bingbot
Allow: /
Disallow: /admin

User-agent: ClaudeBot
Allow: /
Disallow: /admin

User-agent: Applebot-Extended
Allow: /
Disallow: /admin

Sitemap: ${SITE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf8');
fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');

// Generate sitemap.xml
const sitemapEntries: Array<{
  loc: string;
  priority: string;
  changefreq: string;
  lastmod: string;
  image?: { loc: string; title: string; caption: string };
}> = [
  { loc: absUrl('/'), priority: '1.0', changefreq: 'weekly', lastmod: TODAY },
  { loc: absUrl('/products'), priority: '0.9', changefreq: 'weekly', lastmod: TODAY },
  {
    loc: absUrl('/products/kitchenware-home-utility'),
    priority: '0.9',
    changefreq: 'weekly',
    lastmod: TODAY,
  },
  {
    loc: absUrl('/products/gn-pans'),
    priority: '0.9',
    changefreq: 'weekly',
    lastmod: TODAY,
  },
  {
    loc: absUrl('/products/commercial-kitchen-equipment'),
    priority: '0.9',
    changefreq: 'weekly',
    lastmod: TODAY,
  },
  { loc: absUrl('/about'), priority: '0.7', changefreq: 'monthly', lastmod: TODAY },
  { loc: absUrl('/quote'), priority: '0.7', changefreq: 'monthly', lastmod: TODAY },
  { loc: absUrl('/guides'), priority: '0.8', changefreq: 'weekly', lastmod: TODAY },
];

for (const g of SEO_GUIDES) {
  sitemapEntries.push({
    loc: absUrl(`/guides/${g.slug}`),
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: g.updatedDate,
    image: {
      loc: absUrl(g.heroImage),
      title: g.title,
      caption: g.heroImageAlt,
    },
  });
}

for (const p of allProducts) {
  const seo = getProductSeo(p);
  const slug = getProductSlug(p);
  const imgRel = resolveMediaAssetPath(p.mainImage, mediaMap);
  sitemapEntries.push({
    loc: absUrl(`/product/${slug}`),
    priority: '0.85',
    changefreq: 'monthly',
    lastmod: TODAY,
    image: {
      loc: absUrl(imgRel),
      title: p.name,
      caption: seo.imageAlt,
    },
  });
}

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemapEntries
  .map(
    (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>${
      entry.image
        ? `
    <image:image>
      <image:loc>${escapeXml(entry.image.loc)}</image:loc>
      <image:title>${escapeXml(entry.image.title)}</image:title>
      <image:caption>${escapeXml(entry.image.caption)}</image:caption>
    </image:image>`
        : ''
    }
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

// Generate /llms.txt (AI-readable site guide) & /llms-full.txt (complete structured catalogue facts)
const llmsTxt = `# ${BUSINESS_SEO.name}

> ${BUSINESS_SEO.description}

## Business Identity & Location
- Legal / Brand Name: ${BUSINESS_SEO.name} (Commercial equipment brand line: THE SILVER LINING)
- Address: ${BUSINESS_SEO.streetAddress}, ${BUSINESS_SEO.addressLocality}, ${BUSINESS_SEO.addressRegion} ${BUSINESS_SEO.postalCode}, India
- Service Areas: ${BUSINESS_SEO.areaServed.join(', ')}
- Phone: ${BUSINESS_SEO.phonePrimary}, ${BUSINESS_SEO.phoneSecondary}
- WhatsApp B2B Enquiries: ${BUSINESS_SEO.whatsappNumber}
- Email: ${BUSINESS_SEO.email}
- Website: ${SITE_URL}
- Sitemap: ${SITE_URL}/sitemap.xml
- Extended Product Reference: ${SITE_URL}/llms-full.txt

## Main Website Sections
- [Homepage](${SITE_URL}/): Overview of stainless steel kitchenware, GN pans, commercial kitchen equipment & manufacturing capabilities
- [All Products Catalogue](${SITE_URL}/products): Full 70-product B2B stainless steel & commercial equipment catalogue
- [Kitchenware & Home Utility](${SITE_URL}/products/kitchenware-home-utility): Sweet shop trays (Barfi, Rasgulla, Sandesh, Taper, Jumbo, Golden), Masal Danis, Glass Stands & Pooja utility items
- [GN Pans & Accessories](${SITE_URL}/products/gn-pans): Standardised Gastronorm pans (2/1 to 1/9), GN lids & stainless steel ice cream pans with lids
- [Commercial Kitchen Equipment (THE SILVER LINING)](${SITE_URL}/products/commercial-kitchen-equipment): Electric fryers, stone pizza ovens, contact grills, induction cookers, griddles, toasters, salamanders, waffle bakers & momo steamers
- [About Us & Manufacturing](${SITE_URL}/about): Hathras factory capabilities, quality commitment & wholesale distribution
- [Request a Quote & Contact](${SITE_URL}/quote): B2B multi-item quotation builder & factory contact details

## Buying Guides & Technical Articles
${SEO_GUIDES.map((g) => `- [${g.title}](${SITE_URL}/guides/${g.slug}): ${g.metaDescription}`).join('\n')}

## Product Catalogue Index (70 Products)
${CATEGORIES.map((cat) => {
  const catProducts = allProducts.filter((p) => p.category === cat.id);
  return `### ${cat.title} (${catProducts.length} Products)\n${catProducts
    .map(
      (p) =>
        `- [${p.name}${p.modelNumber ? ` (${p.modelNumber})` : ''}](${SITE_URL}${getProductPath(
          p
        )}): ${p.description}`
    )
    .join('\n')}`;
}).join('\n\n')}
`;

const llmsFullTxt = `# ${BUSINESS_SEO.name} — Complete Product & Specification Reference

> Verified catalog data from ${SITE_URL}. Location: ${BUSINESS_SEO.streetAddress}, ${BUSINESS_SEO.addressLocality}, ${BUSINESS_SEO.addressRegion} ${BUSINESS_SEO.postalCode}, India. Contact: ${BUSINESS_SEO.phonePrimary} / ${BUSINESS_SEO.email}.

${allProducts
  .map((p) => {
    const aeo = getProductAeo(p, allProducts);
    const specs = (p.specifications || []).map((s) => `${s.label}: ${s.value}`).join(' | ');
    const variants = (p.variants || [])
      .map(
        (v) =>
          `  - ${v.modelCode || v.label}${v.dimensionsMm ? ` | ${v.dimensionsMm} mm` : ''}${
            v.dimensionsIn ? ` | ${v.dimensionsIn} in` : ''
          }${v.capacity ? ` | ${v.capacity}` : ''}${
            v.individualWeight ? ` | Weight: ${v.individualWeight}` : ''
          }`
      )
      .join('\n');
    return `## ${p.name} (${p.modelNumber || p.id})
- URL: ${SITE_URL}${getProductPath(p)}
- Category: ${p.category} > ${p.subCategory || ''}
- Purpose: ${aeo.mainPurpose}
- Industries Served: ${aeo.industriesServed.join(', ')}
- Specifications: ${specs || 'Contact for full specifications'}${
      variants ? `\n- Variants:\n${variants}` : ''
    }`;
  })
  .join('\n\n')}
`;

fs.writeFileSync(path.join(PUBLIC_DIR, 'llms.txt'), llmsTxt, 'utf8');
fs.writeFileSync(path.join(DIST_DIR, 'llms.txt'), llmsTxt, 'utf8');
fs.writeFileSync(path.join(PUBLIC_DIR, 'llms-full.txt'), llmsFullTxt, 'utf8');
fs.writeFileSync(path.join(DIST_DIR, 'llms-full.txt'), llmsFullTxt, 'utf8');

console.log(
  `[SEO+AEO] Generated sitemap.xml (${sitemapEntries.length} URLs), robots.txt (AI bots configured), llms.txt, llms-full.txt, and ${routeSpecs.length} pre-rendered HTML routes (Site URL: ${SITE_URL}).`
);
