'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, ShoppingBag, MessageSquare } from 'lucide-react';
import { useLanguageStore } from '../../store/useLanguageStore';
import { formatPrice } from '../../lib/utils';

export default function OrderSuccessPage() {
  const { language, t } = useLanguageStore();
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('fasel_last_order');
      if (stored) {
        setOrder(JSON.parse(stored));
      }
    }
  }, []);

  const orderNum = order?.orderNumber || 'FSL-92841';

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-8 bg-[#000000] text-white">
      {/* Success Badge */}
      <div className="inline-flex p-4 bg-white text-black rounded-full shadow-2xl">
        <CheckCircle2 size={44} />
      </div>

      <div className="space-y-3">
        <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest block">
          ORDER CONFIRMED
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
          {t.orderSuccessTitle}
        </h1>
        <p className="text-neutral-400 text-sm max-w-md mx-auto leading-relaxed">
          تم استلام طلبك بنجاح وسيبدأ فريق فاصل في تجهيز شحنتك فوراً. سيتم التواصل معك هاتفياً قبل التوصيل.
        </p>
      </div>

      {/* Order Card */}
      <div className="bg-[#0a0a0a] border border-neutral-800 rounded-2xl p-6 text-start space-y-6 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-neutral-800 gap-2">
          <div>
            <span className="text-xs font-mono text-neutral-500 block">رقم الطلب</span>
            <strong className="text-xl font-mono text-white">{orderNum}</strong>
          </div>
          <div className="text-end sm:text-start">
            <span className="text-xs font-mono text-neutral-500 block">طريقة الدفع</span>
            <strong className="text-sm text-white">الدفع عند الاستلام (كاش)</strong>
          </div>
        </div>

        {/* Customer & Address Details */}
        {order && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans text-neutral-300">
            <div>
              <span className="text-neutral-500 font-mono block mb-1">بيانات العميل:</span>
              <p className="font-bold text-white">{order.customer.fullName}</p>
              <p className="font-mono text-neutral-400">{order.customer.phone}</p>
            </div>
            <div>
              <span className="text-neutral-500 font-mono block mb-1">عنوان التوصيل:</span>
              <p className="font-bold text-white">{order.customer.cityArea}</p>
              <p className="text-neutral-400">{order.customer.streetAddress}</p>
            </div>
          </div>
        )}

        {/* Items */}
        {order?.items && (
          <div className="space-y-2 pt-4 border-t border-neutral-800">
            <span className="text-xs font-mono text-neutral-500 block">المنتجات المطلوبة:</span>
            {order.items.map((item: any, idx: number) => (
              <div key={idx} className="flex justify-between items-center text-xs py-1">
                <span className="text-white font-bold">{item.product.nameAr} ({item.selectedSize}) × {item.quantity}</span>
                <span className="font-mono text-neutral-400">{formatPrice(item.product.price * item.quantity, language)}</span>
              </div>
            ))}
            <div className="flex justify-between items-center text-sm font-bold text-white pt-3 border-t border-neutral-800">
              <span>الإجمالي الكلي:</span>
              <span className="font-mono text-lg">{formatPrice(order.total, language)}</span>
            </div>
          </div>
        )}
      </div>

      {/* Support & Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <a
          href={`https://wa.me/201000000000?text=مرحباً%20فاصل،%20أرغب%20في%20متابعة%20الطلب%20رقم%20${orderNum}`}
          target="_blank"
          rel="noreferrer"
          className="w-full sm:w-auto px-8 py-3.5 bg-white text-black font-bold text-xs rounded-lg flex items-center justify-center gap-2 hover:bg-neutral-200 transition-colors"
        >
          <MessageSquare size={16} />
          <span>متابعة الطلب عبر الواتساب</span>
        </a>

        <Link
          href="/shop"
          className="w-full sm:w-auto px-8 py-3.5 border border-neutral-700 text-neutral-300 font-bold text-xs rounded-lg hover:border-white hover:text-white transition-colors flex items-center justify-center gap-2"
        >
          <ShoppingBag size={16} />
          <span>متابعة التسوق</span>
        </Link>
      </div>
    </div>
  );
}
