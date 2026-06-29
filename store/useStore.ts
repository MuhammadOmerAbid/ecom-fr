import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from '@/types';

interface Store {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateCartItem: (id: string, quantity: number) => void;
  clearCart: () => void;
}

const useStore = create<Store>()(
  persist(
    (set) => ({
      cart: [],

      addToCart: (item) =>
        set((s) => {
          const existing = s.cart.find((i) => i.id === item.id);
          if (existing) {
            return {
              cart: s.cart.map((i) =>
                i.id === item.id
                  ? { ...i, quantity: Math.min(i.quantity + item.quantity, i.maxQty) }
                  : i
              ),
            };
          }
          return { cart: [...s.cart, item] };
        }),

      removeFromCart: (id) =>
        set((s) => ({ cart: s.cart.filter((i) => i.id !== id) })),

      updateCartItem: (id, quantity) =>
        set((s) => {
          if (quantity <= 0) return { cart: s.cart.filter((i) => i.id !== id) };
          return {
            cart: s.cart.map((i) =>
              i.id === id ? { ...i, quantity: Math.min(quantity, i.maxQty) } : i
            ),
          };
        }),

      clearCart: () => set({ cart: [] }),
    }),
    { name: 'lumina-cart' }
  )
);

export default useStore;
