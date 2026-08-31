import { CartItem } from './cart';

export type PaymentMethodType = 'COD' | 'CARD' | 'VALU' | 'FAWRY';

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  governorateId: string;
  cityArea: string;
  streetAddress: string;
  buildingNotes?: string;
  orderNotes?: string;
  paymentMethod: PaymentMethodType;
}

export interface FormErrors {
  fullName?: string;
  phone?: string;
  governorateId?: string;
  cityArea?: string;
  streetAddress?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customer: CheckoutFormData;
  governorateNameAr: string;
  governorateNameEn: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentMethod: PaymentMethodType;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
}
