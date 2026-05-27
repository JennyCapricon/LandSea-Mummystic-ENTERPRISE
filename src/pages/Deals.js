// pages/Deals.js
import React, { useState, useEffect } from 'react';

const Deals = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 5,
    hours: 12,
    minutes: 30,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const deals = [
    { id: 1, name: 'BROCADE', originalPrice: '₦1,500', dealPrice: '₦899', discount: '40%', image: '/images/deal1.jpg' },
    { id: 2, name: 'lACE', originalPrice: '₦5,000', dealPrice: '₦2,999', discount: '40%', image: '/images/deal2.jpg' },
    { id: 3, name: 'WHITE', originalPrice: '₦2,000', dealPrice: '₦1,199', discount: '40%', image: '/images/deal3.jpg' },
    { id: 4, name: 'CREPE', originalPrice: '₦4,000', dealPrice: '₦2,399', discount: '40%', image: '/images/deal4.jpg' },
  ];

  return (
    <div className="deals-page">
      <div className="deals-header">
        <h1>🔥 Hot Deals & Offers 🔥</h1>
        <p>Limited time offers - Up to 50% off!</p>
      </div>

      <div className="flash-sale">
        <h2>⚡ Flash Sale Ends In:</h2>
        <div className="countdown-timer">
          <div className="time-unit">
            <span className="number">{timeLeft.days}</span>
            <span className="label">Days</span>
          </div>
          <div className="time-unit">
            <span className="number">{timeLeft.hours}</span>
            <span className="label">Hours</span>
          </div>
          <div className="time-unit">
            <span className="number">{timeLeft.minutes}</span>
            <span className="label">Mins</span>
          </div>
          <div className="time-unit">
            <span className="number">{timeLeft.seconds}</span>
            <span className="label">Secs</span>
          </div>
        </div>
      </div>

      <div className="deals-grid">
        {deals.map(deal => (
          <div key={deal.id} className="deal-card">
            <div className="discount-badge">{deal.discount} OFF</div>
            <img src={deal.image} alt={deal.name} />
            <div className="deal-info">
              <h3>{deal.name}</h3>
              <div className="pricing">
                <span className="original-price">{deal.originalPrice}</span>
                <span className="deal-price">{deal.dealPrice}</span>
              </div>
              <button className="btn-deal">Shop Now →</button>
            </div>
          </div>
        ))}
      </div>

      <div className="newsletter-banner">
        <h3>Get Exclusive Deals In Your Inbox!</h3>
        <div className="subscribe-form">
          <input type="email" placeholder="Enter your email" />
          <button>Subscribe</button>
        </div>
      </div>
    </div>
  );
};

export default Deals;