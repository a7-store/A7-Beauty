'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../../components/ProductCard';
import { useLanguageStore } from '../../store/useLanguageStore';
import { Size } from '../../types/product';

export default function ShopPage() {
  const { language, t } = useLanguageStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'newest'>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Lock scroll when mobile filter is open
  useEffect(() => {
    if (mobileFilterOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileFilterOpen]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      // Category filter
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }
      // Size filter
      if (selectedSize !== 'all' && !p.sizes.includes(selectedSize as Size)) {
        return false;
      }
      // Search filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const nameArMatch = p.nameAr.toLowerCase().includes(query);
        const nameEnMatch = p.nameEn.toLowerCase().includes(query);
        const catMatch = p.categoryAr.toLowerCase().includes(query);
        if (!nameArMatch && !nameEnMatch && !catMatch) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
      return 0; // featured default
    });
  }, [selectedCategory, selectedSize, searchQuery, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 sm:space-y-8 bg-[#000000] text-white">
      {/* Page Header Title */}
      <div className="space-y-1.5 sm:space-y-2 pb-4 sm:pb-6 border-b border-neutral-800">
        <div className="flex items-center gap-2 text-[10px] sm:text-xs font-mono text-neutral-400 uppercase tracking-widest">
          <span>FASEL STORE</span>
          <span>//</span>
          <span>تشكيلة الشارع المصري</span>
        </div>
        <h1 className="text-2xl sm:text-5xl font-black text-white uppercase tracking-tight">
          {t.navShop}
        </h1>
      </div>

      {/* Category Pills Slider for Mobile & Desktop */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none max-w-full">
        {[
          { id: 'all', label: 'الكل' },
          { id: 'hoodies', label: 'هوديز' },
          { id: 'tees', label: 'تيشيرتات' },
          { id: 'pants', label: 'بناطيل كارجو' },
          { id: 'jackets', label: 'جواكت' },
          { id: 'sweatshirts', label: 'سويت شيرت' },
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3.5 py-2 text-xs font-bold rounded-lg whitespace-nowrap transition-colors border flex-shrink-0 min-h-[38px] ${
              selectedCategory === cat.id
                ? 'bg-white text-black border-white'
                : 'bg-[#121212] text-neutral-300 border-neutral-800 hover:border-neutral-600'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Filter Bar & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full bg-[#121212] border border-neutral-800 text-white text-xs sm:text-sm rounded-lg pr-9 pl-9 sm:pr-10 sm:pl-10 py-2.5 sm:py-3 focus:outline-none focus:border-white transition-colors"
          />
          <Search size={16} className="absolute right-3 top-3 sm:top-3.5 text-neutral-500 rtl:right-3 rtl:left-auto" />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute left-3 top-3 sm:top-3.5 text-neutral-500 hover:text-white rtl:left-3 rtl:right-auto"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Sort & Mobile Filter Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 justify-between md:justify-end">
          {/* Mobile Bottom-sheet trigger */}
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden px-3.5 py-2.5 bg-[#121212] border border-neutral-800 text-white text-xs font-bold rounded-lg flex items-center gap-2 min-h-[40px]"
          >
            <SlidersHorizontal size={15} className="text-white" />
            <span>تصفية الفلاتر</span>
          </button>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-[#121212] border border-neutral-800 text-white text-xs font-bold rounded-lg px-3 py-2.5 focus:outline-none focus:border-white min-h-[40px]"
          >
            <option value="featured">{t.sortFeatured}</option>
            <option value="newest">{t.sortNewest}</option>
            <option value="price-low">{t.sortPriceLow}</option>
            <option value="price-high">{t.sortPriceHigh}</option>
          </select>
        </div>
      </div>

      {/* Results Count & Active Filters */}
      <div className="flex items-center justify-between text-[11px] sm:text-xs text-neutral-400 font-mono pt-1">
        <span>عُثر على {filteredProducts.length} منتج</span>
        {(selectedCategory !== 'all' || selectedSize !== 'all' || searchQuery) && (
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedSize('all');
              setSearchQuery('');
            }}
            className="text-white hover:underline font-mono"
          >
            مسح جميع الفلاتر
          </button>
        )}
      </div>

      {/* Product Grid: 2 columns on mobile */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 sm:py-20 bg-[#0a0a0a] rounded-xl border border-neutral-800 space-y-4 px-4">
          <h3 className="text-lg sm:text-xl font-bold text-white">مش لاقي اللي بتدور عليه؟</h3>
          <p className="text-neutral-400 text-xs sm:text-sm max-w-md mx-auto">
            لم يتم العثور على نتائج تطابق كلمتك البحثية. جرب البحث باستخدام كلمات مفتاحية أخرى أو مسح الفلاتر.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedSize('all');
              setSearchQuery('');
            }}
            className="px-6 py-3 bg-white text-black font-bold text-xs rounded-lg hover:bg-neutral-200 transition-colors shadow-md min-h-[44px]"
          >
            عرض كافة المنتجات
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Mobile Filter Sheet Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0a0a0a] border-t border-neutral-800 rounded-t-2xl p-5 sm:p-6 space-y-6 text-white max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
              <h3 className="font-bold text-base">تصفية المنتجات</h3>
              <button onClick={() => setMobileFilterOpen(false)} className="p-2 text-neutral-400 min-w-[36px] min-h-[36px] flex items-center justify-center">
                <X size={20} />
              </button>
            </div>

            {/* Categories */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-neutral-400 uppercase">الأقسام</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'all', label: 'الكل' },
                  { id: 'hoodies', label: 'هوديز' },
                  { id: 'tees', label: 'تيشيرتات' },
                  { id: 'pants', label: 'بناطيل كارجو' },
                  { id: 'jackets', label: 'جواكت' },
                  { id: 'sweatshirts', label: 'سويت شيرت' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`py-2.5 px-3 text-xs font-bold rounded-lg border min-h-[40px] ${
                      selectedCategory === cat.id
                        ? 'bg-white text-black border-white'
                        : 'bg-[#121212] text-neutral-300 border-neutral-800'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setMobileFilterOpen(false)}
              className="w-full bg-white text-black font-extrabold text-xs py-4 rounded-lg hover:bg-neutral-200 shadow-xl"
            >
              تطبيق الفلاتر ({filteredProducts.length} منتج)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

