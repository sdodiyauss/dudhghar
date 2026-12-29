'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, RotateCcw, SearchX } from 'lucide-react';
import { products, productTypes } from '@/data/products';
import { categories } from '@/data/categories';
import SearchBar from '@/components/common/SearchBar';
import ProductGrid from '@/components/shop/ProductGrid';
import ProductQuickView from '@/components/shop/ProductQuickView';
import EmptyState from '@/components/common/EmptyState';

export default function ShopClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedType, setSelectedType] = useState('All Types');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortBy, setSortBy] = useState('featured');
  const [quickProduct, setQuickProduct] = useState(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    const paramSearch = searchParams.get('search');
    if (paramCat) setSelectedCategory(paramCat);
    if (paramSearch !== null) setSearchQuery(paramSearch);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (selectedType !== 'All Types' && p.productType !== selectedType) return false;
      if (inStockOnly && !p.inStock) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.categoryLabel.toLowerCase().includes(q) &&
        !p.shortDescription.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    else sorted.sort((a, b) => Number(b.featured) - Number(a.featured));

    return sorted;
  }, [selectedCategory, selectedType, inStockOnly, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedType('All Types');
    setInStockOnly(false);
    setSearchQuery('');
    setSortBy('featured');
  };

  const categoryCounts = useMemo(() => {
    const counts = { all: products.length };
    products.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <section className="dg-section dg-bg-cream">
      <div className="container">
        {/* Top Controls */}
        <div className="row g-3 align-items-center mb-4">
          <div className="col-lg-6">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search fresh milk, curd, paneer, ghee..."
            />
          </div>
          <div className="col-lg-6 d-flex align-items-center justify-content-lg-end gap-2 flex-wrap">
            <button
              type="button"
              className="dg-btn dg-btn-outline dg-btn-sm d-lg-none"
              onClick={() => setMobileFiltersOpen((v) => !v)}
            >
              <SlidersHorizontal size={15} /> Filters
            </button>
            <span className="small text-muted me-auto me-lg-2">
              Showing <strong>{filteredProducts.length}</strong> products
            </span>
            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="dg-select rounded-pill py-2"
              style={{ width: 'auto', minWidth: 190 }}
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        <div className="row g-4">
          {/* Sidebar Filters */}
          <aside className={`col-lg-3 ${mobileFiltersOpen ? 'd-block' : 'd-none d-lg-block'}`}>
            <div className="dg-filter-card">
              <div className="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom">
                <span className="fw-semibold d-inline-flex align-items-center gap-2" style={{ color: 'var(--dg-primary)' }}>
                  <SlidersHorizontal size={16} /> Filter Dairy
                </span>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="btn btn-sm p-0 border-0 small fw-semibold d-inline-flex align-items-center gap-1"
                  style={{ color: 'var(--dg-secondary)' }}
                >
                  <RotateCcw size={13} /> Reset
                </button>
              </div>

              <div className="mb-4">
                <h2 className="h6 mb-2">Categories</h2>
                <div className="d-flex flex-column gap-1">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        setMobileFiltersOpen(false);
                      }}
                      className={`dg-filter-pill ${selectedCategory === cat.id ? 'is-active' : ''}`}
                    >
                      <span>{cat.name}</span>
                      <span className="small opacity-75">{categoryCounts[cat.id] || 0}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <h2 className="h6 mb-2">Product Type</h2>
                <div className="d-flex flex-wrap gap-2">
                  {productTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedType(type)}
                      className={`dg-size-pill py-1 px-3 small ${
                        selectedType === type ? 'is-active' : ''
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="h6 mb-2">Availability</h2>
                <label className="d-flex align-items-center gap-2 small cursor-pointer user-select-none">
                  <input
                    type="checkbox"
                    className="form-check-input mt-0"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                  />
                  <span>In Stock Only</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="col-lg-9">
            {filteredProducts.length === 0 ? (
              <EmptyState
                icon={SearchX}
                title="No dairy products matched"
                description="Try clearing a filter or searching for milk, curd, paneer, or ghee."
                actionLabel="Reset All Filters"
                onAction={resetFilters}
              />
            ) : (
              <ProductGrid
                products={filteredProducts}
                onQuickView={setQuickProduct}
                colClass="col-12 col-sm-6 col-xl-4"
              />
            )}
          </div>
        </div>
      </div>

      <ProductQuickView product={quickProduct} onClose={() => setQuickProduct(null)} />
    </section>
  );
}
