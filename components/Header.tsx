'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Search, Heart, Menu, X, Globe } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useWishlistStore } from '../store/useWishlistStore';
import { useLanguageStore } from '../store/useLanguageStore';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const itemCount = useCartStore((state) => state.getItemCount());
  const toggleCart = useCartStore((state) => state.toggleCart());
  const wishlistItems = useWishlistStore((state) => state.items);
  const { language, toggleLanguage, t } = useLanguageStore();

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#0a0a0c]/90 backdrop-blur-md border-b border-[#1f1f27] text-white">
        {/* Top Announcement Bar */}
        <div className="bg-[#14141a] py-1.5 px-4 text-center text-xs tracking-widest text-[#a1a1aa] uppercase font-mono border-b border-[#1f1f27] flex items-center justify-center gap-3">
          <span>🔥 {t.freeShippingNotice}</span>
          <span className="hidden sm:inline text-[#3f3f46]">|</span>
          <span className="hidden sm:inline font-bold text-[#cbfb45]">{t.codLabel}</span>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Mobile Hamburger */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-300 hover:text-white transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Desktop Left Nav */}
          <nav className="hidden lg:flex items-center space-x-8 rtl:space-x-reverse text-sm font-medium tracking-wider text-zinc-300">
            <Link href="/" className="hover:text-white transition-colors py-2">
              {t.navHome}
            </Link>
            <Link href="/shop" className="hover:text-white transition-colors py-2">
              {t.navShop}
            </Link>
            <Link href="/shop?category=hoodies" className="hover:text-white transition-colors py-2">
              {t.navNewArrivals}
            </Link>
            <Link href="/shop?sort=bestseller" className="hover:text-white transition-colors py-2">
              {t.navBestSellers}
            </Link>
          </nav>

          {/* Center Brand Logo Icon + Typography */}
          <div className="flex-1 lg:flex-none text-center">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <img
                src="img/fasel_logo.jpg"
                alt="FASEL Logo Icon"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-[#cbfb45]/50 object-cover shadow-lg group-hover:scale-105 transition-transform"
              />
              <div className="flex flex-col items-start rtl:items-end">
                <span className="font-black text-xl sm:text-2xl tracking-tighter text-white font-sans group-hover:text-zinc-300 transition-colors uppercase leading-none">
                  FASEL
                </span>
                <span className="text-[10px] tracking-widest text-[#cbfb45] font-serif font-bold uppercase mt-0.5">
                  فاصل
                </span>
              </div>
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4 sm:space-x-6 rtl:space-x-reverse">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono font-medium rounded-full bg-[#181820] hover:bg-[#23232f] text-zinc-300 transition-colors border border-[#2b2b36]"
              title="Switch Language"
            >
              <Globe size={14} className="text-[#cbfb45]" />
              <span>{language === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            {/* Search Button */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-zinc-300 hover:text-white transition-colors"
              aria-label="Search Products"
            >
              <Search size={22} />
            </button>

            {/* Wishlist Link */}
            <Link
              href="/wishlist"
              className="relative p-2 text-zinc-300 hover:text-white transition-colors hidden sm:block"
              aria-label="Wishlist"
            >
              <Heart size={22} />
              {wishlistItems.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#cbfb45] text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Cart Trigger */}
            <button
              onClick={toggleCart}
              className="relative p-2 text-zinc-300 hover:text-white transition-colors flex items-center"
              aria-label="Cart"
            >
              <ShoppingBag size={22} />
              {itemCount > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 bg-[#cbfb45] text-black text-xs font-black rounded-full flex items-center justify-center transform translate-x-1 -translate-y-1">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#1f1f27] bg-[#0c0c0f] px-6 py-6 space-y-4">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-bold text-zinc-200 hover:text-white border-b border-[#1f1f27] pb-3"
            >
              {t.navHome}
            </Link>
            <Link
              href="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-bold text-zinc-200 hover:text-white border-b border-[#1f1f27] pb-3"
            >
              {t.navShop}
            </Link>
            <Link
              href="/shop?category=hoodies"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-bold text-zinc-200 hover:text-white border-b border-[#1f1f27] pb-3"
            >
              {t.navNewArrivals}
            </Link>
            <Link
              href="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-bold text-zinc-200 hover:text-white border-b border-[#1f1f27] pb-3"
            >
              المفضلة ({wishlistItems.length})
            </Link>
            <div className="pt-2 flex justify-between items-center text-sm text-zinc-400">
              <span>اللغة / Language</span>
              <button
                onClick={() => {
                  toggleLanguage();
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-1.5 bg-[#181820] text-[#cbfb45] font-mono rounded border border-[#2b2b36]"
              >
                {language === 'ar' ? 'English' : 'العربية'}
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
