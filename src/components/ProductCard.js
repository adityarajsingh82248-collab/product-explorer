import React from 'react';
import './ProductCard.css';

function ProductCard({ product }) {
  return (
    <div className="card">
      <div className="card-accent" />
      <div className="card-inner">

        <div className="icon-box">
          <span className="product-icon">{product.icon}</span>
        </div>

        <div className="card-body">
          <h3 className="product-name">{product.name}</h3>
          <span className="category-badge">{product.category}</span>
        </div>

        <div className="price-block">
          <span className="rupee">₹</span>
          <span className="price">{product.price.toLocaleString('en-IN')}</span>
        </div>

      </div>
    </div>
  );
}

export default ProductCard;
