import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import svgPaths from "../../imports/svg-n0ansx32n6";
import imgContainer from "figma:asset/907413a460de02996c26312a55140a67f07c969e.png";
import imgImageWithFallback4 from "figma:asset/ce09801d9985dc6358d6660a48fed0431ef797ae.png";
import { useCategories } from '../../hooks/useMedia';
import { strapiImageUrl } from '../../lib/strapi';

export function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const { data: categoriesData = [], isLoading: categoriesLoading } = useCategories();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <div className="bg-[#f6f6f6] min-h-screen" dir="rtl">
      {/* Hero Section with Search */}
      <div className="relative bg-gradient-to-b from-[#13499d] to-[#0f1629] min-h-[250px] md:h-[288px] overflow-hidden">
        <motion.div className="absolute inset-0 opacity-20" initial={{ scale: 1.05 }} animate={{ scale: 1 }} transition={{ duration: 1.2 }}>
          <img alt="" className="w-full h-full object-cover" src={imgContainer} />
        </motion.div>

        <div className="relative container mx-auto px-4 max-w-[1200px] h-full flex flex-col justify-center items-start py-12 md:py-0">
          <motion.h1 className="text-3xl md:text-5xl text-white mb-3 md:mb-4 text-right" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            منتجاتنا
          </motion.h1>

          <motion.p className="text-base md:text-xl text-blue-100 mb-6 md:mb-8 text-right max-w-4xl" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            مجموعة شاملة من المعدات الصناعية وأنظمة التخزين من أفضل العلامات التجارية العالمية
          </motion.p>

          <motion.div className="relative w-full md:w-[448px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-md h-10 md:h-[36px] flex items-center px-3">
              <div className="absolute left-3">
                <motion.svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                  <path d={svgPaths.pcddfd00} stroke="#99A1AF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </motion.svg>
              </div>
              <input
                type="text"
                placeholder="البحث في المنتجات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-transparent border-0 outline-none text-white placeholder:text-[#bedbff] text-sm md:text-base w-full pr-2 pl-10"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Categories grid (shown on Products screen) */}
      <div className="container mx-auto px-4 py-8 md:py-16 max-w-[1200px]">
        {categoriesLoading ? (
          <div className="text-center py-16">
            <svg className="animate-spin mx-auto text-[#13499d] w-10 h-10" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
            </svg>
            <p className="mt-4 text-gray-600">جارٍ تحميل الفئات...</p>
          </div>
        ) : categoriesData && categoriesData.length > 0 ? (
          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6" variants={containerVariants} initial="hidden" animate="visible">
            {categoriesData.map((cat: any, index: number) => {
              const id = cat.id ?? cat.attributes?.id ?? index;
              const name = cat.name ?? cat.attributes?.name ?? cat.attributes?.title ?? `فئة ${index + 1}`;
              const slug = cat.slug ?? cat.attributes?.slug ?? id;
              // Try a variety of possible shapes for the image: direct, attributes, data, or nested url
              const baseImage = cat.image ?? cat.attributes?.image ?? cat.attributes?.thumbnail ?? cat.attributes?.media ?? cat.attributes?.image?.data ?? cat.attributes?.thumbnail?.data ?? cat.attributes?.media?.data;
              const fmt = baseImage?.formats ?? baseImage?.attributes?.formats;
              const bestFormat = fmt?.medium?.url
                || fmt?.large?.url
                || fmt?.small?.url
                || fmt?.thumbnail?.url;
              const directUrl = baseImage?.url || baseImage?.attributes?.url;
              const imageUrl = strapiImageUrl(bestFormat || directUrl || baseImage) || undefined;

              return (
                <motion.button
                  key={String(id)}
                  onClick={() => navigate(`/products/${slug}`)}
                  className="bg-white rounded-xl overflow-hidden border border-[#d6d6d6] text-right group block bg-transparent flex flex-col"
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="relative h-48 md:h-[192px] overflow-hidden bg-gray-50">
                    {imageUrl ? (
                      <img src={imageUrl} alt={name} className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-gray-400">لا توجد صورة</div>
                    )}

                    <div className="absolute bottom-4 left-4 bg-amber-500 text-white px-3 py-1 rounded-full text-sm">{String(index + 1).padStart(2, '0')}</div>
                  </div>

                  <div className="p-4 md:p-6 flex flex-col flex-1">
                    <h3 className="text-[#303030] text-lg md:text-xl mb-2 text-right group-hover:text-[#13499d] transition-colors">{name}</h3>
                    <p className="text-[#4a5565] text-sm md:text-base mb-4 text-right">{cat.description || cat.short_description || cat.attributes?.description || '-'}</p>

                    <div className="mt-auto flex items-center justify-end gap-2 text-[#13499d] group-hover:gap-3 transition-all">
                      <span className="text-sm">عرض التفاصيل</span>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                        <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-gray-400" fill="none" viewBox="0 0 24 24">
                <path d="M21 21L16.65 16.65" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <circle cx="11" cy="11" r="8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
            <h3 className="text-2xl text-gray-600 mb-2">لا توجد فئات</h3>
            <p className="text-gray-500">لا توجد فئات لعرضها حالياً</p>
          </div>
        )}
      </div>
    </div>
  );
}
