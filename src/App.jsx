import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';

import ProductDetail from './pages/ProductDetail';
import SearchResults from './pages/SearchResults';
import PostAd from './pages/PostAd';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="item/:id" element={<ProductDetail />} />
          <Route path="search" element={<SearchResults />} />
          <Route path="category/:categorySlug" element={<SearchResults />} />
          <Route path="post" element={<PostAd />} />
          <Route path="dashboard" element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
