'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search milk, paneer, ghee, curd...',
  autoFocus = false,
  navigateOnSubmit = false,
  onClose,
}) {
  const router = useRouter();
  const [internalQuery, setInternalQuery] = useState('');

  const controlled = value !== undefined && onChange !== undefined;
  const query = controlled ? value : internalQuery;

  const handleInput = (e) => {
    if (controlled) {
      onChange(e.target.value);
    } else {
      setInternalQuery(e.target.value);
    }
  };

  const handleClear = () => {
    if (controlled) {
      onChange('');
    } else {
      setInternalQuery('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(query.trim());
    }
    if (navigateOnSubmit) {
      const encoded = encodeURIComponent(query.trim());
      router.push(encoded ? `/shop?search=${encoded}` : '/shop');
      if (onClose) onClose();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="position-relative w-100" role="search">
      <Search
        size={18}
        className="position-absolute top-50 translate-middle-y text-muted"
        style={{ left: 16, pointerEvents: 'none' }}
        aria-hidden="true"
      />
      <input
        type="search"
        value={query}
        onChange={handleInput}
        placeholder={placeholder}
        autoFocus={autoFocus}
        aria-label={placeholder}
        className="dg-input rounded-pill"
        style={{ paddingLeft: 44, paddingRight: query ? 76 : 44 }}
      />
      {query && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="btn btn-sm position-absolute top-50 translate-middle-y border-0 text-muted"
          style={{ right: navigateOnSubmit ? 40 : 10, padding: 4 }}
        >
          <X size={16} />
        </button>
      )}
      {navigateOnSubmit && (
        <button
          type="submit"
          aria-label="Submit search"
          className="dg-btn dg-btn-primary dg-btn-sm position-absolute top-50 translate-middle-y"
          style={{ right: 5, padding: '0.42rem 0.9rem' }}
        >
          Go
        </button>
      )}
    </form>
  );
}
