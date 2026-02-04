import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Heart } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const ProductCard = ({ product }) => {
  const { isFavorite, toggleFavorite } = useApp();
  const isFav = isFavorite(product.id);

  return (
    <Link to={`/item/${product.id}`} className="product-card">
      <div className="product-image-wrapper">
        <img src={product.image} alt={product.title} className="product-image" loading="lazy" />
        <button
          className="favorite-btn"
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(product.id);
          }}
          style={{ color: isFav ? 'var(--color-danger)' : 'var(--color-text-secondary)' }}
        >
          <Heart size={18} fill={isFav ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="product-content">
        <h3 className="product-title" title={product.title}>{product.title}</h3>
        <div className="product-price">{product.price} {product.currency}</div>

        <div className="product-meta">
          <div className="meta-item">
            <MapPin size={14} className="meta-icon" />
            <span>{product.location}</span>
          </div>
          <div className="meta-item">
            <Clock size={14} className="meta-icon" />
            <span>{product.date}</span>
          </div>
        </div>
      </div>

      <style>{`
        .product-card {
           display: flex;
           flex-direction: column;
           background: var(--color-surface);
           border-radius: var(--radius-lg);
           overflow: hidden;
           border: 1px solid var(--color-border);
           transition: all 0.2s;
           height: 100%;
        }

        .product-card:hover {
          box-shadow: var(--shadow-md);
          transform: translateY(-2px);
          border-color: var(--color-primary);
        }

        .product-image-wrapper {
          position: relative;
          padding-top: 66%; /* 3:2 aspect ratio */
          background-color: #f0f0f0;
          overflow: hidden;
        }

        .product-image {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s;
        }

        .product-card:hover .product-image {
          transform: scale(1.05);
        }

        .favorite-btn {
          position: absolute;
          top: var(--space-2);
          right: var(--space-2);
          width: 32px;
          height: 32px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-text-secondary);
          box-shadow: var(--shadow-sm);
          z-index: 2;
        }

        .favorite-btn:hover {
          color: var(--color-danger);
          background: white;
        }

        .product-content {
          padding: var(--space-4);
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .product-title {
          font-size: var(--font-size-md);
          font-weight: 500;
          color: var(--color-text-main);
          margin-bottom: var(--space-2);
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .product-price {
          font-size: var(--font-size-lg);
          font-weight: 700;
          color: var(--color-primary);
          margin-bottom: var(--space-3);
        }

        .product-meta {
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: var(--space-1);
          color: var(--color-text-secondary);
          font-size: var(--font-size-xs);
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .meta-icon {
          color: var(--color-text-muted);
        }

      `}</style>
    </Link>
  );
};

export default ProductCard;
