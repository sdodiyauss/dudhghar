'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Banknote,
  Smartphone,
  CreditCard,
  ShieldCheck,
  ShoppingBag,
  ArrowRight,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useApp } from '@/context/AppContext';
import { formatPrice, getTomorrowISO } from '@/utils/format';
import { deliveryTimeSlots } from '@/data/subscriptions';
import PageBanner from '@/components/common/PageBanner';
import FormInput from '@/components/common/FormInput';
import EmptyState from '@/components/common/EmptyState';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, coupon, subtotal, deliveryFee, discount, total, clearCart } = useCart();
  const { user, addresses, placeOrder } = useApp();
  const [submitting, setSubmitting] = useState(false);

  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];

  const [form, setForm] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    houseNo: defaultAddr?.houseNo || '',
    street: defaultAddr?.street || '',
    area: defaultAddr?.area || '',
    city: defaultAddr?.city || '',
    state: defaultAddr?.state || '',
    pincode: defaultAddr?.pincode || '',
    deliveryDate: getTomorrowISO(),
    deliverySlot: deliveryTimeSlots[0].label,
    instructions: '',
    paymentMethod: 'Cash on Delivery',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (defaultAddr && !form.houseNo) {
      setForm((prev) => ({
        ...prev,
        houseNo: defaultAddr.houseNo,
        street: defaultAddr.street,
        area: defaultAddr.area,
        city: defaultAddr.city,
        state: defaultAddr.state,
        pincode: defaultAddr.pincode,
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultAddr?.id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!/^[+\d\s-]{10,15}$/.test(form.phone.trim())) next.phone = 'Enter a valid 10-digit mobile number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (!form.houseNo.trim()) next.houseNo = 'House / Flat number is required.';
    if (!form.street.trim()) next.street = 'Street name is required.';
    if (!form.area.trim()) next.area = 'Area / Locality is required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.state.trim()) next.state = 'State is required.';
    if (!/^\d{6}$/.test(form.pincode.trim())) next.pincode = 'Enter a valid 6-digit pincode.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting || !validate()) return;

    const paymentMethodMap = {
      'Cash on Delivery': 'COD',
      UPI: 'UPI',
      'Online Payment': 'ONLINE',
    };

    setSubmitting(true);
    const createdOrder = await placeOrder({
      customerName: form.fullName,
      customerPhone: form.phone,
      customerEmail: form.email,
      houseNo: form.houseNo,
      street: form.street,
      area: form.area,
      city: form.city,
      state: form.state,
      pincode: form.pincode,
      deliveryDate: form.deliveryDate,
      deliverySlot: form.deliverySlot,
      instructions: form.instructions,
      paymentMethod: paymentMethodMap[form.paymentMethod] || 'COD',
      couponCode: coupon?.code || null,
      items: items.map((i) => ({
        productId: i.id,
        slug: i.slug,
        size: i.size,
        quantity: i.quantity,
      })),
    });
    setSubmitting(false);

    if (createdOrder) {
      clearCart();
      router.push('/order-success');
    }
  };

  const paymentOptions = [
    { id: 'Cash on Delivery', icon: Banknote, title: 'Cash on Delivery', desc: 'Pay when fresh milk arrives' },
    { id: 'UPI', icon: Smartphone, title: 'UPI (Demo UI)', desc: 'GPay, PhonePe, Paytm' },
    { id: 'Online Payment', icon: CreditCard, title: 'Online Payment (Demo UI)', desc: 'Cards & Net Banking' },
  ];

  return (
    <>
      <PageBanner
        eyebrow="Almost Yours"
        title="Checkout"
        description="Complete your delivery details and preferred morning slot. (Demo checkout — no real payment is processed.)"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Cart', href: '/cart' },
          { label: 'Checkout' },
        ]}
      />

      <section className="dg-section dg-bg-cream">
        <div className="container">
          {items.length === 0 ? (
            <EmptyState
              icon={ShoppingBag}
              title="Nothing to check out yet"
              description="Add fresh dairy items to your basket before proceeding to checkout."
              actionLabel="Browse Shop"
              actionHref="/shop"
            />
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="row g-4 g-lg-5 align-items-start">
                <div className="col-lg-8 d-flex flex-column gap-4">
                  {/* 1. Customer Details */}
                  <div className="dg-card p-4">
                    <h2 className="h4 mb-3">1. Customer Details</h2>
                    <div className="row g-3">
                      <div className="col-md-12">
                        <FormInput
                          label="Full Name"
                          name="fullName"
                          value={form.fullName}
                          onChange={handleChange}
                          error={errors.fullName}
                          placeholder="e.g. Aarav Kulkarni"
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <FormInput
                          label="Mobile Number"
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          error={errors.phone}
                          placeholder="+91 98201 44560"
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <FormInput
                          label="Email Address"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          error={errors.email}
                          placeholder="you@example.com"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* 2. Delivery Address */}
                  <div className="dg-card p-4">
                    <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                      <h2 className="h4 mb-0">2. Delivery Address</h2>
                      {addresses.length > 0 && (
                        <div className="d-flex gap-2 flex-wrap">
                          {addresses.map((addr) => (
                            <button
                              key={addr.id}
                              type="button"
                              onClick={() =>
                                setForm((prev) => ({
                                  ...prev,
                                  houseNo: addr.houseNo,
                                  street: addr.street,
                                  area: addr.area,
                                  city: addr.city,
                                  state: addr.state,
                                  pincode: addr.pincode,
                                }))
                              }
                              className="dg-badge dg-badge-green border-0"
                              style={{ cursor: 'pointer' }}
                            >
                              Use {addr.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <FormInput
                          label="House / Flat Number"
                          name="houseNo"
                          value={form.houseNo}
                          onChange={handleChange}
                          error={errors.houseNo}
                          placeholder="Flat 402, Green Meadows"
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <FormInput
                          label="Street"
                          name="street"
                          value={form.street}
                          onChange={handleChange}
                          error={errors.street}
                          placeholder="12th Main Road"
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <FormInput
                          label="Area / Locality"
                          name="area"
                          value={form.area}
                          onChange={handleChange}
                          error={errors.area}
                          placeholder="Indiranagar"
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <FormInput
                          label="City"
                          name="city"
                          value={form.city}
                          onChange={handleChange}
                          error={errors.city}
                          placeholder="Bengaluru"
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <FormInput
                          label="State"
                          name="state"
                          value={form.state}
                          onChange={handleChange}
                          error={errors.state}
                          placeholder="Karnataka"
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <FormInput
                          label="Pincode"
                          name="pincode"
                          value={form.pincode}
                          onChange={handleChange}
                          error={errors.pincode}
                          placeholder="560038"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* 3. Delivery Preferences */}
                  <div className="dg-card p-4">
                    <h2 className="h4 mb-3">3. Delivery Preferences</h2>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <FormInput
                          label="Delivery Date"
                          name="deliveryDate"
                          type="date"
                          min={getTomorrowISO()}
                          value={form.deliveryDate}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <FormInput
                          label="Delivery Time Slot"
                          name="deliverySlot"
                          as="select"
                          value={form.deliverySlot}
                          onChange={handleChange}
                          options={deliveryTimeSlots.map((s) => ({
                            value: s.label,
                            label: `${s.label} (${s.note})`,
                          }))}
                        />
                      </div>
                      <div className="col-12">
                        <FormInput
                          label="Special Instructions (Optional)"
                          name="instructions"
                          as="textarea"
                          rows={2}
                          value={form.instructions}
                          onChange={handleChange}
                          placeholder="e.g. Ring bell gently, leave bottles inside insulated bag by door."
                        />
                      </div>
                    </div>
                  </div>

                  {/* 4. Payment Method */}
                  <div className="dg-card p-4">
                    <h2 className="h4 mb-1">4. Payment Method</h2>
                    <p className="small text-muted mb-3">UI preview only — no actual payment gateway connected in Phase 1.</p>
                    <div className="row g-3">
                      {paymentOptions.map((opt) => {
                        const Icon = opt.icon;
                        const selected = form.paymentMethod === opt.id;
                        return (
                          <div key={opt.id} className="col-md-4">
                            <button
                              type="button"
                              onClick={() => setForm((prev) => ({ ...prev, paymentMethod: opt.id }))}
                              className={`dg-option-card w-100 text-start h-100 ${selected ? 'is-selected' : ''}`}
                            >
                              <Icon size={20} color="#234B35" className="flex-shrink-0" />
                              <div>
                                <div className="fw-semibold small" style={{ color: 'var(--dg-primary)' }}>
                                  {opt.title}
                                </div>
                                <div className="text-muted" style={{ fontSize: '0.74rem' }}>
                                  {opt.desc}
                                </div>
                              </div>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Order Summary */}
                <div className="col-lg-4">
                  <div className="dg-summary-card">
                    <h2 className="h4 mb-3 pb-3 border-bottom">Order Summary</h2>
                    <div className="d-flex flex-column gap-3 mb-3" style={{ maxHeight: 280, overflowY: 'auto' }}>
                      {items.map((item) => (
                        <div key={item.cartKey} className="d-flex align-items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="rounded-3 flex-shrink-0"
                            style={{ width: 54, height: 54, objectFit: 'cover', backgroundColor: 'var(--dg-cream)' }}
                          />
                          <div className="flex-grow-1 min-w-0">
                            <div className="small fw-semibold text-truncate" style={{ color: 'var(--dg-primary)' }}>
                              {item.name}
                            </div>
                            <div className="text-muted" style={{ fontSize: '0.76rem' }}>
                              {item.size} × {item.quantity}
                            </div>
                          </div>
                          <span className="small fw-semibold">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="d-flex flex-column gap-2 py-3 border-top border-bottom small">
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">Subtotal</span>
                        <span>{formatPrice(subtotal)}</span>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">Delivery</span>
                        <span>{deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)}</span>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">Discount</span>
                        <span className="text-success">-{formatPrice(discount)}</span>
                      </div>
                    </div>

                    <div className="d-flex justify-content-between align-items-center py-3">
                      <span className="fw-bold" style={{ color: 'var(--dg-primary)' }}>Total Payable</span>
                      <span className="dg-price fs-3">{formatPrice(total)}</span>
                    </div>

                    <button type="submit" className="dg-btn dg-btn-primary dg-btn-lg w-100">
                      Place Order <ArrowRight size={17} />
                    </button>

                    <div className="d-flex align-items-center justify-content-center gap-2 small text-muted mt-3">
                      <ShieldCheck size={15} color="#3F7951" />
                      <span>100% Freshness Guarantee</span>
                    </div>
                    <div className="text-center mt-2">
                      <Link href="/cart" className="small text-muted text-decoration-underline">
                        Edit Cart
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
