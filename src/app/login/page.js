'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogIn } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import FormInput from '@/components/common/FormInput';
import BrandLogo from '@/components/common/BrandLogo';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useApp();
  const [form, setForm] = useState({ email: 'aarav.kulkarni@example.com', password: '' });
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
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (form.password.trim().length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    const res = await login({ email: form.email.trim(), password: form.password });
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
            <h1 className="h2 mb-1">Welcome Back</h1>
            <p className="small text-muted mb-0">
              Sign in to manage your morning milk basket and subscriptions (frontend demo).
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <FormInput
              label="Email Address"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              error={errors.email}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
            <FormInput
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              error={errors.password}
              placeholder="Enter any 6+ characters"
              autoComplete="current-password"
              required
            />

            <div className="d-flex justify-content-end mb-4">
              <Link href="/forgot-password" className="small fw-semibold" style={{ color: 'var(--dg-secondary)' }}>
                Forgot Password?
              </Link>
            </div>

            <button type="submit" className="dg-btn dg-btn-primary dg-btn-lg w-100">
              <LogIn size={17} /> Sign In
            </button>
          </form>

          <p className="text-center small text-muted mt-4 mb-0">
            New to DudhGhar?{' '}
            <Link href="/register" className="fw-semibold" style={{ color: 'var(--dg-primary)' }}>
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
