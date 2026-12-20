import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BUSINESS_SEO } from '../src/lib/seoConfig';
import { getProductPath, getProductSeo, getProductSlug } from '../src/lib/productSeoData';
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
    : 'https://shreedurgasteels.vercel.app');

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
    .replace(/https:\/\/shreedurgasteels\.vercel\.app/g, SITE_URL);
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
  logo: absUrl(BUSINESS_SEO.logoImage),
  image: absUrl(BUSINESS_SEO.defaultOgImage),
  description: BUSINESS_SEO.description,
  email: BUSINESS_SEO.email,
  telephone: BUSINESS_SEO.phonePrimary,
  address: {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS_SEO.streetAddress,
    addressLocality: BUSINESS_SEO.addressLocality,
    addressRegion: BUSINESS_SEO.addressRegion,
    postalCode: BUSINESS_SEO.postalCode,
    addressCountry: BUSINESS_SEO.addressCountry,
  },
  areaServed: BUSINESS_SEO.areaServed,
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: BUSINESS_SEO.name,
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
    schemas: [breadcrumbSchema([{ name: 'Home', path: '/' }])],
    bodyHtml: `<main><h1>ENGINEERED FOR QUALITY. BUILT FOR EVERY KITCHEN.</h1><p>${escapeHtml(BUSINESS_SEO.description)}</p><ul>${CATEGORIES.map((c) => `<li><a href="/products/${c.id}">${escapeHtml(c.title)}</a></li>`).join('')}<li><a href="/guides">Buying Guides</a></li></ul></main>`,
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
    ],
    bodyHtml: `<main><h1>All Stainless Steel Products</h1><ul>${allProducts.map((p) => `<li><a href="${getProductPath(p)}">${escapeHtml(p.name)}</a></li>`).join('')}</ul></main>`,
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
    ],
    bodyHtml: `<main><h1>Kitchenware &amp; Home Utility</h1><ul>${allProducts.filter((p) => p.category === 'kitchenware-home-utility').map((p) => `<li><a href="${getProductPath(p)}">${escapeHtml(p.name)}</a></li>`).join('')}</ul></main>`,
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
    ],
    bodyHtml: `<main><h1>GN Pans &amp; Accessories</h1><ul>${allProducts.filter((p) => p.category === 'gn-pans').map((p) => `<li><a href="${getProductPath(p)}">${escapeHtml(p.name)}</a></li>`).join('')}</ul></main>`,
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
    ],
    bodyHtml: `<main><h1>Commercial Kitchen Equipment</h1><ul>${allProducts.filter((p) => p.category === 'commercial-kitchen-equipment').map((p) => `<li><a href="${getProductPath(p)}">${escapeHtml(p.name)}</a></li>`).join('')}</ul></main>`,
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
    ],
    bodyHtml: `<main><h1>About SHREE DURGA STEELS</h1><p>${escapeHtml(BUSINESS_SEO.description)}</p><p>${escapeHtml(BUSINESS_SEO.streetAddress)}, ${escapeHtml(BUSINESS_SEO.addressLocality)}, ${escapeHtml(BUSINESS_SEO.addressRegion)} ${BUSINESS_SEO.postalCode}</p></main>`,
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
    ],
    bodyHtml: `<main><h1>Request a Business Quotation</h1><p>Contact SHREE DURGA STEELS in Hathras, Uttar Pradesh at ${BUSINESS_SEO.phonePrimary} or ${BUSINESS_SEO.email}.</p></main>`,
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
    bodyHtml: `<main><h1>Contact SHREE DURGA STEELS</h1><p>${escapeHtml(BUSINESS_SEO.streetAddress)}, Hathras, UP 204101</p></main>`,
  },
  {
    routePath: '/guides',
    canonicalPath: '/guides',
    title: 'Commercial Kitchen & Stainless Steel Buying Guides | SHREE DURGA STEELS India',
    description:
      'Technical B2B guides on choosing stainless steel commercial kitchen equipment, GN pan sizes, hotel supplies, and restaurant setups in India.',
    keywords: ['commercial kitchen equipment guide India', 'GN pans guide'],
    schemas: [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Buying Guides', path: '/guides' },
      ]),
    ],
    bodyHtml: `<main><h1>Commercial Kitchen &amp; Stainless Steel Equipment Guides</h1><ul>${SEO_GUIDES.map((g) => `<li><a href="/guides/${g.slug}">${escapeHtml(g.title)}</a></li>`).join('')}</ul></main>`,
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

// Add all 5 SEO Guide routes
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
    bodyHtml: `<main><article><h1>${escapeHtml(guide.title)}</h1><p>${escapeHtml(guide.summary)}</p>${guide.sections.map((s) => `<section><h2>${escapeHtml(s.heading)}</h2>${s.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}</section>`).join('')}</article></main>`,
  });
}

// Add all 70 Individual Product pages (canonical SEO slug + legacy ID shell)
for (const product of allProducts) {
  const seo = getProductSeo(product);
  const canonicalPath = getProductPath(product);
  const legacyPath = `/product/${product.id}`;
  const imgRel = resolveMediaAssetPath(product.mainImage, mediaMap);
  const categoryTitle =
    CATEGORIES.find((c) => c.id === product.category)?.title || product.category;

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: seo.metaDescription,
    image: [absUrl(imgRel)],
    sku: product.modelNumber || product.id,
    mpn: product.modelNumber || product.id,
    category: `${categoryTitle}${product.subCategory ? ` > ${product.subCategory}` : ''}`,
    material: product.materialDetails || 'Stainless Steel',
    brand: { '@type': 'Brand', name: product.brandLine || BUSINESS_SEO.name },
    manufacturer: { '@type': 'Organization', name: BUSINESS_SEO.name, url: SITE_URL },
    url: absUrl(canonicalPath),
    additionalProperty: (product.specifications || []).map((s) => ({
      '@type': 'PropertyValue',
      name: s.label,
      value: s.value,
    })),
  };

  const productBody = `<main><article><h1>${escapeHtml(product.name)}</h1><p>${escapeHtml(seo.overview)}</p><img src="${escapeHtml(imgRel)}" alt="${escapeHtml(seo.imageAlt)}" /><h2>Applications</h2><ul>${seo.applications.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}</ul><h2>Benefits</h2><ul>${seo.benefits.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul></article></main>`;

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

// Generate robots.txt
const robotsTxt = `User-agent: *
Allow: /
Disallow: /admin

Sitemap: ${SITE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf8');
fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');

// Generate sitemap.xml (all indexable public URLs + product image tags)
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

console.log(
  `[SEO] Generated sitemap.xml (${sitemapEntries.length} URLs), robots.txt, and ${routeSpecs.length} pre-rendered route HTML shells (Site URL: ${SITE_URL}).`
);
