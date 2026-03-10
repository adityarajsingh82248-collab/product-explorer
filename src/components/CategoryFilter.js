import React from 'react';
import './CategoryFilter.css';

function CategoryFilter({ categories, activeCategory, onSelect }) {
  return (
    <div className="filters">
      {categories.map((cat) => (
        <button
          key={cat.label}
          onClick={() => onSelect(cat.label)}
          className={`filter-btn ${activeCategory === cat.label ? 'active' : ''}`}
        >
          <span className="filter-icon">{cat.icon}</span>
          {cat.label}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
