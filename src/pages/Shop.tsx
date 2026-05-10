import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import type { Category } from '../data/products';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'new';

const categories: { value: Category | 'all'; label: string }[] = [
  { value: 'all', label: 'All Products' },
  { value: 'women', label: "Women's Ethnic" },
  { value: 'men', label: "Men's Wear" },
  { value: 'festive', label: 'Festive Edit' },
];

const womenSubs = ['Kurta Sets', 'Anarkali', 'Co-ord Sets', 'Suits', 'Palazzo Sets'];
const menSubs = ['Shirts', 'Kurtas', 'Waistcoats', 'Co-ords'];
const festiveSubs = ['Festive Sets', 'Wedding', 'Suits'];

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const categoryParam = (params.get('category') || 'all') as Category | 'all';
  const sortParam = (params.get('sort') || 'featured') as SortKey;
  const subParam = params.get('sub') || '';

  const setParam = (key: string, value: string) => {
    const p = new URLSearchParams(params);
    if (value === 'all' || value === 'featured' || value === '') p.delete(key);
    else p.set(key, value);
    if (key === 'category') p.delete('sub');
    setParams(p);
  };

  const subcats = categoryParam === 'women' ? womenSubs : categoryParam === 'men' ? menSubs : categoryParam === 'festive' ? festiveSubs : [];

  const filtered = useMemo(() => {
    let list = [...products];
    if (categoryParam !== 'all') list = list.filter(p => p.category === categoryParam);
    if (subParam) list = list.filter(p => p.subcategory === subParam);
    if (sortParam === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortParam === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sortParam === 'new') list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    return list;
  }, [categoryParam, sortParam, subParam]);

  return (
    <div className="shop-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <div className="container">
          <Link to="/">Home</Link> <span>›</span> <span>Shop</span>
          {categoryParam !== 'all' && <><span>›</span> <span style={{textTransform:'capitalize'}}>{categoryParam}</span></>}
        </div>
      </div>

      <div className="container shop-layout">
        {/* Sidebar */}
        <aside className={`shop-sidebar${sidebarOpen ? ' shop-sidebar--open' : ''}`} id="shop-sidebar">
          <div className="shop-sidebar__header">
            <h2 className="shop-sidebar__title">Filter</h2>
            <button className="shop-sidebar__close" onClick={() => setSidebarOpen(false)}>✕</button>
          </div>

          <div className="shop-sidebar__section">
            <h3 className="shop-sidebar__section-title">Category</h3>
            {categories.map(cat => (
              <button
                key={cat.value}
                className={`shop-filter-btn${categoryParam === cat.value ? ' shop-filter-btn--active' : ''}`}
                onClick={() => setParam('category', cat.value)}
                id={`filter-cat-${cat.value}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {subcats.length > 0 && (
            <div className="shop-sidebar__section">
              <h3 className="shop-sidebar__section-title">Style</h3>
              {subcats.map(sub => (
                <button
                  key={sub}
                  className={`shop-filter-btn${subParam === sub ? ' shop-filter-btn--active' : ''}`}
                  onClick={() => setParam('sub', subParam === sub ? '' : sub)}
                  id={`filter-sub-${sub.replace(/\s/g, '-').toLowerCase()}`}
                >
                  {sub}
                </button>
              ))}
            </div>
          )}
        </aside>

        {/* Main content */}
        <div className="shop-main">
          <div className="shop-toolbar">
            <button className="shop-mobile-filter-btn" onClick={() => setSidebarOpen(true)} id="shop-filter-toggle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="10" y1="18" x2="14" y2="18"/>
              </svg>
              Filter
            </button>
            <p className="shop-count">{filtered.length} products</p>
            <select
              className="shop-sort"
              value={sortParam}
              onChange={e => setParam('sort', e.target.value)}
              id="shop-sort-select"
            >
              <option value="featured">Featured</option>
              <option value="new">New First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="shop-empty">
              <p>No products found. <button onClick={() => setParams({})} style={{textDecoration:'underline',cursor:'pointer'}}>Clear filters</button></p>
            </div>
          ) : (
            <div className="product-grid">
              {filtered.map(p => <ProductCard key={p.slug} product={p} />)}
            </div>
          )}
        </div>
      </div>

      {sidebarOpen && <div className="mobile-drawer__overlay" onClick={() => setSidebarOpen(false)} />}
    </div>
  );
}
