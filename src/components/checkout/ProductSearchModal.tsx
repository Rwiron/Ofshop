import { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { Icon } from '../ui';
import { BASE_INVENTORY, CATEGORIES, CATEGORY_ICONS } from '../../constants';
import type { Product } from '../../types';

interface ProductSearchModalProps {
  onSelect: (product: Product) => void;
  onClose: () => void;
}

const ITEMS_PER_PAGE = 9;

// Skeleton component for loading state
function ProductSkeleton() {
  return (
    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
      <div className="animate-pulse">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-slate-200 shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-slate-200 rounded w-full" />
            <div className="h-3 bg-slate-100 rounded w-1/2" />
          </div>
        </div>
        <div className="mt-3 flex justify-between items-center">
          <div className="h-4 bg-slate-200 rounded w-1/3" />
          <div className="h-3 bg-slate-100 rounded w-1/5" />
        </div>
      </div>
    </div>
  );
}

export function ProductSearchModal({ onSelect, onClose }: ProductSearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  // All filtered products
  const allFilteredProducts = useMemo(() => {
    return BASE_INVENTORY.filter((item) => {
      const matchesQuery = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      return matchesQuery && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Products to display (paginated)
  const visibleProducts = useMemo(() => {
    return allFilteredProducts.slice(0, visibleCount);
  }, [allFilteredProducts, visibleCount]);

  const hasMore = visibleCount < allFilteredProducts.length;

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
    setInitialLoading(true);
    const timer = setTimeout(() => {
      setInitialLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedCategory]);

  // Handle scroll for infinite loading
  const handleScroll = useCallback(() => {
    if (!scrollRef.current || isLoadingMore || !hasMore) return;

    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    
    // Load more when user is 100px from bottom
    if (scrollHeight - scrollTop <= clientHeight + 100) {
      setIsLoadingMore(true);
      setTimeout(() => {
        setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
        setIsLoadingMore(false);
      }, 500);
    }
  }, [isLoadingMore, hasMore]);

  const getCategoryIcon = (category?: string) => {
    return CATEGORY_ICONS[category || ''] || '📦';
  };

  return (
    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center animate-fade-in p-2 sm:p-4">
      <div className="bg-white w-full max-w-sm sm:max-w-xl md:max-w-2xl lg:max-w-3xl max-h-[90vh] sm:max-h-[85vh] md:max-h-[80vh] rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scale-in">
        {/* Search Bar with close button */}
        <div className="p-2 sm:p-3 md:p-4 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative flex-1">
              <Icon
                name="search"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm sm:text-base"
              />
              <input
                type="text"
                placeholder="Search item name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 sm:pl-12 pr-3 sm:pr-4 py-2 sm:py-3 rounded-lg sm:rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-afos-blue/10 focus:border-afos-blue outline-none text-slate-800 font-medium placeholder:text-slate-400 transition-all text-sm sm:text-base"
              />
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-700 flex items-center justify-center transition-colors shrink-0"
            >
              <Icon name="close" className="text-sm sm:text-base" />
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="px-2 sm:px-4 py-2 sm:py-3 border-b border-slate-100 shrink-0 bg-slate-50">
          <div className="flex gap-1.5 sm:gap-2 overflow-x-auto scrollbar-hide">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-afos-blue text-white shadow-md'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div 
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto p-2 sm:p-3 md:p-4"
        >
          {initialLoading ? (
            // Initial Skeleton Loading Grid - Responsive columns
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : allFilteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-3 sm:space-y-4 py-8 sm:py-12">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-slate-100 rounded-full flex items-center justify-center">
                <Icon name="remove_shopping_cart" className="text-2xl sm:text-3xl opacity-50" />
              </div>
              <p className="text-sm sm:text-base font-medium">No products found</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="text-afos-blue font-semibold hover:underline text-xs sm:text-sm"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
              {visibleProducts.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSelect({ ...item, quantity: 1 })}
                  className="bg-slate-50 hover:bg-white p-4 rounded-xl border border-slate-100 hover:border-afos-blue/20 hover:shadow-md transition-all group text-left"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white text-lg flex items-center justify-center shrink-0 shadow-sm">
                      {getCategoryIcon(item.category)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-800 leading-snug group-hover:text-afos-blue transition-colors line-clamp-2 text-sm">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">{item.category}</p>
                    </div>
                  </div>

                  <div className="mt-3 flex justify-between items-center">
                    <span className="font-bold text-slate-700">{item.price.toLocaleString()} Rwf</span>
                    <span className="text-[10px] text-slate-400 font-mono">#{item.id}</span>
                  </div>
                </button>
              ))}
              
              {/* Loading more skeletons */}
              {isLoadingMore && (
                <>
                  {Array.from({ length: 3 }).map((_, i) => (
                    <ProductSkeleton key={`loading-${i}`} />
                  ))}
                </>
              )}
              
              {/* Load more indicator */}
              {hasMore && !isLoadingMore && (
                <div className="col-span-3 py-4 text-center text-slate-400 text-sm">
                  Scroll for more products...
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
