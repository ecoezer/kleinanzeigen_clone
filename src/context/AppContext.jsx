import React, { createContext, useContext, useState, useEffect } from 'react';
import { products as initialProducts, categories } from '../data/mockData';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
    const [products, setProducts] = useState(() => {
        // Try to load from local storage to persist between reloads (optional but nice)
        const saved = localStorage.getItem('products');
        return saved ? JSON.parse(saved) : initialProducts;
    });

    const [favorites, setFavorites] = useState(() => {
        const saved = localStorage.getItem('favorites');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('products', JSON.stringify(products));
    }, [products]);

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);

    const addProduct = (newProduct) => {
        setProducts(prev => [newProduct, ...prev]);
    };

    const toggleFavorite = (productId) => {
        setFavorites(prev => {
            if (prev.includes(productId)) {
                return prev.filter(id => id !== productId);
            } else {
                return [...prev, productId];
            }
        });
    };

    const isFavorite = (productId) => favorites.includes(productId);

    return (
        <AppContext.Provider value={{
            products,
            categories,
            addProduct,
            favorites,
            toggleFavorite,
            isFavorite
        }}>
            {children}
        </AppContext.Provider>
    );
};
