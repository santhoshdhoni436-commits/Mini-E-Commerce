const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'mini_ecommerce',
});

db.connect((err) => {
  if (err) {
    console.error('❌ Database connection failed:', err.message);
  } else {
    console.log('✅ MySQL Connected successfully!');
  }
});

// ==================== PRODUCT ROUTES ====================

// GET all products
app.get('/api/products', (req, res) => {
  const sql = 'SELECT * FROM products ORDER BY created_at DESC';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET single product by ID
app.get('/api/products/:id', (req, res) => {
  const sql = 'SELECT * FROM products WHERE product_id = ?';
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ error: 'Product not found' });
    res.json(results[0]);
  });
});

// ==================== CART ROUTES ====================

// GET all cart items with product details
app.get('/api/cart', (req, res) => {
  const sql = `
    SELECT c.cart_id, c.quantity, c.added_at,
           p.product_id, p.product_name, p.price, p.image, p.description,
           (c.quantity * p.price) AS subtotal
    FROM cart c
    JOIN products p ON c.product_id = p.product_id
    ORDER BY c.added_at DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// POST add item to cart
app.post('/api/cart', (req, res) => {
  const { product_id, quantity = 1 } = req.body;

  // Check if product already exists in cart
  const checkSql = 'SELECT * FROM cart WHERE product_id = ?';
  db.query(checkSql, [product_id], (err, existing) => {
    if (err) return res.status(500).json({ error: err.message });

    if (existing.length > 0) {
      // Update quantity if already in cart
      const updateSql = 'UPDATE cart SET quantity = quantity + ? WHERE product_id = ?';
      db.query(updateSql, [quantity, product_id], (err2) => {
        if (err2) return res.status(500).json({ error: err2.message });
        res.json({ message: 'Cart updated successfully' });
      });
    } else {
      // Insert new cart item
      const insertSql = 'INSERT INTO cart (product_id, quantity) VALUES (?, ?)';
      db.query(insertSql, [product_id, quantity], (err2, result) => {
        if (err2) return res.status(500).json({ error: err2.message });
        res.json({ message: 'Item added to cart', cart_id: result.insertId });
      });
    }
  });
});

// PUT update cart item quantity
app.put('/api/cart/:cart_id', (req, res) => {
  const { quantity } = req.body;
  if (quantity <= 0) {
    // Remove item if quantity is 0 or less
    const deleteSql = 'DELETE FROM cart WHERE cart_id = ?';
    db.query(deleteSql, [req.params.cart_id], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Item removed from cart' });
    });
  } else {
    const sql = 'UPDATE cart SET quantity = ? WHERE cart_id = ?';
    db.query(sql, [quantity, req.params.cart_id], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Quantity updated successfully' });
    });
  }
});

// DELETE remove item from cart
app.delete('/api/cart/:cart_id', (req, res) => {
  const sql = 'DELETE FROM cart WHERE cart_id = ?';
  db.query(sql, [req.params.cart_id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Item removed from cart' });
  });
});

// DELETE clear entire cart
app.delete('/api/cart', (req, res) => {
  const sql = 'DELETE FROM cart';
  db.query(sql, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Cart cleared successfully' });
  });
});

// ==================== CHECKOUT ROUTE ====================

// POST checkout (clears cart and returns order summary)
app.post('/api/checkout', (req, res) => {
  const getCartSql = `
    SELECT c.quantity, p.product_name, p.price, (c.quantity * p.price) AS subtotal
    FROM cart c
    JOIN products p ON c.product_id = p.product_id
  `;
  db.query(getCartSql, (err, cartItems) => {
    if (err) return res.status(500).json({ error: err.message });
    if (cartItems.length === 0) return res.status(400).json({ error: 'Cart is empty' });

    const total = cartItems.reduce((sum, item) => sum + parseFloat(item.subtotal), 0);

    // Clear cart after checkout
    db.query('DELETE FROM cart', (err2) => {
      if (err2) return res.status(500).json({ error: err2.message });
      res.json({
        message: 'Order placed successfully!',
        order: {
          items: cartItems,
          total: total.toFixed(2),
          order_date: new Date().toISOString(),
        },
      });
    });
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
