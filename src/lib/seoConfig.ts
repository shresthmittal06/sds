export const BUSINESS_SEO = {
  name: 'SHREE DURGA STEELS',
  alternateName: 'Shree Durga Steels Hathras',
  legalName: 'SHREE DURGA STEELS',
  tagline: 'Stainless Steel Kitchenware, GN Pans & Commercial Kitchen Equipment Manufacturer in India',
  description:
    'SHREE DURGA STEELS is a stainless steel manufacturer and B2B supplier in Hathras, Uttar Pradesh, India, producing stainless steel kitchenware, sweet shop trays, GN pans, and commercial kitchen equipment for hotels, restaurants, caterers, and wholesale distributors across Uttar Pradesh, Agra, Delhi NCR, and Pan-India.',
  email: 'infoshridurgasteels@gmail.com',
  phonePrimary: '+91 9997890127',
  phoneSecondary: '+91 8445077779',
  whatsappNumber: '+91 7017823423',
  streetAddress: 'In-front of Ganesh City Colony, Kalwari Road, Near FCI Godown',
  addressLocality: 'Hathras',
  addressRegion: 'Uttar Pradesh',
  postalCode: '204101',
  addressCountry: 'IN',
  areaServed: [
    'Hathras',
    'Agra',
    'Aligarh',
    'Mathura',
    'Uttar Pradesh',
    'Delhi NCR',
    'Noida',
    'Gurugram',
    'India',
  ],
  defaultOgImage: '/images/about_manufacturing_craft_1794728250935.jpg',
  logoImage: '/images/brand-banner.png',
} as const;

const FALLBACK_SITE_URL = 'https://shreedurgasteels.vercel.app';

/**
 * Resolves the canonical base URL without trailing slash.
 * Uses VITE_SITE_URL when configured, otherwise current browser origin (for non-localhost) or fallback.
 */
export function getSiteUrl(): string {
  const envUrl =
    typeof import.meta !== 'undefined' && import.meta.env
      ? (import.meta.env.VITE_SITE_URL as string | undefined)
      : undefined;

  if (envUrl && envUrl.trim()) {
    return envUrl.trim().replace(/\/+$/, '');
  }

  if (typeof window !== 'undefined' && window.location?.origin) {
    const origin = window.location.origin;
    if (!origin.includes('localhost') && !origin.includes('127.0.0.1')) {
      return origin.replace(/\/+$/, '');
    }
  }

  return FALLBACK_SITE_URL;
}

export function buildCanonicalUrl(path: string): string {
  const base = getSiteUrl();
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized === '/' ? '/' : normalized.replace(/\/+$/, '')}`;
}

export function toAbsoluteUrl(assetOrPath?: string): string {
  if (!assetOrPath) return `${getSiteUrl()}${BUSINESS_SEO.defaultOgImage}`;
  if (/^https?:\/\//i.test(assetOrPath)) return assetOrPath;
  const clean = assetOrPath.startsWith('/') ? assetOrPath : `/${assetOrPath}`;
  return `${getSiteUrl()}${clean}`;
}
