'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ChevronLeft, Sparkles, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useLanguageStore } from '../store/useLanguageStore';

export default function HomePage() {
  const { language, t, dir } = useLanguageStore();

  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 8);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);

  return (
    <div className="space-y-12 sm:space-y-28 pb-20 bg-[#000000] text-white">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[65vh] sm:min-h-[88vh] flex items-center justify-center overflow-hidden border-b border-neutral-800/80 bg-[#050505]">
        {/* Campaign Photography Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="img/hero_young_model.jpg"
            alt="FASEL Editorial Campaign Model"
            className="w-full h-full object-cover object-top opacity-85 filter contrast-105 scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#000000]/70 via-transparent to-[#000000]/70" />
        </div>

        {/* Hero Content Box */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16 sm:pt-24 pb-12 sm:pb-16 space-y-4 sm:space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-neutral-900/90 border border-neutral-700 text-neutral-300 text-[10px] sm:text-xs font-mono tracking-widest uppercase shadow-xl backdrop-blur-md">
            <Sparkles size={12} className="text-white sm:w-[13px] sm:h-[13px]" />
            <span>DROP 001 • EDITORIAL COLLECTION</span>
          </div>

          <div className="space-y-2 sm:space-y-3">
            <h1 className="text-3xl xs:text-4xl sm:text-7xl lg:text-8xl font-black text-white tracking-tighter uppercase font-sans leading-tight sm:leading-none drop-shadow-2xl">
              فاصل عن العادي.
            </h1>
            <p className="text-base sm:text-3xl font-bold text-neutral-300 font-serif tracking-wide pt-1 sm:pt-2">
              Streetwear مصري بطريقتنا.
            </p>
          </div>

          <p className="max-w-xl mx-auto text-xs sm:text-base text-neutral-400 font-sans leading-relaxed px-2">
            براند ملابس مصري معاصر بتصاميم أوفرسايز خيالية وخامات قطنية ثقيلة 450+ GSM. ملابس مصممة خصيصاً للفصل عن السائد والمألوف.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2 sm:pt-4">
            <Link
              href="/shop"
              className="w-full sm:w-auto px-8 py-3.5 sm:py-4 bg-white text-black font-bold text-xs sm:text-sm tracking-wider uppercase rounded-lg hover:bg-neutral-200 transition-all flex items-center justify-center gap-3 shadow-xl min-h-[48px]"
            >
              <span>تسوق المجموعة</span>
              {dir === 'rtl' ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
            </Link>

            <Link
              href="/shop?category=hoodies"
              className="w-full sm:w-auto px-8 py-3.5 sm:py-4 border border-neutral-700 text-neutral-300 font-bold text-xs sm:text-sm tracking-wider uppercase rounded-lg hover:border-white hover:text-white transition-all flex items-center justify-center gap-2 bg-black/40 backdrop-blur-sm min-h-[48px]"
            >
              <span>وصل جديد</span>
            </Link>
          </div>

          {/* Value Badges */}
          <div className="pt-6 sm:pt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-[11px] sm:text-xs text-neutral-400 font-mono">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span>قطن مصري 100% (450+ GSM)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span>الدفع عند الاستلام كاش / فودافون كاش</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span>توصيل لكافة المحافظات الـ 27</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TOP TICKER / MARQUEE */}
      <section className="bg-[#0a0a0a] border-y border-neutral-800 py-3 sm:py-4 overflow-hidden">
        <div className="animate-ticker text-[10px] sm:text-xs font-mono font-bold tracking-widest text-neutral-400 uppercase flex items-center gap-6 sm:gap-10">
          <span>FASEL — فاصل عن العادي.</span>
          <span>•</span>
          <span>Streetwear مصري بطريقتنا.</span>
          <span>•</span>
          <span>100% EGYPTIAN COTTON</span>
          <span>•</span>
          <span>CAIRO OVERSIZED CUTS</span>
          <span>•</span>
          <span>توصيل لجميع المحافظات</span>
          <span>•</span>
          <span>FASEL — فاصل عن العادي.</span>
          <span>•</span>
          <span>Streetwear مصري بطريقتنا.</span>
          <span>•</span>
          <span>100% EGYPTIAN COTTON</span>
          <span>•</span>
          <span>CAIRO OVERSIZED CUTS</span>
          <span>•</span>
          <span>توصيل لجميع المحافظات</span>
        </div>
      </section>

      {/* 3. NEW ARRIVALS SECTION (وصل جديد) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 sm:py-4">
        <div className="flex flex-row items-end justify-between mb-6 sm:mb-10 gap-2 pb-3 sm:pb-4 border-b border-neutral-800/80">
          <div>
            <span className="text-[10px] sm:text-xs font-mono text-neutral-400 uppercase tracking-widest block">
              DROP 001 • آخر القطع من FASEL
            </span>
            <h2 className="text-xl sm:text-4xl font-black text-white uppercase tracking-tight mt-0.5 sm:mt-1">
              وصل جديد
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold font-mono text-neutral-400 hover:text-white transition-colors"
          >
            <span>عرض الكل</span>
            <ChevronLeft size={16} />
          </Link>
        </div>

        {/* 2-Column Mobile Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. BEST SELLERS SECTION (الأكثر مبيعًا) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 sm:py-4">
        <div className="flex flex-row items-end justify-between mb-6 sm:mb-10 gap-2 pb-3 sm:pb-4 border-b border-neutral-800/80">
          <div>
            <span className="text-[10px] sm:text-xs font-mono text-neutral-400 uppercase tracking-widest">
              POPULAR CUTS
            </span>
            <h2 className="text-xl sm:text-4xl font-black text-white uppercase tracking-tight mt-0.5 sm:mt-1">
              الأكثر مبيعًا
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold font-mono text-neutral-400 hover:text-white transition-colors"
          >
            <span>عرض المتجر</span>
            <ChevronLeft size={16} />
          </Link>
        </div>

        {/* 2-Column Mobile Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. COLLECTIONS SECTION */}
      <section id="collections" className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 space-y-1.5">
          <span className="text-[10px] sm:text-xs font-mono text-neutral-400 uppercase tracking-widest">
            COLLECTIONS
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
            المجموعات والتشكيلات
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          <Link
            href="/shop?category=hoodies"
            className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-neutral-800 bg-[#0a0a0a]"
          >
            <img
              src="img/products/hoodie_black_front.jpg"
              alt="Hoodies"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end p-4 sm:p-6">
              <span className="text-[10px] sm:text-xs font-mono text-neutral-400">450 GSM MILTON</span>
              <h3 className="text-sm sm:text-xl font-extrabold text-white mt-0.5">هوديز (Hoodies)</h3>
            </div>
          </Link>

          <Link
            href="/shop?category=tees"
            className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-neutral-800 bg-[#0a0a0a]"
          >
            <img
              src="img/products/tee_black_front.jpg"
              alt="Tees"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end p-4 sm:p-6">
              <span className="text-[10px] sm:text-xs font-mono text-neutral-400">280 GSM COTTON</span>
              <h3 className="text-sm sm:text-xl font-extrabold text-white mt-0.5">تيشيرتات (Tees)</h3>
            </div>
          </Link>

          <Link
            href="/shop?category=pants"
            className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-neutral-800 bg-[#0a0a0a]"
          >
            <img
              src="img/products/cargo_black_pocket.jpg"
              alt="Cargo Pants"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end p-4 sm:p-6">
              <span className="text-[10px] sm:text-xs font-mono text-neutral-400">TACTICAL FIT</span>
              <h3 className="text-sm sm:text-xl font-extrabold text-white mt-0.5">بناطيل كارجو (Cargos)</h3>
            </div>
          </Link>

          <Link
            href="/shop?category=tees"
            className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-neutral-800 bg-[#0a0a0a]"
          >
            <img
              src="img/products/tee_white_front.jpg"
              alt="Off-White Collection"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end p-4 sm:p-6">
              <span className="text-[10px] sm:text-xs font-mono text-neutral-400">OFF-WHITE LINE</span>
              <h3 className="text-sm sm:text-xl font-extrabold text-white mt-0.5">تشكيلة أوف وايت</h3>
            </div>
          </Link>
        </div>
      </section>

      {/* 6. BRAND STORY SECTION */}
      <section id="story" className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="bg-[#0a0a0a] border border-neutral-800 rounded-2xl sm:rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 items-center">
          <div className="p-6 sm:p-14 lg:p-18 space-y-4 sm:space-y-6">
            <span className="text-[10px] sm:text-xs font-mono text-neutral-400 uppercase tracking-widest">
              عن البراند // BRAND STORY
            </span>
            <h2 className="text-2xl sm:text-5xl font-black text-white uppercase tracking-tight leading-tight">
              مش بنحاول نبقى شبه حد.<br />
              <span className="text-neutral-400 font-serif">إحنا بنفصل عن العادي.</span>
            </h2>
            <p className="text-neutral-300 text-xs sm:text-base leading-relaxed font-sans">
              تأسست <strong>فاصل (FASEL)</strong> برؤية واضحة: تقديم مظهر الشارع المعاصر بروح مصرية حقيقية بعيداً عن القوالب الجاهزة والتقليد المبتذل. نعتمد على أفضل ألياف القطن المصري الغزير لإنتاج خامات ميلتون وسنجل جيرسي عالية الثقل (Heavyweight) تمنحك الثقة والراحة القصوى.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-neutral-800 text-xs font-mono text-neutral-400">
              <div>
                <strong className="block text-white text-lg sm:text-xl font-mono font-bold">100%</strong>
                <span>قطن مصري ثقيل</span>
              </div>
              <div>
                <strong className="block text-white text-lg sm:text-xl font-mono font-bold">27</strong>
                <span>محافظة للتوصيل</span>
              </div>
            </div>
          </div>
          <div className="relative h-64 sm:h-96 lg:h-full min-h-[260px] sm:min-h-[400px] bg-[#121212]">
            <img
              src="img/hero_young_model.jpg"
              alt="FASEL Brand Lifestyle"
              className="w-full h-full object-cover object-top filter contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#0a0a0a] lg:via-transparent lg:to-transparent" />
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 text-center py-8 sm:py-12 space-y-4 sm:space-y-6">
        <h2 className="text-2xl sm:text-5xl font-black text-white uppercase tracking-tight">
          جاهز للفصل عن العادي؟
        </h2>
        <p className="text-neutral-400 text-xs sm:text-base max-w-lg mx-auto">
          استكشف تشكيلة FASEL كاملة واحصل على قطن مصري 100% بتوصيل سريع لجميع المحافظات والدفع عند الاستلام.
        </p>
        <div className="pt-2">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center px-8 py-3.5 sm:px-10 sm:py-4 bg-white text-black font-bold text-xs sm:text-sm tracking-wider uppercase rounded-lg hover:bg-neutral-200 transition-all shadow-xl min-h-[48px]"
          >
            اكتشف FASEL
          </Link>
        </div>
      </section>
    </div>
  );
}

