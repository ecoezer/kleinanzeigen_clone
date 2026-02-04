import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MapPin, Clock, Share2, Heart, MessageCircle, User } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const { products, toggleFavorite, isFavorite } = useApp();
  const product = products.find(p => p.id === id);
  const isFav = product ? isFavorite(product.id) : false;

  if (!product) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h2>Item not found</h2>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <div className="container">

        <div className="breadcrumb">
          <Link to="/">Home</Link> / <Link to={`/category/${product.category}`}>{product.category}</Link> / <span>{product.title}</span>
        </div>

        <div className="detail-grid">
          {/* Left Column: Images & Description */}
          <div className="main-column">
            <div className="image-gallery">
              <img src={product.image} alt={product.title} className="main-image" />
            </div>

            <div className="description-card">
              <h2 className="card-title">Description</h2>
              <div className="description-text">
                <p>{product.description}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Info & Seller */}
          <div className="sidebar-column">

            <div className="info-card">
              <h1 className="detail-title">{product.title}</h1>
              <div className="detail-price">{product.price} {product.currency}</div>

              <div className="detail-meta">
                <div className="meta-row">
                  <MapPin size={18} className="meta-icon" />
                  <span>{product.location}</span>
                </div>
                <div className="meta-row">
                  <Clock size={18} className="meta-icon" />
                  <span>{product.date}</span>
                </div>
              </div>

              <div className="action-buttons">
                <button className="btn btn-primary full-width">
                  <MessageCircle size={18} />
                  Send Message
                </button>
                <button
                  className={`btn full-width ${isFav ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => toggleFavorite(product.id)}
                >
                  <Heart size={18} fill={isFav ? "currentColor" : "none"} />
                  {isFav ? 'Saved' : 'Save'}
                </button>
                <button className="btn btn-ghost full-width">
                  <Share2 size={18} />
                  Share
                </button>
              </div>
            </div>

            <div className="seller-card">
              <div className="seller-header">
                <div className="seller-avatar">
                  <User size={24} />
                </div>
                <div className="seller-info">
                  <div className="seller-name">{product.seller}</div>
                  <div className="seller-badges">
                    <span className="badge">Top Satisfaction</span>
                    <span className="badge">Friendly</span>
                  </div>
                </div>
              </div>
              <div className="seller-stats">
                <div className="stat">
                  <strong>Active since</strong>
                  <span>2019</span>
                </div>
                <div className="stat">
                  <strong>Response time</strong>
                  <span>~ 1 hour</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

      <style>{`
        .product-detail-page {
          padding: var(--space-4) 0 var(--space-16);
        }

        .breadcrumb {
          margin-bottom: var(--space-4);
          color: var(--color-text-secondary);
          font-size: var(--font-size-sm);
        }

        .breadcrumb a:hover {
          text-decoration: underline;
          color: var(--color-primary);
        }

        .detail-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-6);
        }

        @media (min-width: 768px) {
          .detail-grid {
            grid-template-columns: 2fr 1fr;
          }
        }

        .image-gallery {
          background: white;
          border-radius: var(--radius-lg);
          overflow: hidden;
          border: 1px solid var(--color-border);
          margin-bottom: var(--space-6);
        }

        .main-image {
          width: 100%;
          height: auto;
          max-height: 500px;
          object-fit: contain;
          background-color: #f9f9f9;
        }

        .description-card, .info-card, .seller-card {
           background: white;
           border-radius: var(--radius-lg);
           border: 1px solid var(--color-border);
           padding: var(--space-6);
           margin-bottom: var(--space-6);
        }

        .card-title {
          font-size: var(--font-size-xl);
          border-bottom: 1px solid var(--color-border);
          padding-bottom: var(--space-4);
          margin-bottom: var(--space-4);
        }

        .detail-title {
          font-size: var(--font-size-xl);
          font-weight: 700;
          margin-bottom: var(--space-2);
          line-height: 1.3;
        }

        .detail-price {
          font-size: var(--font-size-2xl);
          font-weight: 800;
          color: var(--color-primary);
          margin-bottom: var(--space-6);
        }

        .detail-meta {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
          margin-bottom: var(--space-6);
          color: var(--color-text-secondary);
        }

        .meta-row {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        .action-buttons {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .full-width {
          width: 100%;
        }

        .seller-header {
           display: flex;
           align-items: center;
           gap: var(--space-4);
           margin-bottom: var(--space-6);
        }

        .seller-avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: var(--color-bg);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-text-secondary);
        }

        .seller-name {
          font-weight: 600;
          font-size: var(--font-size-lg);
        }
        
        .seller-badges {
          display: flex;
          gap: var(--space-2);
          margin-top: 4px;
        }

        .badge {
          font-size: 0.7rem;
          background: #e0f2fe;
          color: #0369a1;
          padding: 2px 6px;
          border-radius: 4px;
          font-weight: 600;
        }

        .seller-stats {
           display: flex;
           justify-content: space-between;
           font-size: var(--font-size-sm);
           color: var(--color-text-secondary);
           border-top: 1px solid var(--color-border);
           padding-top: var(--space-4);
        }

        .stat {
          display: flex;
          flex-direction: column;
        }
      `}</style>
    </div>
  );
};

export default ProductDetail;
