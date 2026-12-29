'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarSync, ShieldCheck, Sunrise, Sparkles } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="dg-hero">
      <div className="dg-hero-shape-1" aria-hidden="true" />
      <div className="dg-hero-shape-2" aria-hidden="true" />

      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <motion.div
              className="dg-hero-content"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="dg-eyebrow">
                <Sparkles size={14} className="text-warning" />
                Farm-to-Home Morning Dairy
              </span>

              <h1 className="dg-hero-title">
                Pure Goodness, <em>Delivered Fresh</em> Every Day.
              </h1>

              <p className="dg-hero-desc">
                Taste milk the way nature meant it. Single-origin, antibiotic-free cow, buffalo, and A2 milk chilled straight from local farms and dropped at your doorstep in returnable glass bottles before sunrise.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <Link href="/shop" className="dg-btn dg-btn-primary dg-btn-lg">
                  Shop Now <ArrowRight size={18} />
                </Link>
                <Link href="/subscriptions" className="dg-btn dg-btn-outline dg-btn-lg">
                  <CalendarSync size={18} /> Explore Subscriptions
                </Link>
              </div>

              <div className="dg-hero-stats">
                <div>
                  <div className="dg-hero-stat-num">12,500+</div>
                  <div className="dg-hero-stat-label">Happy Morning Homes</div>
                </div>
                <div>
                  <div className="dg-hero-stat-num">26 Checks</div>
                  <div className="dg-hero-stat-label">Daily Lab Purity Testing</div>
                </div>
                <div>
                  <div className="dg-hero-stat-num">6 Hrs</div>
                  <div className="dg-hero-stat-label">Milking to Doorstep</div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="col-lg-6">
            <motion.div
              className="dg-hero-visual"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="dg-hero-img-frame">
                <img
                  src="/images/banners/hero-milk.jpg"
                  alt="Fresh glass bottles of DudhGhar milk in morning sunlight"
                />
              </div>

              <motion.div
                className="dg-hero-float-card dg-hero-float-top"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
              >
                <div className="dg-icon-circle dg-icon-circle-gold">
                  <Sunrise size={20} />
                </div>
                <div>
                  <div className="fw-bold small" style={{ color: 'var(--dg-primary)' }}>
                    By 7:00 AM Daily
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                    Chilled 4°C Glass Drop
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="dg-hero-float-card dg-hero-float-bottom"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.58 }}
              >
                <div className="dg-icon-circle dg-icon-circle-dark">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <div className="fw-bold small" style={{ color: 'var(--dg-primary)' }}>
                    100% Pure & Natural
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                    Zero Preservatives or Powder
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
