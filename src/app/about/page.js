import Link from 'next/link';
import { Sprout, ShieldCheck, HeartHandshake, Droplets, ArrowRight, CheckCircle2 } from 'lucide-react';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import MotionReveal from '@/components/common/MotionReveal';

export const metadata = {
  title: 'About Us',
  description:
    'Discover DudhGhar’s farm-to-home story, mission, hygiene standards, and commitment to pure glass-bottled milk.',
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our Story"
        title="From Lush Pastures to Your Morning Table"
        description="DudhGhar was born with one honest promise: bring back the pure, creamy, chemical-free milk Indian families grew up loving."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About Us' }]}
      />

      {/* Introduction */}
      <section className="dg-section dg-bg-cream">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <MotionReveal>
                <div className="rounded-4 overflow-hidden shadow-lg border border-4 border-white">
                  <img
                    src="/images/about/dairy-farm.jpg"
                    alt="Lush green DudhGhar partner dairy farm at sunrise"
                    className="w-100"
                    style={{ aspectRatio: '16/11', objectFit: 'cover' }}
                  />
                </div>
              </MotionReveal>
            </div>
            <div className="col-lg-6">
              <MotionReveal delay={0.1}>
                <span className="dg-eyebrow">
                  <span className="dg-eyebrow-dot" />
                  Who We Are
                </span>
                <h2 className="dg-section-title">Reimagining Traditional Indian Dairy</h2>
                <p className="text-muted mb-3">
                  Every morning at 3:30 AM, long before city lights dim, our partner family farms begin gentle, stress-free milking of pasture-fed Desi Gir cows and Murrah buffaloes.
                </p>
                <p className="text-muted mb-4">
                  Unlike industrial dairies that pool milk across days and ship it in plastic pouches, DudhGhar chills every batch to 4°C within 30 minutes, runs 26 purity tests, and delivers untouched glass-bottled goodness to your home before breakfast.
                </p>
                <div className="row g-3">
                  {[
                    { num: '45+', label: 'Partner Family Farms' },
                    { num: '12,500+', label: 'Daily Households' },
                    { num: '26', label: 'Daily Purity Checks' },
                  ].map((s) => (
                    <div key={s.label} className="col-4">
                      <div className="dg-hero-stat-num">{s.num}</div>
                      <div className="small text-muted">{s.label}</div>
                    </div>
                  ))}
                </div>
              </MotionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="dg-section dg-bg-green-light">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <MotionReveal>
                <div className="dg-card p-4 p-md-5 h-100">
                  <div className="dg-icon-circle dg-icon-circle-dark mb-3">
                    <Sprout size={24} />
                  </div>
                  <h2 className="h3 mb-3">Our Mission</h2>
                  <p className="text-muted mb-0">
                    To make pure, traceable, antibiotic-free milk and handcrafted dairy accessible to every urban household—while paying fair, sustainable livelihoods to local smallholder dairy farmers.
                  </p>
                </div>
              </MotionReveal>
            </div>
            <div className="col-md-6">
              <MotionReveal delay={0.08}>
                <div className="dg-card p-4 p-md-5 h-100">
                  <div className="dg-icon-circle dg-icon-circle-gold mb-3">
                    <HeartHandshake size={24} />
                  </div>
                  <h2 className="h3 mb-3">Our Vision</h2>
                  <p className="text-muted mb-0">
                    To become India’s most trusted glass-bottle dairy community, eliminating single-use milk plastics and nurturing healthier mornings for the next generation.
                  </p>
                </div>
              </MotionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Freshness & Hygiene */}
      <section className="dg-section dg-bg-cream-soft">
        <div className="container">
          <div className="row align-items-center g-5 flex-lg-row-reverse">
            <div className="col-lg-6">
              <MotionReveal>
                <div className="rounded-4 overflow-hidden shadow-lg border border-4 border-white">
                  <img
                    src="/images/about/quality-lab.jpg"
                    alt="Clean glass-bottled DudhGhar milk quality control"
                    className="w-100"
                    style={{ aspectRatio: '16/11', objectFit: 'cover' }}
                  />
                </div>
              </MotionReveal>
            </div>
            <div className="col-lg-6">
              <MotionReveal delay={0.1}>
                <span className="dg-eyebrow">
                  <span className="dg-eyebrow-dot" />
                  Freshness & Hygiene
                </span>
                <h2 className="dg-section-title">Quality Without Compromise</h2>
                <p className="text-muted mb-4">
                  Every single bottle passes through our touch-free chilling, testing, and sanitization line before earning the DudhGhar seal.
                </p>
                <ul className="dg-check-list mb-4">
                  {[
                    'Tested daily for urea, detergent, starch, and antibiotic residues',
                    'Food-grade glass bottles sterilized at high temperature before reuse',
                    'Zero milk powder, synthetic fat, or artificial preservatives ever',
                    'Traceable morning batch temperature logs maintained at 4°C',
                  ].map((pt) => (
                    <li key={pt}>
                      <CheckCircle2 size={18} color="#3F7951" className="mt-1 flex-shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </MotionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Farm to Home CTA */}
      <section className="dg-section dg-bg-cream">
        <div className="container">
          <SectionHeading
            eyebrow="Farm-To-Home Promise"
            title="Pure Milk. Happy Cows. Greener Mornings."
            subtitle="Experience the unmistakable sweetness of fresh dairy delivered within hours of milking."
            className="mb-4"
          />
          <div className="row g-4 mb-5">
            {[
              { icon: Droplets, title: 'Zero Adulteration', desc: 'Pure unblended milk straight from single-origin herds.' },
              { icon: ShieldCheck, title: 'Lab Verified', desc: 'Independent testing on every morning batch.' },
              { icon: Sprout, title: 'Plastic-Free Bottles', desc: 'Saving over 1.2 million plastic pouches every year.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="col-md-4">
                  <div className="dg-feature-card text-center">
                    <div className="dg-icon-circle mx-auto mb-3">
                      <Icon size={22} />
                    </div>
                    <h3 className="h5 mb-2">{item.title}</h3>
                    <p className="small text-muted mb-0">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="text-center">
            <Link href="/subscriptions" className="dg-btn dg-btn-primary dg-btn-lg">
              Start Your Daily Plan <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
