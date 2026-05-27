// pages/Contact.js
import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    { icon: '   ', title: '📍Visit Us', details: ['123 Fashion Street', 'Lagos, Nigeria'] },
    { icon: '    ', title: '📞Call Us', details: ['+234 123 456 7890', '+234 098 765 4321'] },
    { icon: '   ', title: '✉️Email Us', details: ['hello@dripcity.com', 'support@dripcity.com'] },
    { icon: '    ', title: '⏰Business Hours', details: ['Mon-Fri: 9am - 6pm', 'Sat: 10am - 4pm'] }
  ];

  return (
    <div className="contact-page">
      <div className="contact-header">
        <h1>Get in Touch</h1>
        <p>We'd love to hear from you! Send us a message and we'll respond as soon as possible.</p>
      </div>

      <div className="contact-container">
        <div className="contact-info-section">
          <h2>Contact Information</h2>
          {contactInfo.map((info, index) => (
            <div key={index} className="info-item">
              <div className="info-icon">{info.icon}</div>
              <div className="info-content">
                <h3>{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx}>{detail}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="contact-form-section">
          <h2>Send us a Message</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject *</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
      </div>

      <div className="map-section">
        <h2>Find Us Here</h2>
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.576638258066!2d3.376718!3d6.465422!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2ae68280c1%3A0xdc9e87a367c3d9cb!2sLagos%2C%20Nigeria!5e0!3m2!1sen!2sus!4v1648477654321!5m2!1sen!2sus"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Store Location Map"
          ></iframe>
        </div>
      </div>

      <div className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h4>How long does shipping take?</h4>
            <p>Standard shipping takes 3-5 business days. Express shipping takes 1-2 business days.</p>
          </div>
          <div className="faq-item">
            <h4>What's your return policy?</h4>
            <p>We offer 30-day returns for unused items in original packaging.</p>
          </div>
          <div className="faq-item">
            <h4>Do you ship internationally?</h4>
            <p>Yes, we ship to select countries worldwide. Shipping costs vary by location.</p>
          </div>
          <div className="faq-item">
            <h4>How can I track my order?</h4>
            <p>You'll receive a tracking number via email once your order ships.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;