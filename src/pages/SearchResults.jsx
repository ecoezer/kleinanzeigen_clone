import React, { useMemo } from 'react';
import { useSearchParams, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/features/ProductCard';
import SearchFilters from '../components/features/SearchFilters';

const SearchResults = () => {
    const [searchParams] = useSearchParams();
    const { categorySlug } = useParams();
    const { products, categories } = useApp();

    const query = searchParams.get('q') || '';
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            // 1. Text Search
            if (query) {
                const lowerQuery = query.toLowerCase();
                const matchesTitle = product.title.toLowerCase().includes(lowerQuery);
                const matchesDesc = product.description.toLowerCase().includes(lowerQuery);
                if (!matchesTitle && !matchesDesc) return false;
            }

            // 2. Category Filter
            if (categorySlug) {
                const category = categories.find(c => c.slug === categorySlug);
                if (product.category !== categorySlug) return false;
            }

            // 3. Price Filter
            if (minPrice && product.price < Number(minPrice)) return false;
            if (maxPrice && product.price > Number(maxPrice)) return false;

            return true;
        });
    }, [query, categorySlug, minPrice, maxPrice, products, categories]);

    const activeCategoryName = categorySlug
        ? categories.find(c => c.slug === categorySlug)?.name
        : 'All Categories';

    return (
        <div className="container search-page">
            <div className="search-layout">
                <aside className="search-sidebar">
                    <SearchFilters activeCategory={categorySlug} />
                </aside>

                <main className="search-results">
                    <div className="results-header">
                        <h1>{query ? `Results for "${query}"` : activeCategoryName}</h1>
                        <p className="results-count">{filteredProducts.length} results found</p>
                    </div>

                    {filteredProducts.length > 0 ? (
                        <div className="products-grid">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="no-results">
                            <h3>No items found</h3>
                            <p>Try adjusting your search or filters.</p>
                        </div>
                    )}
                </main>
            </div>

            <style>{`
        .search-page {
          padding-top: var(--space-8);
          padding-bottom: var(--space-16);
        }

        .search-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-8);
        }

        @media (min-width: 768px) {
           .search-layout {
             grid-template-columns: 280px 1fr;
           }
        }

        .results-header {
           margin-bottom: var(--space-6);
           padding-bottom: var(--space-4);
           border-bottom: 1px solid var(--color-border);
        }

        .results-header h1 {
           font-size: var(--font-size-2xl);
           font-weight: 700;
           margin-bottom: var(--space-2);
        }

        .results-count {
           color: var(--color-text-secondary);
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: var(--space-4);
        }

        @media (min-width: 640px) {
           .products-grid {
             grid-template-columns: repeat(2, 1fr);
           }
        }

        @media (min-width: 1024px) {
           .products-grid {
             grid-template-columns: repeat(3, 1fr);
           }
        }

        .no-results {
           text-align: center;
           padding: var(--space-16) 0;
           color: var(--color-text-secondary);
        }
      `}</style>
        </div>
    );
};

export default SearchResults;
