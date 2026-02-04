import React from 'react';
import { useApp } from '../context/AppContext';
import CategoryList from '../components/features/CategoryList';
import ProductCard from '../components/features/ProductCard';

const Home = () => {
  const { products, categories } = useApp();

  // Get latest 8 products
  const freshProducts = products.slice(0, 8);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Find everything you need.<br />Right in your neighborhood.</h1>
            <p>Sustainable. Affordable. Local.</p>
          </div>
        </div>
      </section>

      <div className="container">

        {/* Categories */}
        <CategoryList categories={categories} />

        {/* Fresh Ads */}
        <section className="listings-section">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title">Fresh Ads</h2>
            <button className="btn btn-ghost">View all</button>
          </div>

          <div className="products-grid">
            {freshProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

      </div>

      <style>{`
        .hero {
          background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-hover) 100%);
          color: white;
          padding: var(--space-12) 0;
          margin-bottom: var(--space-8);
        }

        .hero-content h1 {
          font-size: var(--font-size-3xl);
          font-weight: 800;
          margin-bottom: var(--space-4);
          line-height: 1.2;
        }

        .hero-content p {
          font-size: var(--font-size-lg);
          opacity: 0.9;
        }

        .listings-section {
          margin-bottom: var(--space-16);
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
        
        @media (min-width: 768px) {
           .products-grid {
             grid-template-columns: repeat(3, 1fr);
           }
        }

        @media (min-width: 1024px) {
           .products-grid {
             grid-template-columns: repeat(4, 1fr);
           }
        }
      `}</style>
    </div>
  );
};

export default Home;
