'use client';

import { useState } from 'react';
import { Package, ChevronDown, ChevronUp, MapPin, CreditCard } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatPrice, formatDate } from '@/utils/format';
import AccountShell from '@/components/account/AccountShell';
import EmptyState from '@/components/common/EmptyState';

export default function MyOrdersPage() {
  const { orders } = useApp();
  const [expandedId, setExpandedId] = useState(orders[0]?.id || null);

  const getBadgeClass = (status) => {
    if (status === 'Delivered') return 'dg-badge-success';
    if (status === 'Out for Delivery' || status === 'Confirmed') return 'dg-badge-gold';
    return 'dg-badge-green';
  };

  return (
    <AccountShell
      title="My Orders"
      description="Track your recent dairy orders and review order receipts."
    >
      {orders.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No orders yet"
          description="Your fresh milk and dairy orders will appear here."
          actionLabel="Start Shopping"
          actionHref="/shop"
        />
      ) : (
        <div className="d-flex flex-column gap-3">
          {orders.map((order) => {
            const isExpanded = expandedId === order.id;
            return (
              <div key={order.id} className="dg-card p-4">
                <div className="row g-3 align-items-center">
                  <div className="col-sm-4">
                    <div className="small text-muted">Order ID</div>
                    <div className="fw-bold" style={{ color: 'var(--dg-primary)', fontFamily: 'var(--dg-font-display)' }}>
                      {order.id}
                    </div>
                  </div>
                  <div className="col-6 col-sm-2">
                    <div className="small text-muted">Date</div>
                    <div className="small fw-semibold">{formatDate(order.date)}</div>
                  </div>
                  <div className="col-6 col-sm-2">
                    <div className="small text-muted">Total</div>
                    <div className="dg-price fs-5">{formatPrice(order.total)}</div>
                  </div>
                  <div className="col-6 col-sm-2">
                    <span className={`dg-badge ${getBadgeClass(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="col-6 col-sm-2 text-sm-end">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : order.id)}
                      className="dg-btn dg-btn-soft dg-btn-sm"
                    >
                      Details {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-4 pt-3 border-top">
                    <div className="row g-3 mb-3 small">
                      <div className="col-md-7 d-flex align-items-start gap-2">
                        <MapPin size={16} className="mt-1 flex-shrink-0" color="#3F7951" />
                        <div>
                          <div className="fw-semibold" style={{ color: 'var(--dg-primary)' }}>Delivery Address</div>
                          <div className="text-muted">{order.address}</div>
                        </div>
                      </div>
                      <div className="col-md-5 d-flex align-items-start gap-2">
                        <CreditCard size={16} className="mt-1 flex-shrink-0" color="#3F7951" />
                        <div>
                          <div className="fw-semibold" style={{ color: 'var(--dg-primary)' }}>Payment & Slot</div>
                          <div className="text-muted">{order.paymentMethod} • {order.deliverySlot}</div>
                        </div>
                      </div>
                    </div>

                    <div className="d-flex flex-column gap-2 p-3 rounded-3" style={{ backgroundColor: 'var(--dg-cream-soft)' }}>
                      {(order.items || []).map((item, idx) => (
                        <div key={`${item.id}-${idx}`} className="d-flex align-items-center justify-content-between gap-3 small">
                          <div className="d-flex align-items-center gap-2">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="rounded-2"
                              style={{ width: 42, height: 42, objectFit: 'cover' }}
                            />
                            <div>
                              <div className="fw-semibold" style={{ color: 'var(--dg-primary)' }}>{item.name}</div>
                              <div className="text-muted">{item.size} × {item.quantity}</div>
                            </div>
                          </div>
                          <span className="fw-semibold">{formatPrice(item.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </AccountShell>
  );
}
