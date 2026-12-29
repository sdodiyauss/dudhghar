import { Droplets, ShieldCheck, CalendarCheck2, Sparkles } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import MotionReveal from '@/components/common/MotionReveal';

const reasons = [
  {
    icon: Droplets,
    title: 'Freshness Guaranteed',
    desc: 'From dawn milking to your kitchen table in under 6 hours—never stored in multi-day warehouses or mixed with milk powder.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality You Can Trust',
    desc: 'Every batch clears 26 rigorous lab checks for antibiotics, hormones, adulterants, and rich natural SNF balance.',
  },
  {
    icon: CalendarCheck2,
    title: 'Convenient Daily Delivery',
    desc: 'Customize daily, alternate-day, or weekly schedules. Pause or update quantities anytime before 9 PM in one click.',
  },
  {
    icon: Sparkles,
    title: 'Hygienic Packaging',
    desc: 'Filled untouched by hand in sterilized, food-grade glass bottles that keep milk naturally cold and plastic-free.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="dg-section dg-bg-green-light">
      <div className="container">
        <SectionHeading
          eyebrow="Why Choose DudhGhar"
          title="Honest Dairy Crafted With Care"
          subtitle="We combine generations-old Indian dairy traditions with modern cold-chain hygiene so every drop feels like home."
          className="mb-5"
        />

        <div className="row g-4">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="col-12 col-sm-6 col-lg-3">
                <MotionReveal delay={idx * 0.08}>
                  <div className="dg-feature-card">
                    <div className="dg-icon-circle dg-icon-circle-dark mb-3">
                      <Icon size={22} />
                    </div>
                    <h3 className="h5 mb-2">{item.title}</h3>
                    <p className="small text-muted mb-0">{item.desc}</p>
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
