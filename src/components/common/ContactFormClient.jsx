'use client';

import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { apiRequest } from '@/lib/apiClient';
import FormInput from '@/components/common/FormInput';

export default function ContactFormClient() {
  const { showToast } = useApp();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (!/^[+\d\s-]{10,15}$/.test(form.phone.trim())) next.phone = 'Enter a valid mobile number.';
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (form.message.trim().length < 10) next.message = 'Please write at least 10 characters.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      const res = await apiRequest('/api/v1/contact', {
        method: 'POST',
        body: form,
      });
      setSubmitted(true);
      showToast(res.message);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="dg-card p-5 text-center">
        <div className="dg-icon-circle mx-auto mb-3" style={{ width: 68, height: 68, borderRadius: 22 }}>
          <CheckCircle2 size={32} color="#2C6E49" />
        </div>
        <h2 className="h3 mb-2">Message Received!</h2>
        <p className="text-muted mb-4">
          Thank you for reaching out, <strong>{form.name}</strong>. Our customer care team will reply within 4 business hours (demo simulation).
        </p>
        <button
          type="button"
          className="dg-btn dg-btn-outline dg-btn-sm"
          onClick={() => {
            setForm({ name: '', email: '', phone: '', subject: '', message: '' });
            setSubmitted(false);
          }}
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <div className="dg-card p-4 p-md-5">
      <h2 className="h3 mb-1">Send Us a Message</h2>
      <p className="small text-muted mb-4">
        Questions about delivery areas, subscriptions, or bulk orders? We’d love to hear from you.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="row g-3">
          <div className="col-md-6">
            <FormInput
              label="Full Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              error={errors.name}
              placeholder="Your name"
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
          <div className="col-md-6">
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
          </div>
          <div className="col-md-6">
            <FormInput
              label="Subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              error={errors.subject}
              placeholder="Subscription inquiry"
              required
            />
          </div>
          <div className="col-12">
            <FormInput
              label="Message"
              name="message"
              as="textarea"
              rows={5}
              value={form.message}
              onChange={handleChange}
              error={errors.message}
              placeholder="How can we help you today?"
              required
            />
          </div>
        </div>
        <button type="submit" className="dg-btn dg-btn-primary dg-btn-lg mt-2">
          <Send size={16} /> Send Message
        </button>
      </form>
    </div>
  );
}
