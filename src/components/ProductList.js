import React from 'react';
import ProductCard from './ProductCard';
import './ProductList.css';

function ProductList({ products }) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">∅</span>
        <p className="empty-text">No products found</p>
        <p className="empty-hint">Try a different search or category</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;
