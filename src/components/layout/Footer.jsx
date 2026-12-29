import Link from 'next/link';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Youtube, Clock } from 'lucide-react';
import BrandLogo from '@/components/common/BrandLogo';

export default function Footer() {
  return (
    <footer className="dg-footer">
      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="row g-5">
          <div className="col-lg-4 col-md-6">
            <div className="mb-3">
              <BrandLogo variant="light" />
            </div>
            <p className="small mb-4" style={{ color: 'rgba(247,242,230,0.78)', maxWidth: 320 }}>
              Freshness Delivered to Your Doorstep. DudhGhar partners with ethical local farms to bring pure, chilled, glass-bottled milk and handcrafted dairy straight to your kitchen every morning.
            </p>
            <div className="d-flex gap-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="dg-social-btn" aria-label="Instagram">
                <Instagram size={17} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="dg-social-btn" aria-label="Facebook">
                <Facebook size={17} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="dg-social-btn" aria-label="Twitter">
                <Twitter size={17} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="dg-social-btn" aria-label="YouTube">
                <Youtube size={17} />
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6 col-6">
            <h3 className="dg-footer-heading">Quick Links</h3>
            <ul className="dg-footer-list">
              <li><Link href="/" className="dg-footer-link">Home</Link></li>
              <li><Link href="/shop" className="dg-footer-link">Shop Dairy</Link></li>
              <li><Link href="/subscriptions" className="dg-footer-link">Subscriptions</Link></li>
              <li><Link href="/about" className="dg-footer-link">About Us</Link></li>
              <li><Link href="/contact" className="dg-footer-link">Contact Us</Link></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6 col-6">
            <h3 className="dg-footer-heading">Categories</h3>
            <ul className="dg-footer-list">
              <li><Link href="/shop?category=cow-milk" className="dg-footer-link">Cow & A2 Milk</Link></li>
              <li><Link href="/shop?category=buffalo-milk" className="dg-footer-link">Buffalo Milk</Link></li>
              <li><Link href="/shop?category=organic-milk" className="dg-footer-link">Organic Milk</Link></li>
              <li><Link href="/shop?category=curd-yogurt" className="dg-footer-link">Curd & Yogurt</Link></li>
              <li><Link href="/shop?category=paneer" className="dg-footer-link">Fresh Paneer</Link></li>
              <li><Link href="/shop?category=butter-ghee" className="dg-footer-link">Butter & Ghee</Link></li>
            </ul>
          </div>

          <div className="col-lg-4 col-md-6">
            <h3 className="dg-footer-heading">Get in Touch</h3>
            <ul className="dg-footer-list">
              <li className="d-flex align-items-start gap-2 small">
                <MapPin size={16} className="mt-1 flex-shrink-0" style={{ color: 'var(--dg-gold)' }} />
                <span>24 Green Meadow Estate, 100 Feet Road, Indiranagar, Bengaluru – 560038</span>
              </li>
              <li className="d-flex align-items-center gap-2 small">
                <Phone size={16} className="flex-shrink-0" style={{ color: 'var(--dg-gold)' }} />
                <a href="tel:+918041239800" className="dg-footer-link">+91 80 4123 9800</a>
              </li>
              <li className="d-flex align-items-center gap-2 small">
                <Mail size={16} className="flex-shrink-0" style={{ color: 'var(--dg-gold)' }} />
                <a href="mailto:hello@dudhghar.in" className="dg-footer-link">hello@dudhghar.in</a>
              </li>
              <li className="d-flex align-items-center gap-2 small">
                <Clock size={16} className="flex-shrink-0" style={{ color: 'var(--dg-gold)' }} />
                <span>Deliveries: 5:00 AM – 9:30 AM & 5:30 PM – 7:30 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="dg-footer-bottom d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
          <p className="mb-0">
            © {new Date().getFullYear()} DudhGhar Dairy Farms Pvt. Ltd. All rights reserved.
          </p>
          <div className="d-flex flex-wrap gap-3 gap-md-4 justify-content-center">
            <Link href="/about" className="dg-footer-link">Quality Policy</Link>
            <Link href="/contact" className="dg-footer-link">Privacy Policy</Link>
            <Link href="/contact" className="dg-footer-link">Terms of Service</Link>
            <Link href="/subscriptions" className="dg-footer-link">Delivery Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
