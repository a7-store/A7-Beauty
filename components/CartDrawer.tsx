'use client';

import React from 'react';
import Link from 'next/link';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ArrowLeft, Truck } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useLanguageStore } from '../store/useLanguageStore';
import { formatPrice } from '../lib/utils';
import { FREE_SHIPPING_THRESHOLD } from '../data/governorates';

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getCartSubtotal } = useCartStore();
  const { language, t, dir } = useLanguageStore();

  if (!isOpen) return null;

  const subtotal = getCartSubtotal();
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const remainingForFreeShipping = FREE_SHIPPING_THRESHOLD - subtotal;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 rtl:right-auto rtl:left-0 max-w-full flex pl-10 rtl:pl-0 rtl:pr-10">
        <div className="w-screen max-w-md bg-[#0a0a0e] border-l rtl:border-l-0 rtl:border-r border-[#1f1f2c] text-white flex flex-col shadow-2xl">
          {/* Header */}
          <div className="p-5 border-b border-[#1c1c28] flex items-center justify-between bg-[#101016]">
            <div className="flex items-center gap-2">
              <ShoppingBag size={20} className="text-[#cbfb45]" />
              <h2 className="text-lg font-bold">{t.cartTitle}</h2>
              <span className="text-xs bg-[#1f1f2c] px-2 py-0.5 rounded-full font-mono text-[#cbfb45]">
                {items.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            </div>
            <button
              onClick={closeCart}
              className="p-2 text-zinc-400 hover:text-white transition-colors"
              aria-label="Close Cart"
            >
              <X size={20} />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="p-4 bg-[#14141d] border-b border-[#1c1c28]">
            <div className="flex items-center gap-2 text-xs mb-2">
              <Truck size={16} className="text-[#cbfb45]" />
              {remainingForFreeShipping > 0 ? (
                <span>
                  أضف <strong className="text-[#cbfb45] font-mono">{formatPrice(remainingForFreeShipping, language)}</strong> أخرى للحصول على شحن مجاني!
                </span>
              ) : (
                <span className="text-[#cbfb45] font-bold">
                  {t.freeShippingUnlocked}
                </span>
              )}
            </div>
            <div className="w-full bg-[#20202c] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#cbfb45] h-full transition-all duration-500 rounded-full"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-zinc-500 space-y-4 py-12">
                <div className="p-4 bg-[#14141c] rounded-full text-zinc-600 border border-[#232332]">
                  <ShoppingBag size={36} />
                </div>
                <p className="text-sm font-medium">{t.cartEmpty}</p>
                <button
                  onClick={closeCart}
                  className="px-6 py-2.5 bg-[#cbfb45] text-black font-bold text-xs rounded hover:bg-[#b5e634] transition-colors"
                >
                  {t.heroCtaPrimary}
                </button>
              </div>
            ) : (
              items.map((item, idx) => (
                <div
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.hex}-${idx}`}
                  className="flex gap-4 p-3 bg-[#111117] border border-[#1e1e2b] rounded-lg relative"
                >
                  <img
                    src={item.product.images[0]}
                    alt={language === 'ar' ? item.product.nameAr : item.product.nameEn}
                    className="w-20 h-24 object-cover rounded bg-[#181822]"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-xs sm:text-sm font-bold text-white line-clamp-1">
                          {language === 'ar' ? item.product.nameAr : item.product.nameEn}
                        </h4>
                        <button
                          onClick={() =>
                            removeItem(item.product.id, item.selectedSize, item.selectedColor.hex)
                          }
                          className="text-zinc-500 hover:text-red-400 p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div className="flex items-center gap-3 text-[11px] text-zinc-400 mt-1 font-mono">
                        <span>المقاس: <strong className="text-white">{item.selectedSize}</strong></span>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <span>اللون:</span>
                          <span
                            className="w-2.5 h-2.5 rounded-full inline-block border border-white/20"
                            style={{ backgroundColor: item.selectedColor.hex }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#1a1a26]">
                      <div className="flex items-center border border-[#2b2b3b] rounded bg-[#161620]">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.selectedSize, item.selectedColor.hex, -1)
                          }
                          className="px-2 py-1 text-zinc-400 hover:text-white"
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
                          className="px-2 py-1 text-zinc-400 hover:text-white"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="text-sm font-bold font-mono text-[#cbfb45]">
                        {formatPrice(item.product.price * item.quantity, language)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout */}
          {items.length > 0 && (
            <div className="p-5 border-t border-[#1c1c28] bg-[#0d0d12] space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-zinc-400">
                  <span>{t.subtotal}</span>
                  <span className="font-mono text-white">{formatPrice(subtotal, language)}</span>
                </div>
                <div className="flex justify-between text-zinc-400 text-xs">
                  <span>{t.shippingFee}</span>
                  <span className="text-zinc-400">يُحسب عند الشراء حسب المحافظة</span>
                </div>
                <div className="flex justify-between font-bold text-base text-white pt-2 border-t border-[#1f1f2c]">
                  <span>{t.total}</span>
                  <span className="font-mono text-[#cbfb45] text-lg">{formatPrice(subtotal, language)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                onClick={closeCart}
                className="w-full bg-[#cbfb45] text-black font-extrabold text-sm py-3.5 rounded flex items-center justify-center gap-2 hover:bg-[#b5e634] transition-all shadow-lg shadow-[#cbfb45]/10"
              >
                <span>{t.checkoutBtn}</span>
                {dir === 'rtl' ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
              </Link>

              <div className="text-[10px] text-center text-zinc-500 font-mono">
                🔒 دفع آمن ١٠٠٪ عند الاستلام في جميع محافظات مصر
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
