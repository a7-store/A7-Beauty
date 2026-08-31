export interface Governorate {
  id: string;
  nameAr: string;
  nameEn: string;
  shippingFee: number; // EGP
  deliveryTimeAr: string; // e.g. "١-٢ أيام عمل"
  deliveryTimeEn: string; // e.g. "1-2 Business Days"
  zone: 'cairo_metro' | 'alexandria' | 'delta_canal' | 'upper_egypt' | 'frontier';
}

export interface ShippingCalculation {
  governorateId: string;
  fee: number;
  freeShippingThreshold: number; // e.g. 2000 EGP
  isFreeShipping: boolean;
  estimatedDeliveryAr: string;
  estimatedDeliveryEn: string;
}
