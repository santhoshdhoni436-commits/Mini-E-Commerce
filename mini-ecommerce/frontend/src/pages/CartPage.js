import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-cart-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Add some products to get started!</p>
        <Link to="/" className="shop-now-btn">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <button className="clear-cart-btn" onClick={clearCart}>
          🗑️ Clear All
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-items-section">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.product_id}>
              <img
                src={item.image}
                alt={item.product_name}
                className="cart-item-image"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/100x100?text=No+Image';
                }}
              />

              <div className="cart-item-details">
                <h3 className="cart-item-name">
                  <Link to={`/product/${item.product_id}`}>{item.product_name}</Link>
                </h3>
                <p className="cart-item-category">{item.category}</p>
                <p className="cart-item-price">₹{parseFloat(item.price).toLocaleString('en-IN')} each</p>
              </div>

              <div className="cart-item-controls">
                <div className="qty-controls">
                  <button
                    className="qty-btn"
                    onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span className="qty-display">{item.quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>

                <p className="cart-item-subtotal">
                  ₹{(parseFloat(item.price) * item.quantity).toLocaleString('en-IN')}
                </p>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.product_id)}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-rows">
            {cartItems.map((item) => (
              <div className="summary-row" key={item.product_id}>
                <span>{item.product_name} × {item.quantity}</span>
                <span>₹{(parseFloat(item.price) * item.quantity).toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>

          <div className="summary-divider"></div>

          <div className="summary-total">
            <span>Total</span>
            <span>₹{cartTotal.toLocaleString('en-IN')}</span>
          </div>

          <button className="checkout-btn" onClick={() => navigate('/checkout')}>
            Proceed to Checkout →
          </button>

          <Link to="/" className="continue-shopping">
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
