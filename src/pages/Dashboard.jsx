import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/features/ProductCard';
import { Package, Heart, Trash2, Edit } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { products, favorites, isFavorite } = useApp();
    const [activeTab, setActiveTab] = useState('ads');

    // Filter products posted by "You" (mock logic)
    const myAds = products.filter(p => p.seller === 'You');

    // Get favorite products
    const favoriteProducts = products.filter(p => isFavorite(p.id));

    return (
        <div className="container dashboard-page">
            <div className="dashboard-header">
                <h1>My Dashboard</h1>
                <div className="dashboard-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'ads' ? 'active' : ''}`}
                        onClick={() => setActiveTab('ads')}
                    >
                        <Package size={20} />
                        My Ads ({myAds.length})
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'favorites' ? 'active' : ''}`}
                        onClick={() => setActiveTab('favorites')}
                    >
                        <Heart size={20} />
                        Favorites ({favoriteProducts.length})
                    </button>
                </div>
            </div>

            <div className="dashboard-content">
                {activeTab === 'ads' && (
                    <div className="tab-pane">
                        {myAds.length > 0 ? (
                            <div className="my-ads-list">
                                {myAds.map(product => (
                                    <div key={product.id} className="my-ad-item">
                                        <img src={product.image} alt={product.title} className="ad-thumb" />
                                        <div className="ad-info">
                                            <h3>{product.title}</h3>
                                            <p className="ad-price">{product.currency}{product.price}</p>
                                            <div className="ad-meta">
                                                <span className="badge">Active</span>
                                                <span className="date">{product.date}</span>
                                            </div>
                                        </div>
                                        <div className="ad-actions">
                                            <button className="btn-icon" title="Edit">
                                                <Edit size={18} />
                                            </button>
                                            <button className="btn-icon danger" title="Delete">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state">
                                <Package size={48} className="empty-icon" />
                                <h3>No ads yet</h3>
                                <p>You haven't posted any ads yet.</p>
                                <Link to="/post" className="btn btn-primary mt-4">Post an Ad</Link>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'favorites' && (
                    <div className="tab-pane">
                        {favoriteProducts.length > 0 ? (
                            <div className="products-grid">
                                {favoriteProducts.map(product => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state">
                                <Heart size={48} className="empty-icon" />
                                <h3>No favorites yet</h3>
                                <p>Save items to watch them here.</p>
                                <Link to="/search" className="btn btn-secondary mt-4">Browse Items</Link>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <style>{`
        .dashboard-page {
          padding-top: var(--space-8);
          padding-bottom: var(--space-16);
          max-width: 800px;
        }

        .dashboard-header {
          margin-bottom: var(--space-8);
        }

        .dashboard-header h1 {
          font-size: var(--font-size-2xl);
          margin-bottom: var(--space-6);
        }

        .dashboard-tabs {
          display: flex;
          gap: var(--space-4);
          border-bottom: 1px solid var(--color-border);
        }

        .tab-btn {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-3) var(--space-4);
          background: none;
          border: none;
          font-size: var(--font-size-md);
          font-weight: 500;
          color: var(--color-text-secondary);
          cursor: pointer;
          border-bottom: 2px solid transparent;
          transition: all 0.2s;
        }

        .tab-btn:hover {
          color: var(--color-primary);
        }

        .tab-btn.active {
          color: var(--color-primary);
          border-bottom-color: var(--color-primary);
        }

        .my-ads-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .my-ad-item {
          display: flex;
          gap: var(--space-4);
          padding: var(--space-4);
          background: white;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          align-items: center;
        }

        .ad-thumb {
          width: 80px;
          height: 80px;
          object-fit: cover;
          border-radius: var(--radius-sm);
        }

        .ad-info {
          flex: 1;
        }

        .ad-info h3 {
          font-weight: 600;
          margin-bottom: var(--space-1);
        }

        .ad-price {
          font-weight: 700;
          color: var(--color-primary);
          margin-bottom: var(--space-2);
        }

        .ad-meta {
          display: flex;
          gap: var(--space-2);
          font-size: var(--font-size-xs);
          color: var(--color-text-muted);
          align-items: center;
        }

        .badge {
          background: #dcfce7;
          color: #166534;
          padding: 2px 6px;
          border-radius: 4px;
          font-weight: 600;
        }

        .ad-actions {
          display: flex;
          gap: var(--space-2);
        }

        .btn-icon {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: var(--color-surface);
          color: var(--color-text-secondary);
          transition: all 0.2s;
        }

        .btn-icon:hover {
          background: var(--color-border);
          color: var(--color-text-main);
        }

        .btn-icon.danger:hover {
          background: #fee2e2;
          color: #dc2626;
        }

        .empty-state {
          text-align: center;
          padding: var(--space-16) 0;
          color: var(--color-text-secondary);
        }

        .empty-icon {
          margin-bottom: var(--space-4);
          color: var(--color-border);
        }

        .mt-4 {
          margin-top: var(--space-4);
        }
      `}</style>
        </div>
    );
};

export default Dashboard;
