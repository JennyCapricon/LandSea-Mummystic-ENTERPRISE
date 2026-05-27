// pages/About.js
import React from 'react';
import './About.css'; // Import the CSS file

const About = () => {
  const features = [
    { icon: '🚚', title: 'Free Shipping', description: 'Free shipping on orders over ₦10,000' },
    { icon: '🔄', title: 'Easy Returns', description: '30-day return policy' },
    { icon: '💳', title: 'Secure Payment', description: '100% secure transactions' },
    { icon: '🎯', title: 'Quality Guarantee', description: 'Premium quality products' }
  ];

  const team = [
    { name: 'Sarah Johnson', role: 'CEO & Founder', image: '/images/team1.jpg' },
    { name: 'Michael Chen', role: 'Creative Director', image: '/images/team2.jpg' },
    { name: 'Emma Williams', role: 'Head of Design', image: '/images/team3.jpg' }
  ];

  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About Drip City</h1>
        <p>Your destination for premium fashion. Drip City provides a secure platform for buying and selling fashion accessories and raw materials directly from trusted vendors.</p>
      </div>

      <div className="about-story">
        <div className="story-content">
          <h2>Our Story</h2>
          <p>Founded in 2020, Drip City started with a simple mission: to bring affordable, high-quality fashion to everyone. We believe that style shouldn't break the bank, and everyone deserves to look and feel their best.</p>
          <p>Today, we're proud to serve thousands of happy customers with our curated collection of trendy, comfortable, and durable clothing.</p>
        </div>
        <div className="story-image">
          <img src="/images/about-story.jpg" alt="Our Story" />
        </div>
      </div>
      
      <div className="cards-container">
        <div className="card">
          <h3>Shop Smart. Shop Safe.</h3>
          <p>Our verification system ensures that all vendors are trusted and all products are authentic.</p>
        </div>

        <div className="card">
          <h3>Fashion Materials</h3>
          <p>Access high-quality fabrics, accessories, and raw materials from verified vendors.</p>
        </div>

        <div className="card">
          <h3>Secure Delivery</h3>
          <p>Track your orders in real-time and receive your items safely and on time.</p>
        </div>
      </div>

      <h2>Our Mission</h2>
      <p>Entrepreneurs can focus on scaling their businesses confidently while accessing a market of trustworthy suppliers.</p>

      <div className="ards1">
        <div className="ards">
          <h3>For Vendors</h3>
          <p>Connect with serious buyers and grow your business through our trusted platform.</p>
        </div>

        <div className="ards">
          <h3>For Business</h3>
          <p>Source quality materials from verified suppliers without worrying about authenticity.</p>
        </div>
      </div>
      
      <div className="features-section">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="team-section">
        <h2>Meet Our Team</h2>
        <div className="team-grid">
          {team.map((member, index) => (
            <div key={index} className="team-card">
              <img src={member.image} alt={member.name} />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="stats-section">
        <div className="stat">
          <h3>10K+</h3>
          <p>Happy Customers</p>
        </div>
        <div className="stat">
          <h3>500+</h3>
          <p>Products</p>
        </div>
        <div className="stat">
          <h3>50+</h3>
          <p>Brands</p>
        </div>
      </div>
    </div>
  );
};

export default About;