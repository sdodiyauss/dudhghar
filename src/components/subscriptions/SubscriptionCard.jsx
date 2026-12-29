'use client';

import { Check, ArrowRight } from 'lucide-react';
import { formatPrice } from '@/utils/format';

export default function SubscriptionCard({ plan, frequency = 'monthly', onSelect, selected = false }) {
  const price = plan.pricing[frequency];
  const savings = plan.savingsLabel[frequency];
  const unitLabel =
    frequency === 'daily' ? '/ day' : frequency === 'weekly' ? '/ week' : '/ month';

  return (
    <div className={`dg-plan-card ${plan.popular || selected ? 'is-popular' : ''}`}>
      {plan.popular && <span className="dg-plan-ribbon">{plan.badge}</span>}
      {!plan.popular && (
        <span className="dg-badge dg-badge-green align-self-start mb-3">{plan.badge}</span>
      )}

      <h3 className={`h3 mb-2 ${plan.popular ? 'mt-2' : ''}`}>{plan.name}</h3>
      <p className="small text-muted mb-4">{plan.subtitle}</p>

      <div className="mb-1 d-flex align-items-baseline gap-2">
        <span className="dg-plan-price">{formatPrice(price)}</span>
        <span className="small text-muted fw-medium">{unitLabel}</span>
      </div>
      <div className="mb-4">
        <span className="dg-badge dg-badge-gold">{savings}</span>
      </div>

      <ul className="dg-check-list mb-4 flex-grow-1">
        {plan.benefits.map((benefit) => (
          <li key={benefit}>
            <Check size={17} color="#3F7951" className="mt-1 flex-shrink-0" />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => onSelect(plan)}
        className={`dg-btn w-100 ${
          plan.popular || selected ? 'dg-btn-primary' : 'dg-btn-outline'
        }`}
      >
        {selected ? 'Selected Plan' : 'Subscribe Now'} <ArrowRight size={16} />
      </button>
    </div>
  );
}
