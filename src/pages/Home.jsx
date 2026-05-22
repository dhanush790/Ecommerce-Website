import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = ({ addToCart }) => {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <h1 className="hero-title">
            <span className="text-gradient">FUTURE</span> OF FASHION
          </h1>
          <p className="hero-subtitle">
            Step into tomorrow with our premium collection of cyber-aesthetic apparel and accessories.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-primary">Shop Now</Link>
            <Link to="/about" className="btn btn-secondary">Learn More</Link>
          </div>
        </div>
        <div className="hero-bg animate-float"></div>
      </section>

      {/* Featured Products */}
      <section className="featured container">
        <div className="section-header">
          <h2>Featured Drops</h2>
          <Link to="/shop" className="text-gradient">View All</Link>
        </div>
        <div className="product-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
