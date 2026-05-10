import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Product } from '../data/products';

export interface CartItem {
  slug: string;
  name: string;
  price: number;
  size: string;
  quantity: number;
  image: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, size: string, quantity?: number) => void;
  removeItem: (slug: string, size: string) => void;
  updateQty: (slug: string, size: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, size, quantity = 1) => {
        set(state => {
          const existing = state.items.find(
            i => i.slug === product.slug && i.size === size
          );
          if (existing) {
            return {
              items: state.items.map(i =>
                i.slug === product.slug && i.size === size
                  ? { ...i, quantity: i.quantity + quantity }
                  : i
              ),
            };
          }
          return {
            items: [
              ...state.items,
              {
                slug: product.slug,
                name: product.name,
                price: product.price,
                size,
                quantity,
                image: product.images[0],
              },
            ],
          };
        });
      },

      removeItem: (slug, size) =>
        set(state => ({
          items: state.items.filter(i => !(i.slug === slug && i.size === size)),
        })),

      updateQty: (slug, size, quantity) =>
        set(state => ({
          items: state.items.map(i =>
            i.slug === slug && i.size === size ? { ...i, quantity } : i
          ),
        })),

      clearCart: () => set({ items: [] }),

      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

      totalPrice: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    {
      name: 'agarwal-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: state => ({ items: state.items }),
    }
  )
);
