export type Size = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface ProductColor {
  name: string;
  nameAr: string;
  hex: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  commentAr: string;
  commentEn: string;
  verified: boolean;
}

export interface Product {
  id: string;
  nameEn: string;
  nameAr: string;
  slug: string;
  price: number; // in EGP
  originalPrice?: number;
  category: 'hoodies' | 'tees' | 'pants' | 'jackets' | 'sweatshirts' | 'accessories';
  categoryAr: string;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  featured?: boolean;
  images: string[];
  colors: ProductColor[];
  sizes: Size[];
  descriptionAr: string;
  descriptionEn: string;
  materialAr: string;
  materialEn: string;
  careAr: string;
  careEn: string;
  inStock: boolean;
  rating: number;
  reviewsCount: number;
  reviews?: Review[];
}
