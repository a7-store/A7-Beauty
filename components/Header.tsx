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
      <header className="sticky top-0 z-40 bg-black/90 backdrop-blur-md border-b border-neutral-800 text-white">
        {/* Top Announcement Bar */}
        <div className="bg-[#0a0a0a] py-2 px-4 text-center text-xs tracking-widest text-neutral-400 uppercase font-mono border-b border-neutral-800/80 flex items-center justify-center gap-3">
          <span>FASEL — فاصل عن العادي.</span>
          <span className="hidden sm:inline text-neutral-700">|</span>
          <span className="hidden sm:inline text-neutral-300 font-bold">Streetwear مصري بطريقتنا.</span>
          <span className="hidden md:inline text-neutral-700">|</span>
          <span className="hidden md:inline text-neutral-400">قطن مصري 100% (450+ GSM)</span>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Mobile Hamburger Menu Trigger */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-neutral-300 hover:text-white transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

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

          {/* Center Brand Logo Icon + Editorial Typography */}
          <div className="flex-1 lg:flex-none text-center">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <img
                src="img/fasel_logo.jpg"
                alt="FASEL Logo Icon"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-neutral-700 object-cover shadow-md group-hover:scale-105 transition-transform"
              />
              <div className="flex flex-col items-start rtl:items-end">
                <span className="font-black text-xl sm:text-2xl tracking-tighter text-white font-sans group-hover:text-neutral-300 transition-colors uppercase leading-none">
                  FASEL
                </span>
                <span className="text-[10px] tracking-widest text-neutral-400 font-serif font-bold uppercase mt-0.5">
                  فاصل
                </span>
              </div>
            </Link>
          </div>

          {/* Right Utility Actions */}
          <div className="flex items-center space-x-3 sm:space-x-5 rtl:space-x-reverse">
            {/* Language Switcher */}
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
              className="p-2 text-neutral-300 hover:text-white transition-colors"
              aria-label="Search Products"
            >
              <Search size={21} />
            </Link>

            {/* Wishlist Action */}
            <Link
              href="/wishlist"
              className="relative p-2 text-neutral-300 hover:text-white transition-colors hidden sm:block"
              aria-label="Wishlist"
            >
              <Heart size={21} />
              {wishlistItems.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-white text-black text-[10px] font-extrabold rounded-full flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Cart Action */}
            <button
              onClick={toggleCart}
              className="relative p-2 text-neutral-300 hover:text-white transition-colors flex items-center"
              aria-label="Cart"
            >
              <ShoppingBag size={21} />
              {itemCount > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 bg-white text-black text-xs font-extrabold rounded-full flex items-center justify-center transform translate-x-1 -translate-y-1">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-neutral-800 bg-[#0a0a0a] px-6 py-6 space-y-4">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-bold text-neutral-200 hover:text-white border-b border-neutral-800 pb-3"
            >
              {t.navHome}
            </Link>
            <Link
              href="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-bold text-neutral-200 hover:text-white border-b border-neutral-800 pb-3"
            >
              {t.navShop}
            </Link>
            <Link
              href="/shop?category=hoodies"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-bold text-neutral-200 hover:text-white border-b border-neutral-800 pb-3"
            >
              {t.navNewArrivals}
            </Link>
            <Link
              href="/shop#collections"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-bold text-neutral-200 hover:text-white border-b border-neutral-800 pb-3"
            >
              المجموعات
            </Link>
            <Link
              href="/#story"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-bold text-neutral-200 hover:text-white border-b border-neutral-800 pb-3"
            >
              عن فاصل
            </Link>
            <Link
              href="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-bold text-neutral-200 hover:text-white border-b border-neutral-800 pb-3"
            >
              المفضلة ({wishlistItems.length})
            </Link>
            <div className="pt-2 flex justify-between items-center text-sm text-neutral-400">
              <span>اللغة / Language</span>
              <button
                onClick={() => {
                  toggleLanguage();
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-1.5 bg-neutral-900 text-white font-mono text-xs rounded border border-neutral-800"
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
