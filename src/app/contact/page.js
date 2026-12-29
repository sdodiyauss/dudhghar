import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';
import PageBanner from '@/components/common/PageBanner';
import ContactFormClient from '@/components/common/ContactFormClient';

export const metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with DudhGhar customer support for fresh milk delivery inquiries, subscriptions, and farm visits.',
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="We’re Here To Help"
        title="Contact DudhGhar"
        description="Have a question about morning milk slots, glass bottle returns, or custom dairy orders? Reach out anytime."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />

      <section className="dg-section dg-bg-cream">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-start">
            <div className="col-lg-7">
              <ContactFormClient />
            </div>

            <div className="col-lg-5 d-flex flex-column gap-4">
              <div className="dg-card p-4">
                <h2 className="h4 mb-4">Contact Information</h2>
                <div className="d-flex flex-column gap-3">
                  <div className="d-flex gap-3">
                    <div className="dg-icon-circle flex-shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <div className="fw-semibold small" style={{ color: 'var(--dg-primary)' }}>Business Address</div>
                      <div className="small text-muted">
                        24 Green Meadow Estate, 100 Feet Road, Indiranagar, Bengaluru – 560038, Karnataka
                      </div>
                    </div>
                  </div>
                  <div className="d-flex gap-3">
                    <div className="dg-icon-circle flex-shrink-0">
                      <Phone size={20} />
                    </div>
                    <div>
                      <div className="fw-semibold small" style={{ color: 'var(--dg-primary)' }}>Customer Care</div>
                      <a href="tel:+918041239800" className="small text-muted">+91 80 4123 9800</a>
                    </div>
                  </div>
                  <div className="d-flex gap-3">
                    <div className="dg-icon-circle flex-shrink-0">
                      <Mail size={20} />
                    </div>
                    <div>
                      <div className="fw-semibold small" style={{ color: 'var(--dg-primary)' }}>Email Us</div>
                      <a href="mailto:hello@dudhghar.in" className="small text-muted">hello@dudhghar.in</a>
                    </div>
                  </div>
                  <div className="d-flex gap-3">
                    <div className="dg-icon-circle flex-shrink-0">
                      <Clock size={20} />
                    </div>
                    <div>
                      <div className="fw-semibold small" style={{ color: 'var(--dg-primary)' }}>Support Hours</div>
                      <div className="small text-muted">Mon – Sun: 5:30 AM to 9:30 PM</div>
                    </div>
                  </div>
                </div>

                <hr className="dg-divider" />

                <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                  <span className="small fw-semibold" style={{ color: 'var(--dg-primary)' }}>Follow Us</span>
                  <div className="d-flex gap-2">
                    {[
                      { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
                      { icon: Facebook, label: 'Facebook', href: 'https://facebook.com' },
                      { icon: Twitter, label: 'Twitter', href: 'https://twitter.com' },
                      { icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
                    ].map((s) => {
                      const Icon = s.icon;
                      return (
                        <a
                          key={s.label}
                          href={s.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={s.label}
                          className="dg-icon-circle"
                          style={{ width: 38, height: 38, borderRadius: '50%' }}
                        >
                          <Icon size={16} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Google Maps Placeholder */}
              <div
                className="dg-card p-4 text-center d-flex flex-column align-items-center justify-content-center"
                style={{
                  minHeight: 240,
                  background: 'linear-gradient(135deg, #E8F0E5 0%, #FBF8F1 100%)',
                }}
              >
                <div className="dg-icon-circle dg-icon-circle-dark mb-3" style={{ width: 54, height: 54, borderRadius: '50%' }}>
                  <MapPin size={24} />
                </div>
                <h3 className="h5 mb-1">DudhGhar Distribution Hub</h3>
                <p className="small text-muted mb-3" style={{ maxWidth: 280 }}>
                  Indiranagar, Bengaluru • Google Maps embed placeholder for Phase 2 live integration.
                </p>
                <span className="dg-badge dg-badge-green">12.9719° N, 77.6412° E</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
