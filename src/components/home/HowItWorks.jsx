import { ShoppingBasket, CalendarClock, Home } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import MotionReveal from '@/components/common/MotionReveal';

const steps = [
  {
    num: '01',
    icon: ShoppingBasket,
    title: 'Choose Your Products',
    desc: 'Pick from pure cow, buffalo, organic, A2 milk, or handcrafted curd, paneer, butter, and Bilona ghee.',
  },
  {
    num: '02',
    icon: CalendarClock,
    title: 'Select Your Delivery',
    desc: 'Order once or set a flexible daily, weekly, or monthly morning delivery schedule in your preferred slot.',
  },
  {
    num: '03',
    icon: Home,
    title: 'Receive Fresh Milk at Home',
    desc: 'Wake up to chilled, glass-bottled farm goodness placed gently on your doorstep before breakfast.',
  },
];

export default function HowItWorks() {
  return (
    <section className="dg-section dg-bg-cream-soft">
      <div className="container">
        <SectionHeading
          eyebrow="Simple & Seamless"
          title="How DudhGhar Works"
          subtitle="Setting up your daily farm-fresh dairy routine takes less than two minutes."
          className="mb-5"
        />

        <div className="row g-4">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="col-12 col-md-4">
                <MotionReveal delay={idx * 0.1}>
                  <div className="dg-step-card">
                    <div className="dg-step-num">{step.num}</div>
                    <div className="d-flex justify-content-center mb-3 text-success">
                      <Icon size={28} strokeWidth={1.6} />
                    </div>
                    <h3 className="h4 mb-2">{step.title}</h3>
                    <p className="small text-muted mb-0">{step.desc}</p>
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
