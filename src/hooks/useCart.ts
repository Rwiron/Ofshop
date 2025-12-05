import { useState, useCallback } from 'react';
import type { Cart, Product } from '../types';

export function useCart() {
  const [cart, setCart] = useState<Cart>({ items: [], total: 0 });

  const addToCart = useCallback((product: Product) => {
    setCart((prev) => {
      const existingIndex = prev.items.findIndex((item) => item.name === product.name);

      let newItems: Product[];
      let priceChange: number;

      if (existingIndex >= 0) {
        // Item exists, update quantity
        newItems = [...prev.items];
        const existingItem = newItems[existingIndex];
        newItems[existingIndex] = {
          ...existingItem,
          quantity: existingItem.quantity + product.quantity,
        };
        priceChange = existingItem.price * product.quantity;
      } else {
        // New item
        newItems = [...prev.items, product];
        priceChange = product.price * product.quantity;
      }

      return { items: newItems, total: prev.total + priceChange };
    });
  }, []);

  const updateQuantity = useCallback((index: number, change: number) => {
    setCart((prev) => {
      const newItems = [...prev.items];
      const item = { ...newItems[index] };
      const newQuantity = item.quantity + change;

      if (newQuantity < 1) return prev;

      item.quantity = newQuantity;
      newItems[index] = item;

      const newTotal = newItems.reduce((acc, curr) => acc + curr.price * curr.quantity, 0);
      return { items: newItems, total: newTotal };
    });
  }, []);

  const removeFromCart = useCallback((index: number) => {
    setCart((prev) => {
      const newItems = prev.items.filter((_, i) => i !== index);
      const newTotal = newItems.reduce((acc, curr) => acc + curr.price * curr.quantity, 0);
      return { items: newItems, total: newTotal };
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart({ items: [], total: 0 });
  }, []);

  const itemCount = cart.items.reduce((acc, item) => acc + item.quantity, 0);

  return {
    cart,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    itemCount,
  };
}
