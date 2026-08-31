import { EGYPT_GOVERNORATES, FREE_SHIPPING_THRESHOLD } from '../data/governorates';
import { Governorate, ShippingCalculation } from '../types/shipping';

/**
 * Centralized Shipping Engine for Egypt Governorates
 */
export function getGovernorates(): Governorate[] {
  return EGYPT_GOVERNORATES;
}

export function getGovernorateById(id: string): Governorate | undefined {
  return EGYPT_GOVERNORATES.find((g) => g.id === id);
}

export function calculateShippingFee(governorateId: string, subtotal: number): ShippingCalculation {
  const governorate = getGovernorateById(governorateId) || EGYPT_GOVERNORATES[0];
  const isFree = subtotal >= FREE_SHIPPING_THRESHOLD;
  const fee = isFree ? 0 : governorate.shippingFee;

  return {
    governorateId: governorate.id,
    fee,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    isFreeShipping: isFree,
    estimatedDeliveryAr: governorate.deliveryTimeAr,
    estimatedDeliveryEn: governorate.deliveryTimeEn,
  };
}
