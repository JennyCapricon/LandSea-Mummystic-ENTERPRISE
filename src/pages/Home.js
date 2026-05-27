// pages/Home.js
import React from 'react';

const Home = () => {
  const categories = ['All', 'Jonkoso','BROCADE','Denmin','Lace','Scuba','Tulle', 'White', 'Stock Flower', 'Jampad','Tweed','Mesh','Cotton', 'Silk', 'Duchess','Crepe','Chiffon','Linen','Cashmere','Sequins',];
  const shades = ['Women Gallery', 'Children Fashion', 'Men Fashion', 'Women Fashion'];
  const products = [
    { id: 1, img: '/images/p1.jpg', name: 'Jonkoso', price: '₦2000.00', highlight: true },
    { id: 2, img: '/images/p2.jpg', name: 'Lace', price: '₦790.00', highlight: true },
    { id: 3, img: '/images/p3.jpg', name: 'Silk', price: '₦790.00', highlight: true },
    { id: 4, img: '/images/p4.jpg',name: 'Duchess', price: '₦790.00', highlight: true  },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-left">
          <p className="offer-text">Exclusive Offer 20% Off This Week</p>
          <h1>Safe. Stylish. Scalable.</h1>
          <p>Made from soft, durable premium fabrics.</p>

          <div className="hero-buttons">
            <button className="btn btn-outline">Select Category</button>
            <button className="btn btn-primary">Shop Now</button>
          </div>

          <div className="reviews">
            <p>⭐ 4.8 (450+ Reviews)</p>
             </div>

    <div className="top-banner">
      <span className="text">Not Yet Member?</span>
      <button className="signup-btn">Sign Up Now</button>
    </div>
 


        </div>


   



        <div className="hero-right">
          <img src="/images/model.png" alt="model" />
        </div>
      </section>

      {/* PREMIUM SHADES */}
      <section className="section">
        <h2>Premium Shades</h2>
        <div className="shades">
          {shades.map((shade, index) => (
            <div key={index} className="shade">{shade}</div>
          ))}
        </div>
      </section>

      {/* CATEGORY */}
      <section className="section">
        <h2>Category</h2>
        <div className="categories">
          {categories.map((category, index) => (
            <span key={index} className="category-item">{category}</span>
          ))}
        </div>
      </section>

      {/* PRODUCTS GRID */}
      <section className="section">
        <div className="products">
          {products.map((product) => (
            <div key={product.id} className={`product-card ${product.highlight ? 'highlight' : ''}`}>
              <img src={product.img} alt={product.name || 'product'} />
              {product.name && (
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>{product.price}</p>
                  <button>Add to cart</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;