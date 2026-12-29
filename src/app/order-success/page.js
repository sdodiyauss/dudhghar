'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2, Calendar, MapPin, Package, ArrowRight, ShoppingBag } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatPrice, formatDate } from '@/utils/format';
import EmptyState from '@/components/common/EmptyState';

export default function OrderSuccessPage() {
  const { lastOrder, orders } = useApp();
  const order = lastOrder || orders[0];

  if (!order) {
    return (
      <section className="dg-section dg-bg-cream">
        <div className="container">
          <EmptyState
            icon={ShoppingBag}
            title="No recent order found"
            description="Place an order from our fresh dairy store to see your confirmation here."
            actionLabel="Explore Products"
            actionHref="/shop"
          />
        </div>
      </section>
    );
  }

  return (
    <section className="dg-section dg-bg-cream">
      <div className="container" style={{ maxWidth: 820 }}>
        <motion.div
          className="dg-card p-4 p-md-5 rounded-4 text-center mb-4"
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <motion.div
            className="mx-auto mb-3 d-inline-flex align-items-center justify-content-center rounded-circle"
            style={{ width: 84, height: 84, backgroundColor: 'var(--dg-light-green)' }}
            initial={{ scale: 0.6 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
          >
            <CheckCircle2 size={46} color="#234B35" />
          </motion.div>

          <span className="dg-eyebrow justify-content-center">
            <span className="dg-eyebrow-dot" />
            Order Confirmed
          </span>
          <h1 className="display-6 mb-2">Thank You For Ordering Fresh!</h1>
          <p className="text-muted mx-auto mb-4" style={{ maxWidth: 500 }}>
            Your DudhGhar morning basket has been scheduled. Our farm team will pack your chilled glass bottles with care.
          </p>

          <div
            className="d-inline-flex flex-wrap align-items-center justify-content-center gap-3 px-4 py-3 rounded-pill border mb-4"
            style={{ backgroundColor: 'var(--dg-cream-soft)' }}
          >
            <span className="small text-muted">Order Number:</span>
            <strong className="fs-5" style={{ color: 'var(--dg-primary)', fontFamily: 'var(--dg-font-display)' }}>
              {order.id}
            </strong>
          </div>

          <div className="row g-3 text-start mb-4">
            <div className="col-md-6">
              <div className="p-3 rounded-3 border h-100" style={{ backgroundColor: 'var(--dg-cream-soft)' }}>
                <div className="d-flex align-items-center gap-2 small fw-semibold mb-1" style={{ color: 'var(--dg-primary)' }}>
                  <Calendar size={15} /> Estimated Delivery
                </div>
                <div className="fw-semibold">{formatDate(order.estimatedDelivery)}</div>
                <div className="small text-muted">{order.deliverySlot}</div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="p-3 rounded-3 border h-100" style={{ backgroundColor: 'var(--dg-cream-soft)' }}>
                <div className="d-flex align-items-center gap-2 small fw-semibold mb-1" style={{ color: 'var(--dg-primary)' }}>
                  <MapPin size={15} /> Delivery Address
                </div>
                <div className="small">{order.address}</div>
              </div>
            </div>
          </div>

          {/* Items Summary */}
          <div className="text-start border rounded-4 p-3 p-md-4 mb-4">
            <div className="d-flex align-items-center gap-2 fw-semibold mb-3" style={{ color: 'var(--dg-primary)' }}>
              <Package size={18} /> Order Summary ({order.items?.length || 0} items)
            </div>
            <div className="d-flex flex-column gap-2 mb-3">
              {(order.items || []).map((item, idx) => (
                <div key={`${item.id}-${idx}`} className="d-flex justify-content-between align-items-center small">
                  <span>
                    {item.name} ({item.size}) × {item.quantity}
                  </span>
                  <span className="fw-semibold">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="border-top pt-3 d-flex justify-content-between align-items-center">
              <span className="text-muted small">Payment: <strong>{order.paymentMethod}</strong></span>
              <span className="dg-price fs-4">{formatPrice(order.total)}</span>
            </div>
          </div>

          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link href="/my-orders" className="dg-btn dg-btn-primary">
              View My Orders <ArrowRight size={16} />
            </Link>
            <Link href="/shop" className="dg-btn dg-btn-outline">
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
