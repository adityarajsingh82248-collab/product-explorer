import React, { useState } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import ProductList from './components/ProductList';
import products from './data/products';
import categories from './data/categories';

function App() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Filter by search AND category simultaneously
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory =
      activeCategory === 'All' || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      <div className="bg-grid" />

      <div className="container">

        {/* ── Header ── */}
        <header className="header">
          <div className="header-top">
            <div className="logo-mark">PX</div>
            <h1 className="title">
              Product<br />
              <em className="title-em">Explorer</em>
            </h1>
          </div>
          <p className="subtitle">
            {filteredProducts.length} item{filteredProducts.length !== 1 ? 's' : ''} found
          </p>
        </header>

        {/* ── Search ── */}
        <SearchBar value={search} onChange={setSearch} />

        {/* ── Category Filters ── */}
        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />

        {/* ── Product List ── */}
        <ProductList products={filteredProducts} />

      </div>
    </div>
  );
}

export default App;
