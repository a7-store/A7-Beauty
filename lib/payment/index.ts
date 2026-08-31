import { CODPaymentProvider } from './cod';
import { PaymentProvider } from './types';
import { PaymentMethodType } from '../../types/checkout';

const providers: Record<PaymentMethodType, PaymentProvider> = {
  COD: new CODPaymentProvider(),
  CARD: {
    methodType: 'CARD',
    nameAr: 'بطاقة ائتمانية (قريباً)',
    nameEn: 'Credit / Debit Card (Coming Soon)',
    isOnline: true,
    processOrder: async () => ({
      success: false,
      orderId: '',
      orderNumber: '',
      messageAr: 'الدفع الإلكتروني قيد التطوير حالياً، يرجى اختيار الدفع عند الاستلام.',
      messageEn: 'Online card payment is currently under integration, please choose COD.',
    }),
  },
  VALU: {
    methodType: 'VALU',
    nameAr: 'فاليو valU (قريباً)',
    nameEn: 'valU Installments (Coming Soon)',
    isOnline: true,
    processOrder: async () => ({
      success: false,
      orderId: '',
      orderNumber: '',
      messageAr: 'تقسيط فاليو قيد التطوير حالياً.',
      messageEn: 'valU installments coming soon.',
    }),
  },
  FAWRY: {
    methodType: 'FAWRY',
    nameAr: 'فوري Fawry (قريباً)',
    nameEn: 'Fawry Pay (Coming Soon)',
    isOnline: true,
    processOrder: async () => ({
      success: false,
      orderId: '',
      orderNumber: '',
      messageAr: 'فوري قيد التطوير حالياً.',
      messageEn: 'Fawry coming soon.',
    }),
  },
};

export function getPaymentProvider(method: PaymentMethodType): PaymentProvider {
  return providers[method] || providers.COD;
}
