import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cartItems } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const isInCart = product && cartItems.some((item) => item.product_id === product.product_id);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`/api/products/${id}`);
        setProduct(res.data);
      } catch {
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, navigate]);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return (
    <div className="loading-screen">
      <div className="spinner"></div>
      <p>Loading product...</p>
    </div>
  );

  if (!product) return null;

  return (
    <div className="product-detail-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="detail-container">
        <div className="detail-image-section">
          <img
            src={product.image}
            alt={product.product_name}
            className="detail-image"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/500x400?text=No+Image';
            }}
          />
        </div>

        <div className="detail-info-section">
          <span className="detail-category">{product.category}</span>
          <h1 className="detail-name">{product.product_name}</h1>
          <p className="detail-description">{product.description}</p>
          <div className="detail-price">₹{parseFloat(product.price).toLocaleString('en-IN')}</div>

          <div className="quantity-selector">
            <label>Quantity:</label>
            <div className="qty-controls">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)}>+</button>
            </div>
          </div>

          <div className="detail-total">
            Total: <strong>₹{(parseFloat(product.price) * quantity).toLocaleString('en-IN')}</strong>
          </div>

          <div className="detail-actions">
            <button
              className={`add-to-cart-large ${added ? 'added' : ''}`}
              onClick={handleAddToCart}
            >
              {added ? '✓ Added to Cart!' : isInCart ? '+ Add More' : '🛒 Add to Cart'}
            </button>
            <button className="view-cart-btn" onClick={() => navigate('/cart')}>
              View Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
