/**
 * Utility functions for FASEL E-Commerce
 */

export function formatPrice(amount: number, locale: 'ar' | 'en' = 'ar'): string {
  if (locale === 'ar') {
    return `${amount.toLocaleString('ar-EG')} ج.م`;
  }
  return `${amount.toLocaleString('en-US')} EGP`;
}

export function validateEgyptianPhone(phone: string): boolean {
  // Valid Egyptian mobile numbers start with 010, 011, 012, 015 and have 11 digits
  const cleanPhone = phone.replace(/[\s-]/g, '');
  const egyptianPhoneRegex = /^01[0125]\d{8}$/;
  return egyptianPhoneRegex.test(cleanPhone);
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}
