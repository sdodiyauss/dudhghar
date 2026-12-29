'use client';

import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { apiRequest } from '@/lib/apiClient';
import MotionReveal from '@/components/common/MotionReveal';

export default function NewsletterSection() {
  const { showToast } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    setSubmitting(true);
    try {
      const res = await apiRequest('/api/v1/newsletter', {
        method: 'POST',
        body: { email: trimmed },
      });
      setSubscribed(true);
      setEmail('');
      showToast(res.message);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="dg-section-sm pb-5 dg-bg-cream">
      <div className="container">
        <MotionReveal>
          <div className="dg-newsletter-box">
            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <span className="dg-eyebrow">
                  <span className="dg-eyebrow-dot" />
                  Stay Fresh With Us
                </span>
                <h2 className="h2 mb-2">Get ₹50 Off Your First Morning Basket</h2>
                <p className="text-muted mb-0">
                  Join our farm journal for seasonal ghee harvests, dairy recipes, and exclusive subscriber offers—zero spam, ever.
                </p>
              </div>
              <div className="col-lg-6">
                {subscribed ? (
                  <div className="d-flex align-items-center gap-3 p-3 rounded-4 bg-white border">
                    <CheckCircle2 size={28} color="#2C6E49" />
                    <div>
                      <div className="fw-semibold" style={{ color: 'var(--dg-primary)' }}>
                        You’re on the list!
                      </div>
                      <div className="small text-muted">
                        Use code <strong>WELCOME50</strong> at checkout on orders above ₹250.
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="d-flex flex-column flex-sm-row gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      aria-label="Email address for newsletter"
                      className="dg-input rounded-pill bg-white flex-grow-1"
                    />
                    <button type="submit" className="dg-btn dg-btn-primary">
                      Subscribe <Send size={15} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
