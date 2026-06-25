import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CheckoutPage = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    payment: 'cod',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
    if (!form.name || !form.email || !form.address || !form.city || !form.pincode) {
      alert('Please fill in all required fields.');
      return;
    }

    // Simulate order placement
    setOrderPlaced(true);
    clearCart();

    // Redirect to home after 4 seconds
    setTimeout(() => navigate('/'), 4000);
  };

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="empty-cart">
        <div className="empty-cart-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <Link to="/" className="shop-now-btn">Shop Now</Link>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="order-success">
        <div className="success-icon">✅</div>
        <h2>Order Placed Successfully!</h2>
        <p>Thank you, <strong>{form.name}</strong>! Your order has been received.</p>
        <p>A confirmation will be sent to <strong>{form.email}</strong></p>
        <p className="redirect-note">Redirecting to home in a few seconds...</p>
        <Link to="/" className="shop-now-btn">Back to Shop</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-layout">
        <div className="checkout-form-section">
          <div className="form-card">
            <h2>Delivery Details</h2>

            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Enter your email" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone</label>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit mobile number" />
              </div>
              <div className="form-group">
                <label>Pincode *</label>
                <input type="text" name="pincode" value={form.pincode} onChange={handleChange} placeholder="6-digit pincode" />
              </div>
            </div>

            <div className="form-group">
              <label>Address *</label>
              <textarea name="address" value={form.address} onChange={handleChange} placeholder="House/Flat No, Street, Landmark" rows="3" />
            </div>

            <div className="form-group">
              <label>City *</label>
              <input type="text" name="city" value={form.city} onChange={handleChange} placeholder="Enter your city" />
            </div>
          </div>

          <div className="form-card">
            <h2>Payment Method</h2>
            <div className="payment-options">
              {[
                { value: 'cod', label: '💵 Cash on Delivery' },
                { value: 'upi', label: '📱 UPI / GPay' },
                { value: 'card', label: '💳 Credit / Debit Card' },
              ].map((opt) => (
                <label key={opt.value} className={`payment-option ${form.payment === opt.value ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="payment"
                    value={opt.value}
                    checked={form.payment === opt.value}
                    onChange={handleChange}
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="checkout-summary">
          <h2>Order Summary</h2>

          <div className="checkout-items">
            {cartItems.map((item) => (
              <div key={item.product_id} className="checkout-item">
                <img src={item.image} alt={item.product_name} onError={(e) => { e.target.src = 'https://via.placeholder.com/50'; }} />
                <div className="checkout-item-info">
                  <p className="checkout-item-name">{item.product_name}</p>
                  <p className="checkout-item-qty">Qty: {item.quantity}</p>
                </div>
                <span className="checkout-item-price">
                  ₹{(parseFloat(item.price) * item.quantity).toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>

          <div className="checkout-totals">
            <div className="total-row">
              <span>Subtotal</span>
              <span>₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="total-row">
              <span>Delivery</span>
              <span className="free-tag">FREE</span>
            </div>
            <div className="total-row grand-total">
              <span>Total</span>
              <span>₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <button className="place-order-btn" onClick={handlePlaceOrder}>
            Place Order →
          </button>

          <Link to="/cart" className="back-to-cart">← Back to Cart</Link>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
