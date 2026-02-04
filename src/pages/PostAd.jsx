import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Upload, ChevronDown } from 'lucide-react';

const PostAd = () => {
    const navigate = useNavigate();
    const { categories, addProduct } = useApp();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        category: '',
        image: '',
        location: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newProduct = {
            id: Date.now().toString(),
            ...formData,
            currency: '€',
            date: 'Just now',
            seller: 'You', // In a real app this would be the logged in user
            // Construct a full image url from unsplash if text provided, or use placeholder
            image: formData.image || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        };

        addProduct(newProduct);
        navigate(`/item/${newProduct.id}`);
    };

    return (
        <div className="container post-page">
            <div className="post-container">
                <h1 className="page-title">Post a new ad</h1>

                <form className="post-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Title</label>
                        <input
                            type="text"
                            name="title"
                            required
                            placeholder="What are you selling?"
                            value={formData.title}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Category</label>
                        <div className="select-wrapper">
                            <select
                                name="category"
                                required
                                value={formData.category}
                                onChange={handleChange}
                            >
                                <option value="">Select a category</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.slug}>{cat.name}</option>
                                ))}
                            </select>
                            <ChevronDown className="select-icon" size={16} />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Price (€)</label>
                            <input
                                type="number"
                                name="price"
                                required
                                placeholder="0.00"
                                value={formData.price}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>Location</label>
                            <input
                                type="text"
                                name="location"
                                required
                                placeholder="e.g. Berlin"
                                value={formData.location}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            required
                            rows={5}
                            placeholder="Describe your item in detail..."
                            value={formData.description}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Image URL (Optional)</label>
                        <div className="input-with-icon">
                            <Upload size={18} className="input-icon" />
                            <input
                                type="url"
                                name="image"
                                placeholder="https://images.unsplash.com/..."
                                value={formData.image}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-hint">For this demo, paste an Unsplash URL. We'll use a placeholder if empty.</div>
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn btn-primary btn-lg">Post Ad Now</button>
                    </div>

                </form>
            </div>

            <style>{`
          .post-page {
            padding: var(--space-12) 0;
            display: flex;
            justify-content: center;
          }

          .post-container {
             width: 100%;
             max-width: 600px;
          }

          .page-title {
            text-align: center;
            font-size: var(--font-size-2xl);
            margin-bottom: var(--space-8);
          }

          .post-form {
             background: white;
             padding: var(--space-8);
             border-radius: var(--radius-lg);
             border: 1px solid var(--color-border);
             box-shadow: var(--shadow-md);
             display: flex;
             flex-direction: column;
             gap: var(--space-6);
          }

          .form-group {
             display: flex;
             flex-direction: column;
             gap: var(--space-2);
          }

          .form-group label {
             font-weight: 600;
             font-size: var(--font-size-sm);
          }

          .form-group input, 
          .form-group textarea,
          .form-group select {
             padding: var(--space-3);
             border: 1px solid var(--color-border);
             border-radius: var(--radius-md);
             font-size: var(--font-size-md);
             width: 100%;
             outline: none;
             font-family: inherit;
          }

          .form-group input:focus,
          .form-group textarea:focus,
          .form-group select:focus {
             border-color: var(--color-primary);
             box-shadow: 0 0 0 2px rgba(10, 74, 53, 0.1);
          }

          .form-row {
             display: grid;
             grid-template-columns: 1fr 1fr;
             gap: var(--space-4);
          }

          .select-wrapper {
             position: relative;
          }
          
          .select-wrapper select {
             appearance: none;
             background: white;
          }

          .select-icon {
             position: absolute;
             right: var(--space-3);
             top: 50%;
             transform: translateY(-50%);
             pointer-events: none;
             color: var(--color-text-secondary);
          }

          .input-with-icon {
             position: relative;
          }

          .input-icon {
             position: absolute;
             left: var(--space-3);
             top: 50%;
             transform: translateY(-50%);
             color: var(--color-text-muted);
          }
          
          .input-with-icon input {
             padding-left: var(--space-12);
          }

          .form-hint {
             font-size: var(--font-size-xs);
             color: var(--color-text-muted);
             margin-top: 4px;
          }

          .btn-lg {
             font-size: var(--font-size-lg);
             padding: var(--space-3) var(--space-8);
             width: 100%;
          }
       `}</style>
        </div>
    );
};

export default PostAd;
