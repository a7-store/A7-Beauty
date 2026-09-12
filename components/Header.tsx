'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingBag, Search, Heart, Menu, X, Globe, ChevronLeft } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useWishlistStore } from '../store/useWishlistStore';
import { useLanguageStore } from '../store/useLanguageStore';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const itemCount = useCartStore((state) => state.getItemCount());
  const toggleCart = useCartStore((state) => state.toggleCart());
  const wishlistItems = useWishlistStore((state) => state.items);
  const { language, toggleLanguage, t } = useLanguageStore();

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-black/95 backdrop-blur-md border-b border-neutral-800 text-white">
        {/* Top Announcement Bar - Compact on Mobile */}
        <div className="bg-[#0a0a0a] py-1.5 px-3 text-center text-[10px] sm:text-xs tracking-widest text-neutral-400 uppercase font-mono border-b border-neutral-800/80 flex items-center justify-center gap-2 sm:gap-3">
          <span className="truncate">FASEL — فاصل عن العادي.</span>
          <span className="hidden sm:inline text-neutral-700">|</span>
          <span className="hidden sm:inline text-neutral-300 font-bold">Streetwear مصري بطريقتنا.</span>
          <span className="hidden md:inline text-neutral-700">|</span>
          <span className="hidden md:inline text-neutral-400">قطن مصري 100% (450+ GSM)</span>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-20 flex items-center justify-between">
          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8 rtl:space-x-reverse text-sm font-medium tracking-wider text-neutral-300">
            <Link href="/" className="hover:text-white transition-colors py-2">
              {t.navHome}
            </Link>
            <Link href="/shop" className="hover:text-white transition-colors py-2">
              {t.navShop}
            </Link>
            <Link href="/shop?category=hoodies" className="hover:text-white transition-colors py-2">
              {t.navNewArrivals}
            </Link>
            <Link href="/shop#collections" className="hover:text-white transition-colors py-2">
              المجموعات
            </Link>
            <Link href="/#story" className="hover:text-white transition-colors py-2">
              عن فاصل
            </Link>
          </nav>

          {/* Brand Logo & Name */}
          <div className="flex-1 lg:flex-none text-start sm:text-center">
            <Link href="/" className="inline-flex items-center gap-2.5 sm:gap-3 group">
              <img
                src="img/fasel_logo.jpg"
                alt="FASEL Logo Icon"
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg border border-neutral-700 object-cover shadow-md group-hover:scale-105 transition-transform"
              />
              <div className="flex flex-col items-start rtl:items-end">
                <span className="font-black text-lg sm:text-2xl tracking-tighter text-white font-sans group-hover:text-neutral-300 transition-colors uppercase leading-none">
                  FASEL
                </span>
                <span className="text-[9px] sm:text-[10px] tracking-widest text-neutral-400 font-serif font-bold uppercase mt-0.5">
                  فاصل
                </span>
              </div>
            </Link>
          </div>

          {/* Right Mobile / Desktop Actions: Search | Cart | Menu */}
          <div className="flex items-center space-x-2 sm:space-x-5 rtl:space-x-reverse">
            {/* Language Switcher (Desktop) */}
            <button
              onClick={toggleLanguage}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-medium rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-300 transition-colors border border-neutral-800"
              title="Switch Language"
            >
              <Globe size={13} className="text-neutral-400" />
              <span>{language === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            {/* Search Action */}
            <Link
              href="/shop"
              className="p-2 text-neutral-300 hover:text-white transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label="Search Products"
            >
              <Search size={20} />
            </Link>

            {/* Wishlist Action (Desktop) */}
            <Link
              href="/wishlist"
              className="relative p-2 text-neutral-300 hover:text-white transition-colors hidden sm:flex items-center min-w-[40px] min-h-[40px] justify-center"
              aria-label="Wishlist"
            >
              <Heart size={20} />
              {wishlistItems.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-white text-black text-[10px] font-extrabold rounded-full flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Cart Action with visible badge */}
            <button
              onClick={toggleCart}
              className="relative p-2 text-neutral-300 hover:text-white transition-colors flex items-center justify-center min-w-[40px] min-h-[40px]"
              aria-label="Cart"
            >
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 sm:w-5 sm:h-5 bg-white text-black text-[10px] sm:text-xs font-extrabold rounded-full flex items-center justify-center transform translate-x-1 -translate-y-1">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 text-neutral-300 hover:text-white transition-colors lg:hidden min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label="Open Navigation Menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

        {/* Mobile Slide-Over Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden overflow-hidden">
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Drawer Container */}
            <div className="fixed inset-y-0 right-0 rtl:right-auto rtl:left-0 w-full max-w-xs sm:max-w-sm bg-[#0a0a0a] border-l rtl:border-l-0 rtl:border-r border-neutral-800 text-white flex flex-col shadow-2xl animate-fadeIn">
              {/* Drawer Header */}
              <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-[#121212]">
                <div className="flex items-center gap-2">
                  <img
                    src="img/fasel_logo.jpg"
                    alt="FASEL Logo"
                    className="w-7 h-7 rounded border border-neutral-700 object-cover"
                  />
                  <span className="font-black text-lg tracking-tighter uppercase font-sans">
                    FASEL — فاصل
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-neutral-400 hover:text-white transition-colors"
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex-1 overflow-y-auto p-5 space-y-2">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3.5 px-3 rounded-lg text-base font-bold text-neutral-200 hover:bg-neutral-900 hover:text-white transition-colors border-b border-neutral-900"
                >
                  <span>{t.navHome}</span>
                  <ChevronLeft size={18} className="text-neutral-500 rtl:rotate-180" />
                </Link>

                <Link
                  href="/shop"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3.5 px-3 rounded-lg text-base font-bold text-neutral-200 hover:bg-neutral-900 hover:text-white transition-colors border-b border-neutral-900"
                >
                  <span>{t.navShop}</span>
                  <ChevronLeft size={18} className="text-neutral-500 rtl:rotate-180" />
                </Link>

                <Link
                  href="/shop?category=hoodies"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3.5 px-3 rounded-lg text-base font-bold text-neutral-200 hover:bg-neutral-900 hover:text-white transition-colors border-b border-neutral-900"
                >
                  <span>{t.navNewArrivals}</span>
                  <span className="text-[10px] bg-white text-black font-mono font-bold px-2 py-0.5 rounded">
                    DROP 001
                  </span>
                </Link>

                <Link
                  href="/shop#collections"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3.5 px-3 rounded-lg text-base font-bold text-neutral-200 hover:bg-neutral-900 hover:text-white transition-colors border-b border-neutral-900"
                >
                  <span>المجموعات</span>
                  <ChevronLeft size={18} className="text-neutral-500 rtl:rotate-180" />
                </Link>

                <Link
                  href="/#story"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3.5 px-3 rounded-lg text-base font-bold text-neutral-200 hover:bg-neutral-900 hover:text-white transition-colors border-b border-neutral-900"
                >
                  <span>عن فاصل</span>
                  <ChevronLeft size={18} className="text-neutral-500 rtl:rotate-180" />
                </Link>

                <Link
                  href="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3.5 px-3 rounded-lg text-base font-bold text-neutral-200 hover:bg-neutral-900 hover:text-white transition-colors"
                >
                  <span>المفضلة</span>
                  <span className="text-xs font-mono text-neutral-400 bg-neutral-900 px-2 py-0.5 rounded-full border border-neutral-800">
                    {wishlistItems.length}
                  </span>
                </Link>
              </div>

              {/* Drawer Footer */}
              <div className="p-5 border-t border-neutral-800 bg-[#121212] space-y-4">
                <div className="flex justify-between items-center text-xs text-neutral-400">
                  <span>اللغة / Language</span>
                  <button
                    onClick={() => {
                      toggleLanguage();
                      setMobileMenuOpen(false);
                    }}
                    className="px-3.5 py-1.5 bg-neutral-900 text-white font-mono text-xs font-bold rounded-lg border border-neutral-700 hover:border-white transition-colors"
                  >
                    {language === 'ar' ? 'English' : 'العربية'}
                  </button>
                </div>
                <div className="text-[11px] text-neutral-500 text-center font-mono">
                  FASEL — فاصل عن العادي 🇪🇬
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

