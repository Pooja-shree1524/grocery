import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h3><i className="fas fa-leaf"></i> FreshMart</h3>
          <p>Fresh groceries delivered to your door. Quality you can trust, prices you'll love.</p>
          <div className="social-links">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
          </div>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/products">Shop</Link>
          <Link to="/cart">Cart</Link>
        </div>
        <div className="footer-links">
          <h4>Categories</h4>
          <Link to="/products?category=Fruits">Fruits</Link>
          <Link to="/products?category=Vegetables">Vegetables</Link>
          <Link to="/products?category=Dairy">Dairy</Link>
          <Link to="/products?category=Bakery">Bakery</Link>
        </div>
        <div className="footer-contact">
          <h4>Contact</h4>
          <p><i className="fas fa-phone"></i> +1 (555) 123-4567</p>
          <p><i className="fas fa-envelope"></i> support@freshmart.com</p>
          <p><i className="fas fa-map-marker-alt"></i> 123 Market St, NY</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 FreshMart. All rights reserved.</p>
      </div>
    </footer>
  );
}
