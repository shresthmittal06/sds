import { useEffect } from 'react';
import {
  BUSINESS_SEO,
  buildCanonicalUrl,
  getSiteUrl,
  toAbsoluteUrl,
} from './seoConfig';

export interface SeoParams {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  ogType?: 'website' | 'product' | 'article';
  noindex?: boolean;
  schemas?: Record<string, unknown>[];
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector(
    `meta[${attrName}="${attrValue}"]`
  ) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function buildOrganizationSchema(): Record<string, unknown> {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${siteUrl}/#organization`,
    name: BUSINESS_SEO.name,
    alternateName: BUSINESS_SEO.alternateName,
    url: siteUrl,
    logo: toAbsoluteUrl(BUSINESS_SEO.logoImage),
    image: toAbsoluteUrl(BUSINESS_SEO.defaultOgImage),
    description: BUSINESS_SEO.description,
    email: BUSINESS_SEO.email,
    telephone: BUSINESS_SEO.phonePrimary,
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
}

export function buildWebSiteSchema(): Record<string, unknown> {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: siteUrl,
    name: BUSINESS_SEO.name,
    description: BUSINESS_SEO.tagline,
    publisher: { '@id': `${siteUrl}/#organization` },
    inLanguage: 'en-IN',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteUrl}/products?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function useSeo({
  title,
  description,
  path,
  keywords,
  image,
  ogType = 'website',
  noindex = false,
  schemas = [],
}: SeoParams) {
  const serializedSchemas = JSON.stringify(schemas);
  const serializedKeywords = (keywords || []).join(', ');

  useEffect(() => {
    const canonicalUrl = buildCanonicalUrl(path);
    const ogImage = toAbsoluteUrl(image);

    document.title = title;
    upsertMeta('name', 'description', description);
    if (serializedKeywords) {
      upsertMeta('name', 'keywords', serializedKeywords);
    }
    upsertMeta(
      'name',
      'robots',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    upsertCanonical(canonicalUrl);

    // Open Graph
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', BUSINESS_SEO.name);
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImage);

    // Twitter Cards
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImage);

    // Clear previous dynamic SEO JSON-LD scripts and inject current page schemas
    const existing = document.head.querySelectorAll('script[data-seo-managed="true"]');
    existing.forEach((node) => node.remove());

    const baseSchemas: Record<string, unknown>[] = noindex
      ? []
      : [buildOrganizationSchema(), buildWebSiteSchema(), ...JSON.parse(serializedSchemas)];

    for (const schema of baseSchemas) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-managed', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [
    title,
    description,
    path,
    serializedKeywords,
    image,
    ogType,
    noindex,
    serializedSchemas,
  ]);
}
