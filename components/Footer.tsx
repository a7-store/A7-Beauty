'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguageStore } from '../store/useLanguageStore';
import { ShieldCheck, Truck, RotateCcw, Award } from 'lucide-react';

export function Footer() {
  const { t } = useLanguageStore();

  return (
    <footer className="bg-[#050505] border-t border-neutral-800 text-neutral-400 text-sm">
      {/* Brand Value Props Banner */}
      <div className="border-b border-neutral-800/80 py-10 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center sm:text-start">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="p-3 bg-neutral-900 rounded-full text-white border border-neutral-800">
              <Truck size={20} />
            </div>
            <div>
              <h4 className="text-white font-bold text-xs sm:text-sm">توصيل لكل مصر 🇪🇬</h4>
              <p className="text-neutral-500 text-xs mt-0.5">توصيل سريع لجميع المحافظات الـ ٢٧</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="p-3 bg-neutral-900 rounded-full text-white border border-neutral-800">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h4 className="text-white font-bold text-xs sm:text-sm">الدفع عند الاستلام</h4>
              <p className="text-neutral-500 text-xs mt-0.5">معاينة الطلب كاش أو فودافون كاش</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="p-3 bg-neutral-900 rounded-full text-white border border-neutral-800">
              <RotateCcw size={20} />
            </div>
            <div>
              <h4 className="text-white font-bold text-xs sm:text-sm">استبدال خلال ١٤ يوم</h4>
              <p className="text-neutral-500 text-xs mt-0.5">سياسة استبدال سهلة وبدون تعقيد</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="p-3 bg-neutral-900 rounded-full text-white border border-neutral-800">
              <Award size={20} />
            </div>
            <div>
              <h4 className="text-white font-bold text-xs sm:text-sm">قطن مصري 100%</h4>
              <p className="text-neutral-500 text-xs mt-0.5">خامات عالية الكثافة 450+ GSM</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Col 1: Brand Info */}
        <div className="space-y-4">
          <div className="flex flex-col">
            <span className="font-black text-3xl tracking-tighter text-white uppercase font-sans">
              FASEL
            </span>
            <span className="text-xs tracking-widest text-neutral-400 font-serif font-bold uppercase">
              فاصل عن العادي
            </span>
          </div>
          <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">
            براند Streetwear مصري معاصر. بنصمم ملابس بأسلوب حضري غير تقليدي، بخامات مصرية أصيلة وبأعلى معايير التصنيع.
          </p>
          <div className="text-xs text-neutral-500 font-mono">
            {t.egyptianPride}
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h3 className="text-white font-bold uppercase tracking-wider text-xs mb-4">التسوق</h3>
          <ul className="space-y-2.5">
            <li>
              <Link href="/shop" className="hover:text-white transition-colors">
                جميع المنتجات
              </Link>
            </li>
            <li>
              <Link href="/shop?category=hoodies" className="hover:text-white transition-colors">
                هوديز وحراريات (Hoodies)
              </Link>
            </li>
            <li>
              <Link href="/shop?category=tees" className="hover:text-white transition-colors">
                تيشيرتات أوفرسايز (Tees)
              </Link>
            </li>
            <li>
              <Link href="/shop?category=pants" className="hover:text-white transition-colors">
                بناطيل كارجو (Cargos)
              </Link>
            </li>
            <li>
              <Link href="/shop?category=jackets" className="hover:text-white transition-colors">
                جواكت وبومبر (Jackets)
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Customer Care */}
        <div>
          <h3 className="text-white font-bold uppercase tracking-wider text-xs mb-4">خدمة العملاء</h3>
          <ul className="space-y-2.5">
            <li>
              <Link href="/checkout" className="hover:text-white transition-colors">
                تتبع الطلبات
              </Link>
            </li>
            <li>
              <span className="text-neutral-400">سياسة الشحن للمحافظات</span>
            </li>
            <li>
              <span className="text-neutral-400">جدول القياسات (Size Guide)</span>
            </li>
            <li>
              <span className="text-neutral-400">الشروط والأحكام</span>
            </li>
            <li>
              <a
                href="https://wa.me/201000000000"
                target="_blank"
                rel="noreferrer"
                className="text-white font-mono underline inline-flex items-center gap-1 mt-2 hover:text-neutral-300"
              >
                📱 واتساب خدمة العملاء
              </a>
            </li>
          </ul>
        </div>

        {/* Col 4: Newsletter */}
        <div className="space-y-4">
          <h3 className="text-white font-bold uppercase tracking-wider text-xs">احصل على جديد المجموعات</h3>
          <p className="text-xs text-neutral-400">
            سجل بريدك الإلكتروني ليصلك جديد المجموعات والحسومات الخاصة أولاً بأول.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
            <input
              type="email"
              placeholder="بريدك الإلكتروني"
              className="bg-[#121212] border border-neutral-800 text-white text-xs rounded px-3 py-2.5 flex-1 focus:outline-none focus:border-white transition-colors"
            />
            <button
              type="submit"
              className="bg-white text-black font-bold text-xs px-4 py-2.5 rounded hover:bg-neutral-200 transition-colors"
            >
              اشتراك
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-900 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-mono">
          <div>{t.rightsReserved}</div>
          <div className="flex items-center gap-4">
            <span>الدفع عند الاستلام (COD)</span>
            <span>•</span>
            <span>فودافون كاش</span>
            <span>•</span>
            <span>فيزا / ماستركارد</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
