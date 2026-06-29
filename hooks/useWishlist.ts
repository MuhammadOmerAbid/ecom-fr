'use client';

import { useState, useEffect, useCallback } from 'react';

interface WishlistItem {
  id: string;
  productId: string;
  variantId?: string | null;
  product: { name: string; slug: string; images: { url: string }[] };
}

export function useWishlist() {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch('/api/wishlist')
      .then((r) => r.json())
      .then((json) => setItems(json.data ?? []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const addToWishlist = useCallback(async (productId: string, variantId?: string) => {
    const res = await fetch('/api/wishlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, variantId }),
    });
    if (res.ok) {
      const json = await res.json();
      setItems((prev) => [...prev, json.data]);
    }
  }, []);

  const removeFromWishlist = useCallback(async (itemId: string) => {
    const res = await fetch(`/api/wishlist/${itemId}`, { method: 'DELETE' });
    if (res.ok) setItems((prev) => prev.filter((i) => i.id !== itemId));
  }, []);

  const isWishlisted = useCallback((productId: string) => items.some((i) => i.productId === productId), [items]);

  return { items, loading, addToWishlist, removeFromWishlist, isWishlisted };
}
