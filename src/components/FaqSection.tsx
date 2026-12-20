import type { FaqItem } from '../lib/aeoData';

interface FaqSectionProps {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  faqs: FaqItem[];
  backgroundClass?: string;
}

export function FaqSection({
  eyebrow = 'Frequently Asked Questions',
  heading,
  subheading,
  faqs,
  backgroundClass = 'bg-white',
}: FaqSectionProps) {
  if (!faqs || faqs.length === 0) return null;

  return (
    <section
      aria-label={heading}
      className={`${backgroundClass} border-t border-[#B8B8B3]/60 py-14 md:py-20`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#5B1018]">
            {eyebrow}
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-black tracking-tight">
            {heading}
          </h2>
          {subheading && (
            <p className="text-sm text-[#292321]/75 leading-relaxed">
              {subheading}
            </p>
          )}
        </div>

        <dl className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map((item, idx) => (
            <div
              key={idx}
              className="border border-[#B8B8B3]/70 bg-white p-6 space-y-2.5"
            >
              <dt className="font-display text-base font-semibold text-black leading-snug">
                {item.question}
              </dt>
              <dd className="text-sm text-[#292321]/85 leading-relaxed">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
