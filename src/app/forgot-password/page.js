'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { apiRequest } from '@/lib/apiClient';
import FormInput from '@/components/common/FormInput';
import BrandLogo from '@/components/common/BrandLogo';

export default function ForgotPasswordPage() {
  const { showToast } = useApp();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    try {
      const res = await apiRequest('/api/v1/auth/forgot-password', {
        method: 'POST',
        body: { email: email.trim() },
      });
      setSent(true);
      showToast(res.message);
    } catch (err) {
      setError(err.message);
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
            <h1 className="h2 mb-1">Reset Password</h1>
            <p className="small text-muted mb-0">
              Enter your registered email address and we’ll send password reset instructions.
            </p>
          </div>

          {sent ? (
            <div className="text-center py-3">
              <div className="dg-icon-circle mx-auto mb-3" style={{ width: 64, height: 64, borderRadius: 20 }}>
                <CheckCircle2 size={30} color="#2C6E49" />
              </div>
              <h2 className="h4 mb-2">Check Your Inbox</h2>
              <p className="small text-muted mb-4">
                If an account matches <strong>{email}</strong>, a reset link has been sent (simulated in Phase 1).
              </p>
              <Link href="/login" className="dg-btn dg-btn-primary">
                Back to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <FormInput
                label="Email Address"
                name="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                error={error}
                placeholder="you@example.com"
                required
              />
              <button type="submit" className="dg-btn dg-btn-primary dg-btn-lg w-100 mt-2">
                <Mail size={17} /> Send Reset Link
              </button>
              <div className="text-center mt-4">
                <Link href="/login" className="small fw-semibold d-inline-flex align-items-center gap-1" style={{ color: 'var(--dg-primary)' }}>
                  <ArrowLeft size={14} /> Back to Sign In
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
