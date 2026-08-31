'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag } from 'lucide-react';
import { useWishlistStore } from '../../store/useWishlistStore';
import { ProductCard } from '../../components/ProductCard';
import { useLanguageStore } from '../../store/useLanguageStore';

export default function WishlistPage() {
  const { items, clearWishlist } = useWishlistStore();
  const { language, t } = useLanguageStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex items-center justify-between pb-6 border-b border-[#1c1c28]">
        <div>
          <span className="text-xs font-mono text-[#cbfb45]">FASEL WISHLIST</span>
          <h1 className="text-3xl font-black text-white uppercase tracking-tight">
            المنتجات المفضلة ({items.length})
          </h1>
        </div>
        {items.length > 0 && (
          <button
            onClick={clearWishlist}
            className="text-xs font-mono text-zinc-500 hover:text-red-400"
          >
            مسح المفضلة
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20 bg-[#0f0f15] rounded-xl border border-[#1f1f2d] space-y-4">
          <Heart size={40} className="mx-auto text-zinc-600" />
          <p className="text-zinc-400 text-sm font-medium">لم تقم بإضافة منتجات للمفضلة بعد</p>
          <Link
            href="/shop"
            className="inline-block px-6 py-2.5 bg-[#cbfb45] text-black font-bold text-xs rounded hover:bg-[#b5e634]"
          >
            استكشف المنتجات
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
