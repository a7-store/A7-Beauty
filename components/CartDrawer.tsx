'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ArrowLeft, Truck, CheckCircle2 } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useLanguageStore } from '../store/useLanguageStore';
import { formatPrice } from '../lib/utils';
import { FREE_SHIPPING_THRESHOLD } from '../data/governorates';

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getCartSubtotal } = useCartStore();
  const { language, t, dir } = useLanguageStore();

  // Prevent background scroll when cart drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const subtotal = getCartSubtotal();
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const totalItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 rtl:right-auto rtl:left-0 max-w-full flex">
        <div className="w-screen max-w-full sm:max-w-md bg-[#0a0a0a] border-l rtl:border-l-0 rtl:border-r border-neutral-800 text-white flex flex-col shadow-2xl animate-fadeIn">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-neutral-800 flex items-center justify-between bg-[#121212]">
            <div className="flex items-center gap-2.5">
              <ShoppingBag size={20} className="text-white" />
              <h2 className="text-base sm:text-lg font-bold">{t.cartTitle}</h2>
              <span className="text-xs bg-neutral-800 text-white px-2 py-0.5 rounded-full font-mono font-bold">
                {totalItemCount}
              </span>
            </div>
            <button
              onClick={closeCart}
              className="p-2 text-neutral-400 hover:text-white transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center"
              aria-label="Close Cart"
            >
              <X size={20} />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="p-3.5 sm:p-4 bg-[#121212] border-b border-neutral-800/80">
            <div className="flex items-center gap-2 text-[11px] sm:text-xs mb-1.5 sm:mb-2 text-neutral-300 font-sans">
              {remainingForFreeShipping > 0 ? (
                <>
                  <Truck size={15} className="text-neutral-400 flex-shrink-0" />
                  <span>
                    باقي <strong className="text-white font-mono">{formatPrice(remainingForFreeShipping, language)}</strong> للحصول على شحن مجاني
                  </span>
                </>
              ) : (
                <>
                  <CheckCircle2 size={15} className="text-white flex-shrink-0" />
                  <span className="text-white font-bold">
                    مبروك! حصلت على شحن مجاني 🎉
                  </span>
                </>
              )}
            </div>
            <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-white h-full transition-all duration-500 rounded-full"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 sm:space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-neutral-500 space-y-4 py-16">
                <div className="p-4 bg-[#121212] rounded-full text-neutral-400 border border-neutral-800">
                  <ShoppingBag size={36} />
                </div>
                <p className="text-sm font-medium">{t.cartEmpty}</p>
                <button
                  onClick={closeCart}
                  className="px-6 py-3 bg-white text-black font-bold text-xs rounded-lg hover:bg-neutral-200 transition-colors min-h-[44px]"
                >
                  {t.heroCtaPrimary}
                </button>
              </div>
            ) : (
              items.map((item, idx) => (
                <div
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.hex}-${idx}`}
                  className="flex gap-3 sm:gap-4 p-3 bg-[#121212] border border-neutral-800/80 rounded-xl relative"
                >
                  <img
                    src={item.product.images[0]}
                    alt={language === 'ar' ? item.product.nameAr : item.product.nameEn}
                    className="w-16 sm:w-20 aspect-[3/4] object-cover rounded-lg bg-[#181818] flex-shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                          {language === 'ar' ? item.product.nameAr : item.product.nameEn}
                        </h4>
                        <button
                          onClick={() =>
                            removeItem(item.product.id, item.selectedSize, item.selectedColor.hex)
                          }
                          className="text-neutral-500 hover:text-red-400 p-1 transition-colors min-w-[28px] min-h-[28px] flex items-center justify-center"
                          aria-label="Remove item"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px] text-neutral-400 mt-1 font-mono">
                        <span>المقاس: <strong className="text-white">{item.selectedSize}</strong></span>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <span>اللون:</span>
                          <span
                            className="w-2.5 h-2.5 rounded-full inline-block border border-neutral-600"
                            style={{ backgroundColor: item.selectedColor.hex }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-neutral-800/60">
                      <div className="flex items-center border border-neutral-700 rounded bg-[#181818]">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.selectedSize, item.selectedColor.hex, -1)
                          }
                          className="px-2 py-1 text-neutral-400 hover:text-white transition-colors min-w-[28px]"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-2 text-xs font-mono text-white font-bold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.selectedSize, item.selectedColor.hex, 1)
                          }
                          className="px-2 py-1 text-neutral-400 hover:text-white transition-colors min-w-[28px]"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="text-xs sm:text-sm font-bold font-mono text-white">
                        {formatPrice(item.product.price * item.quantity, language)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Actions */}
          {items.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-neutral-800 bg-[#121212] space-y-3 sm:space-y-4 flex-shrink-0">
              <div className="space-y-1.5 text-xs sm:text-sm">
                <div className="flex justify-between text-neutral-400">
                  <span>{t.subtotal}</span>
                  <span className="font-mono text-white">{formatPrice(subtotal, language)}</span>
                </div>
                <div className="flex justify-between text-neutral-400 text-xs">
                  <span>{t.shippingFee}</span>
                  <span className="text-neutral-400 font-mono">
                    {remainingForFreeShipping === 0 ? 'مجاني 🎉' : 'يُحسب عند المحافظة'}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-sm sm:text-base text-white pt-2 border-t border-neutral-800">
                  <span>{t.total}</span>
                  <span className="font-mono text-white text-base sm:text-lg">{formatPrice(subtotal, language)}</span>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                {/* Primary CTA */}
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="w-full bg-white text-black font-extrabold text-xs sm:text-sm py-3.5 rounded-lg flex items-center justify-center gap-2 hover:bg-neutral-200 transition-all shadow-md min-h-[46px]"
                >
                  <span>إتمام الطلب</span>
                  {dir === 'rtl' ? <ArrowLeft size={17} /> : <ArrowRight size={17} />}
                </Link>

                {/* Secondary CTA */}
                <button
                  onClick={closeCart}
                  className="w-full border border-neutral-700 text-neutral-300 font-bold text-xs sm:text-sm py-3 sm:py-3.5 rounded-lg flex items-center justify-center gap-2 hover:border-white hover:text-white transition-all min-h-[44px]"
                >
                  <span>متابعة التسوق</span>
                </button>
              </div>

              <div className="text-[10px] text-center text-neutral-500 font-mono">
                🔒 دفع آمن ١٠٠٪ عند الاستلام في جميع محافظات مصر
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

