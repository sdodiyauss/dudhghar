'use client';

import { useState, useEffect } from 'react';
import { Pencil, Check, Package, CalendarSync, MapPin } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import AccountShell from '@/components/account/AccountShell';
import FormInput from '@/components/common/FormInput';

export default function ProfilePage() {
  const { user, orders, subscriptions, addresses, updateProfile } = useApp();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm({ name: user.name, email: user.email, phone: user.phone });
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email.';
    if (!/^[+\d\s-]{10,15}$/.test(form.phone.trim())) next.phone = 'Enter a valid mobile number.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const res = await updateProfile(form);
    if (res?.success) {
      setEditing(false);
    }
  };

  const activeSubs = subscriptions.filter((s) => s.status === 'Active').length;

  return (
    <AccountShell
      title="My Profile"
      description="View and update your DudhGhar customer contact details."
    >
      {/* Quick Stats */}
      <div className="row g-3 mb-4">
        {[
          { icon: Package, label: 'Total Orders', val: orders.length },
          { icon: CalendarSync, label: 'Active Subscriptions', val: activeSubs },
          { icon: MapPin, label: 'Saved Addresses', val: addresses.length },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="col-sm-4">
              <div className="dg-card p-3 d-flex align-items-center gap-3">
                <div className="dg-icon-circle">
                  <Icon size={20} />
                </div>
                <div>
                  <div className="dg-price fs-4 lh-1">{stat.val}</div>
                  <div className="small text-muted">{stat.label}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Profile Form */}
      <div className="dg-card p-4 p-md-5">
        <div className="d-flex align-items-center justify-content-between mb-4 pb-3 border-bottom flex-wrap gap-2">
          <div>
            <h2 className="h4 mb-1">Personal Information</h2>
            <p className="small text-muted mb-0">Member since {user.memberSince}</p>
          </div>
          {!editing && (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="dg-btn dg-btn-outline dg-btn-sm"
            >
              <Pencil size={14} /> Edit Profile
            </button>
          )}
        </div>

        {editing ? (
          <form onSubmit={handleSave} noValidate>
            <div className="row g-3">
              <div className="col-md-12">
                <FormInput
                  label="Full Name"
                  name="name"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  error={errors.name}
                  required
                />
              </div>
              <div className="col-md-6">
                <FormInput
                  label="Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  error={errors.email}
                  required
                />
              </div>
              <div className="col-md-6">
                <FormInput
                  label="Mobile Number"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                  error={errors.phone}
                  required
                />
              </div>
            </div>
            <div className="d-flex gap-2 mt-2">
              <button type="submit" className="dg-btn dg-btn-primary dg-btn-sm">
                <Check size={15} /> Save Changes
              </button>
              <button
                type="button"
                className="dg-btn dg-btn-outline dg-btn-sm"
                onClick={() => {
                  setForm({ name: user.name, email: user.email, phone: user.phone });
                  setErrors({});
                  setEditing(false);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="row g-4">
            <div className="col-md-4">
              <span className="small text-muted d-block mb-1">Full Name</span>
              <strong style={{ color: 'var(--dg-primary)' }}>{user.name}</strong>
            </div>
            <div className="col-md-4">
              <span className="small text-muted d-block mb-1">Email Address</span>
              <strong style={{ color: 'var(--dg-primary)' }}>{user.email}</strong>
            </div>
            <div className="col-md-4">
              <span className="small text-muted d-block mb-1">Mobile Number</span>
              <strong style={{ color: 'var(--dg-primary)' }}>{user.phone}</strong>
            </div>
          </div>
        )}
      </div>
    </AccountShell>
  );
}
