'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { featuredProducts } from '@/data/products';
import SectionHeading from '@/components/common/SectionHeading';
import ProductGrid from '@/components/shop/ProductGrid';
import ProductQuickView from '@/components/shop/ProductQuickView';
import MotionReveal from '@/components/common/MotionReveal';

export default function FeaturedProducts() {
  const [quickProduct, setQuickProduct] = useState(null);

  return (
    <section className="dg-section dg-bg-cream">
      <div className="container">
        <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-5">
          <SectionHeading
            align="left"
            eyebrow="Morning Favourites"
            title="Fresh From Our Farms"
            subtitle="Pure, unhurried milk varieties bottled fresh every dawn—choose your family's favourite."
          />
          <Link href="/shop" className="dg-btn dg-btn-outline flex-shrink-0">
            View All Products <ArrowRight size={16} />
          </Link>
        </div>

        <MotionReveal>
          <ProductGrid
            products={featuredProducts}
            onQuickView={setQuickProduct}
            colClass="col-12 col-sm-6 col-lg-4"
          />
        </MotionReveal>
      </div>

      <ProductQuickView product={quickProduct} onClose={() => setQuickProduct(null)} />
    </section>
  );
}
