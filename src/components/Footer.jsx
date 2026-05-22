import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer glass-panel">
      <div className="container footer-content">
        <div className="footer-brand">
          <h2 className="text-gradient">TRENDS</h2>
          <p>Experience the future of fashion. Premium quality, cutting-edge style.</p>
        </div>
        
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/shop">Shop</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        
        <div className="footer-social">
          <h3>Connect</h3>
          <div className="social-links" style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <a href="#">X (Twitter)</a>
            <a href="#">Instagram</a>
            <a href="#">Email Us</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} TRENDS. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
