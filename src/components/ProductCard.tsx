import { MessageCircle } from 'lucide-react';
import type { Product } from '../types/catalog';
import { useStore } from '../context/StoreContext';
import { getProductPath, getProductSeo } from '../lib/productSeoData';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  onNavigate: (path: string) => void;
  onQuickAddQuote?: (product: Product) => void;
}

export function ProductCard({ product, onNavigate }: ProductCardProps) {
  const { getCategoryDisplay, getWhatsAppUrl } = useStore();
  const category = getCategoryDisplay(product.category);
  const detailPath = getProductPath(product);
  const seoProfile = getProductSeo(product);

  return (
    <article className="bg-white border border-[#B8B8B3]/70 flex flex-col justify-between transition-colors duration-200 hover:border-black">
      <div>
        <a
          href={detailPath}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(detailPath);
          }}
          className="block aspect-[4/3] border-b border-[#B8B8B3]/40 overflow-hidden focus-visible:outline-none"
        >
          <ProductVisual
            src={product.mainImage}
            alt={seoProfile.imageAlt}
            modelNumber={product.modelNumber}
            isPlaceholder={product.isPlaceholder}
            position={product.mainImagePosition}
            fit={product.mainImageFit}
            adminProduct={product}
          />
        </a>

        <div className="p-6">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#292321]/65 mb-2">
            <span>{product.subCategory || category.title}</span>
            {product.modelNumber && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-[#5B1018] font-medium">
                  {product.modelNumber}
                </span>
              </>
            )}
          </div>

          <h3 className="font-display text-lg font-semibold text-black leading-snug">
            <a
              href={detailPath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(detailPath);
              }}
              className="hover:text-[#5B1018] transition-colors"
            >
              {product.name}
            </a>
          </h3>

          {product.isAvailable === false && (
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5B1018]">
              Currently Unavailable
            </p>
          )}
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-[#F5F5F5] grid grid-cols-1 sm:grid-cols-[0.85fr_1.15fr] gap-2 items-stretch">
        <a
          href={detailPath}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(detailPath);
          }}
          className="inline-flex items-center justify-center min-h-[40px] py-2 px-3 border border-black bg-white text-black text-[10px] xl:text-[11px] font-semibold tracking-[0.05em] uppercase text-center hover:bg-[#F5F5F5] transition-colors whitespace-nowrap"
        >
          View Details
        </a>

        <a
          href={getWhatsAppUrl(
            `Hello SHREE DURGA STEELS, I would like to get a quote for: ${product.name}${product.modelNumber ? ` (${product.modelNumber})` : ''}`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 min-h-[40px] py-2 px-2.5 bg-[#5B1018] text-white text-[10px] xl:text-[11px] font-semibold tracking-[0.03em] uppercase text-center hover:bg-[#430b11] transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
          <span>Quote on WhatsApp</span>
        </a>
      </div>
    </article>
  );
}
