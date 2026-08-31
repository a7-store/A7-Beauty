'use client';

import React from 'react';
import { ShoppingBag, Zap } from 'lucide-react';
import { Product, Size, ProductColor } from '../types/product';
import { formatPrice } from '../lib/utils';
import { useCartStore } from '../store/useCartStore';
import { useLanguageStore } from '../store/useLanguageStore';

interface StickyMobileCTAProps {
  product: Product;
  selectedSize: Size;
  selectedColor: ProductColor;
  onOpenSizePicker: () => void;
}

export function StickyMobileCTA({
  product,
  selectedSize,
  selectedColor,
  onOpenSizePicker,
}: StickyMobileCTAProps) {
  const addItem = useCartStore((state) => state.addItem);
  const { language, t } = useLanguageStore();

  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedColor, 1);
  };

  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#0c0c10]/95 backdrop-blur-md border-t border-[#1f1f2c] p-3 shadow-2xl">
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="text-[10px] text-zinc-400 font-mono">
            {selectedSize ? `المقاس: ${selectedSize}` : 'اختر المقاس'}
          </span>
          <span className="text-base font-black text-[#cbfb45] font-mono">
            {formatPrice(product.price, language)}
          </span>
        </div>

        <div className="flex gap-2 flex-1 max-w-[240px]">
          <button
            onClick={onOpenSizePicker}
            className="px-3 py-2.5 bg-[#181824] border border-[#2e2e40] text-zinc-200 text-xs font-bold rounded"
          >
            {selectedSize || 'المقاس'}
          </button>
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-[#cbfb45] text-black font-extrabold text-xs py-2.5 rounded flex items-center justify-center gap-1.5 hover:bg-[#b5e634] transition-colors"
          >
            <ShoppingBag size={16} />
            <span>{t.addToCart}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
