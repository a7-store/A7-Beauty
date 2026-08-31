import { PaymentProvider, PaymentProcessResult } from './types';
import { CheckoutFormData } from '../../types/checkout';
import { CartItem } from '../../types/cart';

/**
 * Primary Egyptian Cash on Delivery (COD) Implementation
 */
export class CODPaymentProvider implements PaymentProvider {
  methodType = 'COD' as const;
  nameAr = 'الدفع عند الاستلام (كاش أو فودافون كاش للمندوب)';
  nameEn = 'Cash on Delivery (COD)';
  isOnline = false;

  async processOrder(
    formData: CheckoutFormData,
    items: CartItem[],
    subtotal: number,
    shippingFee: number
  ): Promise<PaymentProcessResult> {
    // Generate clean Egyptian order reference ID (e.g. FSL-89241)
    const randomDigits = Math.floor(10000 + Math.random() * 90000);
    const orderNumber = `FSL-${randomDigits}`;
    const orderId = `ord_${Date.now()}`;

    // Simulate async order registration
    await new Promise((resolve) => setTimeout(resolve, 800));

    return {
      success: true,
      orderId,
      orderNumber,
      messageAr: 'تم تأكيد طلبك بنجاح! سيتم التواصل معك هاتفياً قبل التوصيل.',
      messageEn: 'Order confirmed successfully! You will be contacted before delivery.',
    };
  }
}
