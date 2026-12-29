'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { User, Package, CalendarSync, MapPin, LogOut, LogIn } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import PageBanner from '@/components/common/PageBanner';

const menuItems = [
  { href: '/profile', label: 'My Profile', icon: User },
  { href: '/my-orders', label: 'My Orders', icon: Package },
  { href: '/my-subscriptions', label: 'My Subscriptions', icon: CalendarSync },
  { href: '/addresses', label: 'Saved Addresses', icon: MapPin },
];

export default function AccountShell({ title, description, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoggedIn, logout } = useApp();

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  return (
    <>
      <PageBanner
        eyebrow="Customer Dashboard"
        title={title}
        description={description}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: title }]}
      />
      <section className="dg-section dg-bg-cream">
        <div className="container">
          <div className="row g-4 align-items-start">
            <aside className="col-lg-3">
              <div className="dg-account-nav">
                <div className="d-flex align-items-center gap-3 p-2 pb-3 mb-3 border-bottom">
                  <div className="dg-avatar">{user?.avatarInitials || 'DG'}</div>
                  <div className="min-w-0">
                    <div className="fw-semibold text-truncate" style={{ color: 'var(--dg-primary)' }}>
                      {isLoggedIn ? user?.name : 'Guest User'}
                    </div>
                    <div className="small text-muted text-truncate">
                      {isLoggedIn ? `Since ${user?.memberSince}` : 'Demo Mode'}
                    </div>
                  </div>
                </div>

                <nav className="d-flex flex-column gap-1" aria-label="Account navigation">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`dg-account-link ${active ? 'is-active' : ''}`}
                      >
                        <Icon size={17} />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}

                  <hr className="dg-divider my-2" />

                  {isLoggedIn ? (
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="dg-account-link border-0 bg-transparent text-danger w-100 text-start"
                    >
                      <LogOut size={17} />
                      <span>Sign Out</span>
                    </button>
                  ) : (
                    <Link href="/login" className="dg-account-link">
                      <LogIn size={17} />
                      <span>Sign In</span>
                    </Link>
                  )}
                </nav>
              </div>
            </aside>

            <div className="col-lg-9">{children}</div>
          </div>
        </div>
      </section>
    </>
  );
}
