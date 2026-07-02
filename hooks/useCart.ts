'use client';

import { useCallback } from 'react';
import useStore from '@/store/useStore';

export function useCart() {
  const { cart, addToCart, removeFromCart, updateCartItem, clearCart } = useStore();

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const shipping = cartTotal >= 5000 ? 0 : 250;
  const orderTotal = cartTotal + shipping;

  const syncToServer = useCallback(async (cartId: string) => {
    try {
      await fetch('/api/cart', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cartId, items: cart }),
      });
    } catch {
      // silent: local state is source of truth until auth
    }
  }, [cart]);

  return { cart, cartTotal, cartCount, shipping, orderTotal, addToCart, removeFromCart, updateCartItem, clearCart, syncToServer };
}
