import { CheckoutFormData, Order, PaymentMethodType } from '../../types/checkout';
import { CartItem } from '../../types/cart';

export interface PaymentProcessResult {
  success: boolean;
  orderId: string;
  orderNumber: string;
  messageAr: string;
  messageEn: string;
  redirectUrl?: string;
  rawResponse?: unknown;
}

export interface PaymentProvider {
  methodType: PaymentMethodType;
  nameAr: string;
  nameEn: string;
  isOnline: boolean;
  processOrder: (
    formData: CheckoutFormData,
    items: CartItem[],
    subtotal: number,
    shippingFee: number
  ) => Promise<PaymentProcessResult>;
}
