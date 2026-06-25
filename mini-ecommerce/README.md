# 🛍️ ShopEasy — Mini E-Commerce Cart System

A full-stack Mini E-Commerce application built with **React.js**, **Node.js (Express)**, and **MySQL**.

---

## 📁 Project Structure

```
mini-ecommerce/
├── frontend/              # React.js App
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── ProductCard.js
│   │   ├── context/
│   │   │   └── CartContext.js     ← Context API + LocalStorage
│   │   ├── pages/
│   │   │   ├── ProductList.js
│   │   │   ├── ProductDetail.js
│   │   │   ├── CartPage.js
│   │   │   └── CheckoutPage.js
│   │   ├── App.js                 ← React Router setup
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
├── backend/               # Express.js API
│   ├── server.js
│   ├── .env
│   └── package.json
├── database/
│   └── schema.sql         ← MySQL Schema + Sample Data
└── README.md
```

---

## 🚀 Setup Instructions

### Step 1 — Database Setup

1. Open **MySQL Workbench** or terminal
2. Run the SQL file:
```sql
source path/to/mini-ecommerce/database/schema.sql
```
This creates the `mini_ecommerce` database with sample products.

---

### Step 2 — Backend Setup

```bash
cd mini-ecommerce/backend
npm install
```

Edit `.env` file with your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=mini_ecommerce
PORT=5000
```

Start the backend:
```bash
npm start
# or for auto-reload:
npm run dev
```

Backend runs on: **http://localhost:5000**

---

### Step 3 — Frontend Setup

```bash
cd mini-ecommerce/frontend
npm install
npm start
```

Frontend runs on: **http://localhost:3000**

---

## ✨ Features

| Feature | Details |
|---|---|
| Product Listing | Grid view with search & category filters |
| Product Details | Full detail page with quantity selector |
| Add to Cart | Context API + LocalStorage persistence |
| Remove from Cart | Per item or clear all |
| Quantity Update | +/- controls with real-time total |
| Total Calculation | Per item subtotals + grand total |
| Checkout | Form with payment method selection |
| Order Success | Confirmation screen with cart clear |

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get single product |
| GET | `/api/cart` | Get cart items |
| POST | `/api/cart` | Add item to cart |
| PUT | `/api/cart/:cart_id` | Update quantity |
| DELETE | `/api/cart/:cart_id` | Remove item |
| DELETE | `/api/cart` | Clear cart |
| POST | `/api/checkout` | Place order |

---

## 🧪 Tech Stack

- **Frontend**: React.js 18, React Router v6, Context API, Axios, LocalStorage
- **Backend**: Node.js, Express.js, MySQL2, CORS, dotenv
- **Database**: MySQL
- **Styling**: Pure CSS (no frameworks)

---

## 📌 React Concepts Used

- **Context API** → CartContext for global cart state
- **useReducer** → Cart state management
- **useEffect** → Data fetching & localStorage sync
- **React Router** → Page navigation (Products, Detail, Cart, Checkout)
- **useState** → Local component state
- **LocalStorage** → Cart persistence across sessions
