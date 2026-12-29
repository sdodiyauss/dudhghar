'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Trash2,
  ArrowRight,
  ShoppingBag,
  Tag,
  Truck,
  X,
  ArrowLeft,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice, FREE_DELIVERY_THRESHOLD, COUPONS } from '@/utils/format';
import PageBanner from '@/components/common/PageBanner';
import QuantitySelector from '@/components/common/QuantitySelector';
import EmptyState from '@/components/common/EmptyState';

export default function CartPage() {
  const {
    items,
    coupon,
    subtotal,
    deliveryFee,
    discount,
    total,
    amountToFreeDelivery,
    updateQuantity,
    removeFromCart,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [couponCode, setCouponCode] = useState('');
  const [couponMsg, setCouponMsg] = useState(null);

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    const res = await applyCoupon(couponCode);
    setCouponMsg(res);
    if (res.valid) setCouponCode('');
  };

  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  return (
    <>
      <PageBanner
        eyebrow="Your Basket"
        title="Shopping Cart"
        description="Review your fresh dairy selection, apply promo codes, and schedule doorstep morning delivery."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Cart' }]}
      />

      <section className="dg-section dg-bg-cream">
        <div className="container">
          {items.length === 0 ? (
            <EmptyState
              icon={ShoppingBag}
              title="Your dairy cart is empty"
              description="Looks like you haven't added any fresh milk, curd, paneer, or ghee yet."
              actionLabel="Continue Shopping"
              actionHref="/shop"
            />
          ) : (
            <div className="row g-4 g-lg-5 align-items-start">
              {/* Items list */}
              <div className="col-lg-8">
                <div className="dg-card p-3 p-md-4 mb-3">
                  <div className="d-flex align-items-center gap-2 small fw-medium text-success">
                    <Truck size={16} />
                    {amountToFreeDelivery > 0 ? (
                      <span>
                        Add <strong>{formatPrice(amountToFreeDelivery)}</strong> more to get <strong>Free Delivery</strong>
                      </span>
                    ) : (
                      <span>You’ve unlocked Free Morning Doorstep Delivery!</span>
                    )}
                  </div>
                  <div className="dg-progress-track">
                    <div className="dg-progress-fill" style={{ width: `${progress}%` }} />
                  </div>
                </div>

                <div className="d-flex flex-column gap-3">
                  {items.map((item) => (
                    <div key={item.cartKey} className="dg-card p-3 p-md-4">
                      <div className="row g-3 align-items-center">
                        <div className="col-3 col-sm-2">
                          <Link href={`/shop/${item.slug}`}>
                            <img
                              src={item.image}
                              alt={item.name}
                              className="rounded-3 w-100"
                              style={{ aspectRatio: '1/1', objectFit: 'cover', backgroundColor: 'var(--dg-cream)' }}
                            />
                          </Link>
                        </div>
                        <div className="col-9 col-sm-5">
                          <span className="small text-uppercase fw-semibold" style={{ color: 'var(--dg-secondary)', fontSize: '0.72rem' }}>
                            {item.categoryLabel}
                          </span>
                          <h2 className="h5 mb-1">
                            <Link href={`/shop/${item.slug}`}>{item.name}</Link>
                          </h2>
                          <p className="small text-muted mb-0">
                            Pack: <strong>{item.size}</strong> • {formatPrice(item.price)} each
                          </p>
                        </div>
                        <div className="col-6 col-sm-3 d-flex justify-content-sm-center">
                          <QuantitySelector
                            value={item.quantity}
                            onChange={(qty) => updateQuantity(item.cartKey, qty)}
                            size="lg"
                          />
                        </div>
                        <div className="col-6 col-sm-2 d-flex flex-column align-items-end gap-2">
                          <span className="dg-price fs-5">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.cartKey)}
                            className="btn btn-sm p-0 border-0 text-danger small d-inline-flex align-items-center gap-1"
                          >
                            <Trash2 size={14} /> Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4">
                  <Link href="/shop" className="dg-btn dg-btn-outline dg-btn-sm">
                    <ArrowLeft size={15} /> Continue Shopping
                  </Link>
                </div>
              </div>

              {/* Order Summary */}
              <div className="col-lg-4">
                <div className="dg-summary-card">
                  <h2 className="h4 mb-3 pb-3 border-bottom">Order Summary</h2>

                  {/* Coupon */}
                  <form onSubmit={handleApplyCoupon} className="mb-3">
                    <label htmlFor="coupon-input" className="dg-label d-flex align-items-center gap-1">
                      <Tag size={14} /> Apply Coupon Code
                    </label>
                    <div className="d-flex gap-2">
                      <input
                        id="coupon-input"
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="e.g. FRESH10"
                        className="dg-input py-2"
                      />
                      <button type="submit" className="dg-btn dg-btn-secondary dg-btn-sm">
                        Apply
                      </button>
                    </div>
                    {couponMsg && (
                      <small className={`d-block mt-1 ${couponMsg.valid ? 'text-success' : 'text-danger'}`}>
                        {couponMsg.message}
                      </small>
                    )}
                    <div className="d-flex flex-wrap gap-1 mt-2">
                      {Object.values(COUPONS).map((c) => (
                        <button
                          key={c.code}
                          type="button"
                          onClick={() => setCouponCode(c.code)}
                          className="dg-badge dg-badge-green border-0"
                          style={{ cursor: 'pointer' }}
                        >
                          {c.code}
                        </button>
                      ))}
                    </div>
                  </form>

                  {coupon && (
                    <div className="d-flex align-items-center justify-content-between p-2 px-3 rounded-3 mb-3 small" style={{ backgroundColor: 'var(--dg-light-green)' }}>
                      <span className="fw-semibold text-success">
                        {coupon.code} applied ({formatPrice(discount)} off)
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          removeCoupon();
                          setCouponMsg(null);
                        }}
                        className="btn btn-sm p-0 border-0 text-muted"
                        aria-label="Remove coupon"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  )}

                  <div className="d-flex flex-column gap-2 py-3 border-top border-bottom small">
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">Subtotal</span>
                      <span className="fw-semibold">{formatPrice(subtotal)}</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">Delivery Charges</span>
                      <span className="fw-semibold">
                        {deliveryFee === 0 ? <span className="text-success">Free</span> : formatPrice(deliveryFee)}
                      </span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">Discount</span>
                      <span className="fw-semibold text-success">
                        {discount > 0 ? `- ${formatPrice(discount)}` : formatPrice(0)}
                      </span>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between align-items-center py-3">
                    <span className="fw-bold" style={{ color: 'var(--dg-primary)' }}>Final Total</span>
                    <span className="dg-price fs-3">{formatPrice(total)}</span>
                  </div>

                  <Link href="/checkout" className="dg-btn dg-btn-primary dg-btn-lg w-100">
                    Proceed to Checkout <ArrowRight size={17} />
                  </Link>
                  <p className="text-center text-muted mb-0 mt-3" style={{ fontSize: '0.76rem' }}>
                    Cart is saved locally for this demo (Phase 1 frontend).
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
