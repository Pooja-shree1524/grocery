import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/Checkout.css';

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', zip: '', country: 'US',
    cardName: '', cardNumber: '', expiry: '', cvv: '',
  });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const delivery = totalPrice >= 50 ? 0 : 4.99;
  const tax = totalPrice * 0.08;
  const total = totalPrice + delivery + tax;

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step < 3) { setStep(step + 1); return; }
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <main className="order-success">
        <div className="success-card">
          <div className="success-icon"><i className="fas fa-check-circle"></i></div>
          <h2>Order Placed Successfully!</h2>
          <p>Thank you for shopping with FreshMart. Your order will be delivered within 2 hours.</p>
          <p className="order-id">Order ID: #FM{Math.floor(Math.random() * 90000) + 10000}</p>
          <button className="btn-primary" onClick={() => navigate('/')}>Back to Home</button>
        </div>
      </main>
    );
  }

  if (cart.length === 0) { navigate('/cart'); return null; }

  return (
    <main className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-steps">
        {['Delivery', 'Payment', 'Review'].map((s, i) => (
          <div key={s} className={`step ${step > i + 1 ? 'done' : ''} ${step === i + 1 ? 'active' : ''}`}>
            <span>{step > i + 1 ? <i className="fas fa-check"></i> : i + 1}</span>
            <p>{s}</p>
          </div>
        ))}
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          {step === 1 && (
            <div className="form-section">
              <h3>Delivery Information</h3>
              <div className="form-row">
                <input name="firstName" placeholder="First Name" value={form.firstName} onChange={handleChange} required />
                <input name="lastName" placeholder="Last Name" value={form.lastName} onChange={handleChange} required />
              </div>
              <input name="email" type="email" placeholder="Email Address" value={form.email} onChange={handleChange} required />
              <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} required />
              <input name="address" placeholder="Street Address" value={form.address} onChange={handleChange} required />
              <div className="form-row">
                <input name="city" placeholder="City" value={form.city} onChange={handleChange} required />
                <input name="zip" placeholder="ZIP Code" value={form.zip} onChange={handleChange} required />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="form-section">
              <h3>Payment Details</h3>
              <input name="cardName" placeholder="Name on Card" value={form.cardName} onChange={handleChange} required />
              <input name="cardNumber" placeholder="Card Number (16 digits)" maxLength="16" value={form.cardNumber} onChange={handleChange} required />
              <div className="form-row">
                <input name="expiry" placeholder="MM/YY" value={form.expiry} onChange={handleChange} required />
                <input name="cvv" placeholder="CVV" maxLength="3" value={form.cvv} onChange={handleChange} required />
              </div>
              <div className="secure-badge"><i className="fas fa-lock"></i> Secured by SSL encryption</div>
            </div>
          )}

          {step === 3 && (
            <div className="form-section">
              <h3>Review Your Order</h3>
              <div className="review-items">
                {cart.map(item => (
                  <div key={item.id} className="review-item">
                    <img src={item.image} alt={item.name} />
                    <span>{item.name} x{item.qty}</span>
                    <span>${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="review-address">
                <p><strong>Deliver to:</strong> {form.address}, {form.city}, {form.zip}</p>
                <p><strong>Contact:</strong> {form.email}</p>
              </div>
            </div>
          )}

          <div className="form-actions">
            {step > 1 && <button type="button" className="btn-outline" onClick={() => setStep(step - 1)}>Back</button>}
            <button type="submit" className="btn-primary">
              {step === 3 ? 'Place Order' : 'Continue'}
            </button>
          </div>
        </form>

        <div className="checkout-summary">
          <h3>Order Summary</h3>
          {cart.map(item => (
            <div key={item.id} className="summary-item">
              <span>{item.name} x{item.qty}</span>
              <span>${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
          <hr />
          <div className="summary-row"><span>Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
          <div className="summary-row"><span>Delivery</span><span>{delivery === 0 ? 'FREE' : `$${delivery.toFixed(2)}`}</span></div>
          <div className="summary-row"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
          <div className="summary-total"><span>Total</span><span>${total.toFixed(2)}</span></div>
        </div>
      </div>
    </main>
  );
}
