'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  User,
  ShoppingBag,
  Menu,
  X,
  ChevronRight,
  CalendarSync,
} from 'lucide-react';
import BrandLogo from '@/components/common/BrandLogo';
import SearchBar from '@/components/common/SearchBar';
import { useCart } from '@/context/CartContext';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/subscriptions', label: 'Subscriptions' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const { itemCount, setIsDrawerOpen, hydrated } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      <header className={`dg-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container">
          <div className="dg-header-inner">
            <BrandLogo />

            <nav aria-label="Main navigation" className="d-none d-lg-block">
              <ul className="dg-nav">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`dg-nav-link ${isActive(link.href) ? 'is-active' : ''}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="dg-header-actions">
              <button
                type="button"
                className="dg-btn-icon"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label="Toggle product search"
                aria-expanded={searchOpen}
              >
                {searchOpen ? <X size={20} /> : <Search size={20} />}
              </button>

              <Link
                href="/profile"
                className="dg-btn-icon"
                aria-label="Customer account"
              >
                <User size={20} />
              </Link>

              <button
                type="button"
                className="dg-btn-icon"
                onClick={() => setIsDrawerOpen(true)}
                aria-label={`Open shopping cart with ${hydrated ? itemCount : 0} items`}
              >
                <ShoppingBag size={20} />
                {hydrated && itemCount > 0 && (
                  <span className="dg-cart-badge">{itemCount}</span>
                )}
              </button>

              <button
                type="button"
                className="dg-btn-icon d-lg-none"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              className="dg-search-bar-overlay"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="container" style={{ maxWidth: 680 }}>
                <SearchBar
                  autoFocus
                  navigateOnSubmit
                  onClose={() => setSearchOpen(false)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="dg-drawer-backdrop d-lg-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              className="dg-drawer dg-drawer-left d-lg-none"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              aria-label="Mobile navigation"
            >
              <div className="dg-drawer-header">
                <BrandLogo showTagline={false} />
                <button
                  type="button"
                  className="dg-btn-icon"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close mobile menu"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="dg-drawer-body">
                <div className="mb-3">
                  <SearchBar navigateOnSubmit onClose={() => setMobileOpen(false)} />
                </div>
                <div className="d-flex flex-column gap-1 mb-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`dg-mobile-link ${isActive(link.href) ? 'is-active' : ''}`}
                      onClick={() => setMobileOpen(false)}
                    >
                      <span>{link.label}</span>
                      <ChevronRight size={16} />
                    </Link>
                  ))}
                </div>
                <div className="pt-3 border-top d-flex flex-column gap-1">
                  <p className="small text-muted fw-semibold px-3 mb-1">MY ACCOUNT</p>
                  <Link href="/profile" className="dg-mobile-link" onClick={() => setMobileOpen(false)}>
                    Profile
                    <ChevronRight size={16} />
                  </Link>
                  <Link href="/my-orders" className="dg-mobile-link" onClick={() => setMobileOpen(false)}>
                    My Orders
                    <ChevronRight size={16} />
                  </Link>
                  <Link href="/my-subscriptions" className="dg-mobile-link" onClick={() => setMobileOpen(false)}>
                    My Subscriptions
                    <ChevronRight size={16} />
                  </Link>
                  <Link href="/addresses" className="dg-mobile-link" onClick={() => setMobileOpen(false)}>
                    Saved Addresses
                    <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
              <div className="dg-drawer-footer">
                <Link
                  href="/subscriptions"
                  className="dg-btn dg-btn-primary w-100"
                  onClick={() => setMobileOpen(false)}
                >
                  <CalendarSync size={17} /> Start Daily Milk Plan
                </Link>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
