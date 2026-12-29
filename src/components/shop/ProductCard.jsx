'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, ShoppingBag, Star } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/utils/format';
import QuantitySelector from '@/components/common/QuantitySelector';

export default function ProductCard({ product, onQuickView }) {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  const handleAdd = () => {
    if (!product.inStock) return;
    addToCart(product, {
      size: product.unit,
      price: product.price,
      quantity: qty,
    });
    setQty(1);
  };

  return (
    <article className="dg-product-card">
      <div className="dg-product-media">
        <div className="dg-product-badges">
          {product.badges?.slice(0, 2).map((badge) => (
            <span
              key={badge}
              className={`dg-badge ${
                badge.toLowerCase().includes('sold')
                  ? 'dg-badge-danger'
                  : badge.toLowerCase().includes('a2') || badge.toLowerCase().includes('bestseller')
                  ? 'dg-badge-primary'
                  : 'dg-badge-green'
              }`}
            >
              {badge}
            </span>
          ))}
        </div>

        {onQuickView && (
          <button
            type="button"
            className="dg-product-quick-btn"
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.name}`}
          >
            <Eye size={16} />
          </button>
        )}

        <Link href={`/shop/${product.slug}`} className="d-block w-100 h-100">
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
      </div>

      <div className="dg-product-body">
        <div className="d-flex align-items-center justify-content-between gap-2 mb-1">
          <span className="dg-product-category">{product.categoryLabel}</span>
          <span className="d-inline-flex align-items-center gap-1 small fw-semibold" style={{ color: '#6E5118' }}>
            <Star size={13} fill="#DDBE83" color="#C29F5B" />
            {product.rating}
          </span>
        </div>

        <h3 className="dg-product-title">
          <Link href={`/shop/${product.slug}`}>{product.name}</Link>
        </h3>

        <p className="dg-product-desc">{product.shortDescription}</p>

        <div className="dg-product-footer">
          <div className="d-flex align-items-baseline justify-content-between gap-2">
            <div className="d-flex align-items-baseline gap-2">
              <span className="dg-price fs-5">{formatPrice(product.price)}</span>
              {product.originalPrice > product.price && (
                <span className="dg-price-old">{formatPrice(product.originalPrice)}</span>
              )}
            </div>
            <span className="small text-muted fw-medium">/ {product.unit}</span>
          </div>

          <div className="d-flex align-items-center gap-2">
            <QuantitySelector
              value={qty}
              onChange={setQty}
              max={product.inStock ? Math.min(product.availableQty, 12) : 1}
              label={`Select quantity for ${product.name}`}
            />
            <button
              type="button"
              className={`dg-btn dg-btn-sm flex-grow-1 ${
                product.inStock ? 'dg-btn-primary' : 'dg-btn-outline'
              }`}
              onClick={handleAdd}
              disabled={!product.inStock}
            >
              <ShoppingBag size={14} />
              {product.inStock ? 'Add' : 'Sold Out'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
