'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag } from 'lucide-react';
import { Product, Size } from '../types/product';
import { formatPrice } from '../lib/utils';
import { useCartStore } from '../store/useCartStore';
import { useWishlistStore } from '../store/useWishlistStore';
import { useLanguageStore } from '../store/useLanguageStore';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const { language } = useLanguageStore();
  const addItem = useCartStore((state) => state.addItem);
  const { toggleWishlist, isInWishlist } = useWishlistStore();

  const isFavorite = isInWishlist(product.id);

  const handleQuickAddSize = (size: Size) => {
    addItem(product, size, product.colors[0], 1);
    setShowQuickAdd(false);
  };

  return (
    <div
      className="group relative bg-[#0e0e12] border border-[#1c1c24] rounded-lg overflow-hidden flex flex-col hover:border-[#2f2f3e] transition-all duration-300 shadow-md"
      onMouseEnter={() => product.images.length > 1 && setCurrentImageIndex(1)}
      onMouseLeave={() => setCurrentImageIndex(0)}
    >
      {/* Editorial 3/4 Image Aspect Ratio */}
      <div className="relative aspect-[3/4] w-full bg-[#14141a] overflow-hidden">
        <Link href={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.images[currentImageIndex] || product.images[0]}
            alt={language === 'ar' ? product.nameAr : product.nameEn}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 rtl:right-3 rtl:left-auto flex flex-col gap-1.5 z-10">
          {product.isNewArrival && (
            <span className="bg-[#cbfb45] text-black font-black text-[10px] uppercase tracking-wider px-2 py-0.5 rounded shadow">
              {language === 'ar' ? 'وصل جديد' : 'NEW'}
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-[#1e1e28] border border-[#38384a] text-white font-bold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded shadow">
              {language === 'ar' ? 'الأكثر مبيعاً' : 'BESTSELLER'}
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={() => toggleWishlist(product)}
          className={`absolute top-3 right-3 rtl:left-3 rtl:right-auto p-2 rounded-full backdrop-blur-md border transition-all z-10 ${
            isFavorite
              ? 'bg-[#cbfb45] text-black border-[#cbfb45]'
              : 'bg-black/60 text-zinc-300 border-white/10 hover:bg-black hover:text-white'
          }`}
          aria-label="Toggle Wishlist"
        >
          <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>

        {/* Quick Add Overlay */}
        <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/90 via-black/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex flex-col gap-2">
          {showQuickAdd ? (
            <div className="bg-[#14141d] p-2 rounded border border-[#2b2b3b] animate-fadeIn">
              <p className="text-[10px] text-zinc-400 font-mono text-center mb-1.5">
                {language === 'ar' ? 'اختر المقاس' : 'SELECT SIZE'}
              </p>
              <div className="flex justify-center gap-1.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => handleQuickAddSize(size)}
                    className="w-7 h-7 bg-[#20202c] hover:bg-[#cbfb45] hover:text-black text-white font-bold text-xs rounded transition-colors"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowQuickAdd(true)}
              className="w-full bg-[#cbfb45] text-black font-bold text-xs py-2 rounded flex items-center justify-center gap-2 hover:bg-[#b5e634] transition-colors"
            >
              <ShoppingBag size={14} />
              <span>{language === 'ar' ? 'إضافة سريعة' : 'QUICK ADD'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
        <div>
          <div className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider mb-1">
            {product.categoryAr}
          </div>
          <Link href={`/product/${product.id}`}>
            <h3 className="text-sm font-bold text-white group-hover:text-[#cbfb45] transition-colors line-clamp-1">
              {language === 'ar' ? product.nameAr : product.nameEn}
            </h3>
          </Link>
        </div>

        {/* Color swatches & Price */}
        <div className="flex items-center justify-between pt-1 border-t border-[#1a1a24]">
          <div className="flex items-center gap-1">
            {product.colors.map((color) => (
              <span
                key={color.hex}
                className="w-3 h-3 rounded-full border border-white/20 inline-block"
                style={{ backgroundColor: color.hex }}
                title={color.nameAr}
              />
            ))}
          </div>

          <div className="text-end">
            <span className="text-sm font-black text-[#cbfb45] font-mono">
              {formatPrice(product.price, language)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
