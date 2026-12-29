'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Star,
  ShoppingBag,
  Zap,
  Truck,
  ShieldCheck,
  RefreshCcw,
  CalendarSync,
  CheckCircle2,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/utils/format';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import QuantitySelector from '@/components/common/QuantitySelector';
import ProductGrid from '@/components/shop/ProductGrid';
import ProductQuickView from '@/components/shop/ProductQuickView';
import SectionHeading from '@/components/common/SectionHeading';

export default function ProductDetailClient({ product, relatedProducts }) {
  const router = useRouter();
  const { addToCart } = useCart();

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const defaultSize =
    product.sizes?.find((s) => s.label === product.unit) || product.sizes?.[0];

  const [activeImg, setActiveImg] = useState(gallery[0]);
  const [selectedSize, setSelectedSize] = useState(defaultSize);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('info');
  const [quickProduct, setQuickProduct] = useState(null);

  const handleAddToCart = () => {
    if (!product.inStock) return;
    addToCart(product, {
      size: selectedSize.label,
      price: selectedSize.price,
      quantity: qty,
      openDrawer: true,
    });
  };

  const handleBuyNow = () => {
    if (!product.inStock) return;
    addToCart(product, {
      size: selectedSize.label,
      price: selectedSize.price,
      quantity: qty,
      silent: true,
    });
    router.push('/checkout');
  };

  return (
    <div className="dg-bg-cream">
      <div className="container pt-4">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Shop', href: '/shop' },
            { label: product.categoryLabel, href: `/shop?category=${product.category}` },
            { label: product.name },
          ]}
        />
      </div>

      <section className="py-4 py-md-5">
        <div className="container">
          <div className="row g-5 align-items-start">
            {/* Gallery */}
            <div className="col-lg-6">
              <div className="dg-gallery-main mb-3">
                <img src={activeImg} alt={product.name} />
              </div>
              {gallery.length > 1 && (
                <div className="d-flex gap-3 flex-wrap">
                  {gallery.map((img, i) => (
                    <button
                      key={`${img}-${i}`}
                      type="button"
                      onClick={() => setActiveImg(img)}
                      className={`dg-gallery-thumb ${activeImg === img ? 'is-active' : ''}`}
                      aria-label={`View image ${i + 1}`}
                    >
                      <img src={img} alt={`${product.name} view ${i + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="col-lg-6">
              <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                <span className="dg-badge dg-badge-green">{product.categoryLabel}</span>
                {product.badges?.map((b) => (
                  <span
                    key={b}
                    className={`dg-badge ${
                      b.toLowerCase().includes('sold') ? 'dg-badge-danger' : 'dg-badge-gold'
                    }`}
                  >
                    {b}
                  </span>
                ))}
              </div>

              <h1 className="display-6 mb-2">{product.name}</h1>

              <div className="d-flex align-items-center gap-3 mb-3 flex-wrap">
                <span className="d-inline-flex align-items-center gap-1 fw-semibold" style={{ color: '#6E5118' }}>
                  <Star size={16} fill="#DDBE83" color="#C29F5B" />
                  {product.rating}
                </span>
                <span className="small text-muted">{product.reviewCount} verified reviews</span>
                <span className={`small fw-semibold ${product.inStock ? 'text-success' : 'text-danger'}`}>
                  {product.inStock ? `• In Stock (${product.availableQty} left)` : '• Out of Stock'}
                </span>
              </div>

              <div className="d-flex align-items-baseline gap-2 mb-3">
                <span className="dg-price display-6">{formatPrice(selectedSize.price)}</span>
                {selectedSize.originalPrice > selectedSize.price && (
                  <span className="dg-price-old fs-5">{formatPrice(selectedSize.originalPrice)}</span>
                )}
                <span className="text-muted small">/ {selectedSize.label} pack</span>
              </div>

              <p className="text-muted mb-4">{product.description}</p>

              {/* Size Selector */}
              <div className="mb-4">
                <span className="dg-label mb-2">Select Size</span>
                <div className="d-flex flex-wrap gap-2">
                  {product.sizes?.map((size) => (
                    <button
                      key={size.label}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`dg-size-pill ${selectedSize.label === size.label ? 'is-active' : ''}`}
                    >
                      {size.label} — {formatPrice(size.price)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & Actions */}
              <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
                <QuantitySelector
                  value={qty}
                  onChange={setQty}
                  size="lg"
                  max={product.inStock ? Math.min(product.availableQty, 20) : 1}
                />
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="dg-btn dg-btn-primary dg-btn-lg flex-grow-1"
                >
                  <ShoppingBag size={18} />
                  {product.inStock ? 'Add to Cart' : 'Currently Sold Out'}
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                  className="dg-btn dg-btn-gold dg-btn-lg"
                >
                  <Zap size={18} /> Buy Now
                </button>
              </div>

              {/* Subscribe Callout */}
              <div
                className="p-3 rounded-4 mb-4 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 border"
                style={{ backgroundColor: 'var(--dg-light-green)', borderColor: 'var(--dg-border)' }}
              >
                <div className="d-flex align-items-center gap-3">
                  <div className="dg-icon-circle dg-icon-circle-dark">
                    <CalendarSync size={20} />
                  </div>
                  <div>
                    <div className="fw-semibold" style={{ color: 'var(--dg-primary)' }}>
                      Save up to 18% with a Daily Subscription
                    </div>
                    <div className="small text-muted">Free doorstep delivery & pause anytime.</div>
                  </div>
                </div>
                <Link href="/subscriptions" className="dg-btn dg-btn-primary dg-btn-sm flex-shrink-0">
                  View Plans
                </Link>
              </div>

              {/* Delivery Highlights */}
              <div className="row g-3">
                {[
                  { icon: Truck, title: 'Morning Drop', desc: 'Delivered 5:00 – 9:30 AM' },
                  { icon: ShieldCheck, title: '26 Purity Tests', desc: 'Zero preservatives or urea' },
                  { icon: RefreshCcw, title: 'Glass Bottle', desc: 'Easy doorstep return' },
                ].map((h) => {
                  const Icon = h.icon;
                  return (
                    <div key={h.title} className="col-sm-4">
                      <div className="p-3 bg-white rounded-3 border h-100">
                        <Icon size={18} color="#234B35" className="mb-1" />
                        <div className="fw-semibold small" style={{ color: 'var(--dg-primary)' }}>
                          {h.title}
                        </div>
                        <div className="text-muted" style={{ fontSize: '0.76rem' }}>
                          {h.desc}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Tabs: Product Info, Delivery, Reviews */}
          <div className="mt-5 pt-4">
            <div className="dg-segment mb-4 flex-wrap">
              {[
                { id: 'info', label: 'Product Information' },
                { id: 'delivery', label: 'Delivery Information' },
                { id: 'reviews', label: `Customer Reviews (${product.reviews?.length || 0})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`dg-segment-btn ${activeTab === tab.id ? 'is-active' : ''}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="dg-card p-4 p-md-5">
              {activeTab === 'info' && (
                <div className="row g-4">
                  <div className="col-md-6">
                    <h2 className="h4 mb-3">About This Product</h2>
                    <p className="text-muted mb-3">{product.description}</p>
                    <ul className="dg-check-list">
                      <li><CheckCircle2 size={16} color="#3F7951" className="mt-1" /> 100% pure farm-sourced ingredients</li>
                      <li><CheckCircle2 size={16} color="#3F7951" className="mt-1" /> Cold-chain maintained at 4°C end to end</li>
                      <li><CheckCircle2 size={16} color="#3F7951" className="mt-1" /> No added hormones, antibiotics, or thickeners</li>
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <h2 className="h4 mb-3">Nutrition & Specifications</h2>
                    <div className="table-responsive">
                      <table className="table table-borderless mb-0">
                        <tbody>
                          {Object.entries(product.nutrition || {}).map(([key, val]) => (
                            <tr key={key} className="border-bottom">
                              <th className="py-2 text-muted fw-medium small">{key}</th>
                              <td className="py-2 text-end fw-semibold small" style={{ color: 'var(--dg-primary)' }}>
                                {val}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'delivery' && (
                <div className="row g-4">
                  <div className="col-md-4">
                    <h3 className="h5 mb-2">Order Cut-Off</h3>
                    <p className="small text-muted mb-0">
                      Place one-time orders before 9:00 PM for guaranteed next-morning delivery in your selected slot.
                    </p>
                  </div>
                  <div className="col-md-4">
                    <h3 className="h5 mb-2">Delivery Charges</h3>
                    <p className="small text-muted mb-0">
                      Free delivery on all orders above ₹300 and on every active subscription. Orders under ₹300 carry a flat ₹30 delivery charge.
                    </p>
                  </div>
                  <div className="col-md-4">
                    <h3 className="h5 mb-2">Bottle Return</h3>
                    <p className="small text-muted mb-0">
                      Simply rinse empty glass bottles and leave them outside your door. Our delivery partner sanitizes and reuses them responsibly.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="d-flex flex-column gap-3">
                  {(product.reviews || []).map((rev) => (
                    <div key={rev.id} className="p-3 rounded-4 border" style={{ backgroundColor: 'var(--dg-cream-soft)' }}>
                      <div className="d-flex align-items-center justify-content-between gap-2 mb-2 flex-wrap">
                        <div>
                          <div className="fw-semibold" style={{ color: 'var(--dg-primary)' }}>{rev.name}</div>
                          <div className="small text-muted">{rev.date} • Verified Buyer</div>
                        </div>
                        <div className="d-flex gap-1">
                          {Array.from({ length: rev.rating }).map((_, idx) => (
                            <Star key={idx} size={14} fill="#DDBE83" color="#C29F5B" />
                          ))}
                        </div>
                      </div>
                      <p className="small mb-0 text-muted">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="dg-section dg-bg-cream-soft border-top" style={{ borderColor: 'var(--dg-border)' }}>
        <div className="container">
          <SectionHeading
            align="left"
            eyebrow="Pairs Well With"
            title="You May Also Love"
            className="mb-4"
          />
          <ProductGrid
            products={relatedProducts}
            onQuickView={setQuickProduct}
            colClass="col-12 col-sm-6 col-lg-3"
          />
        </div>
      </section>

      <ProductQuickView product={quickProduct} onClose={() => setQuickProduct(null)} />
    </div>
  );
}
