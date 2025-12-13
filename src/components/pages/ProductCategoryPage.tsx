import { useParams, useNavigate } from 'react-router-dom';
import { useCategory, useProductsByCategory } from '../../hooks/useMedia';
import { strapiImageUrl, STRAPI_URL } from '../../lib/strapi';
import svgPaths from "../../imports/svg-tqfzhj6hik";
import imgContainer from "figma:asset/5c630bc29d41ef8bd3671227fa3f1a7a04e02690.png";
import imgImageWithFallback4 from "figma:asset/ce09801d9985dc6358d6660a48fed0431ef797ae.png";
import { motion } from 'motion/react';

export function ProductCategoryPage() {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();

  // Try to fetch products by category slug first (preferred)
  const { data: products = [], isLoading: productsLoading, isError: productsError } = useProductsByCategory(category);
  // Also fetch category metadata for hero if available
  const { data: cat, isLoading: catLoading, isError: catError } = useCategory(category);

  const loading = productsLoading || catLoading;
  const isError = productsError || catError;

  if (loading) {
    return (
      <div className="bg-[#f6f6f6] min-h-screen" dir="rtl">
        <div className="relative bg-gradient-to-b from-[#13499d] to-[#0f1629] min-h-[260px] md:min-h-[320px]">
          <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full bg-blue-900/30 animate-pulse" />
          </div>
          <div className="relative container mx-auto px-4 max-w-[1200px] h-full flex flex-col justify-center items-start text-right py-12 md:py-14 animate-pulse">
            <div className="h-10 md:h-14 w-48 md:w-64 bg-white/30 rounded mb-4" />
            <div className="h-5 md:h-6 w-56 md:w-80 bg-blue-100/50 rounded" />
          </div>
        </div>

        <div className="container mx-auto px-4 py-8 md:py-16 max-w-[1200px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl overflow-hidden border border-[#d6d6d6] flex flex-col animate-pulse"
              >
                <div className="h-48 md:h-[192px] bg-gray-200" />
                <div className="p-4 md:p-6 space-y-3 flex-1">
                  <div className="h-5 w-2/3 bg-gray-200 rounded" />
                  <div className="h-4 w-full bg-gray-200 rounded" />
                  <div className="h-4 w-5/6 bg-gray-200 rounded" />
                  <div className="h-4 w-1/2 bg-gray-200 rounded mt-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  if (isError) return <div className="container mx-auto px-4 py-12 text-red-600">تعذر تحميل الفئة أو المنتجات.</div>;
  if (!cat && (!products || products.length === 0)) return <div className="container mx-auto px-4 py-12">الفئة غير موجودة أو لا تحتوي على منتجات</div>;

  // Normalize products array (items may be raw objects returned by useProductsByCategory)
  const normalized = (Array.isArray(products) ? products : []).map((p: any) => {
    // Prefer `p.image` provided by the hook (already normalized), then fall back to raw shapes.
    const candidate = p.image
      ?? p.attributes?.image
      ?? (p.raw && (p.raw.image || (p.raw.attributes && p.raw.attributes.image)))
      ?? (Array.isArray(p.images) && p.images.length ? p.images[0] : undefined)
      ?? (Array.isArray(p.raw?.images) && p.raw.images.length ? p.raw.images[0] : undefined)
      ?? (Array.isArray(p.raw?.attributes?.images) && p.raw.attributes.images.length ? p.raw.attributes.images[0] : undefined);
    let primary: string | undefined;
    if (typeof candidate === 'string') {
      primary = strapiImageUrl(candidate) || (candidate.startsWith('/') ? `${STRAPI_URL.replace(/\/$/, '')}${candidate}` : candidate);
    } else if (candidate) {
      // candidate may be an object with url or formats
      const nested = candidate.formats?.large?.url
        || candidate.formats?.medium?.url
        || candidate.formats?.small?.url
        || candidate.formats?.thumbnail?.url
        || candidate.url
        || candidate.attributes?.url
        || candidate.data?.attributes?.url;
      if (nested) primary = strapiImageUrl(nested) || (nested.startsWith('/') ? `${STRAPI_URL.replace(/\/$/, '')}${nested}` : nested);
      else if (candidate.name) primary = `${STRAPI_URL.replace(/\/$/, '')}/uploads/${candidate.name}`;
      else primary = strapiImageUrl(candidate) || undefined;
    }

    return {
      id: p.id,
      title: p.title || p.name,
      description: p.description || p.short_description,
      image: primary || imgImageWithFallback4,
      slug: p.slug,
      raw: p,
    };
  });

  return (
    <div className="bg-[#f6f6f6] min-h-screen" dir="rtl">
      <div className="relative bg-gradient-to-b from-[#13499d] to-[#0f1629] min-h-[260px] md:min-h-[320px]">
        <div className="absolute inset-0 opacity-20">
          <img alt="" className="w-full h-full object-cover" src={imgContainer} />
        </div>

        <div className="relative container mx-auto px-4 max-w-[1200px] h-full flex flex-col justify-center items-start text-right py-12 md:py-14">
          <h1 className="text-3xl md:text-5xl text-white mb-3 md:mb-4">{cat?.name || 'المنتجات'}</h1>
          <p className="text-base md:text-xl text-blue-100 mb-6 md:mb-8">{cat?.description || 'المنتجات'}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-16 max-w-[1200px]">
        {normalized.length === 0 ? (
          <div className="text-center py-16">
            <h3 className="text-2xl text-gray-600 mb-2">لا توجد منتجات في هذه الفئة</h3>
            <p className="text-gray-500">جرب تصفح فئات أخرى</p>
          </div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.05 }}
          >
            {normalized.map((product: any, index: number) => (
              <motion.button
                key={product.id}
                onClick={() => navigate(`/products/${category}/${product.slug || product.id}`)}
                className="bg-white rounded-xl overflow-hidden border border-[#d6d6d6] text-right group block bg-transparent flex flex-col"
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="relative h-48 md:h-[192px] overflow-hidden bg-gray-50">
                  {product.image ? (
                    <img src={product.image} alt={product.title} className="absolute inset-0 w-full h-full object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400">لا توجد صورة</div>
                  )}
                  <div className="absolute bottom-4 left-4 bg-amber-500 text-white px-3 py-1 rounded-full text-sm">{String(index + 1).padStart(2, '0')}</div>
                </div>

                <div className="p-4 md:p-6 flex flex-col flex-1">
                  <h3 className="text-[#303030] text-lg md:text-xl mb-2 text-right group-hover:text-[#13499d] transition-colors">{product.title}</h3>
                  <p className="text-[#4a5565] text-sm md:text-base mb-4 text-right">{product.description}</p>
                  <div className="mt-auto flex items-center justify-end gap-2 text-[#13499d]">
                    <span className="text-sm">عرض التفاصيل</span>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                      <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
