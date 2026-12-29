'use client';

import { Minus, Plus } from 'lucide-react';

export default function QuantitySelector({
  value = 1,
  min = 1,
  max = 20,
  size = 'sm',
  onChange,
  label = 'Quantity',
}) {
  const handleDecrease = () => {
    if (value > min) onChange(value - 1);
  };

  const handleIncrease = () => {
    if (value < max) onChange(value + 1);
  };

  return (
    <div className={`dg-qty ${size === 'lg' ? 'dg-qty-lg' : ''}`} role="group" aria-label={label}>
      <button
        type="button"
        className="dg-qty-btn"
        onClick={handleDecrease}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <Minus size={size === 'lg' ? 16 : 13} />
      </button>
      <span className="dg-qty-val" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className="dg-qty-btn"
        onClick={handleIncrease}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <Plus size={size === 'lg' ? 16 : 13} />
      </button>
    </div>
  );
}
