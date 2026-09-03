'use client';

import React, { useState, useEffect } from 'react';
import { X, ShoppingBag, Check, ShieldCheck } from 'lucide-react';
import { useQuickViewStore } from '../store/useQuickViewStore';
import { useCartStore } from '../store/useCartStore';
import { useLanguageStore } from '../store/useLanguageStore';
import { Size, ProductColor } from '../types/product';
import { formatPrice } from '../lib/utils';

const ALL_SIZES: Size[] = ['S', 'M', 'L', 'XL', 'XXL'];

export function QuickViewModal() {
  const { isOpen, product, closeQuickView } = useQuickViewStore();
  const addItem = useCartStore((state) => state.addItem);
  const { language, t } = useLanguageStore();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
  const [addedSuccess, setAddedSuccess] = useState(false);

  // Initialize selected size & color when product opens
  useEffect(() => {
    if (product) {
      setSelectedImageIndex(0);
      setSelectedColor(product.colors[0] || null);
      // Select first available size
      const firstAvailableSize = ALL_SIZES.find((size) => product.sizes.includes(size));
      setSelectedSize(firstAvailableSize || product.sizes[0] || 'M');
      setAddedSuccess(false);
    }
  }, [product]);

  // Handle ESC key press to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        closeQuickView();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeQuickView]);

  if (!isOpen || !product) return null;

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return;
    addItem(product, selectedSize, selectedColor, 1);
    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
      closeQuickView();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={closeQuickView}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-3xl bg-[#0a0a0a] border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl z-10 text-white animate-fadeIn my-auto">
        {/* Close Button */}
        <button
          onClick={closeQuickView}
          className="absolute top-4 right-4 rtl:right-auto rtl:left-4 z-20 p-2 bg-neutral-900/80 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-full transition-colors"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Image Column */}
          <div className="relative bg-[#121212] p-4 flex flex-col justify-between">
            <div className="relative aspect-[3/4] w-full bg-[#181818] rounded-xl overflow-hidden">
              <img
                src={product.images[selectedImageIndex] || product.images[0]}
                alt={language === 'ar' ? product.nameAr : product.nameEn}
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Thumbnail selector if multiple images */}
            {product.images.length > 1 && (
              <div className="flex gap-2 mt-3 overflow-x-auto justify-center">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`w-14 aspect-[3/4] rounded border overflow-hidden transition-all ${
                      selectedImageIndex === idx ? 'border-white ring-1 ring-white' : 'border-neutral-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Column */}
          <div className="p-6 md:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {/* Category & Badge */}
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-neutral-400 uppercase tracking-widest">
                  {product.categoryAr}
                </span>
                {product.isNewArrival && (
                  <span className="bg-white text-black font-bold text-[10px] px-2.5 py-0.5 rounded">
                    وصل حديثًا
                  </span>
                )}
              </div>

              {/* Title */}
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                {language === 'ar' ? product.nameAr : product.nameEn}
              </h2>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-extrabold font-mono text-white">
                  {formatPrice(product.price, language)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm font-mono text-neutral-500 line-through">
                    {formatPrice(product.originalPrice, language)}
                  </span>
                )}
              </div>

              {/* Product Highlights */}
              <div className="bg-[#121212] border border-neutral-800/80 rounded-lg p-3 text-xs text-neutral-300 space-y-1">
                <p className="font-semibold text-white flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-white" />
                  <span>100% Egyptian Cotton Heavyweight</span>
                </p>
                <p className="text-neutral-400 font-mono text-[11px] leading-relaxed">
                  {language === 'ar' ? product.materialAr : product.materialEn}
                </p>
              </div>

              {/* Color Selector */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-400">اللون:</span>
                  <span className="font-bold text-white">{selectedColor?.nameAr || ''}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  {product.colors.map((color) => (
                    <button
                      key={color.hex}
                      onClick={() => setSelectedColor(color)}
                      className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all ${
                        selectedColor?.hex === color.hex ? 'border-white scale-110 ring-2 ring-white/20' : 'border-neutral-700 hover:border-neutral-400'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.nameAr}
                    >
                      {selectedColor?.hex === color.hex && (
                        <Check size={12} className="text-white mix-blend-difference" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-400">المقاس:</span>
                  <span className="font-bold text-white">{selectedSize || 'اختر المقاس'}</span>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {ALL_SIZES.map((size) => {
                    const isAvailable = product.sizes.includes(size);
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        disabled={!isAvailable}
                        onClick={() => isAvailable && setSelectedSize(size)}
                        className={`py-2 text-xs font-bold font-mono rounded border transition-all ${
                          !isAvailable
                            ? 'opacity-30 cursor-not-allowed bg-neutral-900 border-neutral-800 line-through text-neutral-600'
                            : isSelected
                            ? 'bg-white text-black border-white'
                            : 'bg-[#121212] text-white border-neutral-800 hover:border-neutral-600'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <button
                onClick={handleAddToCart}
                disabled={!selectedSize || addedSuccess}
                className={`w-full py-3.5 px-6 font-extrabold text-sm rounded-lg flex items-center justify-center gap-2 transition-all ${
                  addedSuccess
                    ? 'bg-neutral-800 text-white border border-white'
                    : 'bg-white text-black hover:bg-neutral-200 active:scale-[0.99]'
                }`}
              >
                {addedSuccess ? (
                  <>
                    <Check size={18} />
                    <span>تمت إضافة المنتج للسلة</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} />
                    <span>{t.addToCart}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
