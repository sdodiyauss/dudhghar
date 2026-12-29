'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, ArrowRight, Truck } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice, FREE_DELIVERY_THRESHOLD } from '@/utils/format';
import QuantitySelector from '@/components/common/QuantitySelector';

export default function CartDrawer() {
  const {
    items,
    subtotal,
    deliveryFee,
    total,
    amountToFreeDelivery,
    isDrawerOpen,
    setIsDrawerOpen,
    updateQuantity,
    removeFromCart,
  } = useCart();

  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            className="dg-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsDrawerOpen(false)}
          />
          <motion.aside
            className="dg-drawer dg-drawer-right"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            aria-label="Shopping cart drawer"
          >
            <div className="dg-drawer-header">
              <div className="d-flex align-items-center gap-2">
                <ShoppingBag size={20} color="#234B35" />
                <h2 className="h5 mb-0">Your Dairy Basket</h2>
              </div>
              <button
                type="button"
                className="dg-btn-icon"
                onClick={() => setIsDrawerOpen(false)}
                aria-label="Close cart drawer"
              >
                <X size={20} />
              </button>
            </div>

            {items.length > 0 && (
              <div className="px-4 py-3 border-bottom" style={{ backgroundColor: '#FBF8F1' }}>
                <div className="d-flex align-items-center gap-2 small fw-medium text-success">
                  <Truck size={15} />
                  {amountToFreeDelivery > 0 ? (
                    <span>
                      Add <strong>{formatPrice(amountToFreeDelivery)}</strong> more for free morning delivery
                    </span>
                  ) : (
                    <span>Congratulations! You unlocked free doorstep delivery</span>
                  )}
                </div>
                <div className="dg-progress-track">
                  <div className="dg-progress-fill" style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}

            <div className="dg-drawer-body">
              {items.length === 0 ? (
                <div className="text-center py-5">
                  <div
                    className="dg-icon-circle mx-auto mb-3"
                    style={{ width: 64, height: 64, borderRadius: 20 }}
                  >
                    <ShoppingBag size={28} />
                  </div>
                  <h3 className="h5 mb-2">Your basket is empty</h3>
                  <p className="text-muted small mb-4">
                    Add farm-fresh milk, curd, paneer, or golden Bilona ghee to start your morning order.
                  </p>
                  <Link
                    href="/shop"
                    className="dg-btn dg-btn-primary dg-btn-sm"
                    onClick={() => setIsDrawerOpen(false)}
                  >
                    Browse Products
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.cartKey} className="dg-cart-item">
                    <Link
                      href={`/shop/${item.slug}`}
                      onClick={() => setIsDrawerOpen(false)}
                      className="flex-shrink-0"
                    >
                      <img src={item.image} alt={item.name} className="dg-cart-item-img" />
                    </Link>
                    <div className="flex-grow-1 min-w-0">
                      <div className="d-flex justify-content-between align-items-start gap-2">
                        <Link
                          href={`/shop/${item.slug}`}
                          onClick={() => setIsDrawerOpen(false)}
                          className="fw-semibold text-truncate"
                          style={{ color: 'var(--dg-primary)' }}
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.cartKey)}
                          className="btn btn-sm p-0 border-0 text-muted"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <p className="small text-muted mb-2">{item.size}</p>
                      <div className="d-flex align-items-center justify-content-between gap-2">
                        <QuantitySelector
                          value={item.quantity}
                          onChange={(qty) => updateQuantity(item.cartKey, qty)}
                        />
                        <span className="dg-price">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="dg-drawer-footer">
                <div className="d-flex justify-content-between small text-muted mb-1">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="d-flex justify-content-between small text-muted mb-2">
                  <span>Delivery</span>
                  <span>{deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)}</span>
                </div>
                <div className="d-flex justify-content-between align-items-center mb-3 pt-2 border-top">
                  <span className="fw-semibold" style={{ color: 'var(--dg-primary)' }}>
                    Estimated Total
                  </span>
                  <span className="dg-price fs-5">{formatPrice(total)}</span>
                </div>
                <div className="d-grid gap-2">
                  <Link
                    href="/checkout"
                    className="dg-btn dg-btn-primary w-100"
                    onClick={() => setIsDrawerOpen(false)}
                  >
                    Proceed to Checkout <ArrowRight size={16} />
                  </Link>
                  <Link
                    href="/cart"
                    className="dg-btn dg-btn-outline dg-btn-sm w-100"
                    onClick={() => setIsDrawerOpen(false)}
                  >
                    View Full Cart
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
