import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart, cartItems } = useCart();

  const isInCart = cartItems.some((item) => item.product_id === product.product_id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.product_id}`} className="product-image-link">
        <div className="product-image-wrapper">
          <img
            src={product.image}
            alt={product.product_name}
            className="product-image"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
            }}
          />
          <div className="image-overlay">
            <span>View Details</span>
          </div>
        </div>
      </Link>

      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3 className="product-name">
          <Link to={`/product/${product.product_id}`}>{product.product_name}</Link>
        </h3>
        <p className="product-description">{product.description}</p>

        <div className="product-footer">
          <span className="product-price">₹{parseFloat(product.price).toLocaleString('en-IN')}</span>
          <button
            className={`add-to-cart-btn ${isInCart ? 'in-cart' : ''}`}
            onClick={handleAddToCart}
          >
            {isInCart ? '✓ Added' : '+ Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
