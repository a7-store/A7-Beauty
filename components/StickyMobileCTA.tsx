'use client';

import React, { useState } from 'react';
import { ShoppingBag, Check } from 'lucide-react';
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
  const [addedSuccess, setAddedSuccess] = useState(false);

  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedColor, 1);
    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
    }, 1500);
  };

  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#0a0a0a]/95 backdrop-blur-md border-t border-neutral-800 p-3 pb-4 shadow-2xl">
      <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
        <div className="flex flex-col">
          <span className="text-[10px] text-neutral-400 font-mono">
            {selectedSize ? `المقاس: ${selectedSize}` : 'اختر المقاس'}
          </span>
          <span className="text-sm font-bold text-white font-mono">
            {formatPrice(product.price, language)}
          </span>
        </div>

        <div className="flex gap-2 flex-1 max-w-[240px]">
          <button
            onClick={onOpenSizePicker}
            className="px-3 py-2.5 bg-[#121212] border border-neutral-700 text-white text-xs font-bold font-mono rounded-lg hover:border-white transition-colors min-h-[44px]"
          >
            {selectedSize || 'المقاس'}
          </button>
          <button
            onClick={handleAddToCart}
            disabled={addedSuccess}
            className={`flex-1 font-extrabold text-xs py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-md min-h-[44px] ${
              addedSuccess
                ? 'bg-neutral-800 text-white border border-white'
                : 'bg-white text-black hover:bg-neutral-200 active:scale-[0.98]'
            }`}
          >
            {addedSuccess ? (
              <>
                <Check size={16} />
                <span>تمت الإضافة</span>
              </>
            ) : (
              <>
                <ShoppingBag size={16} />
                <span>{t.addToCart}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

