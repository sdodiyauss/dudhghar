'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  CalendarSync,
  PauseCircle,
  PlayCircle,
  XCircle,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import {
  subscriptionPlans,
  deliveryTimeSlots,
  milkChoices,
  quantityChoices,
} from '@/data/subscriptions';
import { useApp } from '@/context/AppContext';
import { formatPrice, formatDate, getTomorrowISO } from '@/utils/format';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import SubscriptionCard from '@/components/subscriptions/SubscriptionCard';
import ConfirmationDialog from '@/components/common/ConfirmationDialog';

export default function SubscriptionsPage() {
  const router = useRouter();
  const {
    isLoggedIn,
    addresses,
    subscriptions,
    addSubscription,
    toggleSubscriptionStatus,
    cancelSubscription,
    showToast,
  } = useApp();
  const [frequency, setFrequency] = useState('monthly');
  const [selectedPlan, setSelectedPlan] = useState(subscriptionPlans[1]);
  const [milkType, setMilkType] = useState(subscriptionPlans[1].defaultProduct);
  const [quantity, setQuantity] = useState(subscriptionPlans[1].defaultQty);
  const [startDate, setStartDate] = useState(getTomorrowISO());
  const [timeSlot, setTimeSlot] = useState(deliveryTimeSlots[0].label);
  const [cancelTarget, setCancelTarget] = useState(null);

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);
    setMilkType(plan.defaultProduct);
    setQuantity(plan.defaultQty);
    const el = document.getElementById('customize-plan');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleActivate = async (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      showToast('Please sign in to activate a milk subscription.', 'info');
      router.push('/login');
      return;
    }

    const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];
    const created = await addSubscription({
      planSlug: selectedPlan.id,
      productName: milkType,
      quantity,
      frequency: frequency.toUpperCase(),
      startDate,
      timeSlot,
      pincode: defaultAddr?.pincode,
    });

    if (created) {
      const el = document.getElementById('active-subscriptions');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <PageBanner
        eyebrow="Morning Ritual"
        title="Fresh Milk Subscriptions"
        description="Set your milk delivery once and wake up to chilled glass bottles before breakfast every day. Pause, skip, or cancel anytime."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Subscriptions' }]}
      />

      {/* Plan Selection */}
      <section className="dg-section dg-bg-cream">
        <div className="container">
          <div className="text-center mb-5">
            <p className="small text-muted fw-semibold mb-2">CHOOSE BILLING & DELIVERY FREQUENCY</p>
            <div className="dg-segment" role="group" aria-label="Subscription frequency">
              {[
                { id: 'daily', label: 'Daily' },
                { id: 'weekly', label: 'Weekly (Save up to 10%)' },
                { id: 'monthly', label: 'Monthly (Save up to 18%)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFrequency(opt.id)}
                  className={`dg-segment-btn ${frequency === opt.id ? 'is-active' : ''}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="row g-4 align-items-stretch">
            {subscriptionPlans.map((plan) => (
              <div key={plan.id} className="col-12 col-lg-4">
                <SubscriptionCard
                  plan={plan}
                  frequency={frequency}
                  selected={selectedPlan.id === plan.id}
                  onSelect={handleSelectPlan}
                />
              </div>
            ))}
          </div>

          {/* Highlights */}
          <div className="row g-3 mt-5">
            {[
              { icon: Truck, title: 'Zero Delivery Charges', desc: 'Free morning drops every day' },
              { icon: Clock, title: 'Cut-Off at 9:00 PM', desc: 'Modify tomorrow’s milk effortlessly' },
              { icon: ShieldCheck, title: 'No Lock-In Period', desc: 'Pause for holidays or cancel free' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="col-md-4">
                  <div className="dg-trust-card">
                    <div className="dg-icon-circle">
                      <Icon size={20} />
                    </div>
                    <div>
                      <div className="fw-semibold" style={{ color: 'var(--dg-primary)' }}>{item.title}</div>
                      <div className="small text-muted">{item.desc}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customize Form */}
      <section id="customize-plan" className="dg-section dg-bg-green-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="dg-card p-4 p-md-5 rounded-4">
                <SectionHeading
                  align="left"
                  eyebrow="Customize Your Plan"
                  title={`Configure ${selectedPlan.name}`}
                  subtitle="Select your milk variety, daily quantity, preferred start date, and morning delivery slot."
                  className="mb-4"
                />

                <form onSubmit={handleActivate}>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <label htmlFor="sub-milk" className="dg-label">Milk Variety</label>
                      <select
                        id="sub-milk"
                        value={milkType}
                        onChange={(e) => setMilkType(e.target.value)}
                        className="dg-select"
                      >
                        {milkChoices.map((choice) => (
                          <option key={choice} value={choice}>{choice}</option>
                        ))}
                      </select>
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="sub-start" className="dg-label">Start Date</label>
                      <input
                        id="sub-start"
                        type="date"
                        min={getTomorrowISO()}
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="dg-input"
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <span className="dg-label">Daily Quantity</span>
                      <div className="d-flex flex-wrap gap-2">
                        {quantityChoices.map((q) => (
                          <button
                            key={q}
                            type="button"
                            onClick={() => setQuantity(q)}
                            className={`dg-size-pill ${quantity === q ? 'is-active' : ''}`}
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="sub-slot" className="dg-label">Preferred Delivery Time</label>
                      <select
                        id="sub-slot"
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="dg-select"
                      >
                        {deliveryTimeSlots.map((slot) => (
                          <option key={slot.id} value={slot.label}>
                            {slot.label} ({slot.note})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-top d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                    <div>
                      <div className="small text-muted">
                        Selected: <strong>{milkType}</strong> ({quantity}) • {frequency} billing • Starts {formatDate(startDate)}
                      </div>
                      <div className="dg-price fs-3">
                        {formatPrice(selectedPlan.pricing[frequency])}
                        <span className="fs-6 text-muted fw-normal"> / {frequency}</span>
                      </div>
                    </div>
                    <button type="submit" className="dg-btn dg-btn-primary dg-btn-lg">
                      <CalendarSync size={18} /> Activate Subscription (Demo)
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Subscriptions Simulator */}
      <section id="active-subscriptions" className="dg-section dg-bg-cream-soft">
        <div className="container">
          <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-4">
            <SectionHeading
              align="left"
              eyebrow="Frontend Simulation"
              title="Manage Your Subscriptions"
              subtitle="Test pausing, resuming, or cancelling your active milk plans right here."
            />
            <Link href="/my-subscriptions" className="dg-btn dg-btn-outline dg-btn-sm">
              Open Account Dashboard
            </Link>
          </div>

          <div className="row g-4">
            {subscriptions.map((sub) => {
              const badgeClass =
                sub.status === 'Active'
                  ? 'dg-badge-success'
                  : sub.status === 'Paused'
                  ? 'dg-badge-warning'
                  : 'dg-badge-danger';
              return (
                <div key={sub.id} className="col-md-6">
                  <div className="dg-card p-4 h-100 d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
                      <div>
                        <div className="small text-muted fw-semibold">{sub.id}</div>
                        <h3 className="h4 mb-0">{sub.planName}</h3>
                      </div>
                      <span className={`dg-badge ${badgeClass}`}>{sub.status}</span>
                    </div>

                    <div className="row g-2 small mb-4">
                      <div className="col-6">
                        <span className="text-muted d-block">Product</span>
                        <strong>{sub.product} ({sub.quantity})</strong>
                      </div>
                      <div className="col-6">
                        <span className="text-muted d-block">Frequency</span>
                        <strong>{sub.frequency}</strong>
                      </div>
                      <div className="col-6">
                        <span className="text-muted d-block">Delivery Slot</span>
                        <strong>{sub.timeSlot}</strong>
                      </div>
                      <div className="col-6">
                        <span className="text-muted d-block">Start Date</span>
                        <strong>{formatDate(sub.startDate)}</strong>
                      </div>
                    </div>

                    <div className="mt-auto pt-3 border-top d-flex align-items-center justify-content-between flex-wrap gap-2">
                      <span className="dg-price fs-5">{formatPrice(sub.price)}</span>
                      {sub.status !== 'Cancelled' ? (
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
                      ) : (
                        <span className="small text-muted d-inline-flex align-items-center gap-1">
                          <CheckCircle2 size={14} /> Plan ended
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ConfirmationDialog
        open={Boolean(cancelTarget)}
        title="Cancel Subscription?"
        message={`Are you sure you want to cancel your ${cancelTarget?.planName || 'subscription'}? (Frontend simulation only.)`}
        confirmLabel="Yes, Cancel Plan"
        danger
        onConfirm={() => cancelTarget && cancelSubscription(cancelTarget.id)}
        onClose={() => setCancelTarget(null)}
      />
    </>
  );
}
