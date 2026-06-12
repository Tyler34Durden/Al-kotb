import { motion } from 'motion/react';
import { Package, AlertCircle, Loader2, Search, FileX } from 'lucide-react';

interface DataStateProps {
  isLoading?: boolean;
  isError?: boolean;
  isEmpty?: boolean;
  errorMessage?: string;
  emptyMessage?: string;
  loadingMessage?: string;
  type?: 'products' | 'categories' | 'solutions' | 'projects' | 'news' | 'media' | 'generic';
  children?: React.ReactNode;
  className?: string;
  retry?: () => void;
}

const icons = {
  products: Package,
  categories: Package,
  solutions: Package,
  projects: Package,
  news: Package,
  media: Package,
  generic: Package,
};

export function DataState({
  isLoading = false,
  isError = false,
  isEmpty = false,
  errorMessage = 'تعذر تحميل البيانات. الرجاء المحاولة لاحقاً.',
  emptyMessage = 'لا توجد عناصر لعرضها حالياً.',
  loadingMessage = 'جارٍ تحميل البيانات...',
  type = 'generic',
  children,
  className = '',
  retry,
}: DataStateProps) {
  // Loading State
  if (isLoading) {
    return (
      <div className={`flex flex-col items-center justify-center py-16 ${className}`} dir="rtl">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center"
        >
          <div className="relative">
            <Loader2 className="w-12 h-12 text-[#13499d] animate-spin" />
            <div className="absolute inset-0 bg-[#13499d]/10 rounded-full blur-xl" />
          </div>
          <p className="mt-4 text-gray-600 text-lg">{loadingMessage}</p>
        </motion.div>
      </div>
    );
  }

  // Error State
  if (isError) {
    return (
      <div className={`flex flex-col items-center justify-center py-16 ${className}`} dir="rtl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center text-center max-w-md px-4"
        >
          <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-4">
            <AlertCircle className="w-10 h-10 text-red-500" />
          </div>
          <h3 className="text-xl text-gray-800 mb-2 font-medium">حدث خطأ</h3>
          <p className="text-gray-500 mb-6">{errorMessage}</p>
          {retry && (
            <button
              onClick={retry}
              className="px-6 py-2 bg-[#13499d] text-white rounded-md hover:bg-blue-800 transition-colors"
            >
              إعادة المحاولة
            </button>
          )}
        </motion.div>
      </div>
    );
  }

  // Empty State
  if (isEmpty) {
    const Icon = icons[type];
    return (
      <div className={`flex flex-col items-center justify-center py-16 ${className}`} dir="rtl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center text-center max-w-md px-4"
        >
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            {type === 'products' || type === 'categories' ? (
              <Package className="w-10 h-10 text-gray-400" />
            ) : (
              <Search className="w-10 h-10 text-gray-400" />
            )}
          </div>
          <h3 className="text-xl text-gray-800 mb-2 font-medium">
            {type === 'products' ? 'لا توجد منتجات' :
             type === 'categories' ? 'لا توجد فئات' :
             type === 'solutions' ? 'لا توجد حلول' :
             type === 'projects' ? 'لا توجد مشاريع' :
             type === 'news' ? 'لا توجد أخبار' :
             'لا توجد بيانات'}
          </h3>
          <p className="text-gray-500">{emptyMessage}</p>
        </motion.div>
      </div>
    );
  }

  // Render children if no special state
  return <>{children}</>;
}

// Skeleton loader for cards
export function CardSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: idx * 0.05 }}
          className="bg-white rounded-xl overflow-hidden border border-gray-200 flex flex-col"
        >
          <div className="h-48 md:h-[192px] bg-gray-200 animate-pulse" />
          <div className="p-4 md:p-6 space-y-3 flex-1">
            <div className="h-5 w-2/3 bg-gray-200 rounded animate-pulse" />
            <div className="h-4 w-full bg-gray-200 rounded animate-pulse" />
            <div className="h-4 w-5/6 bg-gray-200 rounded animate-pulse" />
            <div className="h-4 w-1/2 bg-gray-200 rounded mt-4 animate-pulse" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// Skeleton loader for hero section
export function HeroSkeleton() {
  return (
    <div className="relative bg-gradient-to-b from-[#13499d] to-[#0f1629] min-h-[260px] md:min-h-[320px]">
      <div className="absolute inset-0 opacity-20">
        <div className="w-full h-full bg-blue-900/30 animate-pulse" />
      </div>
      <div className="relative container mx-auto px-4 max-w-[1200px] h-full flex flex-col justify-center items-start text-right py-12 md:py-14">
        <div className="h-10 md:h-14 w-48 md:w-64 bg-white/30 rounded mb-4 animate-pulse" />
        <div className="h-5 md:h-6 w-56 md:w-80 bg-blue-100/50 rounded animate-pulse" />
      </div>
    </div>
  );
}

// Compact loading spinner for inline use
export function InlineSpinner({ message = 'جارٍ التحميل...' }: { message?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-8" dir="rtl">
      <Loader2 className="w-5 h-5 text-[#13499d] animate-spin" />
      <span className="text-gray-600">{message}</span>
    </div>
  );
}

