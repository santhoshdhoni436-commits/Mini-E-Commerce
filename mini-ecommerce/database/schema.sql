-- Mini E-Commerce Database Schema
-- MySQL Database Setup

CREATE DATABASE IF NOT EXISTS mini_ecommerce;
USE mini_ecommerce;

-- Products Table
CREATE TABLE IF NOT EXISTS products (
  product_id INT AUTO_INCREMENT PRIMARY KEY,
  product_name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  image VARCHAR(500),
  description TEXT,
  stock INT DEFAULT 100,
  category VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Cart Table
CREATE TABLE IF NOT EXISTS cart (
  cart_id INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

-- Sample Products Data
INSERT INTO products (product_name, price, image, description, category) VALUES
('Wireless Headphones', 2499.00, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', 'High quality wireless headphones with noise cancellation', 'Electronics'),
('Smart Watch', 4999.00, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', 'Feature-rich smartwatch with health monitoring', 'Electronics'),
('Running Shoes', 1999.00, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', 'Comfortable and stylish running shoes', 'Footwear'),
('Backpack', 1499.00, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', 'Durable travel backpack with multiple compartments', 'Bags'),
('Coffee Maker', 3499.00, 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400', 'Automatic coffee maker with timer', 'Home & Kitchen'),
('Sunglasses', 899.00, 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400', 'UV protected polarized sunglasses', 'Accessories'),
('Laptop Stand', 1299.00, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400', 'Ergonomic aluminum laptop stand', 'Electronics'),
('Water Bottle', 599.00, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400', 'Insulated stainless steel water bottle', 'Sports');
