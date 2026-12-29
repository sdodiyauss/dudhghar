import { Suspense } from 'react';
import PageBanner from '@/components/common/PageBanner';
import ShopClient from '@/components/shop/ShopClient';
import LoadingSpinner from '@/components/common/LoadingSpinner';

export const metadata = {
  title: 'Shop Fresh Milk & Dairy',
  description:
    'Browse farm-fresh cow milk, buffalo milk, organic A2 milk, curd, paneer, butter, Bilona ghee, and spiced buttermilk delivered daily.',
};

export default function ShopPage() {
  return (
    <>
      <PageBanner
        eyebrow="Farm Store"
        title="Shop Pure Milk & Dairy"
        description="Hand-bottled before sunrise from pasture-raised herds. Zero preservatives, chilled at 4°C, delivered to your doorstep."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Shop' }]}
      />
      <Suspense fallback={<LoadingSpinner label="Loading fresh dairy catalog..." />}>
        <ShopClient />
      </Suspense>
    </>
  );
}
