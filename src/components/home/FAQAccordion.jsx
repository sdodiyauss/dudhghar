'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { faqs } from '@/data/faqs';
import SectionHeading from '@/components/common/SectionHeading';

export default function FAQAccordion({ items = faqs }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);

  return (
    <section className="dg-section dg-bg-cream">
      <div className="container">
        <SectionHeading
          eyebrow="Common Questions"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about our purity standards, glass bottle delivery, and flexible subscriptions."
          className="mb-5"
        />

        <div className="mx-auto" style={{ maxWidth: 800 }}>
          {items.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className={`dg-faq-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="dg-faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                >
                  <span>{faq.question}</span>
                  <span
                    className="d-inline-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                    style={{
                      width: 32,
                      height: 32,
                      backgroundColor: isOpen ? 'var(--dg-primary)' : 'var(--dg-light-green)',
                      color: isOpen ? 'var(--dg-cream)' : 'var(--dg-primary)',
                    }}
                  >
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="dg-faq-answer">{faq.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
