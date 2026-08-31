import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, CartStore } from '../types/cart';
import { Product, Size, ProductColor } from '../types/product';

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      addItem: (product: Product, selectedSize: Size, selectedColor: ProductColor, quantity = 1) => {
        set((state) => {
          const existingIndex = state.items.findIndex(
            (item) =>
              item.product.id === product.id &&
              item.selectedSize === selectedSize &&
              item.selectedColor.hex === selectedColor.hex
          );

          if (existingIndex > -1) {
            const newItems = [...state.items];
            newItems[existingIndex].quantity += quantity;
            return { items: newItems, isOpen: true };
          } else {
            return {
              items: [...state.items, { product, selectedSize, selectedColor, quantity }],
              isOpen: true,
            };
          }
        });
      },

      removeItem: (productId: string, selectedSize: Size, colorHex: string) => {
        set((state) => ({
          items: state.items.filter(
            (item) =>
              !(
                item.product.id === productId &&
                item.selectedSize === selectedSize &&
                item.selectedColor.hex === colorHex
              )
          ),
        }));
      },

      updateQuantity: (productId: string, selectedSize: Size, colorHex: string, delta: number) => {
        set((state) => {
          const newItems = state.items
            .map((item) => {
              if (
                item.product.id === productId &&
                item.selectedSize === selectedSize &&
                item.selectedColor.hex === colorHex
              ) {
                const newQty = item.quantity + delta;
                return newQty > 0 ? { ...item, quantity: newQty } : null;
              }
              return item;
            })
            .filter(Boolean) as CartItem[];

          return { items: newItems };
        });
      },

      clearCart: () => set({ items: [] }),

      getCartSubtotal: () => {
        return get().items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
      },

      getItemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: 'fasel-cart-storage',
    }
  )
);
