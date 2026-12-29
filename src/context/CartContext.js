'use client';

import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { apiRequest } from '@/lib/apiClient';
import {
  DELIVERY_FEE,
  FREE_DELIVERY_THRESHOLD,
  calculateDiscount,
} from '@/utils/format';
import { useApp } from './AppContext';

const CartContext = createContext(null);
const CART_STORAGE_KEY = 'dudhghar_cart_v1';

export function CartProvider({ children }) {
  const { showToast } = useApp();
  const [items, setItems] = useState([]);
  const [coupon, setCoupon] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.items)) setItems(parsed.items);
        if (parsed.coupon) setCoupon(parsed.coupon);
      }
    } catch {
      // Ignore malformed cart
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({ items, coupon }));
    } catch {
      // Ignore storage error
    }
  }, [hydrated, items, coupon]);

  const addToCart = useCallback(
    (product, options = {}) => {
      const size = options.size || product.unit || '1L';
      const price = options.price ?? product.price;
      const qty = Math.max(1, Number(options.quantity) || 1);
      const cartKey = `${product.id}__${size}`;

      setItems((prev) => {
        const existing = prev.find((i) => i.cartKey === cartKey);
        if (existing) {
          return prev.map((i) =>
            i.cartKey === cartKey ? { ...i, quantity: i.quantity + qty } : i
          );
        }
        return [
          ...prev,
          {
            cartKey,
            id: product.id,
            slug: product.slug,
            name: product.name,
            categoryLabel: product.categoryLabel,
            size,
            price,
            image: product.image,
            quantity: qty,
          },
        ];
      });

      if (!options.silent) {
        showToast(`${product.name} (${size}) added to cart.`);
      }
      if (options.openDrawer) {
        setIsDrawerOpen(true);
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (cartKey) => {
      setItems((prev) => prev.filter((i) => i.cartKey !== cartKey));
      showToast('Item removed from cart.', 'info');
    },
    [showToast]
  );

  const updateQuantity = useCallback((cartKey, quantity) => {
    const nextQty = Number(quantity);
    if (nextQty <= 0) {
      setItems((prev) => prev.filter((i) => i.cartKey !== cartKey));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.cartKey === cartKey ? { ...i, quantity: Math.min(nextQty, 20) } : i))
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setCoupon(null);
  }, []);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const deliveryFee = useMemo(() => {
    if (items.length === 0) return 0;
    return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  }, [items.length, subtotal]);

  const discount = useMemo(() => calculateDiscount(coupon, subtotal), [coupon, subtotal]);

  const total = useMemo(
    () => Math.max(0, subtotal - discount + deliveryFee),
    [subtotal, discount, deliveryFee]
  );

  const amountToFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const applyCoupon = useCallback(
    async (code) => {
      try {
        const res = await apiRequest('/api/v1/coupons/validate', {
          method: 'POST',
          body: { code, subtotal },
        });
        setCoupon(res.data.coupon);
        showToast(res.message);
        return { valid: true, coupon: res.data.coupon, message: res.message };
      } catch (err) {
        showToast(err.message, 'error');
        return { valid: false, message: err.message };
      }
    },
    [subtotal, showToast]
  );

  const removeCoupon = useCallback(() => {
    setCoupon(null);
    showToast('Coupon removed.', 'info');
  }, [showToast]);

  return (
    <CartContext.Provider
      value={{
        items,
        coupon,
        subtotal,
        itemCount,
        deliveryFee,
        discount,
        total,
        amountToFreeDelivery,
        isDrawerOpen,
        hydrated,
        setIsDrawerOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
