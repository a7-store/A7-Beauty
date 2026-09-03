'use client';

import React, { useState } from 'react';
import { Star, ShieldCheck, Truck, RotateCcw, Heart, ShoppingBag, Ruler, Check } from 'lucide-react';
import { PRODUCTS } from '../../../data/products';
import { Size, ProductColor } from '../../../types/product';
import { formatPrice } from '../../../lib/utils';
import { useCartStore } from '../../../store/useCartStore';
import { useWishlistStore } from '../../../store/useWishlistStore';
import { useLanguageStore } from '../../../store/useLanguageStore';
import { SizeGuideModal } from '../../../components/SizeGuideModal';
import { StickyMobileCTA } from '../../../components/StickyMobileCTA';
import { ProductCard } from '../../../components/ProductCard';

const ALL_SIZES: Size[] = ['S', 'M', 'L', 'XL', 'XXL'];

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = PRODUCTS.find((p) => p.id === params.id) || PRODUCTS[0];
  const { language, t } = useLanguageStore();
  const addItem = useCartStore((state) => state.addItem);
  const { toggleWishlist, isInWishlist } = useWishlistStore();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<Size>(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'material' | 'care' | 'shipping'>('material');

  const isFavorite = isInWishlist(product.id);

  const [addedSuccess, setAddedSuccess] = useState(false);

  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedColor, 1);
    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
    }, 1500);
  };

  const recommended = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-14 space-y-16 pb-24 bg-[#000000] text-white">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Gallery Col (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Main Large Image Display */}
          <div className="relative aspect-[3/4] bg-[#0a0a0a] border border-neutral-800 rounded-2xl overflow-hidden group">
            <img
              src={product.images[selectedImageIndex] || product.images[0]}
              alt={language === 'ar' ? product.nameAr : product.nameEn}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
            <button
              onClick={() => toggleWishlist(product)}
              className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md border transition-all ${
                isFavorite
                  ? 'bg-white text-black border-white'
                  : 'bg-black/60 text-white border-neutral-700 hover:bg-black'
              }`}
              aria-label="Wishlist"
            >
              <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Gallery Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative w-20 aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                    selectedImageIndex === index
                      ? 'border-white ring-2 ring-white/20'
                      : 'border-neutral-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details & Actions Col (5 cols) */}
        <div className="lg:col-span-5 space-y-6 text-white">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <span>{product.categoryAr}</span>
              <span>•</span>
              <span className="text-white font-bold">متوفر في المخزون 🇪🇬</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight">
              {language === 'ar' ? product.nameAr : product.nameEn}
            </h1>

            {/* Ratings & Reviews */}
            <div className="flex items-center gap-3 text-xs pt-1">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" />
                ))}
              </div>
              <span className="font-mono text-neutral-400">({product.reviewsCount} تقييم)</span>
            </div>
          </div>

          {/* Pricing */}
          <div className="flex items-baseline gap-3 pb-4 border-b border-neutral-800">
            <span className="text-3xl font-black font-mono text-white">
              {formatPrice(product.price, language)}
            </span>
            {product.originalPrice && (
              <span className="text-lg text-neutral-500 line-through font-mono">
                {formatPrice(product.originalPrice, language)}
              </span>
            )}
          </div>

          {/* Color Selector */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-neutral-400 font-mono">اللون: <strong className="text-white">{selectedColor.nameAr}</strong></span>
            </div>
            <div className="flex items-center gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.hex}
                  onClick={() => setSelectedColor(color)}
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                    selectedColor.hex === color.hex ? 'border-white scale-110 ring-2 ring-white/20' : 'border-neutral-700'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.nameAr}
                >
                  {selectedColor.hex === color.hex && <Check size={14} className="text-white mix-blend-difference" />}
                </button>
              ))}
            </div>
          </div>

          {/* Size Picker with disabled state for unavailable sizes */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-neutral-400 font-mono">المقاس: <strong className="text-white">{selectedSize}</strong></span>
              <button
                onClick={() => setSizeGuideOpen(true)}
                className="text-white underline hover:text-neutral-300 flex items-center gap-1 font-mono"
              >
                <Ruler size={14} />
                <span>{t.sizeGuide}</span>
              </button>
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
                    className={`py-3 text-xs font-bold font-mono rounded-lg border transition-all ${
                      !isAvailable
                        ? 'opacity-30 cursor-not-allowed bg-neutral-900 border-neutral-800 line-through text-neutral-600'
                        : isSelected
                        ? 'bg-white text-black border-white shadow-lg'
                        : 'bg-[#121212] text-white border-neutral-800 hover:border-neutral-600'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary CTA */}
          <div className="space-y-3 pt-2">
            <button
              onClick={handleAddToCart}
              className={`w-full font-extrabold text-sm py-4 rounded-lg flex items-center justify-center gap-2 transition-all shadow-xl ${
                addedSuccess
                  ? 'bg-neutral-800 text-white border border-white'
                  : 'bg-white text-black hover:bg-neutral-200'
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

          {/* Value Badges */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-neutral-800 text-center text-[11px] text-neutral-400 font-mono">
            <div className="p-3 bg-[#0a0a0a] rounded-lg border border-neutral-800">
              <Truck size={18} className="mx-auto mb-1 text-white" />
              <span>شحن للمحافظات</span>
            </div>
            <div className="p-3 bg-[#0a0a0a] rounded-lg border border-neutral-800">
              <ShieldCheck size={18} className="mx-auto mb-1 text-white" />
              <span>الدفع عند الاستلام</span>
            </div>
            <div className="p-3 bg-[#0a0a0a] rounded-lg border border-neutral-800">
              <RotateCcw size={18} className="mx-auto mb-1 text-white" />
              <span>استبدال 14 يوم</span>
            </div>
          </div>

          {/* Accordion Tabs */}
          <div className="border border-neutral-800 rounded-xl overflow-hidden bg-[#0a0a0a]">
            <div className="flex border-b border-neutral-800 text-xs font-bold font-mono">
              <button
                onClick={() => setActiveTab('material')}
                className={`flex-1 py-3.5 px-4 text-center transition-colors ${
                  activeTab === 'material' ? 'bg-[#121212] text-white border-b-2 border-white' : 'text-neutral-400'
                }`}
              >
                الخامة والمواصفات
              </button>
              <button
                onClick={() => setActiveTab('care')}
                className={`flex-1 py-3.5 px-4 text-center transition-colors ${
                  activeTab === 'care' ? 'bg-[#121212] text-white border-b-2 border-white' : 'text-neutral-400'
                }`}
              >
                العناية
              </button>
              <button
                onClick={() => setActiveTab('shipping')}
                className={`flex-1 py-3.5 px-4 text-center transition-colors ${
                  activeTab === 'shipping' ? 'bg-[#121212] text-white border-b-2 border-white' : 'text-neutral-400'
                }`}
              >
                الشحن والتوصيل
              </button>
            </div>
            <div className="p-5 text-xs text-neutral-300 leading-relaxed font-sans">
              {activeTab === 'material' && (
                <div className="space-y-2">
                  <p>{product.descriptionAr}</p>
                  <p className="font-mono text-neutral-400 pt-1">🧵 الخامة: {product.materialAr}</p>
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
        <section className="space-y-6 pt-10 border-t border-neutral-800">
          <h3 className="text-xl font-bold uppercase tracking-tight">{t.reviewsTitle}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.reviews.map((rev) => (
              <div key={rev.id} className="p-5 bg-[#0a0a0a] border border-neutral-800 rounded-xl space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">{rev.userName}</span>
                  <span className="text-neutral-500 font-mono">{rev.date}</span>
                </div>
                <div className="flex text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">{rev.commentAr}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Recommended Products */}
      <section className="space-y-6 pt-10 border-t border-neutral-800">
        <h3 className="text-xl font-bold uppercase tracking-tight">{t.recommended}</h3>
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
