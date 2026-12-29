import Link from 'next/link';

export default function CategoryCard({ item }) {
  return (
    <Link href={item.href} className="dg-category-card">
      <div className="dg-category-img">
        <img src={item.image} alt={item.title} loading="lazy" />
      </div>
      <h3 className="h6 mb-1" style={{ fontFamily: 'var(--dg-font-display)', color: 'var(--dg-primary)' }}>
        {item.title}
      </h3>
      <p className="small text-muted mb-0">{item.subtitle}</p>
    </Link>
  );
}
