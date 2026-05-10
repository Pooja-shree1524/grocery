import React from 'react';
import { useCart } from '../context/CartContext';
import '../styles/Cart.css';

export default function CartItem({ item }) {
  const { updateQty, removeItem } = useCart();

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} />
      <div className="cart-item-info">
        <h4>{item.name}</h4>
        <p>${item.price.toFixed(2)} / {item.unit}</p>
      </div>
      <div className="qty-controls">
        <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
        <span>{item.qty}</span>
        <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
      </div>
      <span className="item-total">${(item.price * item.qty).toFixed(2)}</span>
      <button className="remove-btn" onClick={() => removeItem(item.id)}>
        <i className="fas fa-trash"></i>
      </button>
    </div>
  );
}
