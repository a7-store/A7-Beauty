'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Flame, ChevronLeft } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useLanguageStore } from '../store/useLanguageStore';

export default function HomePage() {
  const { language, t, dir } = useLanguageStore();
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* 1. HERO CAMPAIGN SECTION WITH YOUNG EGYPTIAN STREETWEAR MODEL */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden border-b border-[#1a1a26] bg-[#07070a]">
        {/* Young Egyptian Streetwear Model Photo */}
        <div className="absolute inset-0 z-0">
          <img
            src="img/hero_young_model.jpg"
            alt="FASEL Young Egyptian Streetwear Model"
            className="w-full h-full object-cover object-top opacity-55 filter contrast-110 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c]/90 via-transparent to-[#0a0a0c]/90" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 pb-12 space-y-6">
          {/* Logo Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#181824]/90 border border-[#313144] text-[#cbfb45] text-xs font-mono tracking-widest uppercase shadow-xl">
            <img src="img/fasel_logo.jpg" alt="FASEL Logo" className="w-5 h-5 rounded-md object-cover border border-[#cbfb45]" />
            <Flame size={14} className="animate-bounce text-[#cbfb45]" />
            <span>المجموعة الجديدة • WINTER 2026</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white tracking-tighter uppercase font-sans leading-none drop-shadow-2xl">
              {t.brandTagline}
            </h1>
            <p className="text-xl sm:text-3xl font-bold text-zinc-300 font-serif tracking-wide pt-2">
              {t.subTagline}
            </p>
          </div>

          <p className="max-w-xl mx-auto text-sm sm:text-base text-zinc-400 font-sans leading-relaxed">
            براند ملابس مصري معاصر بتصاميم أوفرسايز خيالية وخامات قطنية ثقيلة. ملابس مصممة خصيصاً للشباب المصري للفصل عن السائد والمألوف.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/shop"
              className="w-full sm:w-auto px-8 py-4 bg-[#cbfb45] text-black font-black text-sm tracking-wider uppercase rounded hover:bg-[#b5e634] transition-all flex items-center justify-center gap-3 shadow-xl shadow-[#cbfb45]/10"
            >
              <span>{t.heroCtaPrimary}</span>
              {dir === 'rtl' ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
            </Link>

            <Link
              href="/shop?category=hoodies"
              className="w-full sm:w-auto px-8 py-4 bg-[#14141c] border border-[#2b2b3b] text-white font-bold text-sm tracking-wider uppercase rounded hover:bg-[#1f1f2c] transition-all flex items-center justify-center gap-2"
            >
              <span>{t.heroCtaSecondary}</span>
            </Link>
          </div>

          {/* Quick Stats Badges */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-400 font-mono">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#cbfb45]" />
              <span>قطن مصري 100% (450+ GSM)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#cbfb45]" />
              <span>الدفع عند الاستلام كاش / فودافون كاش</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#cbfb45]" />
              <span>توصيل لكافة المحافظات الـ 27</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INFINITE STATEMENT MARQUEE TICKER */}
      <section className="bg-[#121218] border-y border-[#1f1f2c] py-3.5 overflow-hidden">
        <div className="animate-ticker text-xs font-mono font-bold tracking-widest text-[#cbfb45] uppercase flex items-center gap-8">
          <span>FASEL STREETWEAR</span>
          <span>•</span>
          <span>فاصل عن العادي</span>
          <span>•</span>
          <span>100% EGYPTIAN COTTON</span>
          <span>•</span>
          <span>CAIRO OVERSIZED CUTS</span>
          <span>•</span>
          <span>توصيل لجميع المحافظات</span>
          <span>•</span>
          <span>FASEL STREETWEAR</span>
          <span>•</span>
          <span>فاصل عن العادي</span>
          <span>•</span>
          <span>100% EGYPTIAN COTTON</span>
          <span>•</span>
          <span>CAIRO OVERSIZED CUTS</span>
          <span>•</span>
          <span>توصيل لجميع المحافظات</span>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS (NEW ARRIVALS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 pb-4 border-b border-[#1c1c28]">
          <div>
            <span className="text-xs font-mono text-[#cbfb45] uppercase tracking-widest">
              DROP 01 // OVERSIZED
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight mt-1">
              {t.navNewArrivals}
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-[#cbfb45] transition-colors"
          >
            <span>عرض كل المنتجات</span>
            <ChevronLeft size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. BRAND STORY EDITORIAL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0f0f15] border border-[#1f1f2d] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 items-center">
          <div className="p-8 sm:p-12 lg:p-16 space-y-6">
            <span className="text-xs font-mono text-[#cbfb45] uppercase tracking-widest">
              عن البراند // OUR STORY
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight leading-tight">
              فاصل عن العادي.<br />
              <span className="text-zinc-400 font-serif">قصتنا في الشارع المصري.</span>
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              تأسست <strong>فاصل (FASEL)</strong> برؤية واضحة: تقديم مظهر الشارع المعاصر بروح مصرية حقيقية بعيداً عن القوالب الجاهزة والتقليد المبتذل. نعتمد على أفضل ألياف القطن المصري الغزير لإنتاج خامات ميلتون وسنجل جيرسي عالية الثقل (Heavyweight) تمنحك الثقة والراحة القصوى.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-[#1f1f2e] text-xs font-mono text-zinc-400">
              <div>
                <strong className="block text-white text-lg font-mono">100%</strong>
                <span>قطن مصري طبيعي</span>
              </div>
              <div>
                <strong className="block text-white text-lg font-mono">27</strong>
                <span>محافظة للتوصيل</span>
              </div>
            </div>
          </div>
          <div className="relative h-72 sm:h-96 lg:h-full min-h-[360px] bg-[#14141d]">
            <img
              src="img/hero_young_model.jpg"
              alt="FASEL Brand Lifestyle Model"
              className="w-full h-full object-cover object-top filter contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f15] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#0f0f15] lg:via-transparent lg:to-transparent" />
          </div>
        </div>
      </section>

      {/* 5. CATEGORY SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-mono text-[#cbfb45] uppercase tracking-widest">
            CATEGORIES
          </span>
          <h2 className="text-3xl font-black text-white uppercase tracking-tight">
            تسوق حسب التشكيلة
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link
            href="/shop?category=hoodies"
            className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-[#1f1f2d] bg-[#121219]"
          >
            <img
              src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80"
              alt="Hoodies"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-6">
              <span className="text-xs font-mono text-[#cbfb45]">450 GSM MILTON</span>
              <h3 className="text-xl font-extrabold text-white">هوديز (Hoodies)</h3>
            </div>
          </Link>

          <Link
            href="/shop?category=tees"
            className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-[#1f1f2d] bg-[#121219]"
          >
            <img
              src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80"
              alt="Tees"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-6">
              <span className="text-xs font-mono text-[#cbfb45]">260 GSM COTTON</span>
              <h3 className="text-xl font-extrabold text-white">تيشيرتات (Tees)</h3>
            </div>
          </Link>

          <Link
            href="/shop?category=pants"
            className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-[#1f1f2d] bg-[#121219]"
          >
            <img
              src="https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80"
              alt="Cargo Pants"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-6">
              <span className="text-xs font-mono text-[#cbfb45]">TACTICAL FIT</span>
              <h3 className="text-xl font-extrabold text-white">بناطيل كارجو (Cargos)</h3>
            </div>
          </Link>

          <Link
            href="/shop?category=jackets"
            className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-[#1f1f2d] bg-[#121219]"
          >
            <img
              src="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80"
              alt="Bomber Jackets"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-6">
              <span className="text-xs font-mono text-[#cbfb45]">WEATHERPROOF</span>
              <h3 className="text-xl font-extrabold text-white">جواكت وبومبر (Jackets)</h3>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
