'use client';

import React, { useState } from 'react';
import { notFound } from 'next/navigation';
import { Star, ShieldCheck, Truck, RotateCcw, Heart, ShoppingBag, Ruler, Check, ChevronDown } from 'lucide-react';
import { PRODUCTS } from '../../../data/products';
import { Size, ProductColor } from '../../../types/product';
import { formatPrice } from '../../../lib/utils';
import { useCartStore } from '../../../store/useCartStore';
import { useWishlistStore } from '../../../store/useWishlistStore';
import { useLanguageStore } from '../../../store/useLanguageStore';
import { SizeGuideModal } from '../../../components/SizeGuideModal';
import { StickyMobileCTA } from '../../../components/StickyMobileCTA';
import { ProductCard } from '../../../components/ProductCard';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = PRODUCTS.find((p) => p.id === params.id) || PRODUCTS[0];
  const { language, t } = useLanguageStore();
  const addItem = useCartStore((state) => state.addItem);
  const { toggleWishlist, isInWishlist } = useWishlistStore();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<Size>(product.sizes[1] || product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'material' | 'care' | 'shipping'>('material');

  const isFavorite = isInWishlist(product.id);

  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedColor, quantity);
  };

  const recommended = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 space-y-16 pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Gallery Col (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Main Large Image Display */}
          <div className="relative aspect-[3/4] bg-[#0f0f15] border border-[#1e1e2c] rounded-xl overflow-hidden group">
            <img
              src={product.images[selectedImageIndex] || product.images[0]}
              alt={language === 'ar' ? product.nameAr : product.nameEn}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
            <button
              onClick={() => toggleWishlist(product)}
              className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md border transition-all ${
                isFavorite
                  ? 'bg-[#cbfb45] text-black border-[#cbfb45]'
                  : 'bg-black/60 text-white border-white/10 hover:bg-black'
              }`}
              aria-label="Wishlist"
            >
              <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Gallery Thumbnails */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            {product.images.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImageIndex(index)}
                className={`relative w-20 aspect-[3/4] rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                  selectedImageIndex === index
                    ? 'border-[#cbfb45] ring-2 ring-[#cbfb45]/30'
                    : 'border-[#1e1e2c] opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Details & Actions Col (5 cols) */}
        <div className="lg:col-span-5 space-y-6 text-white">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-[#cbfb45]">
              <span>{product.categoryAr}</span>
              <span>•</span>
              <span className="text-emerald-400 font-bold">متوفر في المخزون 🇪🇬</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight">
              {language === 'ar' ? product.nameAr : product.nameEn}
            </h1>

            {/* Ratings & Reviews */}
            <div className="flex items-center gap-3 text-xs pt-1">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <span className="font-mono text-zinc-400">({product.reviewsCount} تقييم)</span>
            </div>
          </div>

          {/* Pricing */}
          <div className="flex items-baseline gap-3 pb-4 border-b border-[#1c1c28]">
            <span className="text-3xl font-black font-mono text-[#cbfb45]">
              {formatPrice(product.price, language)}
            </span>
            {product.originalPrice && (
              <span className="text-lg text-zinc-500 line-through font-mono">
                {formatPrice(product.originalPrice, language)}
              </span>
            )}
          </div>

          {/* Color Selector */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-400 font-mono">اللون: <strong className="text-white">{selectedColor.nameAr}</strong></span>
            </div>
            <div className="flex items-center gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.hex}
                  onClick={() => setSelectedColor(color)}
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                    selectedColor.hex === color.hex ? 'border-[#cbfb45] scale-110' : 'border-zinc-700'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.nameAr}
                >
                  {selectedColor.hex === color.hex && <Check size={14} className="text-white mix-blend-difference" />}
                </button>
              ))}
            </div>
          </div>

          {/* Size Picker */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-400 font-mono">المقاس: <strong className="text-white">{selectedSize}</strong></span>
              <button
                onClick={() => setSizeGuideOpen(true)}
                className="text-[#cbfb45] hover:underline flex items-center gap-1 font-mono"
              >
                <Ruler size={14} />
                <span>{t.sizeGuide}</span>
              </button>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-3 text-xs font-bold font-mono rounded-lg border transition-all ${
                    selectedSize === size
                      ? 'bg-[#cbfb45] text-black border-[#cbfb45] shadow-lg shadow-[#cbfb45]/10'
                      : 'bg-[#121219] text-white border-[#232332] hover:border-zinc-500'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="space-y-3 pt-2">
            <button
              onClick={handleAddToCart}
              className="w-full bg-[#cbfb45] text-black font-black text-sm py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-[#b5e634] transition-all shadow-xl shadow-[#cbfb45]/10"
            >
              <ShoppingBag size={18} />
              <span>{t.addToCart}</span>
            </button>
          </div>

          {/* Value Badges */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#1c1c28] text-center text-[11px] text-zinc-400 font-mono">
            <div className="p-2.5 bg-[#121219] rounded border border-[#1f1f2d]">
              <Truck size={18} className="mx-auto mb-1 text-[#cbfb45]" />
              <span>شحن للمحافظات</span>
            </div>
            <div className="p-2.5 bg-[#121219] rounded border border-[#1f1f2d]">
              <ShieldCheck size={18} className="mx-auto mb-1 text-[#cbfb45]" />
              <span>الدفع عند الاستلام</span>
            </div>
            <div className="p-2.5 bg-[#121219] rounded border border-[#1f1f2d]">
              <RotateCcw size={18} className="mx-auto mb-1 text-[#cbfb45]" />
              <span>استبدال 14 يوم</span>
            </div>
          </div>

          {/* Accordion Tabs */}
          <div className="border border-[#1f1f2d] rounded-lg overflow-hidden bg-[#0f0f15]">
            <div className="flex border-b border-[#1f1f2d] text-xs font-bold font-mono">
              <button
                onClick={() => setActiveTab('material')}
                className={`flex-1 py-3 px-4 text-center transition-colors ${
                  activeTab === 'material' ? 'bg-[#181824] text-[#cbfb45] border-b-2 border-[#cbfb45]' : 'text-zinc-400'
                }`}
              >
                الخامة والمواصفات
              </button>
              <button
                onClick={() => setActiveTab('care')}
                className={`flex-1 py-3 px-4 text-center transition-colors ${
                  activeTab === 'care' ? 'bg-[#181824] text-[#cbfb45] border-b-2 border-[#cbfb45]' : 'text-zinc-400'
                }`}
              >
                العناية
              </button>
              <button
                onClick={() => setActiveTab('shipping')}
                className={`flex-1 py-3 px-4 text-center transition-colors ${
                  activeTab === 'shipping' ? 'bg-[#181824] text-[#cbfb45] border-b-2 border-[#cbfb45]' : 'text-zinc-400'
                }`}
              >
                الشحن والتوصيل
              </button>
            </div>
            <div className="p-4 text-xs text-zinc-300 leading-relaxed font-sans">
              {activeTab === 'material' && (
                <div className="space-y-2">
                  <p>{product.descriptionAr}</p>
                  <p className="font-mono text-zinc-400">🧵 الخامة: {product.materialAr}</p>
                </div>
              )}
              {activeTab === 'care' && <p>🧼 {product.careAr}</p>}
              {activeTab === 'shipping' && (
                <p>🚚 يتم الشحن لجميع المحافظات الـ 27 خلال 24 إلى 48 ساعة للقاهرة والجيزة، و 2-4 أيام لباقي المحافظات. مع إمكانية الدفع عند الاستلام كاش للمندوب.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      {product.reviews && product.reviews.length > 0 && (
        <section className="space-y-6 pt-8 border-t border-[#1c1c28]">
          <h3 className="text-xl font-bold uppercase">{t.reviewsTitle}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.reviews.map((rev) => (
              <div key={rev.id} className="p-5 bg-[#0f0f15] border border-[#1f1f2d] rounded-lg space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">{rev.userName}</span>
                  <span className="text-zinc-500 font-mono">{rev.date}</span>
                </div>
                <div className="flex text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-xs text-zinc-300">{rev.commentAr}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Recommended Products */}
      <section className="space-y-6 pt-8 border-t border-[#1c1c28]">
        <h3 className="text-xl font-bold uppercase">{t.recommended}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommended.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      {/* Modals & Sticky CTA */}
      <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
      <StickyMobileCTA
        product={product}
        selectedSize={selectedSize}
        selectedColor={selectedColor}
        onOpenSizePicker={() => setSizeGuideOpen(true)}
      />
    </div>
  );
}
