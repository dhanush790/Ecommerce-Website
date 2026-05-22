import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Shield, Truck, RotateCcw } from 'lucide-react';
import { products } from '../data/products';
import './ProductDetails.css';

const ProductDetails = ({ addToCart }) => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="container" style={{paddingTop: '100px', textAlign: 'center'}}>
        <h2>Product not found</h2>
        <Link to="/shop" className="btn btn-primary" style={{marginTop: '1rem'}}>Back to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    // Add multiple quantities to cart logic would go here if our addToCart supported it.
    // For simplicity, let's just call it once, or modify App.js to support quantity
    addToCart({ ...product, quantity });
  };

  return (
    <div className="product-details-page container animate-fade-in">
      <Link to="/shop" className="back-link">
        <ArrowLeft size={20} /> Back to Collection
      </Link>
      
      <div className="details-layout">
        <div className="details-image-container glass-panel">
          <img src={product.image} alt={product.name} className="details-image" />
        </div>
        
        <div className="details-info">
          <span className="details-category">{product.category}</span>
          <h1 className="details-title">{product.name}</h1>
          <div className="details-price">₹{product.price.toLocaleString('en-IN')}</div>
          
          <p className="details-description">{product.description}</p>
          
          <div className="details-actions">
            <button 
              className="btn btn-primary w-full" 
              onClick={() => addToCart(product)}
            >
              <ShoppingCart size={20} /> Add to Cart
            </button>
          </div>
          
          <div className="details-features glass-panel">
            <div className="feature">
              <Truck className="feature-icon" size={24} />
              <div>
                <h4>Free Fast Delivery</h4>
                <p>Enter your postal code for Delivery Availability</p>
              </div>
            </div>
            <div className="feature">
              <RotateCcw className="feature-icon" size={24} />
              <div>
                <h4>Return Delivery</h4>
                <p>Free 30 Days Delivery Returns.</p>
              </div>
            </div>
            <div className="feature">
              <Shield className="feature-icon" size={24} />
              <div>
                <h4>2 Year Warranty</h4>
                <p>Guaranteed quality and durability.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
