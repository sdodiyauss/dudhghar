'use client';

import { AppProvider } from '@/context/AppContext';
import { CartProvider } from '@/context/CartContext';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import ToastContainer from '@/components/common/ToastContainer';

export default function Providers({ children }) {
  return (
    <AppProvider>
      <CartProvider>
        <div className="d-flex flex-column min-vh-100">
          <AnnouncementBar />
          <Header />
          <main className="flex-grow-1">{children}</main>
          <Footer />
        </div>
        <CartDrawer />
        <ToastContainer />
      </CartProvider>
    </AppProvider>
  );
}
