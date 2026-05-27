// pages/Shop.js
import React, { useState } from 'react';

const Shop = () => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const products = [
    { id: 1, name: 'Jonkoso', price: '₦1,200.00', category: 'Jonkoso', rating: 4.5, image: '/images/shop1.jpg' },
    { id: 2, name: 'Denmin', price: '₦890.00', category: 'Denmin', rating: 4.8, image: '/images/shop2.jpg' },
    { id: 3, name: 'Tulle', price: '₦450.00', category: 'Tulle', rating: 4.3, image: '/images/shop3.jpg' },
    { id: 4, name: 'Lace', price: '₦2,500.00', category: 'Lace', rating: 4.9, image: '/images/shop4.jpg' },
    { id: 5, name: 'Stock Flower', price: '₦3,200.00', category: 'Stock Flower', rating: 4.7, image: '/images/shop5.jpg' },
    { id: 6, name: 'Jampad', price: '₦680.00', category: 'Jampad', rating: 4.4, image: '/images/shop6.jpg' },
  ];

  const categories = ['All', 'Jonkoso','BROCADE','Denmin','Lace','Scuba','Tulle', 'White', 'Stock Flower', 'Jampad','Tweed','Mesh','Cotton', 'Silk', 'Duchess','Crepe','Chiffon','Linen','Cashmere','Sequins',];

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <div className="shop-page">
      <div className="shop-header">
        <h1>Shop Our Collection</h1>
        <p>Discover the latest fashion trends</p>
      </div>

      <div className="shop-controls">
        <div className="filter-section">
          <label>Category:</label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat.toUpperCase()}</option>
            ))}
          </select>
        </div>

        <div className="sort-section">
          <label>Sort by:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="price">{product.price}</p>
              <div className="rating">⭐ {product.rating}</div>
              <button className="btn-add-to-cart">Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;