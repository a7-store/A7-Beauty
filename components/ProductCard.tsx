'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, Eye } from 'lucide-react';
import { Product } from '../types/product';
import { formatPrice } from '../lib/utils';
import { useWishlistStore } from '../store/useWishlistStore';
import { useQuickViewStore } from '../store/useQuickViewStore';
import { useLanguageStore } from '../store/useLanguageStore';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { language } = useLanguageStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const { openQuickView } = useQuickViewStore();

  const isFavorite = isInWishlist(product.id);
  const hasSecondaryImage = product.images.length > 1;

  return (
    <div
      className="group relative bg-[#0a0a0a] border border-neutral-800/80 rounded-xl overflow-hidden flex flex-col hover:border-neutral-600 transition-all duration-300 shadow-sm"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 3:4 Aspect Ratio Image Container */}
      <div className="relative aspect-[3/4] w-full bg-[#121212] overflow-hidden">
        <Link href={`/product/${product.id}`} className="block w-full h-full">
          {/* Primary Image */}
          <img
            src={product.images[0]}
            alt={language === 'ar' ? product.nameAr : product.nameEn}
            className={`w-full h-full object-cover object-center transition-all duration-500 ${
              hasSecondaryImage && isHovered ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
            }`}
          />
          {/* Secondary Image (Hover Effect on Desktop) */}
          {hasSecondaryImage && (
            <img
              src={product.images[1]}
              alt={language === 'ar' ? product.nameAr : product.nameEn}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-500 ${
                isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
            />
          )}
        </Link>

        {/* New Arrival Badge Only */}
        {product.isNewArrival && (
          <div className="absolute top-3 left-3 rtl:right-3 rtl:left-auto z-10">
            <span className="bg-white text-black font-bold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-sm shadow-sm">
              {language === 'ar' ? 'وصل حديثًا' : 'NEW'}
            </span>
          </div>
        )}

        {/* Wishlist Action Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-3 right-3 rtl:left-3 rtl:right-auto p-2 rounded-full backdrop-blur-md border transition-all z-10 ${
            isFavorite
              ? 'bg-white text-black border-white'
              : 'bg-black/60 text-neutral-300 border-neutral-700/50 hover:bg-black hover:text-white'
          }`}
          aria-label="Toggle Wishlist"
        >
          <Heart size={15} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>

        {/* Quick View Trigger Action (Desktop & Mobile) */}
        <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/90 via-black/40 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 hidden md:block">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              openQuickView(product);
            }}
            className="w-full bg-white text-black font-bold text-xs py-2.5 rounded flex items-center justify-center gap-2 hover:bg-neutral-200 transition-colors shadow-lg"
          >
            <Eye size={14} />
            <span>{language === 'ar' ? 'معاينة سريعة' : 'QUICK VIEW'}</span>
          </button>
        </div>
      </div>

      {/* Card Content Footer */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3 bg-[#0a0a0a]">
        <div>
          <div className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider mb-1">
            {product.categoryAr}
          </div>
          <Link href={`/product/${product.id}`}>
            <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-neutral-300 transition-colors line-clamp-1">
              {language === 'ar' ? product.nameAr : product.nameEn}
            </h3>
          </Link>
        </div>

        {/* Colors & Price Section */}
        <div className="flex items-center justify-between pt-2 border-t border-neutral-900">
          <div className="flex items-center gap-1">
            {product.colors.map((color) => (
              <span
                key={color.hex}
                className="w-2.5 h-2.5 rounded-full border border-neutral-700 inline-block"
                style={{ backgroundColor: color.hex }}
                title={color.nameAr}
              />
            ))}
          </div>

          {/* Quick View Button for Mobile */}
          <button
            onClick={() => openQuickView(product)}
            className="md:hidden text-[11px] font-bold text-neutral-400 hover:text-white underline font-mono"
          >
            معاينة
          </button>

          <div className="text-end">
            <span className="text-xs sm:text-sm font-bold font-mono text-white">
              {formatPrice(product.price, language)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
