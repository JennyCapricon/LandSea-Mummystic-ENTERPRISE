// pages/Blog.js
import React, { useState } from 'react';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const posts = [
    {
      id: 1,
      title: '10 Ways to Style Your Denim Jacket',
      excerpt: 'Denim jackets are timeless pieces that can transform any outfit. Here are 10 creative ways to style them...',
      category: 'fashion-tips',
      date: 'March 15, 2024',
      readTime: '5 min read',
      image: '/images/blog1.jpg',
      author: 'Sarah Johnson'
    },
    {
      id: 2,
      title: 'Spring/Summer 2024 Trends',
      excerpt: 'Discover the hottest fashion trends for the upcoming season. From colors to silhouettes...',
      category: 'trends',
      date: 'March 10, 2024',
      readTime: '8 min read',
      image: '/images/blog2.jpg',
      author: 'Michael Chen'
    },
    {
      id: 3,
      title: 'How to Build a Capsule Wardrobe',
      excerpt: 'Simplify your life with a minimalist capsule wardrobe. Learn the essentials you need...',
      category: 'style-guide',
      date: 'March 5, 2024',
      readTime: '6 min read',
      image: '/images/blog3.jpg',
      author: 'Emma Williams'
    },
    {
      id: 4,
      title: 'Sustainable Fashion: Why It Matters',
      excerpt: 'Understanding the importance of sustainable fashion and how you can make eco-friendly choices...',
      category: 'sustainability',
      date: 'February 28, 2024',
      readTime: '7 min read',
      image: '/images/blog4.jpg',
      author: 'Sarah Johnson'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Posts' },
    { id: 'fashion-tips', name: 'Fashion Tips' },
    { id: 'trends', name: 'Trends' },
    { id: 'style-guide', name: 'Style Guide' },
    { id: 'sustainability', name: 'Sustainability' }
  ];

  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  return (
    <div className="blog-page">
      <div className="blog-header">
        <h1>Drip City Blog</h1>
        <p>Fashion inspiration, tips, and trends</p>
      </div>

      <div className="blog-categories">
        {categories.map(category => (
          <button
            key={category.id}
            className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="featured-post">
        <div className="featured-image">
          <img src="/images/featured-blog.jpg" alt="Featured Post" />
        </div>
        <div className="featured-content">
          <span className="featured-badge">Featured</span>
          <h2>The Ultimate Guide to Winter Fashion</h2>
          <p>Stay warm and stylish this winter with our comprehensive guide to layering, accessories, and must-have pieces...</p>
          <div className="post-meta">
            <span>By Sarah Johnson</span>
            <span>March 20, 2024</span>
            <span>10 min read</span>
          </div>
          <button className="read-more">Read More →</button>
        </div>
      </div>

      <div className="blog-grid">
        {filteredPosts.map(post => (
          <article key={post.id} className="blog-card">
            <img src={post.image} alt={post.title} />
            <div className="blog-card-content">
              <h3>{post.title}</h3>
              <p className="excerpt">{post.excerpt}</p>
              <div className="blog-meta">
                <span>✍️ {post.author}</span>
                <span>📅 {post.date}</span>
                <span>⏱️ {post.readTime}</span>
              </div>
              <button className="read-more-btn">Read More</button>
            </div>
          </article>
        ))}
      </div>

      <div className="newsletter-section">
        <h3>Subscribe to Our Newsletter</h3>
        <p>Get the latest fashion tips and exclusive offers delivered to your inbox</p>
        <div className="newsletter-form">
          <input type="email" placeholder="Enter your email address" />
          <button>Subscribe</button>
        </div>
      </div>
    </div>
  );
};

export default Blog;