'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { UserPlus } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import FormInput from '@/components/common/FormInput';
import BrandLogo from '@/components/common/BrandLogo';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useApp();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (!/^[+\d\s-]{10,15}$/.test(form.phone.trim())) next.phone = 'Enter a valid mobile number.';
    if (form.password.length < 6) next.password = 'Password must be at least 6 characters.';
    if (form.confirmPassword !== form.password) next.confirmPassword = 'Passwords do not match.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    const res = await register({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      password: form.password,
    });
    setSubmitting(false);
    if (res?.success) {
      router.push('/profile');
    }
  };

  return (
    <section className="dg-section dg-bg-cream">
      <div className="container">
        <div className="dg-auth-card">
          <div className="text-center mb-4">
            <div className="d-inline-flex mb-3">
              <BrandLogo showTagline={false} />
            </div>
            <h1 className="h2 mb-1">Create Account</h1>
            <p className="small text-muted mb-0">
              Join thousands of families enjoying fresh morning dairy (frontend demo).
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <FormInput
              label="Full Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              error={errors.name}
              placeholder="e.g. Priya Kulkarni"
              required
            />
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
            <FormInput
              label="Mobile Number"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              error={errors.phone}
              placeholder="+91 98765 43210"
              required
            />
            <div className="row g-3">
              <div className="col-sm-6">
                <FormInput
                  label="Password"
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  error={errors.password}
                  placeholder="Min 6 chars"
                  required
                />
              </div>
              <div className="col-sm-6">
                <FormInput
                  label="Confirm Password"
                  name="confirmPassword"
                  type="password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  error={errors.confirmPassword}
                  placeholder="Repeat password"
                  required
                />
              </div>
            </div>

            <button type="submit" className="dg-btn dg-btn-primary dg-btn-lg w-100 mt-2">
              <UserPlus size={17} /> Create Account
            </button>
          </form>

          <p className="text-center small text-muted mt-4 mb-0">
            Already have an account?{' '}
            <Link href="/login" className="fw-semibold" style={{ color: 'var(--dg-primary)' }}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
