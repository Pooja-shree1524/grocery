import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import '../styles/Cart.css';

export default function CartPage() {
  const { cart, totalPrice, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <main className="empty-cart">
        <i className="fas fa-shopping-cart"></i>
        <h2>Your cart is empty</h2>
        <p>Add some fresh groceries to get started!</p>
        <Link to="/products" className="btn-primary">Start Shopping</Link>
      </main>
    );
  }

  const delivery = totalPrice >= 50 ? 0 : 4.99;
  const tax = totalPrice * 0.08;
  const total = totalPrice + delivery + tax;

  return (
    <main className="cart-page">
      <h1>Shopping Cart</h1>
      <div className="cart-layout">
        <div className="cart-items">
          <div className="cart-header">
            <span>{cart.length} item(s)</span>
            <button className="clear-btn" onClick={clearCart}>Clear All</button>
          </div>
          {cart.map(item => <CartItem key={item.id} item={item} />)}
        </div>

        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="summary-row"><span>Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
          <div className="summary-row"><span>Delivery</span><span>{delivery === 0 ? 'FREE' : `$${delivery.toFixed(2)}`}</span></div>
          <div className="summary-row"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
          {delivery > 0 && <p className="free-delivery-note">Add ${(50 - totalPrice).toFixed(2)} more for free delivery!</p>}
          <div className="summary-total"><span>Total</span><span>${total.toFixed(2)}</span></div>
          <Link to="/checkout" className="btn-primary checkout-btn">Proceed to Checkout</Link>
          <Link to="/products" className="continue-shopping">← Continue Shopping</Link>
        </div>
      </div>
    </main>
  );
}
