'use client';

import { useState } from 'react';
import { MapPin, Plus, Pencil, Trash2, CheckCircle2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import AccountShell from '@/components/account/AccountShell';
import FormInput from '@/components/common/FormInput';
import EmptyState from '@/components/common/EmptyState';
import ConfirmationDialog from '@/components/common/ConfirmationDialog';

const emptyForm = {
  label: 'Home',
  fullName: '',
  phone: '',
  houseNo: '',
  street: '',
  area: '',
  city: '',
  state: '',
  pincode: '',
  isDefault: false,
};

export default function AddressesPage() {
  const { addresses, addAddress, updateAddress, deleteAddress, setDefaultAddress } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openNew = () => {
    setEditingId(null);
    setForm(emptyForm);
    setErrors({});
    setShowForm(true);
  };

  const openEdit = (addr) => {
    setEditingId(addr.id);
    setForm({
      label: addr.label,
      fullName: addr.fullName,
      phone: addr.phone,
      houseNo: addr.houseNo,
      street: addr.street,
      area: addr.area,
      city: addr.city,
      state: addr.state,
      pincode: addr.pincode,
      isDefault: addr.isDefault,
    });
    setErrors({});
    setShowForm(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.label.trim()) next.label = 'Label is required.';
    if (!form.fullName.trim()) next.fullName = 'Recipient name is required.';
    if (!/^[+\d\s-]{10,15}$/.test(form.phone.trim())) next.phone = 'Enter a valid mobile number.';
    if (!form.houseNo.trim()) next.houseNo = 'House/Flat number is required.';
    if (!form.street.trim()) next.street = 'Street is required.';
    if (!form.area.trim()) next.area = 'Area is required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.state.trim()) next.state = 'State is required.';
    if (!/^\d{6}$/.test(form.pincode.trim())) next.pincode = 'Enter a 6-digit pincode.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (editingId) {
      updateAddress(editingId, form);
    } else {
      addAddress(form);
    }
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  return (
    <AccountShell
      title="Saved Addresses"
      description="Manage your doorstep morning delivery locations."
    >
      <div className="d-flex justify-content-end mb-3">
        {!showForm && (
          <button type="button" onClick={openNew} className="dg-btn dg-btn-primary dg-btn-sm">
            <Plus size={15} /> Add New Address
          </button>
        )}
      </div>

      {showForm && (
        <div className="dg-card p-4 mb-4">
          <h2 className="h4 mb-3">{editingId ? 'Edit Address' : 'Add New Delivery Address'}</h2>
          <form onSubmit={handleSubmit} noValidate>
            <div className="row g-3">
              <div className="col-md-4">
                <FormInput label="Label" name="label" value={form.label} onChange={handleChange} error={errors.label} placeholder="Home / Office" required />
              </div>
              <div className="col-md-4">
                <FormInput label="Recipient Name" name="fullName" value={form.fullName} onChange={handleChange} error={errors.fullName} required />
              </div>
              <div className="col-md-4">
                <FormInput label="Mobile Number" name="phone" type="tel" value={form.phone} onChange={handleChange} error={errors.phone} required />
              </div>
              <div className="col-md-6">
                <FormInput label="House / Flat Number" name="houseNo" value={form.houseNo} onChange={handleChange} error={errors.houseNo} required />
              </div>
              <div className="col-md-6">
                <FormInput label="Street" name="street" value={form.street} onChange={handleChange} error={errors.street} required />
              </div>
              <div className="col-md-6">
                <FormInput label="Area / Locality" name="area" value={form.area} onChange={handleChange} error={errors.area} required />
              </div>
              <div className="col-md-6">
                <FormInput label="City" name="city" value={form.city} onChange={handleChange} error={errors.city} required />
              </div>
              <div className="col-md-6">
                <FormInput label="State" name="state" value={form.state} onChange={handleChange} error={errors.state} required />
              </div>
              <div className="col-md-6">
                <FormInput label="Pincode" name="pincode" value={form.pincode} onChange={handleChange} error={errors.pincode} required />
              </div>
            </div>
            <label className="d-flex align-items-center gap-2 small mb-4">
              <input
                type="checkbox"
                name="isDefault"
                className="form-check-input mt-0"
                checked={form.isDefault}
                onChange={handleChange}
              />
              Set as default delivery address
            </label>
            <div className="d-flex gap-2">
              <button type="submit" className="dg-btn dg-btn-primary dg-btn-sm">
                {editingId ? 'Save Changes' : 'Save Address'}
              </button>
              <button
                type="button"
                className="dg-btn dg-btn-outline dg-btn-sm"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {addresses.length === 0 ? (
        <EmptyState
          icon={MapPin}
          title="No saved addresses"
          description="Add your home or office address for faster morning milk checkout."
          actionLabel="Add Address"
          onAction={openNew}
        />
      ) : (
        <div className="row g-3">
          {addresses.map((addr) => (
            <div key={addr.id} className="col-md-6">
              <div className="dg-card p-4 h-100 d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div className="d-flex align-items-center gap-2">
                    <h3 className="h5 mb-0">{addr.label}</h3>
                    {addr.isDefault && <span className="dg-badge dg-badge-primary">Default</span>}
                  </div>
                  <div className="d-flex gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(addr)}
                      className="dg-btn-icon"
                      style={{ width: 34, height: 34 }}
                      aria-label={`Edit ${addr.label} address`}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(addr)}
                      className="dg-btn-icon text-danger"
                      style={{ width: 34, height: 34 }}
                      aria-label={`Delete ${addr.label} address`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <p className="fw-semibold small mb-1">{addr.fullName}</p>
                <p className="small text-muted mb-1">
                  {addr.houseNo}, {addr.street}, {addr.area}
                </p>
                <p className="small text-muted mb-2">
                  {addr.city}, {addr.state} – {addr.pincode}
                </p>
                <p className="small text-muted mb-3">Phone: {addr.phone}</p>

                {!addr.isDefault && (
                  <button
                    type="button"
                    onClick={() => setDefaultAddress(addr.id)}
                    className="dg-btn dg-btn-soft dg-btn-sm align-self-start mt-auto"
                  >
                    <CheckCircle2 size={14} /> Set as Default
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        title="Delete Address?"
        message={`Remove "${deleteTarget?.label}" from your saved delivery addresses?`}
        confirmLabel="Delete"
        danger
        onConfirm={() => deleteTarget && deleteAddress(deleteTarget.id)}
        onClose={() => setDeleteTarget(null)}
      />
    </AccountShell>
  );
}
