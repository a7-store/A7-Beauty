import { Product, Size, ProductColor } from './product';

export interface CartItem {
  product: Product;
  selectedSize: Size;
  selectedColor: ProductColor;
  quantity: number;
}

export interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (product: Product, size: Size, color: ProductColor, quantity?: number) => void;
  removeItem: (productId: string, size: Size, colorHex: string) => void;
  updateQuantity: (productId: string, size: Size, colorHex: string, delta: number) => void;
  clearCart: () => void;
  getCartSubtotal: () => number;
  getItemCount: () => number;
}

export interface WishlistStore {
  items: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
}
