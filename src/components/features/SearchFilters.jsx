import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const SearchFilters = ({ activeCategory }) => {
  const { categories } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';

  const applyFilters = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const min = formData.get('minPrice');
    const max = formData.get('maxPrice');

    // Copy existing params to preserve query etc
    const newParams = new URLSearchParams(searchParams);
    if (min) newParams.set('minPrice', min); else newParams.delete('minPrice');
    if (max) newParams.set('maxPrice', max); else newParams.delete('maxPrice');

    setSearchParams(newParams);
  };

  return (
    <aside className="filters-sidebar">
      <div className="filter-group">
        <h3 className="filter-title">Categories</h3>
        <ul className="category-filter-list">
          <li>
            <Link to="/search" className={`category-link ${!activeCategory ? 'active' : ''}`}>
              All Categories
            </Link>
          </li>
          {categories.map((cat) => (
            <li key={cat.id}>
              <Link
                to={`/category/${cat.slug}`}
                className={`category-link ${activeCategory === cat.slug ? 'active' : ''}`}
              >
                {cat.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="filter-group">
        <h3 className="filter-title">Price</h3>
        <form onSubmit={applyFilters} className="price-form">
          <div className="price-inputs">
            <input
              type="number"
              name="minPrice"
              placeholder="Min €"
              defaultValue={minPrice}
              className="price-input"
            />
            <span>-</span>
            <input
              type="number"
              name="maxPrice"
              placeholder="Max €"
              defaultValue={maxPrice}
              className="price-input"
            />
          </div>
          <button type="submit" className="btn btn-secondary btn-sm full-width">Apply</button>
        </form>
      </div>

      <style>{`
        .filters-sidebar {
          background: white;
          padding: var(--space-4);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border);
          height: fit-content;
        }

        .filter-group {
          margin-bottom: var(--space-6);
        }

        .filter-group:last-child {
          margin-bottom: 0;
        }

        .filter-title {
          font-size: var(--font-size-md);
          font-weight: 600;
          margin-bottom: var(--space-3);
          color: var(--color-text-main);
        }

        .category-filter-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .category-link {
          display: block;
          padding: 4px 8px;
          border-radius: var(--radius-sm);
          color: var(--color-text-secondary);
          font-size: var(--font-size-sm);
          transition: all 0.2s;
        }

        .category-link:hover {
          background-color: var(--color-surface-hover);
          color: var(--color-primary);
        }

        .category-link.active {
          background-color: #e0f2fe; /* light blue/cyan tint */
          color: #0369a1;
          font-weight: 500;
        }

        .price-inputs {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          margin-bottom: var(--space-3);
        }

        .price-input {
          width: 100%;
          padding: var(--space-2);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          font-size: var(--font-size-sm);
        }

        .btn-sm {
          padding: 4px 12px;
          font-size: var(--font-size-sm);
        }
      `}</style>
    </aside>
  );
};

export default SearchFilters;
