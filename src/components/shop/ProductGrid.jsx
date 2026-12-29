'use client';

import ProductCard from './ProductCard';

export default function ProductGrid({ products = [], onQuickView, colClass = 'col-12 col-sm-6 col-lg-4' }) {
  return (
    <div className="row g-4">
      {products.map((product) => (
        <div key={product.id} className={colClass}>
          <ProductCard product={product} onQuickView={onQuickView} />
        </div>
      ))}
    </div>
  );
}
