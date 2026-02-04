import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const CategoryList = ({ categories }) => {
    return (
        <section className="categories-section">
            <div className="flex items-center justify-between mb-4">
                <h2 className="section-title">Browse Categories</h2>
                <Link to="/categories" className="view-all">View all <ChevronRight size={16} /></Link>
            </div>

            <div className="categories-grid">
                {categories.map((category) => {
                    const Icon = category.icon;
                    return (
                        <Link to={`/category/${category.slug}`} key={category.id} className="category-card">
                            <div className="category-icon-wrapper" style={{ backgroundColor: `${category.color}20`, color: category.color }}>
                                <Icon size={24} />
                            </div>
                            <span className="category-name">{category.name}</span>
                        </Link>
                    );
                })}
            </div>

            <style>{`
        .categories-section {
          margin: var(--space-8) 0;
        }

        .section-title {
          font-size: var(--font-size-xl);
          font-weight: 700;
          color: var(--color-text-main);
        }

        .view-all {
          display: flex;
          align-items: center;
          gap: 4px;
          color: var(--color-primary);
          font-weight: 500;
          font-size: var(--font-size-sm);
        }

        .view-all:hover {
          text-decoration: underline;
        }

        .categories-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-4);
        }

        @media (min-width: 640px) {
           .categories-grid {
             grid-template-columns: repeat(4, 1fr);
           }
        }

        @media (min-width: 1024px) {
           .categories-grid {
             grid-template-columns: repeat(8, 1fr);
           }
        }

        .category-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-4);
          background: var(--color-surface);
          border-radius: var(--radius-lg);
          border: 1px solid transparent;
          transition: all 0.2s;
          text-align: center;
        }

        .category-card:hover {
          border-color: var(--color-border);
          box-shadow: var(--shadow-sm);
          transform: translateY(-2px);
        }

        .category-icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .category-name {
          font-size: var(--font-size-sm);
          font-weight: 500;
          color: var(--color-text-main);
        }
      `}</style>
        </section>
    );
};

export default CategoryList;
