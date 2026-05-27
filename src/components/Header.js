// components/Header.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="nav-left">
        <img src="/images/Drip.jpg" alt="logo" />
        <h1 className="brand-name">Drip City</h1>
      </div>

      <nav className="nav-links">
        <Link to="/" className="nav-item">Home</Link>
        <Link to="/shop" className="nav-item">Shop</Link>
        <Link to="/deals" className="nav-item">Deals</Link>
        <Link to="/about" className="nav-item">About</Link>
        <Link to="/blog" className="nav-item">Blog</Link>
        <Link to="/contact" className="nav-item">Contact</Link>
      </nav>
      
      <nav>
        <button 
          className="btn-primary" 
          onClick={() => navigate('/marketplace')}
        >
          Join Marketplace
        </button>
        <button 
          className="btn-outline"
          onClick={() => navigate('/vendors')}
        >
          Explore Vendors
        </button>
      </nav>

      <div className="nav-actions">
        <span className="wishlist">♡</span>
        <span className="cart">🛒</span>
      </div>
    </header>
  );
};

export default Header;