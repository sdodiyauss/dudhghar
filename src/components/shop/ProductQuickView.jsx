'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ShoppingBag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/utils/format';
import QuantitySelector from '@/components/common/QuantitySelector';

export default function ProductQuickView({ product, onClose }) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (product) {
      const defaultSize =
        product.sizes?.find((s) => s.label === product.unit) ||
        product.sizes?.[0] || {
          label: product.unit,
          price: product.price,
          originalPrice: product.originalPrice,
        };
      setSelectedSize(defaultSize);
      setQty(1);
    }
  }, [product]);

  const handleAdd = () => {
    if (!product || !product.inStock) return;
    addToCart(product, {
      size: selectedSize.label,
      price: selectedSize.price,
      quantity: qty,
      openDrawer: true,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {product && selectedSize && (
        <motion.div
          className="dg-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="dg-modal-panel p-0 overflow-hidden"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} quick view`}
          >
            <button type="button" className="dg-modal-close" onClick={onClose} aria-label="Close quick view">
              <X size={18} />
            </button>

            <div className="row g-0">
              <div className="col-md-5 bg-light">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-100 h-100"
                  style={{ objectFit: 'cover', minHeight: 300, maxHeight: 500 }}
                />
              </div>
              <div className="col-md-7 p-4 p-lg-5 d-flex flex-column">
                <div className="d-flex align-items-center gap-2 mb-2 flex-wrap">
                  <span className="dg-badge dg-badge-green">{product.categoryLabel}</span>
                  <span className="d-inline-flex align-items-center gap-1 small fw-semibold" style={{ color: '#6E5118' }}>
                    <Star size={14} fill="#DDBE83" color="#C29F5B" />
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>

                <h2 className="h3 mb-2">{product.name}</h2>
                <p className="text-muted small mb-3">{product.description}</p>

                <div className="d-flex align-items-baseline gap-2 mb-3">
                  <span className="dg-price fs-3">{formatPrice(selectedSize.price)}</span>
                  {selectedSize.originalPrice > selectedSize.price && (
                    <span className="dg-price-old fs-6">{formatPrice(selectedSize.originalPrice)}</span>
                  )}
                  <span className="small text-muted">/ {selectedSize.label}</span>
                </div>

                <div className="mb-3">
                  <span className="dg-label">Choose Pack Size</span>
                  <div className="d-flex flex-wrap gap-2">
                    {product.sizes?.map((size) => (
                      <button
                        key={size.label}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`dg-size-pill ${selectedSize.label === size.label ? 'is-active' : ''}`}
                      >
                        {size.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2 small mb-4">
                  <CheckCircle2 size={16} color={product.inStock ? '#2C6E49' : '#B8423E'} />
                  <span className={product.inStock ? 'text-success fw-medium' : 'text-danger fw-medium'}>
                    {product.inStock
                      ? `In stock (${product.availableQty} packs ready for morning dispatch)`
                      : 'Currently sold out — next farm batch coming soon'}
                  </span>
                </div>

                <div className="d-flex flex-wrap align-items-center gap-3 mt-auto">
                  <QuantitySelector value={qty} onChange={setQty} size="lg" />
                  <button
                    type="button"
                    className="dg-btn dg-btn-primary flex-grow-1"
                    onClick={handleAdd}
                    disabled={!product.inStock}
                  >
                    <ShoppingBag size={17} />
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </div>

                <Link
                  href={`/shop/${product.slug}`}
                  onClick={onClose}
                  className="d-inline-flex align-items-center gap-1 small fw-semibold mt-3"
                  style={{ color: 'var(--dg-primary)' }}
                >
                  View Full Product Details <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
