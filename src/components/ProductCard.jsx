import React from 'react';
import { useCart } from '../context/CartContext';
import '../styles/ProductCard.css';

export default function ProductCard({ product }) {
  const { addItem, cart } = useCart();
  const inCart = cart.find(i => i.id === product.id);

  const stars = Array.from({ length: 5 }, (_, i) => (
    <i key={i} className={`fas fa-star ${i < Math.floor(product.rating) ? 'filled' : ''}`}></i>
  ));

  return (
    <div className="product-card">
      <div className="product-img-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="category-badge">{product.category}</span>
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <div className="rating">
          {stars}
          <span>({product.reviews})</span>
        </div>
        <div className="product-footer">
          <div className="price">
            <span className="amount">${product.price.toFixed(2)}</span>
            <span className="unit">/ {product.unit}</span>
          </div>
          <button
            className={`add-btn ${inCart ? 'in-cart' : ''}`}
            onClick={() => addItem(product)}
          >
            {inCart ? <><i className="fas fa-check"></i> Added</> : <><i className="fas fa-plus"></i> Add</>}
          </button>
        </div>
      </div>
    </div>
  );
}
