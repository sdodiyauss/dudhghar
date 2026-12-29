export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  className = '',
}) {
  const alignClass =
    align === 'center'
      ? 'text-center mx-auto'
      : align === 'right'
      ? 'text-end ms-auto'
      : 'text-start';

  return (
    <div className={`${alignClass} ${className}`} style={{ maxWidth: align === 'center' ? 680 : undefined }}>
      {eyebrow && (
        <span className={`dg-eyebrow ${light ? 'dg-eyebrow-light' : ''}`}>
          <span className="dg-eyebrow-dot" />
          {eyebrow}
        </span>
      )}
      <h2 className={`dg-section-title ${light ? 'text-white' : ''}`}>{title}</h2>
      {subtitle && (
        <p
          className={`dg-section-subtitle ${align === 'center' ? 'mx-auto' : ''} ${
            light ? 'opacity-75 text-white' : ''
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
