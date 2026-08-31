import { Governorate } from '../types/shipping';

export const FREE_SHIPPING_THRESHOLD = 2500; // Free shipping over 2500 EGP

export const EGYPT_GOVERNORATES: Governorate[] = [
  {
    id: 'cairo',
    nameAr: 'القاهرة',
    nameEn: 'Cairo',
    shippingFee: 55,
    deliveryTimeAr: '٢٤ - ٤٨ ساعة عمل',
    deliveryTimeEn: '24 - 48 Hours',
    zone: 'cairo_metro'
  },
  {
    id: 'giza',
    nameAr: 'الجيزة',
    nameEn: 'Giza',
    shippingFee: 55,
    deliveryTimeAr: '٢٤ - ٤٨ ساعة عمل',
    deliveryTimeEn: '24 - 48 Hours',
    zone: 'cairo_metro'
  },
  {
    id: 'alexandria',
    nameAr: 'الإسكندرية',
    nameEn: 'Alexandria',
    shippingFee: 65,
    deliveryTimeAr: '٢ - ٣ أيام عمل',
    deliveryTimeEn: '2 - 3 Business Days',
    zone: 'alexandria'
  },
  {
    id: 'qalyubia',
    nameAr: 'القليوبية',
    nameEn: 'Qalyubia',
    shippingFee: 60,
    deliveryTimeAr: '٢ - ٣ أيام عمل',
    deliveryTimeEn: '2 - 3 Business Days',
    zone: 'cairo_metro'
  },
  {
    id: 'sharqia',
    nameAr: 'الشرقية',
    nameEn: 'Sharqia',
    shippingFee: 70,
    deliveryTimeAr: '٢ - ٤ أيام عمل',
    deliveryTimeEn: '2 - 4 Business Days',
    zone: 'delta_canal'
  },
  {
    id: 'dakahlia',
    nameAr: 'الدقهلية',
    nameEn: 'Dakahlia',
    shippingFee: 70,
    deliveryTimeAr: '٢ - ٤ أيام عمل',
    deliveryTimeEn: '2 - 4 Business Days',
    zone: 'delta_canal'
  },
  {
    id: 'gharbia',
    nameAr: 'الغربية',
    nameEn: 'Gharbia',
    shippingFee: 70,
    deliveryTimeAr: '٢ - ٤ أيام عمل',
    deliveryTimeEn: '2 - 4 Business Days',
    zone: 'delta_canal'
  },
  {
    id: 'monufia',
    nameAr: 'المنوفية',
    nameEn: 'Monufia',
    shippingFee: 70,
    deliveryTimeAr: '٢ - ٤ أيام عمل',
    deliveryTimeEn: '2 - 4 Business Days',
    zone: 'delta_canal'
  },
  {
    id: 'beheira',
    nameAr: 'البحيرة',
    nameEn: 'Beheira',
    shippingFee: 70,
    deliveryTimeAr: '٢ - ٤ أيام عمل',
    deliveryTimeEn: '2 - 4 Business Days',
    zone: 'delta_canal'
  },
  {
    id: 'kafr_el_sheikh',
    nameAr: 'كفر الشيخ',
    nameEn: 'Kafr El Sheikh',
    shippingFee: 70,
    deliveryTimeAr: '٢ - ٤ أيام عمل',
    deliveryTimeEn: '2 - 4 Business Days',
    zone: 'delta_canal'
  },
  {
    id: 'ismailia',
    nameAr: 'الإسماعيلية',
    nameEn: 'Ismailia',
    shippingFee: 75,
    deliveryTimeAr: '٢ - ٤ أيام عمل',
    deliveryTimeEn: '2 - 4 Business Days',
    zone: 'delta_canal'
  },
  {
    id: 'suez',
    nameAr: 'السويس',
    nameEn: 'Suez',
    shippingFee: 75,
    deliveryTimeAr: '٢ - ٤ أيام عمل',
    deliveryTimeEn: '2 - 4 Business Days',
    zone: 'delta_canal'
  },
  {
    id: 'port_said',
    nameAr: 'بورسعيد',
    nameEn: 'Port Said',
    shippingFee: 75,
    deliveryTimeAr: '٢ - ٤ أيام عمل',
    deliveryTimeEn: '2 - 4 Business Days',
    zone: 'delta_canal'
  },
  {
    id: 'fayoum',
    nameAr: 'الفيوم',
    nameEn: 'Fayoum',
    shippingFee: 80,
    deliveryTimeAr: '٣ - ٥ أيام عمل',
    deliveryTimeEn: '3 - 5 Business Days',
    zone: 'upper_egypt'
  },
  {
    id: 'beni_suef',
    nameAr: 'بني سويف',
    nameEn: 'Beni Suef',
    shippingFee: 80,
    deliveryTimeAr: '٣ - ٥ أيام عمل',
    deliveryTimeEn: '3 - 5 Business Days',
    zone: 'upper_egypt'
  },
  {
    id: 'minya',
    nameAr: 'المنيا',
    nameEn: 'Minya',
    shippingFee: 85,
    deliveryTimeAr: '٣ - ٥ أيام عمل',
    deliveryTimeEn: '3 - 5 Business Days',
    zone: 'upper_egypt'
  },
  {
    id: 'assiut',
    nameAr: 'أسيوط',
    nameEn: 'Assiut',
    shippingFee: 85,
    deliveryTimeAr: '٣ - ٥ أيام عمل',
    deliveryTimeEn: '3 - 5 Business Days',
    zone: 'upper_egypt'
  },
  {
    id: 'sohag',
    nameAr: 'سوهاج',
    nameEn: 'Sohag',
    shippingFee: 90,
    deliveryTimeAr: '٣ - ٥ أيام عمل',
    deliveryTimeEn: '3 - 5 Business Days',
    zone: 'upper_egypt'
  },
  {
    id: 'qena',
    nameAr: 'قنا',
    nameEn: 'Qena',
    shippingFee: 90,
    deliveryTimeAr: '٣ - ٥ أيام عمل',
    deliveryTimeEn: '3 - 5 Business Days',
    zone: 'upper_egypt'
  },
  {
    id: 'luxor',
    nameAr: 'الأقصر',
    nameEn: 'Luxor',
    shippingFee: 95,
    deliveryTimeAr: '٤ - ٦ أيام عمل',
    deliveryTimeEn: '4 - 6 Business Days',
    zone: 'upper_egypt'
  },
  {
    id: 'aswan',
    nameAr: 'أسوان',
    nameEn: 'Aswan',
    shippingFee: 95,
    deliveryTimeAr: '٤ - ٦ أيام عمل',
    deliveryTimeEn: '4 - 6 Business Days',
    zone: 'upper_egypt'
  },
  {
    id: 'red_sea',
    nameAr: 'البحر الأحمر (الغردقة)',
    nameEn: 'Red Sea (Hurghada)',
    shippingFee: 110,
    deliveryTimeAr: '٤ - ٦ أيام عمل',
    deliveryTimeEn: '4 - 6 Business Days',
    zone: 'frontier'
  },
  {
    id: 'south_sinai',
    nameAr: 'جنوب سيناء (شرم الشيخ)',
    nameEn: 'South Sinai (Sharm El Sheikh)',
    shippingFee: 120,
    deliveryTimeAr: '٤ - ٧ أيام عمل',
    deliveryTimeEn: '4 - 7 Business Days',
    zone: 'frontier'
  },
  {
    id: 'north_sinai',
    nameAr: 'شمال سيناء',
    nameEn: 'North Sinai',
    shippingFee: 120,
    deliveryTimeAr: '٤ - ٧ أيام عمل',
    deliveryTimeEn: '4 - 7 Business Days',
    zone: 'frontier'
  },
  {
    id: 'matrouh',
    nameAr: 'مطروح (الساحل الشمالي)',
    nameEn: 'Matrouh (North Coast)',
    shippingFee: 100,
    deliveryTimeAr: '٣ - ٥ أيام عمل',
    deliveryTimeEn: '3 - 5 Business Days',
    zone: 'frontier'
  },
  {
    id: 'new_valley',
    nameAr: 'الوادي الجديد',
    nameEn: 'New Valley',
    shippingFee: 125,
    deliveryTimeAr: '٥ - ٧ أيام عمل',
    deliveryTimeEn: '5 - 7 Business Days',
    zone: 'frontier'
  },
  {
    id: 'damietta',
    nameAr: 'دمياط',
    nameEn: 'Damietta',
    shippingFee: 70,
    deliveryTimeAr: '٢ - ٤ أيام عمل',
    deliveryTimeEn: '2 - 4 Business Days',
    zone: 'delta_canal'
  }
];
