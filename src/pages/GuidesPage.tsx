import { ArrowLeft, ArrowRight, BookOpen, MessageCircle } from 'lucide-react';
import { SEO_GUIDES, getGuideBySlug } from '../data/guidesData';
import { useStore } from '../context/StoreContext';
import { buildBreadcrumbSchema, useSeo } from '../lib/useSeo';
import { buildCanonicalUrl, toAbsoluteUrl, BUSINESS_SEO } from '../lib/seoConfig';

interface GuidesPageProps {
  slug?: string;
  onNavigate: (path: string) => void;
}

export function GuidesPage({ slug, onNavigate }: GuidesPageProps) {
  const { getWhatsAppUrl } = useStore();
  const article = slug ? getGuideBySlug(slug) : undefined;

  // Dynamic SEO for both Article view and Index view
  useSeo(
    article
      ? {
          title: article.seoTitle,
          description: article.metaDescription,
          path: `/guides/${article.slug}`,
          keywords: article.keywords,
          image: article.heroImage,
          ogType: 'article',
          schemas: [
            buildBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Buying Guides', path: '/guides' },
              { name: article.title, path: `/guides/${article.slug}` },
            ]),
            {
              '@context': 'https://schema.org',
              '@type': 'BlogPosting',
              headline: article.title,
              description: article.metaDescription,
              image: [toAbsoluteUrl(article.heroImage)],
              datePublished: article.publishedDate,
              dateModified: article.updatedDate,
              author: {
                '@type': 'Organization',
                name: BUSINESS_SEO.name,
              },
              publisher: {
                '@type': 'Organization',
                name: BUSINESS_SEO.name,
                logo: {
                  '@type': 'ImageObject',
                  url: toAbsoluteUrl(BUSINESS_SEO.logoImage),
                },
              },
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': buildCanonicalUrl(`/guides/${article.slug}`),
              },
            },
          ],
        }
      : {
          title:
            'Commercial Kitchen & Stainless Steel Buying Guides | SHREE DURGA STEELS India',
          description:
            'Technical B2B guides on choosing stainless steel commercial kitchen equipment, GN pan sizes, hotel supplies, and restaurant setups in India.',
          path: '/guides',
          keywords: [
            'commercial kitchen equipment buying guide India',
            'GN pans size guide',
            'hotel stainless steel equipment guide',
            'restaurant kitchen setup India',
          ],
          schemas: [
            buildBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Buying Guides', path: '/guides' },
            ]),
            {
              '@context': 'https://schema.org',
              '@type': 'CollectionPage',
              name: 'Commercial Kitchen & Stainless Steel Buying Guides',
              description:
                'Industry guides on commercial kitchen equipment, GN pans, and stainless steel kitchenware manufacturing in India.',
              url: buildCanonicalUrl('/guides'),
            },
          ],
        }
  );

  if (slug && !article) {
    return (
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-20 text-center space-y-5">
        <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#5B1018]">
          Resource Not Found
        </p>
        <h1 className="font-display text-3xl font-semibold text-black">
          Guide Article Not Found
        </h1>
        <p className="text-sm text-[#292321]/75 max-w-md mx-auto">
          Browse our full collection of commercial kitchen equipment, GN pans, and hospitality buying guides.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/guides')}
          className="px-6 py-3 bg-black text-white text-xs font-semibold tracking-[0.08em] uppercase hover:bg-[#292321] transition-colors"
        >
          View All Guides
        </button>
      </div>
    );
  }

  if (article) {
    const otherGuides = SEO_GUIDES.filter((g) => g.slug !== article.slug).slice(0, 3);

    return (
      <div className="bg-white">
        <section className="bg-[#F5F5F5] border-b border-[#B8B8B3]/60 py-12 md:py-16">
          <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-10">
            <nav
              aria-label="Breadcrumb"
              className="text-xs text-[#292321]/65 mb-5 flex flex-wrap items-center gap-2"
            >
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="hover:text-black"
              >
                Home
              </a>
              <span aria-hidden="true">/</span>
              <a
                href="/guides"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/guides');
                }}
                className="hover:text-black"
              >
                Buying Guides
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-black font-medium truncate">{article.title}</span>
            </nav>

            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.1em] uppercase text-[#5B1018] mb-3">
              <span>{article.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#292321]/65">{article.readTime}</span>
            </div>

            <h1 className="font-display text-3xl md:text-4xl font-semibold text-black tracking-tight leading-tight">
              {article.title}
            </h1>

            <p className="mt-4 text-base text-[#292321]/85 leading-relaxed max-w-3xl">
              {article.summary}
            </p>
          </div>
        </section>

        <article className="py-12 md:py-16 border-b border-[#B8B8B3]/60">
          <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
            <div className="border border-[#B8B8B3]/70 bg-[#F5F5F5] aspect-[16/9] max-h-[420px] overflow-hidden">
              <img
                src={article.heroImage}
                alt={article.heroImageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-10">
              {article.sections.map((section, idx) => (
                <section key={idx} className="space-y-4">
                  <h2 className="font-display text-xl md:text-2xl font-semibold text-black">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm md:text-base text-[#292321]/85 leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}
                  {section.bulletPoints && section.bulletPoints.length > 0 && (
                    <ul className="border-l-2 border-[#5B1018] bg-[#F5F5F5] p-5 space-y-2.5 text-sm text-[#292321]/90">
                      {section.bulletPoints.map((bp, bIdx) => (
                        <li key={bIdx} className="leading-relaxed">
                          • {bp}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Contextual Internal Links */}
            <div className="border border-[#B8B8B3]/70 bg-[#F5F5F5] p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-lg font-semibold text-black">
                Explore Featured Equipment &amp; Products Mentioned in This Guide
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {article.relatedLinks.map((link) => (
                  <a
                    key={link.path}
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.path);
                    }}
                    className="flex items-center justify-between gap-3 bg-white border border-[#B8B8B3]/70 px-4 py-3 text-xs font-semibold text-black hover:border-black hover:text-[#5B1018] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#B8B8B3]/50">
              <a
                href="/guides"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/guides');
                }}
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#292321] hover:text-black"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>All Buying Guides</span>
              </a>

              <a
                href={getWhatsAppUrl(
                  `Hello SHREE DURGA STEELS, I read "${article.title}" and would like a B2B product quotation.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#5B1018] text-white text-xs font-semibold tracking-[0.08em] uppercase hover:bg-[#430b11] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Consult on WhatsApp</span>
              </a>
            </div>
          </div>
        </article>

        {/* Related Guides */}
        <section className="py-14 bg-[#F5F5F5]">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
            <h2 className="font-display text-2xl font-semibold text-black mb-8">
              More Industry &amp; Equipment Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherGuides.map((g) => (
                <article
                  key={g.slug}
                  className="bg-white border border-[#B8B8B3]/70 p-6 flex flex-col justify-between hover:border-black transition-colors"
                >
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#5B1018] mb-2">
                      {g.categoryLabel} · {g.readTime}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-black mb-2">
                      <a
                        href={`/guides/${g.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/guides/${g.slug}`);
                        }}
                        className="hover:text-[#5B1018] transition-colors"
                      >
                        {g.title}
                      </a>
                    </h3>
                    <p className="text-xs text-[#292321]/75 leading-relaxed mb-5">
                      {g.summary}
                    </p>
                  </div>
                  <a
                    href={`/guides/${g.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/guides/${g.slug}`);
                    }}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase text-black hover:text-[#5B1018]"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-[70vh]">
      <section className="bg-[#F5F5F5] border-b border-[#B8B8B3]/60 py-14 md:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-[#292321]/65 mb-4 flex items-center gap-2"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-black"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-black font-medium">Buying Guides &amp; Resources</span>
          </nav>
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#5B1018] mb-2">
            Technical B2B Resources · India
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-semibold text-black tracking-tight max-w-3xl">
            Commercial Kitchen &amp; Stainless Steel Equipment Guides
          </h1>
          <p className="mt-4 text-base text-[#292321]/80 max-w-2xl leading-relaxed">
            In-depth procurement guides for hoteliers, restaurant founders, caterers, and wholesale stainless steel kitchenware buyers across Uttar Pradesh, Delhi NCR, and Pan-India.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SEO_GUIDES.map((guide) => (
              <article
                key={guide.slug}
                className="bg-white border border-[#B8B8B3]/70 flex flex-col justify-between hover:border-black transition-colors"
              >
                <div>
                  <a
                    href={`/guides/${guide.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/guides/${guide.slug}`);
                    }}
                    className="block aspect-[16/10] bg-[#F5F5F5] border-b border-[#B8B8B3]/50 overflow-hidden"
                  >
                    <img
                      src={guide.heroImage}
                      alt={guide.heroImageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </a>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.08em] uppercase text-[#5B1018]">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{guide.categoryLabel}</span>
                      <span className="text-[#292321]/50">· {guide.readTime}</span>
                    </div>
                    <h2 className="font-display text-xl font-semibold text-black leading-snug">
                      <a
                        href={`/guides/${guide.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/guides/${guide.slug}`);
                        }}
                        className="hover:text-[#5B1018] transition-colors"
                      >
                        {guide.title}
                      </a>
                    </h2>
                    <p className="text-sm text-[#292321]/75 leading-relaxed">
                      {guide.summary}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-[#F5F5F5]">
                  <a
                    href={`/guides/${guide.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/guides/${guide.slug}`);
                    }}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase text-black hover:text-[#5B1018]"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
