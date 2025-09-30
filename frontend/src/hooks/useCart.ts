import { useState, useCallback } from 'react';
import { CartItem } from '../types';

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = useCallback((item: CartItem) => {
    setItems(prev => {
      const existingItem = prev.find(i => 
        i.productId === item.productId && 
        i.size === item.size && 
        i.color === item.color
      );

      if (existingItem) {
        return prev.map(i => 
          i === existingItem 
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }

      return [...prev, item];
    });
  }, []);

  const removeFromCart = useCallback((itemId: number) => {
    setItems(prev => prev.filter(item => item.productId !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId: number, quantity: number) => {
    setItems(prev => 
      prev.map(item => 
        item.productId === itemId 
          ? { ...item, quantity }
          : item
      )
    );
  }, []);

  return { items, addToCart, removeFromCart, updateQuantity };
}