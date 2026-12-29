import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Providers from '@/components/layout/Providers';

const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'DudhGhar – Freshness Delivered to Your Doorstep',
    template: '%s | DudhGhar',
  },
  description:
    'Order pure farm-fresh cow milk, buffalo milk, organic A2 milk, curd, paneer, butter, and Bilona desi ghee delivered chilled in glass bottles every morning.',
  icons: {
    icon: '/icon.svg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${plusJakarta.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
