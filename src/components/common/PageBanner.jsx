import Breadcrumbs from './Breadcrumbs';

export default function PageBanner({ eyebrow, title, description, breadcrumbs = [] }) {
  return (
    <section className="dg-page-banner">
      <div className="container position-relative" style={{ zIndex: 1 }}>
        {breadcrumbs.length > 0 && (
          <div className="mb-3">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        )}
        {eyebrow && (
          <span className="dg-eyebrow">
            <span className="dg-eyebrow-dot" />
            {eyebrow}
          </span>
        )}
        <h1 className="dg-section-title mb-2">{title}</h1>
        {description && <p className="dg-section-subtitle mb-0">{description}</p>}
      </div>
    </section>
  );
}
