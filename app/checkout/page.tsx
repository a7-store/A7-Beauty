'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShieldCheck, ArrowLeft, ArrowRight } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { useLanguageStore } from '../../store/useLanguageStore';
import { EGYPT_GOVERNORATES } from '../../data/governorates';
import { calculateShippingFee } from '../../lib/shipping';
import { getPaymentProvider } from '../../lib/payment';
import { formatPrice, validateEgyptianPhone } from '../../lib/utils';
import { CheckoutFormData, FormErrors } from '../../types/checkout';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getCartSubtotal, clearCart } = useCartStore();
  const { language, t, dir } = useLanguageStore();

  const [formData, setFormData] = useState<CheckoutFormData>({
    fullName: '',
    phone: '',
    governorateId: 'cairo',
    cityArea: '',
    streetAddress: '',
    orderNotes: '',
    paymentMethod: 'COD',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = getCartSubtotal();
  const shippingInfo = calculateShippingFee(formData.governorateId, subtotal);
  const total = subtotal + shippingInfo.fee;

  const handleInputChange = (field: keyof CheckoutFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 3) {
      newErrors.fullName = 'يرجى إدخال الاسم الثلاثي بالكامل';
    }

    if (!formData.phone.trim() || !validateEgyptianPhone(formData.phone)) {
      newErrors.phone = 'يرجى إدخال رقم هاتف مصري صحيح (مثال: 01012345678)';
    }

    if (!formData.governorateId) {
      newErrors.governorateId = 'يرجى اختيار المحافظة';
    }

    if (!formData.cityArea.trim()) {
      newErrors.cityArea = 'يرجى كتابة اسم المدينة أو المنطقة (مثال: المعادي)';
    }

    if (!formData.streetAddress.trim() || formData.streetAddress.trim().length < 5) {
      newErrors.streetAddress = 'يرجى كتابة العنوان بالتفصيل (الشارع، العمارة، الشقة)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const provider = getPaymentProvider(formData.paymentMethod);
      const result = await provider.processOrder(formData, items, subtotal, shippingInfo.fee);

      if (result.success) {
        const orderData = {
          orderNumber: result.orderNumber,
          customer: formData,
          items,
          subtotal,
          shippingFee: shippingInfo.fee,
          total,
          estimatedDelivery: shippingInfo.estimatedDeliveryAr,
        };
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('fasel_last_order', JSON.stringify(orderData));
        }
        clearCart();
        router.push(`/order-success?orderNumber=${result.orderNumber}`);
      }
    } catch (error) {
      console.error('Order Submission Error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-4 bg-[#000000] text-white">
        <h2 className="text-2xl font-bold text-white">حقيبة التسوق فارغة</h2>
        <p className="text-neutral-400 text-sm">أضف بعض المنتجات أولاً لإتمام طلبك.</p>
        <Link
          href="/shop"
          className="inline-block px-8 py-3.5 bg-white text-black font-bold text-xs rounded-lg hover:bg-neutral-200"
        >
          تصفح المتجر
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 bg-[#000000] text-white">
      {/* Checkout Title */}
      <div className="space-y-2 pb-6 border-b border-neutral-800">
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
          <span>GUEST CHECKOUT</span>
          <span>//</span>
          <span>إتمام الطلب بدون تسجيل حساب</span>
        </div>
        <h1 className="text-3xl font-black text-white uppercase tracking-tight">
          {t.checkoutTitle}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10">
        {/* Form Column (7 cols) */}
        <form onSubmit={handleSubmitOrder} className="lg:col-span-7 space-y-6 sm:space-y-8">
          {/* Section 1: Customer Details */}
          <div className="bg-[#0a0a0a] border border-neutral-800 rounded-xl p-4 sm:p-6 space-y-4">
            <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-white text-black text-xs font-black flex items-center justify-center font-mono">1</span>
              <span>بيانات التوصيل والشخصية</span>
            </h3>

            <div className="space-y-4 pt-2">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-mono text-neutral-300 mb-1.5">
                  {t.fullName} <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  placeholder={t.fullNamePlaceholder}
                  className={`w-full bg-[#121212] border text-white text-base sm:text-sm rounded-lg px-4 py-3 min-h-[48px] focus:outline-none ${
                    errors.fullName ? 'border-red-500' : 'border-neutral-800 focus:border-white'
                  }`}
                />
                {errors.fullName && <p className="text-red-400 text-xs mt-1">{errors.fullName}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-mono text-neutral-300 mb-1.5">
                  {t.phone} <span className="text-red-400">*</span>
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder={t.phonePlaceholder}
                  className={`w-full bg-[#121212] border text-white text-base sm:text-sm font-mono rounded-lg px-4 py-3 min-h-[48px] focus:outline-none ${
                    errors.phone ? 'border-red-500' : 'border-neutral-800 focus:border-white'
                  }`}
                />
                {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
              </div>

              {/* Governorate Dropdown */}
              <div>
                <label className="block text-xs font-mono text-neutral-300 mb-1.5">
                  {t.governorate} <span className="text-red-400">*</span>
                </label>
                <select
                  value={formData.governorateId}
                  onChange={(e) => handleInputChange('governorateId', e.target.value)}
                  className="w-full bg-[#121212] border border-neutral-800 text-white text-base sm:text-sm rounded-lg px-4 py-3 min-h-[48px] focus:outline-none focus:border-white"
                >
                  {EGYPT_GOVERNORATES.map((g) => (
                    <option key={g.id} value={g.id} className="bg-[#121212] text-white">
                      {g.nameAr} ({g.shippingFee} جنيه شحن) — {g.deliveryTimeAr}
                    </option>
                  ))}
                </select>
              </div>

              {/* City / Area */}
              <div>
                <label className="block text-xs font-mono text-neutral-300 mb-1.5">
                  {t.cityArea} <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={formData.cityArea}
                  onChange={(e) => handleInputChange('cityArea', e.target.value)}
                  placeholder={t.cityAreaPlaceholder}
                  className={`w-full bg-[#121212] border text-white text-base sm:text-sm rounded-lg px-4 py-3 min-h-[48px] focus:outline-none ${
                    errors.cityArea ? 'border-red-500' : 'border-neutral-800 focus:border-white'
                  }`}
                />
                {errors.cityArea && <p className="text-red-400 text-xs mt-1">{errors.cityArea}</p>}
              </div>

              {/* Detailed Address */}
              <div>
                <label className="block text-xs font-mono text-neutral-300 mb-1.5">
                  {t.streetAddress} <span className="text-red-400">*</span>
                </label>
                <textarea
                  rows={2}
                  value={formData.streetAddress}
                  onChange={(e) => handleInputChange('streetAddress', e.target.value)}
                  placeholder={t.streetAddressPlaceholder}
                  className={`w-full bg-[#121212] border text-white text-base sm:text-sm rounded-lg px-4 py-3 min-h-[56px] focus:outline-none ${
                    errors.streetAddress ? 'border-red-500' : 'border-neutral-800 focus:border-white'
                  }`}
                />
                {errors.streetAddress && <p className="text-red-400 text-xs mt-1">{errors.streetAddress}</p>}
              </div>

              {/* Order Notes */}
              <div>
                <label className="block text-xs font-mono text-neutral-300 mb-1.5">
                  {t.orderNotes}
                </label>
                <input
                  type="text"
                  value={formData.orderNotes || ''}
                  onChange={(e) => handleInputChange('orderNotes', e.target.value)}
                  placeholder={t.orderNotesPlaceholder}
                  className="w-full bg-[#121212] border border-neutral-800 text-white text-base sm:text-sm rounded-lg px-4 py-3 min-h-[48px] focus:outline-none focus:border-white"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Payment Method */}
          <div className="bg-[#0a0a0a] border border-neutral-800 rounded-xl p-4 sm:p-6 space-y-4">
            <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-white text-black text-xs font-black flex items-center justify-center font-mono">2</span>
              <span>طريقة الدفع</span>
            </h3>

            <div className="p-4 bg-[#121212] border-2 border-white rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-black" />
                  </div>
                  <strong className="text-sm text-white">{t.codLabel}</strong>
                </div>
                <ShieldCheck size={20} className="text-white" />
              </div>
              <p className="text-xs text-neutral-400 pr-7">{t.codDesc}</p>
            </div>
          </div>

          {/* Submit Order Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-white text-black font-extrabold text-sm sm:text-base py-4 rounded-xl shadow-xl hover:bg-neutral-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 min-h-[52px]"
          >
            {isSubmitting ? (
              <span>جاري تسجيل الطلب...</span>
            ) : (
              <>
                <span>{t.placeOrder}</span>
                {dir === 'rtl' ? <ArrowLeft size={20} /> : <ArrowRight size={20} />}
              </>
            )}
          </button>
        </form>

        {/* Summary Column (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#0a0a0a] border border-neutral-800 rounded-xl p-5 sm:p-6 space-y-5 sm:space-y-6 sticky top-24">
            <h3 className="text-sm sm:text-base font-bold text-white border-b border-neutral-800 pb-3 sm:pb-4">
              ملخص الطلب ({items.length} منتج)
            </h3>

            {/* Cart Items Preview */}
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-xs">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.nameAr}
                    className="w-12 aspect-[3/4] object-cover rounded bg-[#181818]"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-white truncate">{item.product.nameAr}</h4>
                    <p className="text-neutral-400 font-mono">
                      المقاس: {item.selectedSize} × {item.quantity}
                    </p>
                  </div>
                  <span className="font-mono text-white font-bold whitespace-nowrap">
                    {formatPrice(item.product.price * item.quantity, language)}
                  </span>
                </div>
              ))}
            </div>

            {/* Cost Breakdown */}
            <div className="space-y-2.5 text-xs sm:text-sm pt-4 border-t border-neutral-800">
              <div className="flex justify-between text-neutral-400">
                <span>{t.subtotal}</span>
                <span className="font-mono text-white">{formatPrice(subtotal, language)}</span>
              </div>

              <div className="flex justify-between text-neutral-400 text-xs">
                <span>{t.shippingFee} ({EGYPT_GOVERNORATES.find((g) => g.id === formData.governorateId)?.nameAr})</span>
                <span className="font-mono text-white">
                  {shippingInfo.isFreeShipping ? (
                    <strong className="text-white">مجاني 🎉</strong>
                  ) : (
                    formatPrice(shippingInfo.fee, language)
                  )}
                </span>
              </div>

              <div className="flex justify-between text-[11px] sm:text-xs text-neutral-400 font-mono">
                <span>الموعد المتوقع للتوصيل:</span>
                <span className="text-white font-bold">{shippingInfo.estimatedDeliveryAr}</span>
              </div>

              <div className="flex justify-between text-base sm:text-lg font-black text-white pt-3 border-t border-neutral-800">
                <span>{t.total}</span>
                <span className="font-mono text-white text-lg sm:text-xl">{formatPrice(total, language)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
