import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { WishlistStore } from '../types/cart';
import { Product } from '../types/product';

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      toggleWishlist: (product: Product) => {
        set((state) => {
          const exists = state.items.some((item) => item.id === product.id);
          if (exists) {
            return { items: state.items.filter((item) => item.id !== product.id) };
          } else {
            return { items: [...state.items, product] };
          }
        });
      },
      isInWishlist: (productId: string) => {
        return get().items.some((item) => item.id === productId);
      },
      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: 'fasel-wishlist-storage',
    }
  )
);
