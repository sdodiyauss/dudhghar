import { Sunrise, FlaskConical, Truck, Sprout } from 'lucide-react';
import MotionReveal from '@/components/common/MotionReveal';

const trustItems = [
  {
    icon: Sunrise,
    title: 'Fresh Daily',
    desc: 'Collected at dawn, delivered within hours.',
  },
  {
    icon: FlaskConical,
    title: 'Quality Checked',
    desc: '26 purity & adulteration checks every batch.',
  },
  {
    icon: Truck,
    title: 'Doorstep Delivery',
    desc: 'Silent morning drops right to your porch.',
  },
  {
    icon: Sprout,
    title: 'Farm Fresh Goodness',
    desc: 'Ethical grazing cows & pure green fodder.',
  },
];

export default function TrustIndicators() {
  return (
    <section className="dg-section-sm dg-bg-cream-soft border-top border-bottom" style={{ borderColor: 'var(--dg-border)' }}>
      <div className="container">
        <div className="row g-3 g-md-4">
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="col-12 col-sm-6 col-lg-3">
                <MotionReveal delay={idx * 0.06} y={14}>
                  <div className="dg-trust-card">
                    <div className="dg-icon-circle">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="h6 mb-1" style={{ fontFamily: 'var(--dg-font-display)' }}>
                        {item.title}
                      </h3>
                      <p className="small text-muted mb-0">{item.desc}</p>
                    </div>
                  </div>
                </MotionReveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
