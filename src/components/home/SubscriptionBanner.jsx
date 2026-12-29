import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import MotionReveal from '@/components/common/MotionReveal';

export default function SubscriptionBanner() {
  return (
    <section className="dg-section dg-bg-cream">
      <div className="container">
        <MotionReveal>
          <div className="dg-sub-banner">
            <div className="row g-0 align-items-stretch">
              <div className="col-lg-6 p-4 p-md-5 p-xl-5 d-flex flex-column justify-content-center">
                <span className="dg-eyebrow dg-eyebrow-light">
                  <span className="dg-eyebrow-dot" />
                  Daily Milk Subscription
                </span>
                <h2 className="dg-section-title text-white mb-3">
                  Never Run Out of Fresh Milk Again
                </h2>
                <p className="mb-4" style={{ color: 'rgba(247,242,230,0.84)' }}>
                  Choose daily, weekly, or monthly delivery plans tailored to your family. Save up to 18%, enjoy zero delivery fees, and pause anytime when travelling.
                </p>

                <ul className="dg-check-list mb-4">
                  {[
                    'Flexible Daily, Weekly & Monthly plans',
                    'Free doorstep delivery before 7:00 AM',
                    'Instant pause, skip or modify anytime',
                  ].map((point) => (
                    <li key={point} style={{ color: '#F7F2E6' }}>
                      <Check size={17} color="#DDBE83" className="mt-1 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="d-flex flex-wrap gap-3">
                  <Link href="/subscriptions" className="dg-btn dg-btn-gold dg-btn-lg">
                    Subscribe Now <ArrowRight size={18} />
                  </Link>
                  <Link href="/shop" className="dg-btn dg-btn-outline-light">
                    Order One-Time
                  </Link>
                </div>
              </div>

              <div className="col-lg-6">
                <img
                  src="/images/banners/subscription-banner.jpg"
                  alt="Morning doorstep wooden crate with fresh glass milk bottles"
                  className="dg-sub-banner-img"
                />
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
