import Link from 'next/link';
import { Milk, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="dg-section dg-bg-cream">
      <div className="container">
        <div className="dg-card text-center py-5 px-4 mx-auto" style={{ maxWidth: 520 }}>
          <div className="dg-icon-circle mx-auto mb-3" style={{ width: 70, height: 70, borderRadius: 22 }}>
            <Milk size={32} />
          </div>
          <span className="dg-badge dg-badge-gold mb-2">404 • Page Not Found</span>
          <h1 className="h2 mb-2">Oops, Spilled Milk!</h1>
          <p className="text-muted mb-4">
            We couldn’t find the page you were looking for. Let’s take you back to fresh morning dairy.
          </p>
          <div className="d-flex justify-content-center gap-2 flex-wrap">
            <Link href="/" className="dg-btn dg-btn-primary">
              <ArrowLeft size={16} /> Back to Home
            </Link>
            <Link href="/shop" className="dg-btn dg-btn-outline">
              Visit Shop
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
