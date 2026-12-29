import Link from 'next/link';

export default function BrandLogo({ variant = 'dark', showTagline = true }) {
  const isLight = variant === 'light';
  return (
    <Link href="/" className={`dg-logo ${isLight ? 'dg-logo-light' : ''}`} aria-label="DudhGhar Home">
      <span className="dg-logo-mark" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
          <path
            d="M16 3.5C16 3.5 7 14.2 7 20.6C7 25.5 11 29.5 16 29.5C21 29.5 25 25.5 25 20.6C25 14.2 16 3.5 16 3.5Z"
            fill={isLight ? '#234B35' : '#F7F2E6'}
          />
          <path
            d="M11.8 21C11.8 23.4 13.7 25.3 16 25.3"
            stroke="#DDBE83"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="24" cy="8" r="2.6" fill="#DDBE83" />
        </svg>
      </span>
      <span className="dg-logo-text-wrap">
        <span className="dg-logo-name">DudhGhar</span>
        {showTagline && <span className="dg-logo-tagline">Pure Farm Dairy</span>}
      </span>
    </Link>
  );
}
