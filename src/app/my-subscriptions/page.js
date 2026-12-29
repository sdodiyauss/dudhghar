'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CalendarSync, PauseCircle, PlayCircle, XCircle, Plus } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatPrice, formatDate } from '@/utils/format';
import AccountShell from '@/components/account/AccountShell';
import EmptyState from '@/components/common/EmptyState';
import ConfirmationDialog from '@/components/common/ConfirmationDialog';

export default function MySubscriptionsPage() {
  const { subscriptions, toggleSubscriptionStatus, cancelSubscription } = useApp();
  const [cancelTarget, setCancelTarget] = useState(null);

  return (
    <AccountShell
      title="My Subscriptions"
      description="Pause, resume, or manage your recurring morning milk deliveries."
    >
      <div className="d-flex justify-content-end mb-3">
        <Link href="/subscriptions" className="dg-btn dg-btn-primary dg-btn-sm">
          <Plus size={15} /> Add New Plan
        </Link>
      </div>

      {subscriptions.length === 0 ? (
        <EmptyState
          icon={CalendarSync}
          title="No active milk subscriptions"
          description="Set up a daily, weekly, or monthly milk plan and enjoy free morning doorstep delivery."
          actionLabel="Explore Plans"
          actionHref="/subscriptions"
        />
      ) : (
        <div className="d-flex flex-column gap-3">
          {subscriptions.map((sub) => {
            const badgeClass =
              sub.status === 'Active'
                ? 'dg-badge-success'
                : sub.status === 'Paused'
                ? 'dg-badge-warning'
                : 'dg-badge-danger';
            return (
              <div key={sub.id} className="dg-card p-4">
                <div className="d-flex justify-content-between align-items-start gap-2 mb-3 flex-wrap">
                  <div>
                    <span className="small text-muted fw-semibold">{sub.id}</span>
                    <h2 className="h4 mb-0">{sub.planName}</h2>
                  </div>
                  <span className={`dg-badge ${badgeClass}`}>{sub.status}</span>
                </div>

                <div className="row g-3 small mb-4">
                  <div className="col-6 col-md-3">
                    <span className="text-muted d-block">Product</span>
                    <strong>{sub.product}</strong>
                  </div>
                  <div className="col-6 col-md-3">
                    <span className="text-muted d-block">Quantity</span>
                    <strong>{sub.quantity}</strong>
                  </div>
                  <div className="col-6 col-md-3">
                    <span className="text-muted d-block">Frequency</span>
                    <strong>{sub.frequency}</strong>
                  </div>
                  <div className="col-6 col-md-3">
                    <span className="text-muted d-block">Start Date</span>
                    <strong>{formatDate(sub.startDate)}</strong>
                  </div>
                </div>

                <div className="pt-3 border-top d-flex align-items-center justify-content-between flex-wrap gap-3">
                  <div>
                    <span className="dg-price fs-5 me-2">{formatPrice(sub.price)}</span>
                    <span className="small text-muted">Slot: {sub.timeSlot}</span>
                  </div>

                  {sub.status !== 'Cancelled' && (
                    <div className="d-flex gap-2">
                      <button
                        type="button"
                        onClick={() => toggleSubscriptionStatus(sub.id)}
                        className="dg-btn dg-btn-soft dg-btn-sm"
                      >
                        {sub.status === 'Active' ? (
                          <>
                            <PauseCircle size={15} /> Pause
                          </>
                        ) : (
                          <>
                            <PlayCircle size={15} /> Resume
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setCancelTarget(sub)}
                        className="dg-btn dg-btn-danger-soft dg-btn-sm"
                      >
                        <XCircle size={15} /> Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmationDialog
        open={Boolean(cancelTarget)}
        title="Cancel Subscription?"
        message={`Do you want to cancel your ${cancelTarget?.planName || 'plan'}? You can start a new plan anytime.`}
        confirmLabel="Cancel Plan"
        danger
        onConfirm={() => cancelTarget && cancelSubscription(cancelTarget.id)}
        onClose={() => setCancelTarget(null)}
      />
    </AccountShell>
  );
}
