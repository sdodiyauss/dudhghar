import LoadingSpinner from '@/components/common/LoadingSpinner';

export default function Loading() {
  return (
    <section className="dg-section dg-bg-cream">
      <div className="container">
        <LoadingSpinner label="Preparing fresh dairy goodness..." />
      </div>
    </section>
  );
}
