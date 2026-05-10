import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import products from '../data/products';
import '../styles/Home.css';

const categories = ['Fruits', 'Vegetables', 'Dairy', 'Bakery', 'Meat', 'Seafood', 'Beverages'];
const categoryIcons = {
  Fruits: 'fa-apple-alt', Vegetables: 'fa-carrot', Dairy: 'fa-cheese',
  Bakery: 'fa-bread-slice', Meat: 'fa-drumstick-bite', Seafood: 'fa-fish', Beverages: 'fa-glass-water'
};

export default function Home() {
  const featured = products.slice(0, 8);

  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">🌿 Fresh & Organic</span>
          <h1>Fresh Groceries<br />Delivered Fast</h1>
          <p>Shop from thousands of fresh products. Same-day delivery available.</p>
          <div className="hero-actions">
            <Link to="/products" className="btn-primary">Shop Now</Link>
            <Link to="/products?category=Fruits" className="btn-outline">Browse Fruits</Link>
          </div>
          <div className="hero-stats">
            <div><strong>500+</strong><span>Products</span></div>
            <div><strong>2hr</strong><span>Delivery</span></div>
            <div><strong>4.8★</strong><span>Rating</span></div>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=500&fit=crop" alt="Fresh groceries" />
        </div>
      </section>

      {/* Features */}
      <section className="features">
        {[
          { icon: 'fa-truck', title: 'Free Delivery', desc: 'On orders over $50' },
          { icon: 'fa-leaf', title: '100% Organic', desc: 'Certified fresh produce' },
          { icon: 'fa-shield-alt', title: 'Secure Payment', desc: 'Safe & encrypted checkout' },
          { icon: 'fa-undo', title: 'Easy Returns', desc: '30-day return policy' },
        ].map(f => (
          <div key={f.title} className="feature-card">
            <i className={`fas ${f.icon}`}></i>
            <h4>{f.title}</h4>
            <p>{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Categories */}
      <section className="section">
        <div className="section-header">
          <h2>Shop by Category</h2>
          <Link to="/products">View All</Link>
        </div>
        <div className="categories-grid">
          {categories.map(cat => (
            <Link key={cat} to={`/products?category=${cat}`} className="category-card">
              <i className={`fas ${categoryIcons[cat]}`}></i>
              <span>{cat}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <div className="section-header">
          <h2>Featured Products</h2>
          <Link to="/products">See All</Link>
        </div>
        <div className="products-grid">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Banner */}
      <section className="promo-banner">
        <div className="promo-content">
          <h2>Get 20% Off Your First Order!</h2>
          <p>Use code <strong>FRESH20</strong> at checkout</p>
          <Link to="/products" className="btn-primary">Claim Offer</Link>
        </div>
      </section>
    </main>
  );
}
